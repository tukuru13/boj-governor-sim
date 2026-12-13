import { SCENARIOS } from '../data/scenarios';
import { TITLES_20 } from '../data/titles';
import {
  CollectionProgress,
  EvaluationResult,
  GameState,
  Rank,
} from '../types/game';

const STORAGE_KEY = 'boj_governor_sim_collection_v1';
const TITLES_STORAGE_KEY = 'boj_governor_sim_titles_v1';

const RANK_ORDER: Record<Rank, number> = {
  S: 5,
  A: 4,
  B: 3,
  C: 2,
  F: 1,
};

function buildGrowthDiagnosis(state: GameState): string {
  const avgRealGdp =
    state.history.reduce((acc, h) => acc + h.realGdp, 0) /
    Math.max(1, state.history.length);
  const finalGdp = state.realGdp;
  const finalCpi = state.cpi;

  if (finalCpi > 4.0) {
    return `悪性インフレ主導の歪み（最終物価 +${finalCpi.toFixed(1)}% / 実質GDP ${finalGdp >= 0 ? '+' : ''}${finalGdp.toFixed(1)}%）：急激な物価高と円安が家計の実質購買力を破壊した。`;
  }
  if (finalGdp < 0 && finalCpi >= 2.8) {
    return `スタグフレーション転落（最終実質GDP ${finalGdp.toFixed(1)}% / 物価 +${finalCpi.toFixed(1)}%）：物価だけが上がり景気が縮小する最も苦しい局面に陥った。`;
  }
  if (finalCpi > 2.8) {
    return `インフレ主導の成長（最終物価 +${finalCpi.toFixed(1)}% / 実質GDP ${finalGdp >= 0 ? '+' : ''}${finalGdp.toFixed(1)}%）：成長はプラスを維持したが、生活コスト上昇が目立った。`;
  }
  if (state.gameOverReason) {
    return `危機対応途上での退陣（最終実質GDP ${finalGdp >= 0 ? '+' : ''}${finalGdp.toFixed(1)}% / 期中平均 ${avgRealGdp >= 0 ? '+' : ''}${avgRealGdp.toFixed(1)}%）：安定軌道に乗せる前に政権・市場の限界を迎えた。`;
  }
  if (finalGdp >= 1.2 && finalCpi >= 1.0 && finalCpi <= 2.8) {
    return `実質成長主導の好循環（最終実質GDP +${finalGdp.toFixed(1)}% / 期中平均 ${avgRealGdp >= 0 ? '+' : ''}${avgRealGdp.toFixed(1)}%）：物価安定と実質賃金アップを両立した理想的な成長を実現。`;
  }
  if (finalCpi < 0) {
    return `デフレ圧力残存（最終実質GDP ${finalGdp >= 0 ? '+' : ''}${finalGdp.toFixed(1)}% / 物価 ${finalCpi.toFixed(1)}%）：物価下落マインドの完全払拭には至らなかった。`;
  }
  if (finalGdp < 0) {
    return `実質マイナス成長（最終実質GDP ${finalGdp.toFixed(1)}% / 物価 ${finalCpi >= 0 ? '+' : ''}${finalCpi.toFixed(1)}%）：物価は抑えたものの、引き締めや外需悪化で景気が冷え込んだ。`;
  }
  return `緩やかな軟着陸（最終実質GDP +${finalGdp.toFixed(1)}% / 期中平均 ${avgRealGdp >= 0 ? '+' : ''}${avgRealGdp.toFixed(1)}%）：大崩れを防ぎ、景気と物価のバランスを保った。`;
}

function buildCompetitivenessSummary(state: GameState): string {
  const rankDiff = state.initialWorldRank - state.worldRank;
  const diffStr =
    rankDiff > 0
      ? `+${rankDiff}ランク改善！`
      : rankDiff < 0
      ? `${rankDiff}ランク後退`
      : '順位維持';
  return `世界${state.initialWorldRank}位 → ${state.worldRank}位（${diffStr}）｜ 国際信認度 ${state.globalCredibility}/100 ｜ 購買力 ${state.reer.toFixed(1)}`;
}

