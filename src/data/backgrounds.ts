import {
  BackgroundConfig,
  BackgroundId,
  CreedConfig,
  PolicyCreedId,
} from '../types/game';

export const BACKGROUNDS: Record<BackgroundId, BackgroundConfig> = {
  proper: {
    id: 'proper',
    name: '🏛️ 日銀たたき上げの番人',
    badge: '独立性・ショック耐性',
    pros: '海外信認+8スタート ／ 暴落ショックを2割軽減',
    cons: '話が堅くて国民の支持が上がりにくい',
    description:
      'ずっと日銀で働いてきた生粋の中央銀行マン。相場パニックへの耐性と国際信認に強みを持つが、記者会見が堅苦しく庶民には伝わりにくい。',
  },
  professor: {
    id: 'professor',
    name: '📊 データ重視の経済学者',
    badge: '国際信認＆物価安定（初心者おすすめ）',
    pros: '初期の国際信認度 +15 ／ 物価予測のブレ幅を半減',
    cons: '政治家と噛み合わず官邸からの圧力イベントが増えやすい',
    description:
      '大学教授から総裁になった頭脳派。海外の経済界から圧倒的な信頼を集め、物価の見通しがブレにくい（※先読みナビは全タイプ標準搭載）。',
  },
  mof: {
    id: 'mof',
    name: '⚔️ 為替介入の剛腕エリート',
    badge: '円安ストッパー＆官邸パイプ',
    pros: '為替介入の威力1.25倍 ＆ 政府との関係性+10・外貨弾薬+20',
    cons: '「官邸寄りでは？」と最初から国民支持-10スタート',
    description:
      '財務省の元トップ。官邸との太いパイプと為替介入の突破力が武器だが、独立性を疑われやすい。',
  },
  megabank: {
    id: 'megabank',
    name: '🏦 現場を知るメガバンク出身',
    badge: '株高＆政財界パイプ',
    pros: '毎回の株価と政府評価が自然に安定しやすい',
    cons: '金利を上げると「銀行ばかり儲けてズルい！」と反発されやすい',
    description:
      '民間銀行の現場を知り尽くした実務派。政財界との調整力と株価維持に強いが、利上げ時の住宅ローン勢の反発が大きい。',
  },
  influencer: {
    id: 'influencer',
    name: '📱 SNS発信のカリスマ投資家',
    badge: '人気抜群＆大荒れ相場',
    pros: '最初から国民の支持+15スタート！',
    cons: '記者会見の一言で為替が1.5倍激しく乱高下する',
    description:
      'SNSで圧倒的人気を誇る異色の総裁。国民ウケは最高だが、会見での一言がバズりすぎてドル円がジェットコースターのように動くスリル満点タイプ。',
  },
};

export const BACKGROUND_ORDER: BackgroundId[] = [
  'professor',
  'proper',
  'mof',
  'megabank',
  'influencer',
];

export const POLICY_CREEDS: Record<PolicyCreedId, CreedConfig> = {
  price_stability: {
    id: 'price_stability',
    name: '🛒 スーパーの物価安定を最優先',
    summary: '物価が+2%前後に落ち着いていると国民の支持が上がりやすい',
  },
  growth_jobs: {
    id: 'growth_jobs',
    name: '💼 給料アップと景気を最優先',
    summary: '景気（実質GDP）と政府評価が落ち込みにくくなる',
  },
  market_fx: {
    id: 'market_fx',
    name: '💴 円の価値と株価の安定を最優先',
    summary: '会見での為替けん制が効きやすく、利上げ時の株安ショックを和らげる',
  },
};

export const CREED_ORDER: PolicyCreedId[] = [
  'price_stability',
  'growth_jobs',
  'market_fx',
];
