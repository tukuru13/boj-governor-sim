import { SCENARIOS } from '../data/scenarios';
import { SCENARIO_EVENTS } from '../data/scenarioEvents';
import { COMMON_EVENTS } from '../data/commonEvents';
import { MEDIA_TEMPLATES } from '../data/titles';
import {
  BackgroundId,
  BojBalanceSheet,
  ChronicleEntry,
  EffectDelta,
  EtfPolicy,
  ForeignBondPolicy,
  GameEvent,
  GameState,
  MediaPost,
  PeerCentralBank,
  PolicyCreedId,
  PressTone,
  RateDelta,
  ScenarioId,
  SkipDigest,
  TurnDeltas,
} from '../types/game';

const AUTOSAVE_KEY = 'boj_governor_sim_autosave_v4';

export const BOJ_MEETING_MONTHS = [1, 3, 4, 6, 7, 9, 10, 12] as const;

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

const round2 = (val: number) => Math.round(val * 100) / 100;
const round1 = (val: number) => Math.round(val * 10) / 10;

export function getMeetingCalendarInfo(
  scenarioId: ScenarioId,
  turn: number
): {
  year: number;
  month: number;
  wareki: string;
  dateLabel: string;
  isOutlookReport: boolean;
} {
  const cfg = SCENARIOS[scenarioId];
  const startIdx = Math.max(
    0,
    BOJ_MEETING_MONTHS.indexOf(
      cfg.startMonth as (typeof BOJ_MEETING_MONTHS)[number]
    )
  );
  const offset = startIdx + (turn - 1);
  const year = cfg.startYear + Math.floor(offset / 8);
  const month = BOJ_MEETING_MONTHS[offset % 8];

  let wareki = '';
  if (year >= 2019) {
    const r = year - 2018;
    wareki = r === 1 ? '令和元年' : `令和${r}年`;
  } else {
    const h = year - 1988;
    wareki = h === 1 ? '平成元年' : `平成${h}年`;
  }

  const isOutlookReport =
    month === 1 || month === 4 || month === 7 || month === 10;

  return {
    year,
    month,
    wareki,
    dateLabel: `${year}年${month}月（${wareki}）`,
    isOutlookReport,
  };
}

export function formatTurnDate(scenarioId: ScenarioId, turn: number): string {
  return getMeetingCalendarInfo(scenarioId, turn).dateLabel;
}

export function getGovRelationStatus(govRelation: number): {
  label: string;
  tone: 'trap' | 'good' | 'neutral' | 'danger';
  note: string;
} {
  if (govRelation >= 90) {
    return {
      label: '官邸の言いなり',
      tone: 'trap',
      note: '独立性喪失とみなされ海外信認低下＆円安圧力！',
    };
  }
  if (govRelation >= 60) {
    return {
      label: '協調・蜜月路線',
      tone: 'good',
      note: '官邸との意思疎通が円滑な安定状態',
    };
  }
  if (govRelation >= 30) {
    return {
      label: '緊張・神経戦',
      tone: 'neutral',
      note: '政権との意見対立がくすぶる状態',
    };
  }
  return {
    label: '全面対決・更迭秒読み',
    tone: 'danger',
    note: '0になると官邸との対立激化で事実上の更迭！',
  };
}

export interface StakeholderVoice {
  id: 'household' | 'business' | 'global';
  icon: string;
  title: string;
  mood: 'happy' | 'uneasy' | 'angry';
  moodLabel: string;
  quote: string;
}

export function computeTrilemmaVoices(state: GameState): StakeholderVoice[] {
  const cfg = SCENARIOS[state.scenarioId];
  const nikkeiRatio = state.nikkei / cfg.initialStats.nikkei;

  let hhMood: StakeholderVoice['mood'] = 'happy';
  let hhQuote = '「物価もローンもちょうど良い。この暮らしを守って！」';
  if (state.cpi >= 3.2 && state.jpRate >= 1.75) {
    hhMood = 'angry';
    hhQuote = '「スーパーも高いのに住宅ローン返済まで増えて限界！」';
  } else if (state.cpi >= 3.0 || state.usdJpy >= 163) {
    hhMood = 'angry';
    hhQuote = '「円安のせいで食費も電気代も高すぎる！何とかして！」';
  } else if (state.scenarioId === '1989' && state.specialParam >= 75) {
    hhMood = 'angry';
    hhQuote = '「土地が高すぎて普通の会社員は一生マイホームが買えない！」';
  } else if (state.jpRate >= 2.0 && state.scenarioId !== '1989') {
    hhMood = 'uneasy';
    hhQuote = '「金利高すぎない？変動ローンの返済額が増えて怖い…」';
  } else if (state.cpi < -0.5 || state.realGdp < -0.5) {
    hhMood = 'uneasy';
    hhQuote = '「モノは安いけど給料も減って将来が不安だよ…」';
  }

  let bizMood: StakeholderVoice['mood'] = 'happy';
  let bizQuote = '「株価も順調！余計な利上げで水を差さないでね」';
  if (nikkeiRatio <= 0.8 || state.usdJpy <= 85) {
    bizMood = 'angry';
    bizQuote =
      state.usdJpy <= 85
        ? '「こんな円高じゃ輸出したら赤字だ！工場を海外へ移すぞ！」'
        : '「株価がボロボロで新NISAも大損だ！早く緩和して！」';
  } else if (state.jpRate - cfg.initialStats.jpRate >= 0.75 || nikkeiRatio < 0.94) {
    bizMood = 'uneasy';
    bizQuote = '「借入金の利払いが重くなってきた…これ以上上げないで」';
  }

  let glMood: StakeholderVoice['mood'] = 'happy';
  let glQuote = '「日銀の舵取りは冷静だ。円の信頼は保たれている」';
  if (state.govRelation >= 90) {
    glMood = 'angry';
    glQuote = '「日銀は完全に官邸の言いなりだ！独立性ゼロの円を売れ！」';
  } else if (state.globalCredibility < 52 || state.usdJpy >= cfg.initialStats.usdJpy + 15) {
    glMood = 'angry';
    glQuote = '「日銀は利上げできない弱腰だ！円を売ってドルを買え！」';
  } else if (
    state.usRate - state.jpRate >= 3.2 ||
    state.balanceSheet.jgbUnrealizedTrillion <= -65
  ) {
    glMood = 'uneasy';
    glQuote = '「日本だけ金利が低すぎる。いつでも円売り仕掛けられるぞ」';
  }

  return [
    {
      id: 'household',
      icon: '🏠',
      title: '家計・ローン勢',
      mood: hhMood,
      moodLabel: hhMood === 'happy' ? '安心' : hhMood === 'uneasy' ? '不安' : '悲鳴',
      quote: hhQuote,
    },
    {
      id: 'business',
      icon: '🏢',
      title: '企業・新NISA勢',
      mood: bizMood,
      moodLabel: bizMood === 'happy' ? '好調' : bizMood === 'uneasy' ? '警戒' : '激怒',
      quote: bizQuote,
    },
    {
      id: 'global',
      icon: '🌍',
      title: '海外プロ投資家',
      mood: glMood,
      moodLabel: glMood === 'happy' ? '信頼' : glMood === 'uneasy' ? '監視' : '円売り攻撃',
      quote: glQuote,
    },
  ];
}

export interface PolicyForecast {
  arrows: { label: string; dir: 'up' | 'down' | 'flat'; text: string }[];
  guideLine: string;
  lagNote: string;
}

/**
 * 全総裁タイプ標準搭載「先読みナビ」
 */
