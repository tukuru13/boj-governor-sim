import { GameState } from '../types/game';

export type AdCategory =
  | 'securities_nisa' // A8: 証券口座・新NISA・投資アプリ（高単価 8,000〜20,000円/件）
  | 'credit_card'     // A8: クレジットカード・クレカ積立（高単価＆発行のみ承認で成約率最強 5,000〜15,000円/件）
  | 'fx_macro'        // A8: 少額FX・為替口座（超高単価 10,000〜30,000円/件）
  | 'mortgage';       // A8: 住宅ローン比較・借り換え診断（高単価 3,000〜10,000円/件）

export interface MicroAdItem {
  id: string;
  category: AdCategory;
  /** 文脈に合わせた控えめな見出し（※誇大表現やクリック誘導は入れない） */
  contextLabel: string;
  /**
   * 【A8かんたん貼り付け】
   * A8.net管理画面の「テキスト広告コード（<a href="...">...</a><img ...>）」を
   * そのまま丸ごとコピペするだけで、改変なしの承認文言・URL・1x1計測GIFを安全に自動抽出します。
   * （空文字の場合は下の approvedAnchorText / url が使われます）
   */
  rawA8Html?: string;
  /** 手動設定する場合の承認済みテキスト広告文言 */
  approvedAnchorText: string;
  /** 手動設定する場合のアフィリエイトURL */
  url: string;
  /** 手動設定する場合のA8 1x1インプレッション計測GIF URL */
  trackingPixelUrl?: string;
}

export interface ParsedAdPayload {
  anchorText: string;
  url: string;
  trackingPixelUrl: string;
}

/**
 * A8.netの公式テキスト広告HTMLスニペットから安全に href / 文言 / 1x1計測GIF を抽出するパーサー
 * dangerouslySetInnerHTML を使わないためセキュリティ上100%安全かつ、ASP規約の「文言無改変・計測タグ維持」を満たします。
 */
export function resolveAdPayload(item: MicroAdItem): ParsedAdPayload {
  if (item.rawA8Html && item.rawA8Html.trim().length > 0) {
    const raw = item.rawA8Html.trim();
    const anchorMatch = raw.match(
      /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i
    );
    const imgMatch = raw.match(/<img\s+[^>]*src=["']([^"']+)["'][^>]*>/i);

    if (anchorMatch) {
      const extractedUrl = anchorMatch[1];
      const extractedText = anchorMatch[2].replace(/<[^>]+>/g, '').trim();
      return {
        url: extractedUrl || item.url,
        anchorText: extractedText || item.approvedAnchorText,
        trackingPixelUrl: imgMatch?.[1] ?? item.trackingPixelUrl ?? '',
      };
    }
  }

  return {
    url: item.url,
    anchorText: item.approvedAnchorText,
    trackingPixelUrl: item.trackingPixelUrl ?? '',
  };
}

export const ADS_CONFIG = {
  /** 広告枠全体の表示スイッチ（false で全非表示） */
  enabled: true,

  /** URL末尾 ?adPreview=1 で全A8カテゴリの見え方をその場で切替テストできるモード */
  allowQueryPreview: true,

  /**
   * 【常設サブ回遊枠】余白ランキング（Amazon・楽天連携済みサイト）への極小1行ブリッジ枠
   * 高単価A8案件の対象外ユーザー（すでに証券口座・クレカを持っている層）を取りこぼさず、
   * Amazon・楽天の経済書籍やインフレ対策アイテムへ自然に回遊させます。
   */
  yohakuRanking: {
    enabled: true,
    label: '関連ランキング',
    anchorText: '日銀・金利・インフレ対策がわかる厳選本＆アイテム（余白ランキング｜Amazon・楽天）',
    // ★ ご自身の「余白ランキング」URL（または経済・書籍カテゴリURL）に差し替えてください
    url: 'https://note.com/',
  },

  /**
   * 【主力・高単価A8枠】プレイ内容に応じて最も成約しやすい1枠を自動選択
   * A8提携後、rawA8Html にA8のテキスト広告タグを丸ごと貼り付けるだけで本番稼働します。
   */
  items: [
    {
      id: 'ad_a8_securities',
      category: 'securities_nisa',
      contextLabel: '新NISA・インフレ資産防衛',
      rawA8Html: '', // ← 例: '<a href="https://px.a8.net/svt/ejp?a8mat=...">松井証券の新NISA（手数料無料）</a><img src="https://www11.a8.net/0.gif?a8mat=..." ...>'
      approvedAnchorText: 'インフレ・円安時代に備える新NISA・ネット証券口座（無料開設）を見る',
      url: 'https://note.com/',
    },
    {
      id: 'ad_a8_credit_card',
      category: 'credit_card',
      contextLabel: '物価高対策・クレカ積立',
      rawA8Html: '', // ← A8の年会費無料クレジットカード（三井住友カードNL / エポス / JCB W等）のテキスト広告タグを貼るだけ
      approvedAnchorText: '物価高の家計防衛＆新NISAクレカ積立でポイントが貯まる年会費永年無料カード',
      url: 'https://note.com/',
    },
    {
      id: 'ad_a8_fx',
      category: 'fx_macro',
      contextLabel: '為替マーケット・ドル円対策',
      rawA8Html: '', // ← A8の少額FX（松井証券FX 100円〜 / DMM FX / みんなのFX等）のテキスト広告タグを貼るだけ
      approvedAnchorText: '政策金利発表時のドル円チャート＆少額から始める外貨・FX口座を確認する',
      url: 'https://note.com/',
    },
    {
      id: 'ad_a8_mortgage',
      category: 'mortgage',
      contextLabel: '金利上昇局面の家計見直し',
      rawA8Html: '', // ← A8の住宅ローン比較・借り換え診断案件のテキスト広告タグ（なければクレカ枠と同じでもOK）
      approvedAnchorText: '利上げ局面で差がつく住宅ローン金利比較・借り換え無料シミュレーション',
      url: 'https://note.com/',
    },
  ] as MicroAdItem[],
};

/**
 * プレイヤーの直前のプレイ展開に合わせて、A8の超高単価4枠から最も刺さる1枠を自動選択
 */
export function selectContextualAd(state?: GameState | null): MicroAdItem {
  const items = ADS_CONFIG.items;
  const byCat = (cat: AdCategory) =>
    items.find((i) => i.category === cat) ?? items[0];

  if (!state) {
    // タイトル画面：誰でも申し込みやすく発行のみで成果確定しやすい「クレカ積立・証券口座」
    return byCat('securities_nisa');
  }

  // 1) 為替が大きく動いた（円安166円以上・超円高85円以下・2008リーマン編・為替退陣） → FX・外貨口座
  if (
    state.scenarioId === '2008' ||
    state.usdJpy >= 166 ||
    state.usdJpy <= 85 ||
    state.gameOverReason?.includes('円')
  ) {
    return byCat('fx_macro');
  }

  // 2) 高金利（1.75%以上）または1989バブル編 → 住宅ローン比較（または固定費見直し）
  if (state.jpRate >= 1.75 || state.scenarioId === '1989') {
    return byCat('mortgage');
  }

  // 3) 物価高（CPI 2.5%以上）やインフレ体感後 → 「物価高対策×ポイント還元＆クレカ積立」で成約率No.1のクレジットカード枠！
  if (state.cpi >= 2.5) {
    return byCat('credit_card');
  }

  // 4) デフレ脱却・2013異次元緩和編・安定完走時 → 「貯蓄から投資へ」新NISA・証券口座枠！
  return byCat('securities_nisa');
}
