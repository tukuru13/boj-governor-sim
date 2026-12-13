export type ScenarioId = '2026' | '1989' | '2008' | '2013';

export type BackgroundId =
  | 'proper'
  | 'professor'
  | 'mof'
  | 'megabank'
  | 'influencer';

export type PolicyCreedId = 'price_stability' | 'growth_jobs' | 'market_fx';

export type MediaStyle =
  | 'x_trend'
  | 'newspaper_tv'
  | 'bbs_2ch'
  | 'twitter_news';

export type PressTone = 'hawkish' | 'neutral' | 'dovish' | 'verbal';

export type RateDelta = 0.5 | 0.25 | 0 | -0.25 | -0.5;

export type EtfPolicy =
  | 'buy_large'   // 大規模買入（+5,000億/月 = +0.5兆/月）
  | 'hold'        // 新規停止・保有維持
  | 'sell_slow'   // 緩やか売却（年3,300億・完了約112年ペース）
  | 'sell_accel'  // 加速売却（年8,600億・完了約43年ペース）
  | 'sell_hard';  // 強硬売却（年3兆円・完了約12年ペース）

export type ForeignBondPolicy =
  | 'foreign_buy'  // 海外国債を購入（外貨積増・円売り方向）
  | 'foreign_hold' // 保有維持（利子再投資）
  | 'foreign_sell'; // 海外国債を売却（円買い防衛原資・米金利微上昇）

export type Rank = 'S' | 'A' | 'B' | 'C' | 'F';

export interface EraCommand {
  id: string;
  name: string;
  shortName: string;
  description: string;
  cooldown: number;
  effectSummary: string;
}

export interface GovernorPreset {
  id: string;
  label: string;
  governorName: string;
  backgroundId: BackgroundId;
  creedId: PolicyCreedId;
  tagline: string;
}

export interface PeerCentralBank {
  id: 'US' | 'EU' | 'UK';
  name: string;
  bankName: string;
  policyRate: number;
  bond10y: number;
  cpi: number;
  realGdp: number;
}

export interface ScenarioConfig {
  id: ScenarioId;
  title: string;
  shortTitle: string;
  eraLabel: string;
  startYear: number;
  startMonth: number;
  isDefault?: boolean;
  difficulty: string;
  mission: string;
  initialStats: {
    jpRate: number;
    usRate: number;
    usdJpy: number;
    nikkei: number;
    cpi: number;
    realGdp: number;
    realWage: number; // 実質賃金前年比(%)
    reer: number; // 実質実効為替レート（購買力指数）
    trust: number;
    govRelation: number; // 政府との関係性（0〜100）
    fxReserves: number;
    specialParam?: number;
    // 日銀バランスシート＆外貨国債
    etfBookTrillion: number; // ETF簿価（兆円）
    etfInitialUnrealizedTrillion: number; // ETF初期含み益（兆円）
    defaultEtfPolicy: EtfPolicy;
    allowEtfBuyLarge: boolean;
    jgbBookTrillion: number; // 国内国債保有残高（兆円）
    jgbInitialUnrealizedTrillion: number; // 国債初期評価損益（兆円）
    foreignBondTrillion: number; // 海外国債（米国債等）保有残高（兆円）
    // 国際指標
    competitivenessScore: number; // 0〜100
    initialWorldRank: number; // 世界競争力順位（例：2026年は38位）
    globalCredibility: number; // 国際金融界からの日銀信認度（0〜100）
    peers: [PeerCentralBank, PeerCentralBank, PeerCentralBank];
  };
  recommendedPreset: GovernorPreset;
  specialParamLabel?: string;
  specialParamDesc?: string;
  mediaStyle: MediaStyle;
  mediaStyleLabel: string;
  commands: [EraCommand, EraCommand];
  historicalSummary: string;
}

export interface BackgroundConfig {
  id: BackgroundId;
  name: string;
  badge: string;
  pros: string;
  cons: string;
  description: string;
}

export interface CreedConfig {
  id: PolicyCreedId;
  name: string;
  summary: string;
}

export interface EffectDelta {
  jpRate?: number;
  usRate?: number;
  usdJpy?: number;
  nikkeiPct?: number;
  cpi?: number;
  realGdp?: number;
  trust?: number;
  govRelation?: number;
  fxReserves?: number;
  specialParam?: number;
  globalCredibility?: number;
  competitivenessScore?: number;
  etfPolicyOverride?: EtfPolicy;
}

export interface EventChoice {
  label: string;
  description: string;
  effects: EffectDelta;
  resultHeadline: string;
  reactionText: string;
}