export function getUniversalPolicyForecast(
  state: GameState,
  rateDelta: RateDelta,
  tone: PressTone,
  commandId: string | null,
  etfPolicy: EtfPolicy,
  foreignBondPolicy: ForeignBondPolicy
): PolicyForecast {
  let fxScore = 0; // 正=円安(ドル円↑), 負=円高(ドル円↓)
  let stockScore = 0;
  let cpiScore = 0;
  let govScore = 0;

  if (rateDelta > 0) {
    fxScore -= rateDelta * 4;
    stockScore -= rateDelta * 4;
    cpiScore -= rateDelta * 2;
    govScore -= rateDelta * 4;
  } else if (rateDelta < 0) {
    fxScore += Math.abs(rateDelta) * 4;
    stockScore += Math.abs(rateDelta) * 4;
    cpiScore += Math.abs(rateDelta) * 2;
    govScore += Math.abs(rateDelta) * 4;
  }

  if (tone === 'hawkish') {
    fxScore -= 1.2;
    stockScore -= 1;
    govScore -= 1;
  } else if (tone === 'dovish') {
    fxScore += 1.2;
    stockScore += 1;
    govScore += 1.2;
  } else if (tone === 'verbal') {
    const isWeak = state.usdJpy >= SCENARIOS[state.scenarioId].initialStats.usdJpy;
    fxScore += isWeak ? -1.8 : 1.8;
  }

  if (commandId === 'fx_intervene') fxScore -= 3;
  if (commandId === 'g7_intervene') fxScore += 3;
  if (commandId === 'qt_accel') {
    fxScore -= 1;
    stockScore -= 1;
  }
  if (commandId === 'qqe_bazooka') {
    fxScore += 2.5;
    stockScore += 2.5;
    govScore += 2;
  }

  if (etfPolicy === 'buy_large') stockScore += 1.2;
  if (etfPolicy === 'sell_accel') govScore += 0.8;
  if (etfPolicy === 'sell_hard') {
    stockScore -= 2;
    govScore += 1.5;
  }
  if (foreignBondPolicy === 'foreign_sell') fxScore -= 1.5;
  if (foreignBondPolicy === 'foreign_buy') fxScore += 1.2;

  const toArrow = (
    label: string,
    val: number,
    upSym = '↑',
    downSym = '↓'
  ): { label: string; dir: 'up' | 'down' | 'flat'; text: string } => {
    if (val >= 1.5) return { label, dir: 'up', text: `${label} ${upSym}` };
    if (val >= 0.4) return { label, dir: 'up', text: `${label} ↗` };
    if (val <= -1.5) return { label, dir: 'down', text: `${label} ${downSym}` };
    if (val <= -0.4) return { label, dir: 'down', text: `${label} ↘` };
    return { label, dir: 'flat', text: `${label} →` };
  };

  const arrows = [
    toArrow('ドル円', fxScore),
    toArrow('株価', stockScore),
    toArrow('物価', cpiScore),
    toArrow('政府評価', govScore),
  ];

  let guideLine = '金利を動かさず様子を見る安全運転です。日米の金利差でじわっと為替が動きます。';
  if (rateDelta > 0) {
    guideLine =
      '金利を上げると円高・物価抑制になりますが、株価・住宅ローン・政府評価には逆風です。';
  } else if (rateDelta < 0) {
    guideLine =
      '金利を下げると株価・景気・政府評価には追い風ですが、円安と物価上昇が進みやすくなります。';
  } else if (tone === 'verbal') {
    guideLine = '金利は据え置きつつ、強い言葉で投機筋の行き過ぎた為替売買を牽制します。';
  }

  const fxLag = round2(state.fxLagQueue[0] ?? 0);
  const rateLag = round2(state.realRateLagQueue[0] ?? 0);
  const lagNote = `過去の時間差波及：為替由来 ${fxLag >= 0 ? '+' : ''}${fxLag.toFixed(2)}% ／ 金利由来 ${rateLag >= 0 ? '+' : ''}${rateLag.toFixed(2)}%`;

  return { arrows, guideLine, lagNote };
}

export function estimateEtfCompletionYears(
  etfBookTrillion: number,
  policy: EtfPolicy
): number | null {
  if (etfBookTrillion <= 0.05) return 0;
  const annualPace: Record<EtfPolicy, number> = {
    buy_large: 0,
    hold: 0,
    sell_slow: 0.33,
    sell_accel: 0.86,
    sell_hard: 3.0,
  };
  const pace = annualPace[policy];
  if (pace <= 0) return null;
  return Math.max(1, Math.round(etfBookTrillion / pace));
}

export function computeJgb10y(
  scenarioId: ScenarioId,
  jpRate: number,
  cpi: number,
  specialParam: number,
  globalCredibility: number
): number {
  let termSpread = 0.55 + Math.max(-0.25, (cpi - 1.5) * 0.22);

  if (scenarioId === '2013') {
    termSpread =
      specialParam > 80 ? 0.85 : Math.max(0.05, 0.35 - specialParam * 0.004);
  } else if (scenarioId === '1989' && jpRate >= 5.25) {
    termSpread = 0.15;
  }

  if (globalCredibility < 45) {
    termSpread += (45 - globalCredibility) * 0.014;
  }

  return round2(clamp(jpRate + termSpread, -0.25, 9.8));
}

export function scoreToWorldRank(
  score: number,
  baseScore: number,
  initialRank: number
): number {
  const diff = score - baseScore;
  const rank = Math.round(initialRank - diff * 0.85);
  return clamp(rank, 1, 65);
}

export function getMacroRegimeLabel(realGdp: number, cpi: number): {
  label: string;
  tone: 'good' | 'warn' | 'bad';
} {
  if (realGdp >= 1.2 && cpi >= 1.0 && cpi <= 3.0) {
    return { label: '実質成長・好循環', tone: 'good' };
  }
  if (realGdp < 0 && cpi >= 2.8) {
    return { label: 'インフレ主導（スタグフレーション懸念）', tone: 'bad' };
  }
  if (realGdp >= 0.5 && cpi > 3.0) {
    return { label: '過熱インフレ主導', tone: 'warn' };
  }
  if (cpi < 0 && realGdp < 0.5) {
    return { label: 'デフレ縮小均衡', tone: 'bad' };
  }
  if (realGdp < 0) {
    return { label: '実質マイナス成長（景気後退）', tone: 'warn' };
  }
  return { label: '緩やかな巡航成長', tone: 'good' };
}

function calcDeltas(
  prev: GameState,
  next: {
    jpRate: number;
    jgb10y: number;
    usdJpy: number;
    nikkei: number;
    cpi: number;
    realGdp: number;
    trust: number;
    govRelation: number;
    worldRank: number;
  }
): TurnDeltas {
  return {
    jpRate: round2(next.jpRate - prev.jpRate),
    jgb10y: round2(next.jgb10y - prev.jgb10y),
    usdJpy: round1(next.usdJpy - prev.usdJpy),
    nikkei: Math.round(next.nikkei - prev.nikkei),
    cpi: round2(next.cpi - prev.cpi),
    realGdp: round1(next.realGdp - prev.realGdp),
    trust: Math.round(next.trust - prev.trust),
    govRelation: Math.round(next.govRelation - prev.govRelation),
    worldRank: next.worldRank - prev.worldRank,
  };
}

