import { MediaStyle } from '../types/game';

export interface TitleDefinition {
  id: string;
  name: string;
  desc: string;
}

export const TITLES_20: Record<string, TitleDefinition> = {
  // S-rank era specials
  s_2026: { id: 's_2026', name: '令和の黄金期を築いた舵取り', desc: 'インフレ2%定着と130〜145円の安定為替、株高を同時に達成。' },
  s_1989: { id: 's_1989', name: '失われた30年を回避した伝説の総裁', desc: 'バブルを軟着陸させ、株価3万円台と金融システムを守り抜いた。' },
  s_2008: { id: 's_2008', name: '超円高地獄を制した危機管理の神', desc: 'リーマン危機の円高津波を押し返し、デフレ脱却の軌道に乗せた。' },
  s_2013: { id: 's_2013', name: '異次元緩和と出口を制した2%の魔術師', desc: 'デフレを打破し、副作用を抑えながら正常化（出口戦略）まで完遂。' },
  // A-rank
  a_maestro: { id: 'a_maestro', name: 'マーケットとの対話の達人', desc: '市場の期待を巧みに操り、大きな混乱なく任期を全うした。' },
  a_guardian: { id: 'a_guardian', name: '鉄壁の独立中央銀行マン', desc: '官邸と適切な距離感を保ちつつ、国際信認と市場の安定を守り抜いた。' },
  a_dove_hawk: { id: 'a_dove_hawk', name: '剛柔併せ持つ金利の魔術師', desc: 'タカ派とハト派を自在に使い分け、実体経済を守り抜いた。' },
  a_fx_master: { id: 'a_fx_master', name: '為替相場を鎮めた静かなる巨人', desc: '適切な介入と金利操作で、円相場の安定をもたらした。' },
  // B-rank
  b_survivor: { id: 'b_survivor', name: '嵐を耐え抜いた実務家', desc: '数々の経済ショックを受け止め、満身創痍で5年間を完走した。' },
  b_realist: { id: 'b_realist', name: '痛みを引き受けた現実主義者', desc: '世論の批判を受けながらも、破綻だけは回避して次代へ繋いだ。' },
  b_tightrope: { id: 'b_tightrope', name: '綱渡りの政策決定者', desc: '何度も危険ラインに迫りながら、ギリギリで踏みとどまった。' },
  // C-rank
  c_procrastinator: { id: 'c_procrastinator', name: '課題先送りの調整型総裁', desc: '目先の危機はやり過ごしたが、構造的な歪みを残して退任した。' },
  c_battered: { id: 'c_battered', name: '世論に翻弄された悲劇の総裁', desc: '政治とメディアの板挟みに遭い、不本意な妥協を重ねた。' },
  // F-rank (Game Over)
  f_hyperinflation: { id: 'f_hyperinflation', name: '悪性インフレの引き金', desc: '物価と円安を制御できず、国民生活を直撃するインフレ崩壊を招いた。' },
  f_yen_surge: { id: 'f_yen_surge', name: '産業空洞化を招いた超円高の戦犯', desc: '1ドル70円割れの超円高を止められず、輸出企業が国内から消えた。' },
  f_deflation: { id: 'f_deflation', name: 'デフレ逆戻りの氷河期総裁', desc: '過度な引き締めまたは緩和不足で、日本経済を再び凍りつかせた。' },
  f_market_crash: { id: 'f_market_crash', name: '令和のブラックマンデー', desc: '市場との対話に失敗し、株価大暴落パニックの責任を取り辞任。' },
  f_no_trust: { id: 'f_no_trust', name: '世論と官邸に見放された総裁', desc: '信任がゼロに到達し、事実上の更迭という形で日銀を去った。' },
  f_bank_run: { id: 'f_bank_run', name: '官邸と全面対決した悲劇の総裁', desc: '政府との関係性がゼロに到達し、官邸との対立激化で事実上の更迭となった。' },
  f_bubble_burst: { id: 'f_bubble_burst', name: 'バブル崩壊・平成大恐慌の引き金', desc: '極端な引き締めまたは放置により、株価大暴落か政権との決裂を招いた。' },
};

export interface MediaTemplatePool {
  positive: { author: string; handle?: string; text: string }[];
  negative: { author: string; handle?: string; text: string }[];
  neutral: { author: string; handle?: string; text: string }[];
}