function buildBalanceSheetSummary(state: GameState): string {
  const bs = state.balanceSheet;
  const etfText =
    bs.etfBookTrillion > 0 || bs.etfUnrealizedTrillion !== 0
      ? `ETF元本${bs.etfBookTrillion.toFixed(1)}兆（含み${bs.etfUnrealizedTrillion >= 0 ? '+' : ''}${bs.etfUnrealizedTrillion.toFixed(1)}兆）`
      : 'ETF保有なし';
  const jgbText = `国債${bs.jgbBookTrillion.toFixed(0)}兆（評価${bs.jgbUnrealizedTrillion >= 0 ? '+' : ''}${bs.jgbUnrealizedTrillion.toFixed(1)}兆）`;
  const fbText = `海外国債${bs.foreignBondTrillion.toFixed(1)}兆`;
  return `${etfText} ｜ ${jgbText} ｜ ${fbText}`;
}

function buildExtraHeadline(state: GameState, rank: Rank): string {
  const months = Math.max(1, Math.round(state.turn * 1.5));
  const gov = `${state.governorName}総裁`;

  if (state.gameOverReason) {
    if (state.gameOverReason.includes('官邸更迭')) {
      return `【号外】${gov}、${months}ヶ月で電撃更迭 官邸と全面対決の末に`;
    }
    if (state.gameOverReason.includes('ハイパーインフレ') || state.gameOverReason.includes('悪性円安')) {
      return `【号外】悪性円安・物価暴走で${gov}引責辞任 1ドル${state.usdJpy}円の衝撃`;
    }
    if (state.gameOverReason.includes('70円')) {
      return `【号外】1ドル70円割れ・超円高ショック！${gov}、産業空洞化で退陣`;
    }
    if (state.gameOverReason.includes('市場パニック')) {
      return `【号外】東京市場大暴落！日経平均${Math.round(state.nikkei).toLocaleString()}円で${gov}緊急辞任`;
    }
    if (state.gameOverReason.includes('デフレ')) {
      return `【号外】デフレ氷河期へ逆戻り ${gov}、物価低迷の責任を取り退陣`;
    }
    return `【号外】世論支持ゼロ！${gov}、${months}ヶ月で無念の途中退陣`;
  }

  if (rank === 'S') {
    if (state.scenarioId === '1989') {
      return `【号外】バブル軟着陸の奇跡！${gov}、失われた30年を完全回避`;
    }
    if (state.scenarioId === '2008') {
      return `【号外】超円高地獄を突破！${gov}、リーマン危機から日本経済を救う`;
    }
    if (state.scenarioId === '2013') {
      return `【号外】異次元緩和と出口戦略を完遂！${gov}、歴史に残る2%定着`;
    }
    return `【号外】令和の黄金期到来！${gov}、物価安定と競争力${state.worldRank}位を実現`;
  }

  if (rank === 'A') {
    return `【号外】${gov}、5年任期を堂々満了 市場と世論を味方に難局を制す`;
  }
  return `【号外】${gov}、激動の5年を満身創痍で完走 次期総裁へバトン託す`;
}