function buildPressTelop(
  tone: PressTone,
  rateDelta: RateDelta,
  fxDelta: number,
  nikkeiDelta: number,
  govRelation: number
): string {
  const fxStr = `${fxDelta >= 0 ? '+' : ''}${fxDelta.toFixed(1)}円`;
  const nkStr = `${nikkeiDelta >= 0 ? '+' : ''}${nikkeiDelta.toLocaleString()}円`;

  if (govRelation >= 90) {
    return `海外速報「日銀は完全に官邸の言いなり」→ 独立性への懸念から円売り殺到（ドル円${fxStr}）！`;
  }
  if (tone === 'hawkish') {
    return `総裁「物価安定へ躊躇なく利上げ」→ タカ派発言に市場が反応、ドル円${fxStr}・日経${nkStr}！`;
  }
  if (tone === 'dovish') {
    return `総裁「時間的余裕はある、急いで上げない」→ ハト派解釈で円売り・株買い（ドル円${fxStr} / 日経${nkStr}）！`;
  }
  if (tone === 'verbal') {
    return `総裁「行き過ぎた為替変動は看過しない」→ 強い口先介入に投機筋が警戒（ドル円${fxStr}）！`;
  }
  if (rateDelta > 0) {
    return `総裁「データに基づき着実に正常化」→ 利上げ断行を受けドル円${fxStr}・日経${nkStr}！`;
  }
  if (rateDelta < 0) {
    return `総裁「景気の下支えを最優先する」→ 利下げ決定に市場が反応、日経${nkStr}・ドル円${fxStr}！`;
  }
  return `総裁「内外の経済情勢を丁寧に点検」→ 無難な会見着地、ドル円${fxStr}・日経${nkStr}。`;
}

function generateContextualMediaPosts(
  scenarioId: ScenarioId,
  turnLabel: string,
  sentiment: 'positive' | 'negative' | 'neutral',
  turn: number,
  context: {
    rateDelta: RateDelta;
    govRelation: number;
    etfPolicy: EtfPolicy;
    usedCommandName: string;
    fxDelta: number;
  }
): MediaPost[] {
  const style = SCENARIOS[scenarioId].mediaStyle;
  const pool = MEDIA_TEMPLATES[style];

  let customPost: MediaPost | null = null;
  if (context.govRelation >= 90) {
    customPost = {
      id: `m_${turn}_ctx`,
      author: '海外金融アナリスト',
      handle: '@global_macro_fx',
      content:
        '「日銀が完全に官邸の言いなりになった。中央銀行の独立性が失われた通貨は売るしかない」と円売りレポートが拡散。',
      sentiment: 'negative',
      turnLabel,
    };
  } else if (context.govRelation <= 25) {
    customPost = {
      id: `m_${turn}_ctx`,
      author: '永田町ニュース速報',
      handle: '@nagatacho_watch',
      content:
        '官邸幹部が日銀総裁の独断に激怒。「このまま対立が続くなら事実上の更迭も辞さない」と緊迫ムード。',
      sentiment: 'negative',
      turnLabel,
    };
  } else if (context.rateDelta >= 0.25) {
    customPost = {
      id: `m_${turn}_ctx`,
      author: '住宅ローン変動勢の本音',
      handle: '@myhome_loan_jp',
      content: `また利上げか…！毎月の返済額がじわじわ増えるのはキツいけど、ドル円が${context.fxDelta.toFixed(1)}円動いて物価が落ち着くなら我慢するしかないのか。`,
      sentiment: context.rateDelta >= 0.5 ? 'negative' : 'neutral',
      turnLabel,
    };
  } else if (context.rateDelta <= -0.25) {
    customPost = {
      id: `m_${turn}_ctx`,
      author: '新NISA＆個人投資家',
      handle: '@nisa_investor',
      content: `日銀の利下げキタ！株価が一気に元気になったけど、ドル円も+${Math.max(0, context.fxDelta).toFixed(1)}円動いててまたスーパーの値上げが心配…`,
      sentiment: 'positive',
      turnLabel,
    };
  } else if (context.etfPolicy === 'sell_hard') {
    customPost = {
      id: `m_${turn}_ctx`,
      author: '兜町マーケット実況',
      handle: '@kabuto_live',
      content:
        '日銀の年3兆円ETF強硬売却が重し！国庫納付金が増えて政府はニコニコだが、日本株の上値が重い展開に。',
      sentiment: 'negative',
      turnLabel,
    };
  }

  const primaryList = pool[sentiment];
  const pFallback = primaryList[(turn + 1) % primaryList.length];
  const p2 = pool.neutral[turn % pool.neutral.length];

  return [
    customPost ?? {
      id: `m_${turn}_1`,
      author: pFallback.author,
      handle: pFallback.handle,
      content: pFallback.text,
      sentiment,
      turnLabel,
    },
    {
      id: `m_${turn}_2`,
      author: p2.author,
      handle: p2.handle,
      content: p2.text,
      sentiment: 'neutral',
      turnLabel,
    },
  ];
}

export function createInitialState(
  scenarioId: ScenarioId,
  backgroundId: BackgroundId,
  governorName: string,
  creedId: PolicyCreedId = 'price_stability'
): GameState {
  const cfg = SCENARIOS[scenarioId];
  const init = { ...cfg.initialStats };

  if (backgroundId === 'proper') {
    init.globalCredibility = clamp(init.globalCredibility + 8, 0, 100);
  } else if (backgroundId === 'professor') {
    init.globalCredibility = clamp(init.globalCredibility + 15, 0, 100);
  } else if (backgroundId === 'mof') {
    init.fxReserves = clamp(init.fxReserves + 20, 0, 150);
    init.govRelation = clamp(init.govRelation + 10, 0, 100);
    init.trust = clamp(init.trust - 10, 0, 100);
  } else if (backgroundId === 'influencer') {
    init.trust = clamp(init.trust + 15, 0, 100);
  }

  const special = init.specialParam ?? 0;
  const initialJgb10y = computeJgb10y(
    scenarioId,
    init.jpRate,
    init.cpi,
    special,
    init.globalCredibility
  );

  const etfBook = init.etfBookTrillion;
  const etfUnrealized = init.etfInitialUnrealizedTrillion;
  const etfMarket = round1(etfBook + etfUnrealized);
  const etfBaseNikkei =
    etfBook > 0 && etfMarket > 0
      ? init.nikkei / (etfMarket / etfBook)
      : init.nikkei;

  const jgbBook = init.jgbBookTrillion;
  const jgbUnrealized = init.jgbInitialUnrealizedTrillion;
  const jgbDurationFactor = 0.068;
  const jgbBaseYield =
    jgbBook > 0
      ? initialJgb10y + jgbUnrealized / (jgbBook * jgbDurationFactor)
      : initialJgb10y;

  const balanceSheet: BojBalanceSheet = {
    etfBookTrillion: etfBook,
    etfMarketTrillion: etfMarket,
    etfUnrealizedTrillion: etfUnrealized,
    etfBaseNikkei,
    etfPolicy: init.defaultEtfPolicy,
    jgbBookTrillion: jgbBook,
    jgbUnrealizedTrillion: jgbUnrealized,
    jgbBaseYield,
    foreignBondTrillion: init.foreignBondTrillion,
    foreignBondPolicy: 'foreign_hold',
    cumulativeRemittanceTrillion: 0,
  };

  const peers: [PeerCentralBank, PeerCentralBank, PeerCentralBank] = [
    { ...init.peers[0] },
    { ...init.peers[1] },
    { ...init.peers[2] },
  ];

  const dateLabel = formatTurnDate(scenarioId, 1);
  const openingEvent =
    SCENARIO_EVENTS.find(
      (e) => e.scenarioId === scenarioId && e.fixedTurn === 1
    ) ?? null;

  const cleanName = governorName.trim() || 'あなた';

  return {
    scenarioId,
    backgroundId,
    creedId,
    governorName: cleanName,
    turn: 1,
    maxTurns: 40,
    jpRate: init.jpRate,
    jgb10y: initialJgb10y,
    usRate: init.usRate,
    usdJpy: init.usdJpy,
    nikkei: init.nikkei,
    cpi: init.cpi,
    realGdp: init.realGdp,
    realWage: init.realWage,
    reer: init.reer,
    trust: init.trust,
    govRelation: init.govRelation,
    fxReserves: init.fxReserves,
    specialParam: special,
    balanceSheet,
    competitivenessScore: init.competitivenessScore,
    initialWorldRank: init.initialWorldRank,
    worldRank: init.initialWorldRank,
    globalCredibility: init.globalCredibility,
    peers,
    lastDeltas: null,
    pressTelop: `就任会見：${cleanName}総裁「物価の安定と暮らしを守るため、誠実に舵を取ります」`,
    chronicle: [
      {
        turn: 1,
        dateLabel,
        tag: '就任',
        text: `${cleanName}総裁が就任（金利${init.jpRate.toFixed(2)}% / 1ドル${init.usdJpy}円 / 国際競争力${init.initialWorldRank}位）`,
      },
    ],
    commandCooldowns: {},
    deflationStreak: 0,
    fxLagQueue: [0, 0],
    realRateLagQueue: [0, 0, 0],
    triggeredEventIds: openingEvent ? [openingEvent.id] : [],
    history: [
      {
        turn: 1,
        label: dateLabel,
        jpRate: init.jpRate,
        jgb10y: initialJgb10y,
        usdJpy: init.usdJpy,
        nikkei: init.nikkei,
        cpi: init.cpi,
        realGdp: init.realGdp,
        trust: init.trust,
        govRelation: init.govRelation,
        worldRank: init.initialWorldRank,
        globalCredibility: init.globalCredibility,
      },
    ],
    headlines: [
      `【就任】${cleanName}氏が新総裁に就任。${cfg.shortTitle}が幕を開ける。`,
    ],
    mediaPosts: generateContextualMediaPosts(scenarioId, dateLabel, 'neutral', 1, {
      rateDelta: 0,
      govRelation: init.govRelation,
      etfPolicy: init.defaultEtfPolicy,
      usedCommandName: '',
      fxDelta: 0,
    }),
    lastTurnSummary: '初回の金融政策決定会合に臨みます。',
    activeEvent: openingEvent,
    gameOverReason: null,
    isFinished: false,
  };
}