export const MEDIA_TEMPLATES: Record<MediaStyle, MediaTemplatePool> = {
  x_trend: {
    positive: [
      { author: '経済ニュース速報', handle: '@econ_flash_jp', text: '日銀会合を受け円安一服。市場は「絶妙なバランス感覚」と評価し、銀行株・内需株に買い戻し。 #日銀会合' },
      { author: '新NISA民のぼやき', handle: '@nisa_tsumitate', text: '今日の総裁会見めっちゃ分かりやすかった。オルカンも日経も落ち着いてて安心感あるわ。' },
    ],
    negative: [
      { author: 'トレンド速報', handle: '@trend_buzz_jp', text: '【トレンド1位】#変動金利終了 が急上昇。「これ以上利上げされたら住宅ローン破綻する」「生活費がきつい」と悲鳴相次ぐ。' },
      { author: 'FX戦士くるみ', handle: '@fx_kurumi_2026', text: '日銀総裁の会見でドル円が乱高下！これ完全に市場と対話できてないやつ…ロスカット祭り始まった😭' },
    ],
    neutral: [
      { author: 'マーケット実況', handle: '@mkt_live24', text: '日銀金融政策決定会合の結果公表。ドル円は160円台前半で方向感を探る展開。次の注目は総裁会見のトーン。' },
      { author: '都内会社員', handle: '@tokyo_worker', text: 'スーパーの卵と電気代がまた上がった気がする。日銀の利上げっていつ生活に効いてくるんだろう。' },
    ],
  },
  newspaper_tv: {
    positive: [
      { author: '【朝刊一面】日本経済新聞風', text: '「日銀、節度ある舵取りに市場から安堵の声」——過熱する資産市場の冷却と景気配慮の両立に評価が集まる。' },
      { author: '街頭インタビュー（新橋・会社員）', text: '「やっと普通のサラリーマンでもマイホームが買える時代に戻るなら、多少の金利上昇は歓迎ですよ」' },
    ],
    negative: [
      { author: '【号外】大衆週刊誌スクープ', text: '「都心の地価狂乱！庶民は一生家が買えないのか！」日銀の煮え切らない対応に、世論の批判が沸騰している。' },
      { author: '街頭インタビュー（不動産業・社長）', text: '「これ以上締め上げられたら資金繰りが持たん！日銀は景気を殺す気か！」' },
    ],
    neutral: [
      { author: 'テレビ経済番組・解説', text: '「公定歩合の行方に財界も固唾をのんでいます。過熱と失速の狭間で難しい判断が続きます」' },
      { author: '夕刊コラム「余録」風', text: '銀座のネオンは今夜も明るい。しかし兜町の証券マンたちの表情には、わずかな緊張が走っていた。' },
    ],
  },
  bbs_2ch: {
    positive: [
      { author: '142 名前：山師さん＠トレード中', text: '日銀スワップ＆介入キタ━━━━(ﾟ∀ﾟ)━━━━!! 円高止まったぞ！輸出株全力買いだ！！' },
      { author: '289 名前：名無しさん＠お金いっぱい。', text: '今日の総裁はやる気あるな。ようやくFRBの緩和攻勢に対抗する姿勢を見せてくれたわ。' },
    ],
    negative: [
      { author: '511 名前：山師さん＠トレード中', text: '【悲報】日銀無策で円高加速ｗｗｗ 輸出企業全滅で日経平均オワタ＼(^o^)／' },
      { author: '774 名前：派遣切り寸前', text: 'もう工場全部海外行っちまうよ…日銀は何やってんだよ。スーパーの値下げ競争も限界だわ。' },
    ],
    neutral: [
      { author: '88 名前：名無しさん＠経済板', text: '今月の決定会合スレ。どうせ様子見だろと思いつつ為替チャートから目が離せない件。' },
      { author: '301 名前：FX初心者', text: 'FRBが利下げしまくるせいでドル円が下がり続けてる。日銀だけで止められるのかこれ？' },
    ],
  },
  twitter_news: {
    positive: [
      { author: '経済メディアTL', handle: '@nikkei_flash', text: '日銀の緩和姿勢が鮮明に。日経平均は大幅続伸し、円安進行で輸出関連企業の業績期待が急拡大。' },
      { author: '個人投資家アカウント', handle: '@kabu_abe_2013', text: 'すごい、本当に相場が変わった！デフレマインドが吹き飛ぶ音がする。日本の夜明けだ！' },
    ],
    negative: [
      { author: '国債市場アナリスト', handle: '@jgb_watcher', text: '日銀の買入ペースに市場機能が悲鳴。「官製相場」の副作用がじわじわと表面化しつつある。' },
      { author: '銀行員の本音', handle: '@megabank_insider', text: 'これ以上金利が潰されたら地方銀行の収益モデルが崩壊する。出口はどう描いているのか。' },
    ],
    neutral: [
      { author: '金融政策ウォッチャー', handle: '@boj_watch', text: '本日の決定会合は市場予想通りの着地。物価2%目標に向けた道半ば、次の追加策のタイミングが焦点。' },
      { author: '日用品モニター', handle: '@price_check_jp', text: '少しずつ値上げが増えてきたけど、お給料が追いつかないと実感はまだ湧かないかな。' },
    ],
  },
};