export function evaluateGame(state: GameState): EvaluationResult {
  const cfg = SCENARIOS[state.scenarioId];
  const growthDiagnosis = buildGrowthDiagnosis(state);
  const competitivenessSummary = buildCompetitivenessSummary(state);
  const balanceSheetSummary = buildBalanceSheetSummary(state);

  if (state.gameOverReason) {
    let titleKey = 'f_no_trust';
    if (
      state.gameOverReason.includes('ハイパーインフレ') ||
      state.gameOverReason.includes('悪性円安')
    ) {
      titleKey = 'f_hyperinflation';
    } else if (state.gameOverReason.includes('70円')) {
      titleKey = 'f_yen_surge';
    } else if (state.gameOverReason.includes('デフレ')) {
      titleKey = 'f_deflation';
    } else if (state.gameOverReason.includes('市場パニック')) {
      titleKey =
        state.scenarioId === '1989' ? 'f_bubble_burst' : 'f_market_crash';
    } else if (state.gameOverReason.includes('官邸更迭')) {
      titleKey = 'f_bank_run';
    }

    const t = TITLES_20[titleKey];
    return {
      rank: 'F',
      titleId: t.id,
      titleName: t.name,
      titleDesc: t.desc,
      endingType: 'F_COLLAPSE',
      endingSummary: state.gameOverReason,
      extraHeadline: buildExtraHeadline(state, 'F'),
      historicalComparison: `史実：${cfg.historicalSummary} → あなた：第${state.turn}回会合で無念の途中退陣。`,
      growthDiagnosis,
      competitivenessSummary,
      balanceSheetSummary,
      score: Math.max(0, state.turn * 12),
    };
  }

  const nikkeiRatio = state.nikkei / cfg.initialStats.nikkei;
  const rankImprovement = state.initialWorldRank - state.worldRank;
  // 政府評価は60〜85の健全な協調域が高評価、90以上の言いなりは少し減点
  const govScoreBonus =
    state.govRelation >= 90 ? 110 : state.govRelation * 1.8;

  let score = 500;
  score += state.trust * 2;
  score += Math.round(govScoreBonus);
  score += Math.round((nikkeiRatio - 1) * 130);
  score += Math.round(state.realGdp * 22);
  score += rankImprovement * 4;
  score += Math.round((state.globalCredibility - 60) * 1.2);

  let isSRank = false;
  let sTitleKey = 's_2026';
  let histComp = '';

  if (state.scenarioId === '2026') {
    sTitleKey = 's_2026';
    isSRank =
      state.cpi >= 1.5 &&
      state.cpi <= 2.6 &&
      state.usdJpy >= 130 &&
      state.usdJpy <= 145 &&
      state.realGdp > 0 &&
      nikkeiRatio >= 0.95 &&
      state.govRelation >= 35 &&
      state.govRelation < 90;
    histComp = isSRank
      ? `史実：円安物価高と利上げの狭間で苦悶 → あなた：物価+${state.cpi.toFixed(1)}%・競争力${state.worldRank}位で「令和の黄金期」を実現！`
      : `史実：難局の舵取り → あなた：実質GDP${state.realGdp >= 0 ? '+' : ''}${state.realGdp.toFixed(1)}%・1ドル${state.usdJpy}円で5年間の任期を完走。`;
  } else if (state.scenarioId === '1989') {
    sTitleKey = 's_1989';
    isSRank =
      state.nikkei >= 30000 &&
      state.govRelation >= 35 &&
      state.realGdp >= 0.5 &&
      state.specialParam <= 65;
    const pct = Math.round((nikkeiRatio - 1) * 100);
    histComp = isSRank
      ? `史実：日経平均半減・国際競争力急落 → あなた：株価${pct >= 0 ? '+' : ''}${pct}%・世界${state.worldRank}位を維持してバブル軟着陸！`
      : `史実：日経平均半減＆長期停滞 → あなた：株価${pct >= 0 ? '+' : ''}${pct}%・政府評価${state.govRelation}で5年間を耐え抜いた。`;
  } else if (state.scenarioId === '2008') {
    sTitleKey = 's_2008';
    isSRank =
      state.usdJpy >= 95 &&
      state.cpi > 0 &&
      state.realGdp > 0 &&
      state.govRelation >= 35;
    histComp = isSRank
      ? `史実：1ドル75円の超円高＆空洞化 → あなた：1ドル${state.usdJpy}円・競争力${state.worldRank}位を維持し超円高地獄を制覇！`
      : `史実：1ドル75円台の超円高 → あなた：1ドル${state.usdJpy}円・政府評価${state.govRelation}で危機の連鎖を食い止めた。`;
  } else if (state.scenarioId === '2013') {
    sTitleKey = 's_2013';
    isSRank =
      state.cpi >= 1.5 &&
      state.cpi <= 3.0 &&
      state.realGdp >= 0.5 &&
      state.specialParam < 60 &&
      state.govRelation >= 35 &&
      state.govRelation < 90;
    histComp = isSRank
      ? `史実：巨大な副作用を次代へ先送り → あなた：物価+${state.cpi.toFixed(1)}%・国際信認${state.globalCredibility}で出口戦略まで完遂！`
      : `史実：デフレ脱却も副作用残存 → あなた：物価${state.cpi >= 0 ? '+' : ''}${state.cpi.toFixed(1)}%・副作用${state.specialParam}で5年間を走り切った。`;
  }

  if (isSRank) {
    const t = TITLES_20[sTitleKey];
    return {
      rank: 'S',
      titleId: t.id,
      titleName: t.name,
      titleDesc: t.desc,
      endingType: 'S_ALT_HISTORY',
      endingSummary: `歴史改変達成！${t.desc}`,
      extraHeadline: buildExtraHeadline(state, 'S'),
      historicalComparison: histComp,
      growthDiagnosis,
      competitivenessSummary,
      balanceSheetSummary,
      score: Math.max(900, score + 150),
    };
  }

  let rank: Rank = 'B';
  let titleKey = 'b_survivor';

  if (score >= 760 && state.trust >= 55 && state.govRelation >= 40) {
    rank = 'A';
    if (state.globalCredibility >= 75) titleKey = 'a_guardian';
    else if (Math.abs(state.usdJpy - cfg.initialStats.usdJpy) < 12)
      titleKey = 'a_fx_master';
    else if (state.realGdp >= 1.4) titleKey = 'a_dove_hawk';
    else titleKey = 'a_maestro';
  } else if (score >= 620 && state.trust >= 35) {
    rank = 'B';
    if (state.govRelation < 35 || state.trust < 40) titleKey = 'b_tightrope';
    else if (state.trust < 55) titleKey = 'b_realist';
    else titleKey = 'b_survivor';
  } else {
    rank = 'C';
    titleKey = state.trust < 35 ? 'c_battered' : 'c_procrastinator';
  }

  const t = TITLES_20[titleKey];
  return {
    rank,
    titleId: t.id,
    titleName: t.name,
    titleDesc: t.desc,
    endingType: 'BC_REALISTIC',
    endingSummary: `5年間の任期を満了。${t.desc}`,
    extraHeadline: buildExtraHeadline(state, rank),
    historicalComparison: histComp,
    growthDiagnosis,
    competitivenessSummary,
    balanceSheetSummary,
    score,
  };
}