function checkGameOver(state: GameState): string | null {
  const cfg = SCENARIOS[state.scenarioId];

  if (state.cpi > 6.0) {
    return 'ハイパーインフレ退陣：物価が+6.0%を突破し、国民生活が破綻した。';
  }
  if (state.usdJpy > cfg.initialStats.usdJpy + 45) {
    return `悪性円安インフレ退陣：1ドルが${round1(state.usdJpy)}円（基準+45円超）へ暴落し、円の信認が崩壊した。`;
  }
  if (state.usdJpy < 70.0) {
    return '超円高・産業空洞化退陣：1ドル70円を割り込み、日本の輸出製造業が壊滅した。';
  }
  const hasGrace = state.scenarioId === '2013' && state.turn <= 8;
  if (!hasGrace && state.deflationStreak >= 3) {
    return 'デフレ逆戻り退陣：物価が3会合連続で-1.5%を下回り、深刻な不況スパイラルに陥った。';
  }
  if (state.nikkei <= cfg.initialStats.nikkei * 0.55) {
    return `市場パニック辞任：日経平均が初期値の-45%以下（${Math.round(state.nikkei).toLocaleString()}円）へ暴落し、引責辞任に追い込まれた。`;
  }
  if (state.trust <= 0) {
    return '世論更迭：国民からの支持が0に到達し、批判の嵐の中で辞任に追い込まれた。';
  }
  if (state.govRelation <= 0) {
    return '官邸更迭：政府との関係性が0に到達し、官邸との全面対立の末に事実上の更迭となった。';
  }

  return null;
}

function pickNextEvent(state: GameState): GameEvent | null {
  const scenarioPool = SCENARIO_EVENTS.filter(
    (e) =>
      e.scenarioId === state.scenarioId &&
      !state.triggeredEventIds.includes(e.id)
  );

  const fixed = scenarioPool.find((e) => e.fixedTurn === state.turn);
  if (fixed) return fixed;

  const eligibleScenario = scenarioPool.filter((e) => {
    if (e.fixedTurn !== undefined) return false;
    if (e.minTurn !== undefined && state.turn < e.minTurn) return false;
    if (e.maxTurn !== undefined && state.turn > e.maxTurn) return false;
    if (e.condition && !e.condition(state)) return false;
    return true;
  });

  const scenarioChance = state.turn > 30 ? 0.68 : 0.48;
  if (eligibleScenario.length > 0 && Math.random() < scenarioChance) {
    return eligibleScenario[0];
  }

  if (Math.random() < 0.45) {
    let commonPool = COMMON_EVENTS.filter(
      (e) =>
        !state.triggeredEventIds.includes(e.id) &&
        (!e.condition || e.condition(state))
    );
    if (commonPool.length === 0) {
      commonPool = COMMON_EVENTS.filter(
        (e) => !e.condition || e.condition(state)
      );
    }
    if (state.backgroundId === 'professor' && Math.random() < 0.45) {
      const pol = commonPool.filter((e) => e.category === 'politics');
      if (pol.length > 0) {
        return pol[Math.floor(Math.random() * pol.length)];
      }
    }
    return commonPool[Math.floor(Math.random() * commonPool.length)];
  }

  return null;
}

function stepPeerCentralBanks(
  scenarioId: ScenarioId,
  turn: number,
  peers: [PeerCentralBank, PeerCentralBank, PeerCentralBank],
  usBondSellShock: number
): [PeerCentralBank, PeerCentralBank, PeerCentralBank] {
  const [us, eu, uk] = peers.map((p) => ({ ...p }));

  if (scenarioId === '2008') {
    if (turn <= 5) {
      us.policyRate = round2(Math.max(0.25, us.policyRate - 0.35));
      eu.policyRate = round2(Math.max(1.0, eu.policyRate - 0.65));
      uk.policyRate = round2(Math.max(0.5, uk.policyRate - 0.9));
      us.cpi = round1(Math.max(-0.4, us.cpi - 0.65));
      eu.cpi = round1(Math.max(0.2, eu.cpi - 0.55));
      uk.cpi = round1(Math.max(1.1, uk.cpi - 0.5));
      us.realGdp = round1(Math.max(-3.2, us.realGdp - 0.4));
      eu.realGdp = round1(Math.max(-3.5, eu.realGdp - 0.55));
      uk.realGdp = round1(Math.max(-3.4, uk.realGdp - 0.5));
    } else if (turn > 12) {
      us.realGdp = round1(clamp(us.realGdp + 0.15, -3.5, 2.6));
      eu.realGdp = round1(clamp(eu.realGdp + 0.1, -3.5, 1.8));
      uk.realGdp = round1(clamp(uk.realGdp + 0.12, -3.5, 2.0));
      us.cpi = round1(clamp(us.cpi + 0.08, -0.5, 2.4));
    }
  } else if (scenarioId === '1989') {
    if (turn >= 6 && turn <= 22) {
      us.policyRate = round2(Math.max(3.0, us.policyRate - 0.24));
      eu.policyRate = round2(Math.min(8.5, eu.policyRate + 0.11));
      uk.policyRate = round2(Math.max(6.0, uk.policyRate - 0.35));
      us.realGdp = round1(clamp(us.realGdp - 0.1, -0.8, 3.6));
    } else if (turn > 22) {
      us.realGdp = round1(clamp(us.realGdp + 0.12, 0.5, 3.8));
      eu.policyRate = round2(Math.max(4.5, eu.policyRate - 0.12));
    }
  } else if (scenarioId === '2013') {
    if (turn >= 22) {
      us.policyRate = round2(Math.min(2.0, us.policyRate + 0.08));
      eu.policyRate = round2(Math.max(0.0, eu.policyRate - 0.04));
    }
  } else {
    if (turn % 4 === 0) {
      const drift = us.cpi > 2.5 ? 0.05 : -0.1;
      us.policyRate = round2(clamp(us.policyRate + drift, 2.75, 5.25));
      eu.policyRate = round2(clamp(eu.policyRate + drift * 0.6, 1.75, 4.0));
      uk.policyRate = round2(clamp(uk.policyRate + drift * 0.8, 2.5, 5.0));
    }
  }

  us.bond10y = round2(
    clamp(
      us.bond10y * 0.7 +
        (us.policyRate + 0.35 + us.cpi * 0.1) * 0.3 +
        usBondSellShock,
      0.5,
      11.5
    )
  );
  eu.bond10y = round2(
    clamp(eu.bond10y * 0.75 + (eu.policyRate + 0.3) * 0.25, -0.2, 10.5)
  );
  uk.bond10y = round2(
    clamp(uk.bond10y * 0.75 + (uk.policyRate + 0.35) * 0.25, 0.4, 12.5)
  );

  return [us, eu, uk];
}