export interface GameEvent {
  id: string;
  scenarioId?: ScenarioId;
  title: string;
  category: 'scenario' | 'overseas' | 'domestic' | 'politics';
  fixedTurn?: number;
  minTurn?: number;
  maxTurn?: number;
  condition?: (state: GameState) => boolean;
  description: string;
  choices: [EventChoice, EventChoice];
}

export interface HistoryPoint {
  turn: number;
  label: string;
  jpRate: number;
  jgb10y: number;
  usdJpy: number;
  nikkei: number;
  cpi: number;
  realGdp: number;
  trust: number;
  govRelation: number;
  worldRank: number;
  globalCredibility: number;
}

export interface ChronicleEntry {
  turn: number;
  dateLabel: string;
  tag: '就任' | '政策転換' | '特別オペ' | '歴史決断' | '危機・節目';
  text: string;
}

export interface TurnDeltas {
  jpRate: number;
  jgb10y: number;
  usdJpy: number;
  nikkei: number;
  cpi: number;
  realGdp: number;
  trust: number;
  govRelation: number;
  worldRank: number; // 負の値（例: -2）は順位上昇（38位→36位）
}

export interface SkipDigest {
  meetingsAdvanced: number;
  monthsApprox: number;
  stoppedEarlyReason: 'event' | 'finished' | 'completed';
  before: {
    dateLabel: string;
    jpRate: number;
    usdJpy: number;
    nikkei: number;
    cpi: number;
    trust: number;
    govRelation: number;
  };
  after: {
    dateLabel: string;
    jpRate: number;
    usdJpy: number;
    nikkei: number;
    cpi: number;
    trust: number;
    govRelation: number;
  };
}

export interface MediaPost {
  id: string;
  author: string;
  handle?: string;
  content: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  turnLabel: string;
}

export interface BojBalanceSheet {
  etfBookTrillion: number; // 簿価
  etfMarketTrillion: number; // 時価
  etfUnrealizedTrillion: number; // 含み益/損
  etfBaseNikkei: number; // 簿価基準の日経平均
  etfPolicy: EtfPolicy;
  jgbBookTrillion: number; // 保有国債残高
  jgbUnrealizedTrillion: number; // 国債含み損/益
  jgbBaseYield: number; // 基準利回り
  foreignBondTrillion: number; // 海外国債（米国債等）保有残高
  foreignBondPolicy: ForeignBondPolicy;
  cumulativeRemittanceTrillion: number; // 累計ETF売却益・国庫納付貢献（兆円）
}

export interface GameState {
  scenarioId: ScenarioId;
  backgroundId: BackgroundId;
  creedId: PolicyCreedId;
  governorName: string;
  turn: number;
  maxTurns: number;
  jpRate: number;
  jgb10y: number;
  usRate: number;
  usdJpy: number;
  nikkei: number;
  cpi: number;
  realGdp: number;
  realWage: number;
  reer: number;
  trust: number;
  govRelation: number;
  fxReserves: number;
  specialParam: number;
  balanceSheet: BojBalanceSheet;
  competitivenessScore: number;
  initialWorldRank: number;
  worldRank: number;
  globalCredibility: number;
  peers: [PeerCentralBank, PeerCentralBank, PeerCentralBank];
  lastDeltas: TurnDeltas | null;
  pressTelop: string; // 会見テロップ1行演出
  chronicle: ChronicleEntry[];
  commandCooldowns: Record<string, number>;
  deflationStreak: number;
  fxLagQueue: number[];
  realRateLagQueue: number[];
  triggeredEventIds: string[];
  history: HistoryPoint[];
  headlines: string[];
  mediaPosts: MediaPost[];
  lastTurnSummary: string;
  activeEvent: GameEvent | null;
  gameOverReason: string | null;
  isFinished: boolean;
}

export interface EvaluationResult {
  rank: Rank;
  titleId: string;
  titleName: string;
  titleDesc: string;
  endingType: 'S_ALT_HISTORY' | 'BC_REALISTIC' | 'F_COLLAPSE';
  endingSummary: string;
  extraHeadline: string; // 号外・新聞1面見出し
  historicalComparison: string;
  growthDiagnosis: string;
  competitivenessSummary: string; // 例: 世界38位 → 24位（+14ランク改善！）
  balanceSheetSummary: string; // 例: ETF含み益 +81.2兆円 ｜ 国債含み損 -49.5兆円
  score: number;
}

export interface ScenarioProgress {
  cleared: boolean;
  bestRank: Rank;
  bestTitle: string;
  governorName: string;
  updatedAt: string;
}

export type CollectionProgress = Partial<Record<ScenarioId, ScenarioProgress>>;