export function loadCollectionProgress(): CollectionProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as CollectionProgress;
  } catch {
    return {};
  }
}

export function loadUnlockedTitles(): string[] {
  try {
    const raw = localStorage.getItem(TITLES_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveUnlockedTitle(titleId: string): string[] {
  const current = loadUnlockedTitles();
  if (current.includes(titleId)) return current;
  const next = [...current, titleId];
  try {
    localStorage.setItem(TITLES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function saveCollectionProgress(
  state: GameState,
  evaluation: EvaluationResult
): CollectionProgress {
  saveUnlockedTitle(evaluation.titleId);

  const current = loadCollectionProgress();
  const prev = current[state.scenarioId];
  const cleared = evaluation.rank !== 'F';

  const shouldUpdateRank =
    !prev || RANK_ORDER[evaluation.rank] > RANK_ORDER[prev.bestRank];

  const next: CollectionProgress = {
    ...current,
    [state.scenarioId]: {
      cleared: Boolean(prev?.cleared || cleared),
      bestRank: shouldUpdateRank ? evaluation.rank : prev!.bestRank,
      bestTitle: shouldUpdateRank ? evaluation.titleName : prev!.bestTitle,
      governorName: shouldUpdateRank ? state.governorName : prev!.governorName,
      updatedAt: new Date().toISOString(),
    },
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }

  return next;
}