export function executePolicyTurn(
  state: GameState,
  rateDelta: RateDelta,
  tone: PressTone,
  commandId: string | null,
  etfPolicy: EtfPolicy = state.balanceSheet.etfPolicy,
  foreignBondPolicy: ForeignBondPolicy = state.balanceSheet.foreignBondPolicy
): GameState {
  if (state.isFinished) return state;

  const cfg = SCENARIOS[state.scenarioId];
  const baseGap = cfg.initialStats.usRate - cfg.initialStats.jpRate;
  const volMult = state.backgroundId === 'influencer' ? 1.5 : 1.0;
  const noiseScale = state.backgroundId === 'professor' ? 0.5 : 1.0;

  const nextCooldowns: Record<string, number> = {};
  for (const [k, v] of Object.entries(state.commandCooldowns)) {
    if (v > 1) nextCooldowns[k] = v - 1;
  }

  let usBondSellShock = 0;
  let foreignBondTrillion = state.balanceSheet.foreignBondTrillion;
  let usdJpy = state.usdJpy;
  let nikkei = state.nikkei;
  let cpi = state.cpi;
  let realGdp = state.realGdp;
  let trust = state.trust;
  let govRelation = state.govRelation;
  let fxReserves = state.fxReserves;
  let specialParam = state.specialParam;
  let globalCredibility = state.globalCredibility;
  let competitivenessScore = state.competitivenessScore;
  let jgbBonus = 0;

  if (foreignBondPolicy === 'foreign_buy') {
    foreignBondTrillion = round1(foreignBondTrillion + 1.5);
    usdJpy += 1.6;
    fxReserves += 3;
    globalCredibility -= 0.7;
  } else if (foreignBondPolicy === 'foreign_sell') {
    if (foreignBondTrillion >= 2.0) {
      foreignBondTrillion = round1(foreignBondTrillion - 2.0);
      usdJpy -= 2.5;
      fxReserves += 4;
      usBondSellShock = 0.04;
      globalCredibility -= 0.5;
    }
  } else {
    const us10y = state.peers[0].bond10y;
    foreignBondTrillion = round1(
      foreignBondTrillion + foreignBondTrillion * (us10y / 100 / 8) * 0.25
    );
  }

  const nextPeers = stepPeerCentralBanks(
    state.scenarioId,
    state.turn,
    state.peers,
    usBondSellShock
  );
  const usRate = nextPeers[0].policyRate;

  const jpRate = round2(clamp(state.jpRate + rateDelta, -0.5, 9.0));
  const forced2008FxDrift =
    state.scenarioId === '2008' && state.turn <= 5 ? -3.0 : 0;

  const gap = usRate - jpRate;
  const gapDiff = gap - baseGap;
  usdJpy += gapDiff * 0.6 + forced2008FxDrift;

  // 強化された市況変動係数（ハッキリ動く手応え！）
  if (rateDelta !== 0) {
    usdJpy -= rateDelta * 9.5;
    const marketShockDamp =
      state.creedId === 'market_fx' && rateDelta > 0 ? 0.85 : 1.0;
    nikkei *= 1 - rateDelta * 0.068 * marketShockDamp;
    realGdp -= rateDelta * 0.55;

    if (rateDelta > 0) {
      const trustPenalty = state.backgroundId === 'megabank' ? -3.5 : -1.5;
      trust += trustPenalty;
      govRelation -= rateDelta * 14; // 利上げは官邸から嫌がられる
      globalCredibility += 1.2;
    } else {
      trust += 1.5;
      govRelation += Math.abs(rateDelta) * 12; // 利下げ・景気配慮は官邸が喜ぶ
    }
  }

  const verbalBonus = state.creedId === 'market_fx' ? 1.25 : 1.0;
  if (tone === 'hawkish') {
    usdJpy -= 2.1 * volMult;
    nikkei *= 1 - 0.014 * volMult;
    cpi -= 0.08;
    govRelation -= 2.5;
  } else if (tone === 'dovish') {
    usdJpy += 2.2 * volMult;
    nikkei *= 1 + 0.016 * volMult;
    cpi += 0.08;
    realGdp += 0.06;
    govRelation += 3.0;
  } else if (tone === 'verbal') {
    if (rateDelta < 0) {
      globalCredibility -= 2.0;
    }
    const fxDiff = usdJpy - cfg.initialStats.usdJpy;
    if (fxDiff >= 0) {
      usdJpy -= 2.8 * volMult * verbalBonus;
    } else {
      usdJpy += 2.8 * volMult * verbalBonus;
    }
    trust += 1;
  }

  let etfBook = state.balanceSheet.etfBookTrillion;
  let etfBaseNikkei = state.balanceSheet.etfBaseNikkei;
  let jgbBook = state.balanceSheet.jgbBookTrillion;
  let cumulativeRemittance = state.balanceSheet.cumulativeRemittanceTrillion;

  let usedCommandName = '';
  const mofMult = state.backgroundId === 'mof' ? 1.25 : 1.0;

  if (commandId) {
    const cmd = cfg.commands.find((c) => c.id === commandId);
    if (cmd && !state.commandCooldowns[commandId]) {
      nextCooldowns[commandId] = cmd.cooldown;
      usedCommandName = cmd.shortName;

      switch (commandId) {
        case 'qt_accel':
          usdJpy -= 2.4;
          nikkei *= 0.982;
          realGdp -= 0.08;
          jgbBonus += 0.18;
          jgbBook = round1(Math.max(20, jgbBook - 6.5));
          globalCredibility += 2.0;
          govRelation -= 2.0;
          break;
        case 'fx_intervene':
          if (fxReserves >= 25) {
            fxReserves -= 25;
            usdJpy -= 6.0 * mofMult;
            govRelation += 2.0;
          }
          break;
        case 'window_guidance':
          specialParam -= 15;
          cpi -= 0.3;
          nikkei *= 0.972;
          realGdp -= 0.25;
          govRelation += 2.0;
          break;
        case 'boj_special_loan':
          govRelation += 10;
          specialParam += 5;
          realGdp += 0.15;
          break;
        case 'usd_swap':
          govRelation += 8;
          nikkei *= 1.028;
          realGdp += 0.25;
          globalCredibility += 2.0;
          break;
        case 'g7_intervene':
          if (fxReserves >= 25) {
            fxReserves -= 25;
            usdJpy += 6.5 * mofMult;
            realGdp += 0.2;
            govRelation += 3.0;
          }
          break;
        case 'qqe_bazooka': {
          nikkei *= 1.045;
          usdJpy += 5.2;
          cpi += 0.3;
          realGdp += 0.4;
          specialParam += 15;
          jgbBonus -= 0.15;
          jgbBook = round1(jgbBook + 12.0);
          const prevMkt =
            etfBook > 0 ? etfBook * (nikkei / etfBaseNikkei) : 0;
          etfBook = round2(etfBook + 1.2);
          etfBaseNikkei = nikkei / ((prevMkt + 1.2) / etfBook);
          globalCredibility -= 1.5;
          govRelation += 6.0;
          break;
        }
        case 'ycc_control':
          govRelation += 6;
          specialParam += 3;
          realGdp += 0.1;
          jgbBonus -= 0.2;
          break;
      }
    }
  }

  let effectiveEtfPolicy: EtfPolicy = etfPolicy;
  if (effectiveEtfPolicy === 'buy_large' && !cfg.initialStats.allowEtfBuyLarge) {
    effectiveEtfPolicy = 'hold';
  }
  if (
    (effectiveEtfPolicy === 'sell_slow' ||
      effectiveEtfPolicy === 'sell_accel' ||
      effectiveEtfPolicy === 'sell_hard') &&
    etfBook <= 0
  ) {
    effectiveEtfPolicy = 'hold';
  }

  if (effectiveEtfPolicy === 'buy_large') {
    const buyAmt = 0.5;
    const prevMkt = etfBook > 0 ? etfBook * (nikkei / etfBaseNikkei) : 0;
    etfBook = round2(etfBook + buyAmt);
    etfBaseNikkei = nikkei / ((prevMkt + buyAmt) / etfBook);
    nikkei *= 1.018;
    globalCredibility -= 1.4;
    govRelation += 1.5;
    if (state.scenarioId === '2013') specialParam += 2.5;
  } else if (
    effectiveEtfPolicy === 'sell_slow' ||
    effectiveEtfPolicy === 'sell_accel' ||
    effectiveEtfPolicy === 'sell_hard'
  ) {
    const meetingBookSell =
      effectiveEtfPolicy === 'sell_slow'
        ? 0.33 / 8
        : effectiveEtfPolicy === 'sell_accel'
        ? 0.86 / 8
        : 3.0 / 8;
    const actualSell = Math.min(etfBook, meetingBookSell);
    const multiple = Math.max(0.4, nikkei / etfBaseNikkei);
    const realizedGain = actualSell * Math.max(0, multiple - 1);
    etfBook = round2(Math.max(0, etfBook - actualSell));
    cumulativeRemittance = round2(cumulativeRemittance + realizedGain);

    if (effectiveEtfPolicy === 'sell_slow') {
      globalCredibility += 0.4;
    } else if (effectiveEtfPolicy === 'sell_accel') {
      nikkei *= 0.996;
      govRelation += 2.0; // 国庫納付益貢献で政府評価UP
      globalCredibility += 0.6;
    } else if (effectiveEtfPolicy === 'sell_hard') {
      nikkei *= 0.974;
      govRelation += 4.0;
      trust -= 1.0;
      globalCredibility -= 0.5;
    }
  }

  // 「官邸の言いなり（govRelation >= 90）」の罠！
  if (govRelation >= 90) {
    globalCredibility -= 2.5;
    usdJpy += 2.4; // 独立性喪失とみなされ円売り圧力！
  }

  if (state.backgroundId === 'megabank') {
    govRelation += 0.8;
    nikkei *= 1.004;
  }
  if (state.creedId === 'growth_jobs') {
    realGdp += 0.08;
    govRelation += 0.5;
  } else if (state.creedId === 'price_stability' && cpi > 2.5) {
    cpi -= 0.06;
  }

  if (state.scenarioId === '1989') {
    if (jpRate < 4.5) specialParam += 2.5;
    else if (jpRate >= 5.0) specialParam -= (jpRate - 4.5) * 3.5;

    specialParam = clamp(specialParam, 0, 100);
    if (specialParam > 88) {
      trust -= 3.5;
    } else if (specialParam < 25) {
      govRelation -= 3.5;
      realGdp -= 0.35;
    }
  } else if (state.scenarioId === '2013') {
    if (jpRate <= 0.1) {
      specialParam += 1.0;
      jgbBook = round1(jgbBook + 3.8);
    } else if (jpRate >= 0.5) {
      specialParam -= 3.5;
      jgbBook = round1(Math.max(80, jgbBook - 2.5));
    }

    specialParam = clamp(specialParam, 0, 100);
    if (specialParam > 80) {
      usdJpy += 1.5;
      globalCredibility -= 1.8;
    }
  }

  const fxDeltaFromPrev = usdJpy - state.usdJpy;
  const fxCpiImpact = state.fxLagQueue[0] ?? 0;
  const nextFxLagQueue = [
    state.fxLagQueue[1] ?? 0,
    clamp(fxDeltaFromPrev * 0.045, -0.5, 0.5),
  ];

  const realRate = jpRate - cpi;
  const realRateImpact = state.realRateLagQueue[0] ?? 0;
  const nextRealRateLagQueue = [
    state.realRateLagQueue[1] ?? 0,
    state.realRateLagQueue[2] ?? 0,
    clamp(-realRate * 0.09, -0.4, 0.4),
  ];

  const cpiNoise = (Math.random() - 0.5) * 0.16 * noiseScale;
  cpi = round2(cpi + fxCpiImpact + realRateImpact + cpiNoise);
  nikkei *= 1 + realRateImpact * 0.018;

  let targetRealGdp = 1.1 + realRateImpact * 2.2;
  if (cpi > 3.0) {
    targetRealGdp -= (cpi - 3.0) * 0.65;
  } else if (cpi < 0) {
    targetRealGdp += cpi * 0.6;
  }
  if (usdJpy < 88) {
    targetRealGdp -= (88 - usdJpy) * 0.08;
  }
  realGdp = round1(clamp(realGdp * 0.72 + targetRealGdp * 0.28, -5.0, 6.5));

  const noiseFx = (Math.random() - 0.5) * 1.1 * volMult * noiseScale;
  const noiseNikkei = 1 + (Math.random() - 0.49) * 0.018;
  usdJpy = round1(clamp(usdJpy + noiseFx, 50, 260));
  nikkei = Math.round(nikkei * noiseNikkei);

  const nominalWage =
    0.85 + Math.max(-1.5, realGdp * 0.55) + Math.max(-0.4, cpi * 0.58);
  const realWage = round1(clamp(nominalWage - cpi, -5.5, 5.5));

  const fxRatioFromInit = cfg.initialStats.usdJpy / usdJpy;
  const reer = round1(
    clamp(
      cfg.initialStats.reer * Math.pow(fxRatioFromInit, 0.75) +
        (cpi - nextPeers[0].cpi) * 0.6,
      42,
      175
    )
  );

  globalCredibility = Math.round(clamp(globalCredibility, 0, 100));

  const jgb10y = round2(
    clamp(
      computeJgb10y(
        state.scenarioId,
        jpRate,
        cpi,
        specialParam,
        globalCredibility
      ) + jgbBonus,
      -0.25,
      9.8
    )
  );

  const etfMarket =
    etfBook > 0 ? round1(etfBook * (nikkei / etfBaseNikkei)) : 0;
  const etfUnrealized = round1(etfMarket - etfBook);
  const jgbUnrealized = round1(
    -jgbBook * 0.068 * (jgb10y - state.balanceSheet.jgbBaseYield)
  );

  const nextBalanceSheet: BojBalanceSheet = {
    etfBookTrillion: round1(etfBook),
    etfMarketTrillion: etfMarket,
    etfUnrealizedTrillion: etfUnrealized,
    etfBaseNikkei,
    etfPolicy: effectiveEtfPolicy,
    jgbBookTrillion: jgbBook,
    jgbUnrealizedTrillion: jgbUnrealized,
    jgbBaseYield: state.balanceSheet.jgbBaseYield,
    foreignBondTrillion,
    foreignBondPolicy,
    cumulativeRemittanceTrillion: cumulativeRemittance,
  };

  if (cpi >= 1.2 && cpi <= 2.6 && realGdp >= 0.8 && realWage >= 0) {
    competitivenessScore += 0.65;
    globalCredibility = Math.min(100, globalCredibility + 1);
  } else {
    if (cpi > 3.5 || reer < 62) competitivenessScore -= 0.6;
    if (cpi < -0.3 || realGdp < 0) competitivenessScore -= 0.5;
    if (realWage < -1.0) competitivenessScore -= 0.35;
    if (usdJpy < 82) competitivenessScore -= 0.65;
  }

  competitivenessScore = round1(clamp(competitivenessScore, 15, 98));
  const worldRank = scoreToWorldRank(
    competitivenessScore,
    cfg.initialStats.competitivenessScore,
    state.initialWorldRank
  );

  const properMult = state.backgroundId === 'proper' ? 0.6 : 1.0;
  const priceCreedBonus = state.creedId === 'price_stability' ? 0.4 : 0;
  if (cpi >= 1.5 && cpi <= 2.8) {
    trust += (1.3 + priceCreedBonus) * properMult;
  } else if (cpi > 4.0 || cpi < -0.8) {
    trust -= 2.2;
  }
  if (realGdp >= 1.0) {
    trust += 0.6 * properMult;
  } else if (realGdp < -0.5) {
    trust -= 1.4;
  }
  if (nikkei > state.nikkei) {
    trust += 0.5 * properMult;
  }

  trust = Math.round(clamp(trust, 0, 100));
  govRelation = Math.round(clamp(govRelation, 0, 100));
  fxReserves = Math.round(clamp(fxReserves, 0, 150));

  const nextDeflationStreak = cpi < -1.5 ? state.deflationStreak + 1 : 0;
  const nextTurn = state.turn + 1;
  const dateLabel = formatTurnDate(state.scenarioId, state.turn);

  const lastDeltas = calcDeltas(state, {
    jpRate,
    jgb10y,
    usdJpy,
    nikkei,
    cpi,
    realGdp,
    trust,
    govRelation,
    worldRank,
  });

  const pressTelop = buildPressTelop(
    tone,
    rateDelta,
    lastDeltas.usdJpy,
    lastDeltas.nikkei,
    govRelation
  );

  const sentiment: 'positive' | 'negative' | 'neutral' =
    trust > state.trust && govRelation >= 30 && govRelation < 90
      ? 'positive'
      : trust < state.trust - 2 || nikkei < state.nikkei * 0.96 || govRelation <= 25
      ? 'negative'
      : 'neutral';

  const summaryParts = [
    `金利${rateDelta === 0 ? '据え置き' : (rateDelta > 0 ? '+' : '') + rateDelta.toFixed(2) + '%'}`,
    `会見:${tone === 'hawkish' ? '引き締め宣言' : tone === 'dovish' ? '緩和維持宣言' : tone === 'verbal' ? '為替けん制' : '慎重答弁'}`,
  ];
  if (usedCommandName) summaryParts.push(`切り札:${usedCommandName}`);

  const actualRateDiff = round2(jpRate - state.jpRate);
  const nextChronicle: ChronicleEntry[] = [...state.chronicle];
  if (actualRateDiff !== 0) {
    nextChronicle.push({
      turn: state.turn,
      dateLabel,
      tag: '政策転換',
      text: `政策金利を${jpRate.toFixed(2)}%へ${actualRateDiff > 0 ? '利上げ' : '利下げ'}（${actualRateDiff > 0 ? '+' : ''}${actualRateDiff.toFixed(2)}%）→ 1ドル${usdJpy}円`,
    });
  }
  if (usedCommandName) {
    nextChronicle.push({
      turn: state.turn,
      dateLabel,
      tag: '特別オペ',
      text: `切り札「${usedCommandName}」を発動（日経${nikkei.toLocaleString()}円 / 政府評価${govRelation}）`,
    });
  }

  const tempState: GameState = {
    ...state,
    turn: state.turn,
    jpRate,
    jgb10y,
    usRate,
    usdJpy,
    nikkei,
    cpi,
    realGdp,
    realWage,
    reer,
    trust,
    govRelation,
    fxReserves,
    specialParam,
    balanceSheet: nextBalanceSheet,
    competitivenessScore,
    worldRank,
    globalCredibility,
    peers: nextPeers,
    lastDeltas,
    pressTelop,
    chronicle: nextChronicle,
    commandCooldowns: nextCooldowns,
    deflationStreak: nextDeflationStreak,
    fxLagQueue: nextFxLagQueue,
    realRateLagQueue: nextRealRateLagQueue,
    history: [
      ...state.history,
      {
        turn: state.turn,
        label: dateLabel,
        jpRate,
        jgb10y,
        usdJpy,
        nikkei,
        cpi,
        realGdp,
        trust,
        govRelation,
        worldRank,
        globalCredibility,
      },
    ],
    headlines: [
      `【${dateLabel}】${pressTelop}`,
      ...state.headlines,
    ].slice(0, 12),
    mediaPosts: generateContextualMediaPosts(
      state.scenarioId,
      dateLabel,
      sentiment,
      state.turn,
      {
        rateDelta,
        govRelation,
        etfPolicy: effectiveEtfPolicy,
        usedCommandName,
        fxDelta: lastDeltas.usdJpy,
      }
    ),
    lastTurnSummary: summaryParts.join(' / '),
  };

  const gameOverMsg = checkGameOver(tempState);
  if (gameOverMsg) {
    return {
      ...tempState,
      chronicle: [
        ...tempState.chronicle,
        {
          turn: state.turn,
          dateLabel,
          tag: '危機・節目',
          text: gameOverMsg,
        },
      ],
      gameOverReason: gameOverMsg,
      isFinished: true,
    };
  }

  if (state.turn >= state.maxTurns) {
    return {
      ...tempState,
      chronicle: [
        ...tempState.chronicle,
        {
          turn: state.turn,
          dateLabel,
          tag: '危機・節目',
          text: `5年間（年8回・全40会合）の総裁任期を満了（競争力${state.initialWorldRank}位→${worldRank}位 / 政府評価${govRelation}）`,
        },
      ],
      isFinished: true,
    };
  }

  const advancedState: GameState = {
    ...tempState,
    turn: nextTurn,
  };

  const event = pickNextEvent(advancedState);
  if (event) {
    return {
      ...advancedState,
      activeEvent: event,
      triggeredEventIds: [...advancedState.triggeredEventIds, event.id],
    };
  }

  return advancedState;
}

/**
 * 1年（12ヶ月＝年8回会合分）スキップ実行。途中でイベント発生・退陣・満了があれば即座に停止。
 */
export function executeOneYearSkip(
  state: GameState,
  rateDelta: RateDelta,
  tone: PressTone,
  etfPolicy: EtfPolicy,
  foreignBondPolicy: ForeignBondPolicy
): { nextState: GameState; digest: SkipDigest } {
  const before = {
    dateLabel: formatTurnDate(state.scenarioId, state.turn),
    jpRate: state.jpRate,
    usdJpy: state.usdJpy,
    nikkei: state.nikkei,
    cpi: state.cpi,
    trust: state.trust,
    govRelation: state.govRelation,
  };

  let cur = state;
  let meetingsAdvanced = 0;
  let stoppedEarlyReason: SkipDigest['stoppedEarlyReason'] = 'completed';

  for (let i = 0; i < 8; i++) {
    if (cur.isFinished) {
      stoppedEarlyReason = 'finished';
      break;
    }
    const next = executePolicyTurn(
      cur,
      rateDelta,
      tone,
      null,
      etfPolicy,
      foreignBondPolicy
    );
    meetingsAdvanced++;
    cur = next;

    if (cur.isFinished) {
      stoppedEarlyReason = 'finished';
      break;
    }
    if (cur.activeEvent) {
      stoppedEarlyReason = 'event';
      break;
    }
  }

  const after = {
    dateLabel: formatTurnDate(cur.scenarioId, cur.turn),
    jpRate: cur.jpRate,
    usdJpy: cur.usdJpy,
    nikkei: cur.nikkei,
    cpi: cur.cpi,
    trust: cur.trust,
    govRelation: cur.govRelation,
  };

  return {
    nextState: cur,
    digest: {
      meetingsAdvanced,
      monthsApprox: Math.round(meetingsAdvanced * 1.5),
      stoppedEarlyReason,
      before,
      after,
    },
  };
}

function applyDelta(state: GameState, d: EffectDelta): GameState {
  const cfg = SCENARIOS[state.scenarioId];
  const shockMult = state.backgroundId === 'proper' ? 0.8 : 1.0;

  const jpRate = round2(clamp(state.jpRate + (d.jpRate ?? 0), -0.5, 9.0));
  const usRate = round2(clamp(state.usRate + (d.usRate ?? 0), 0, 12.0));
  const usdJpy = round1(clamp(state.usdJpy + (d.usdJpy ?? 0) * 1.25, 50, 260));
  const nikkei = Math.round(
    state.nikkei *
      (1 +
        ((d.nikkeiPct ?? 0) *
          1.2 *
          (d.nikkeiPct && d.nikkeiPct < 0 ? shockMult : 1)) /
          100)
  );
  const cpi = round2(state.cpi + (d.cpi ?? 0) * 1.15);
  const inferredGdpDelta =
    d.realGdp ??
    round1((d.nikkeiPct ?? 0) * 0.06 - Math.max(0, (d.cpi ?? 0) * 0.25));
  const realGdp = round1(clamp(state.realGdp + inferredGdpDelta, -5.0, 6.5));

  const trust = Math.round(clamp(state.trust + (d.trust ?? 0), 0, 100));
  const govRelation = Math.round(
    clamp(state.govRelation + (d.govRelation ?? 0), 0, 100)
  );
  const fxReserves = Math.round(
    clamp(state.fxReserves + (d.fxReserves ?? 0), 0, 150)
  );
  const specialParam = clamp(
    state.specialParam + (d.specialParam ?? 0),
    0,
    100
  );
  const globalCredibility = Math.round(
    clamp(state.globalCredibility + (d.globalCredibility ?? 0), 0, 100)
  );
  const competitivenessScore = round1(
    clamp(
      state.competitivenessScore + (d.competitivenessScore ?? 0),
      15,
      98
    )
  );
  const worldRank = scoreToWorldRank(
    competitivenessScore,
    cfg.initialStats.competitivenessScore,
    state.initialWorldRank
  );

  const jgb10y = computeJgb10y(
    state.scenarioId,
    jpRate,
    cpi,
    specialParam,
    globalCredibility
  );

  const bs = state.balanceSheet;
  const etfMarket =
    bs.etfBookTrillion > 0
      ? round1(bs.etfBookTrillion * (nikkei / bs.etfBaseNikkei))
      : 0;
  const etfUnrealized = round1(etfMarket - bs.etfBookTrillion);
  const jgbUnrealized = round1(
    -bs.jgbBookTrillion * 0.068 * (jgb10y - bs.jgbBaseYield)
  );

  const nextBalanceSheet: BojBalanceSheet = {
    ...bs,
    etfMarketTrillion: etfMarket,
    etfUnrealizedTrillion: etfUnrealized,
    jgbUnrealizedTrillion: jgbUnrealized,
    etfPolicy: d.etfPolicyOverride ?? bs.etfPolicy,
  };

  const lastDeltas = calcDeltas(state, {
    jpRate,
    jgb10y,
    usdJpy,
    nikkei,
    cpi,
    realGdp,
    trust,
    govRelation,
    worldRank,
  });

  return {
    ...state,
    jpRate,
    jgb10y,
    usRate,
    usdJpy,
    nikkei,
    cpi,
    realGdp,
    trust,
    govRelation,
    fxReserves,
    specialParam,
    balanceSheet: nextBalanceSheet,
    competitivenessScore,
    worldRank,
    globalCredibility,
    lastDeltas,
  };
}

export function applyEventChoice(
  state: GameState,
  choiceIndex: 0 | 1
): GameState {
  if (!state.activeEvent) return state;
  const ev = state.activeEvent;
  const choice = ev.choices[choiceIndex];
  const updated = applyDelta(state, choice.effects);
  const dateLabel = formatTurnDate(updated.scenarioId, updated.turn);

  const nextChronicle = [...updated.chronicle];
  if (
    ev.category === 'scenario' ||
    Math.abs(choice.effects.nikkeiPct ?? 0) >= 3 ||
    ev.id.startsWith('common_etf_') ||
    ev.id.startsWith('common_jgb_')
  ) {
    nextChronicle.push({
      turn: updated.turn,
      dateLabel,
      tag: '歴史決断',
      text: `「${ev.title}」→ ${choice.resultHeadline}`,
    });
  }

  const nextState: GameState = {
    ...updated,
    pressTelop: `速報：${choice.resultHeadline}`,
    chronicle: nextChronicle,
    activeEvent: null,
    headlines: [
      `【速報】${choice.resultHeadline}`,
      ...updated.headlines,
    ].slice(0, 12),
    mediaPosts: [
      {
        id: `ev_${updated.turn}`,
        author: '世間・マーケットの即反応',
        content: choice.reactionText,
        sentiment: ((choice.effects.trust ?? 0) >= 0
          ? 'positive'
          : 'negative') as 'positive' | 'negative',
        turnLabel: dateLabel,
      },
      ...updated.mediaPosts,
    ].slice(0, 3),
    lastTurnSummary: choice.resultHeadline,
  };

  const gameOverMsg = checkGameOver(nextState);
  if (gameOverMsg) {
    return {
      ...nextState,
      chronicle: [
        ...nextState.chronicle,
        {
          turn: updated.turn,
          dateLabel,
          tag: '危機・節目',
          text: gameOverMsg,
        },
      ],
      gameOverReason: gameOverMsg,
      isFinished: true,
    };
  }

  return nextState;
}

export function saveAutosave(state: GameState | null): void {
  try {
    if (!state || state.isFinished) {
      localStorage.removeItem(AUTOSAVE_KEY);
      return;
    }
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function loadAutosave(): GameState | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (
      !parsed ||
      parsed.isFinished ||
      !parsed.scenarioId ||
      !parsed.balanceSheet ||
      !parsed.peers ||
      typeof parsed.govRelation !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearAutosave(): void {
  try {
    localStorage.removeItem(AUTOSAVE_KEY);
  } catch {
    // ignore
  }
}
