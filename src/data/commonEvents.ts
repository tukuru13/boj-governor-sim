import { GameEvent } from '../types/game';

export const COMMON_EVENTS: GameEvent[] = [
  // --- 海外（6本） ---
  {
    id: 'common_us_jobs',
    title: '米国雇用統計ショック',
    category: 'overseas',
    description:
      '米国の雇用統計が市場予想を大きく上回り（または下回り）、米長期金利が乱高下。東京市場のオープン前から為替相場が荒れている。',
    choices: [
      {
        label: '「米国の指標に一喜一憂しない」と冷静な姿勢を強調',
        description: '国内の物価と賃金のトレンドに集中する方針を示す。',
        effects: { usdJpy: 1.5, trust: 2, nikkeiPct: 0.5 },
        resultHeadline: '日銀、米雇用統計の波乱を受け静観姿勢。市場は徐々に落ち着きを取り戻す。',
        reactionText: '過度な動揺は抑えられたが、為替のボラティリティはやや残った。',
      },
      {
        label: '為替への影響を警戒し、臨時チェック（レートチェック）をほのめかす',
        description: '投機的な円売り・円買いの動きを牽制する。',
        effects: { usdJpy: -2.0, trust: 3, nikkeiPct: -0.8 },
        resultHeadline: '日銀関係者のレートチェック観測が浮上し、為替の急変にブレーキ。',
        reactionText: '短期筋が警戒してポジションを縮小した。',
      },
    ],
  },
  {
    id: 'common_oil_spike',
    title: '中東情勢緊迫による原油急騰',
    category: 'overseas',
    description:
      '中東での地政学リスクが高まり、WTI原油先物が急騰！ガソリン価格や電気代の上昇が避けられない状況となった。',
    choices: [
      {
        label: 'インフレ期待の上振れを警戒し、引き締め寄りの見解を示す',
        description: '物価高が定着しないよう早期警戒モードに入る。',
        effects: { cpi: 0.3, jpRate: 0.25, nikkeiPct: -2.0, usdJpy: -1.5 },
        resultHeadline: '原油急騰を受け日銀がタカ派傾斜。インフレ抑制を優先する構え。',
        reactionText: '物価抑制には有効だが、企業業績への悪影響が懸念される。',
      },
      {
        label: '「交易条件の悪化による景気下押し」を重視し緩和を維持',
        description: 'コスト高で苦しむ国内企業を金利面でさらに締め上げない。',
        effects: { cpi: 0.5, nikkeiPct: 0.8, usdJpy: 1.2, trust: -2 },
        resultHeadline: '日銀は原油高をコストプッシュとみなし静観。ガソリン高に家計はため息。',
        reactionText: '景気への配慮は評価されたが、インフレ率の上昇が加速した。',
      },
    ],
  },
  {
    id: 'common_eu_anxiety',
    title: '欧州金融機関の経営不安説',
    category: 'overseas',
    description:
      '欧州の大手銀行で巨額のデリバティブ損失が噂され、世界的にリスクオフのムードが拡大している。',
    choices: [
      {
        label: '主要中銀と連携し、外貨流動性供給の万全を宣言',
        description: '国際金融市場の連鎖パニックを未然に防ぐ。',
        effects: { govRelation: 4, trust: 3, nikkeiPct: 1.0 },
        resultHeadline: '日銀が欧米中銀との協調体制を強調。邦銀への波及懸念が後退。',
        reactionText: '「対応が早い」と金融セクターに買い戻しが入った。',
      },
      {
        label: '「邦銀のエクスポージャーは限定的」とコメントし様子見',
        description: '無用な危機感を煽らないよう淡々と事実を述べる。',
        effects: { usdJpy: -2.5, nikkeiPct: -2.2, govRelation: -3 },
        resultHeadline: '欧州不安でリスク回避の円買い・株安が進行。様子見姿勢にやや不安の声。',
        reactionText: '安全資産としての円買いが輸出株の重石となった。',
      },
    ],
  },
  {
    id: 'common_jgb_short',
    title: '海外ファンドによる日本国債の空売り',
    category: 'overseas',
    description:
      '「日本の財政と金融政策は持続不可能」と主張する海外ヘッジファンドが、日本国債先物に大規模な売り浴びせを仕掛けてきた。',
    choices: [
      {
        label: '臨時国債買入オペを実施し、長期金利の急騰を力尽くで抑える',
        description: '投機筋に屈しない姿勢を示し、金利安定を守る。',
        effects: { govRelation: 2, usdJpy: 1.8, specialParam: 5, trust: 2 },
        resultHeadline: '日銀が臨時国債買入オペを発動。海外ファンドの空売りを跳ね返す。',
        reactionText: '長期金利は落ち着いたが、市場介入への依存度がやや高まった。',
      },
      {
        label: '市場の価格発見機能に委ね、金利上昇をある程度容認',
        description: '国債市場の歪みを避けるため、無理な防衛はしない。',
        effects: { govRelation: -4, usdJpy: -2.0, nikkeiPct: -1.8, specialParam: -4 },
        resultHeadline: '長期金利が急上昇し株安に波及。一方で国債市場の流動性は回復。',
        reactionText: '銀行の保有国債評価損がやや気になり始めた。',
      },
    ],
  },
  {
    id: 'common_g7_statement',
    title: 'G7財務相・中央銀行総裁会議の協調声明',
    category: 'overseas',
    description:
      'G7会議が開催され、「為替の過度な変動は経済に悪影響を与える」との共同声明の調整が行われている。日本側の主張をどこまで通せるか。',
    choices: [
      {
        label: '「過度な変動」への警戒文言を盛り込むよう強く働きかける',
        description: '今後の為替介入への国際的お墨付きを確保する。',
        effects: { usdJpy: -1.5, trust: 4, fxReserves: 5 },
        resultHeadline: 'G7声明に日本の主張が反映！「過度な為替変動」を牽制し市場安定。',
        reactionText: '財務省との連携プレーが国際舞台でも機能した。',
      },
      {
        label: '「金融政策は国内目的のみ」との原則確認にとどめる',
        description: '他国からの「円安誘導」批判を避けるため低姿勢を保つ。',
        effects: { trust: -2, usdJpy: 1.5, nikkeiPct: 1.0 },
        resultHeadline: 'G7は無難な声明で閉幕。為替市場は再び金利差に注目する展開へ。',
        reactionText: '波風は立たなかったが、為替牽制の材料にはならなかった。',
      },
    ],
  },
  {
    id: 'common_us_trade_pressure',
    title: '米国からの通商・為替操作監視圧力',
    category: 'overseas',
    description:
      '米財務省の報告書や米議会から「日本の円安・金融緩和は不公正な輸出優遇ではないか」と牽制の声が上がった。',
    choices: [
      {
        label: '「金融政策は国内の物価安定のため」と堂々と反論',
        description: '為替操作の意図はないと国際社会に明確に説明する。',
        effects: { trust: 5, usdJpy: -1.0 },
        resultHeadline: '日銀総裁が米国の批判に堂々反論。国内世論からは支持の声。',
        reactionText: '毅然とした態度が好感された。',
      },
      {
        label: '米国に配慮し、円安を是正する方向へややタカ派姿勢を見せる',
        description: '日米関係の摩擦を避けるため、少しだけ引き締め色を出す。',
        effects: { usdJpy: -2.8, nikkeiPct: -1.5, trust: -3 },
        resultHeadline: '日銀が米国に配慮したとの観測から円高が進行。株価はやや軟調。',
        reactionText: '「外圧に弱い」と一部メディアから皮肉られた。',
      },
    ],
  },

  // --- 国内（7本） ---
  {
    id: 'common_shunto',
    title: '春闘の賃上げ回答集中日',
    category: 'domestic',
    description:
      '主要企業の労使交渉がヤマ場を迎えた。物価上昇に追いつく力強い賃上げが実現するかどうかが、今後の金融政策の最大のカギとなる。',
    choices: [
      {
        label: '「賃上げのモメンタムは力強い」と前向きに評価',
        description: '好循環の進展を認め、金融正常化（または脱デフレ）への自信を示す。',
        effects: { trust: 4, nikkeiPct: 2.0, cpi: 0.2 },
        resultHeadline: '日銀総裁、春闘の成果を高く評価。内需株を中心に買いが広がる。',
        reactionText: '「給料が上がるなら」と消費者の財布の紐が少し緩み始めた。',
      },
      {
        label: '「中小企業への波及はまだ道半ば」と慎重な見解',
        description: '過度な楽観を戒め、丁寧なデータ確認を続ける姿勢を示す。',
        effects: { trust: -1, nikkeiPct: -1.0, usdJpy: 1.5 },
        resultHeadline: '日銀が賃上げの広がりに慎重姿勢。早期の政策変更観測がやや後退。',
        reactionText: '堅実だが、少し保守的すぎるとの指摘もある。',
      },
    ],
  },
  {
    id: 'common_food_price_hike',
    title: '食品・日用品の値上げラッシュ報道',
    category: 'domestic',
    description:
      '今月も数千品目の食料品・日用品が値上げされ、ワイドショーが連日「家計防衛」を特集。実質賃金の低下に国民の不満が高まっている。',
    choices: [
      {
        label: '「家計の痛みは重く受け止める」と引き締め・円安是正を示唆',
        description: '物価高対策に本気で取り組む姿勢を国民に見せる。',
        effects: { trust: 5, usdJpy: -2.0, cpi: -0.2, nikkeiPct: -1.2 },
        resultHeadline: '日銀総裁が物価高への危機感を表明。円安一服に期待感。',
        reactionText: '生活者目線のコメントにSNSでも共感が広がった。',
      },
      {
        label: '「コスト転嫁が進むのは健全な経済の証」と説明',
        description: '経済学的な正論で、デフレからの脱却プロセスを解説する。',
        effects: { trust: -7, cpi: 0.2, nikkeiPct: 1.0 },
        resultHeadline: '「値上げを容認するのか！」と総裁の発言がSNSでプチ炎上。',
        reactionText: '経済専門家は頷いたが、一般国民の感情を逆撫でしてしまった。',
      },
    ],
  },
  {
    id: 'common_sme_bankruptcy',
    title: '中小企業の倒産件数増加ニュース',
    category: 'domestic',
    description:
      '人手不足と原材料高、さらに借入金利の上昇が重なり、地方の中小企業の倒産が前年比で急増しているとの調査結果が発表された。',
    choices: [
      {
        label: '中小企業向け資金繰り支援オペの延長・拡充を検討',
        description: '地方経済の屋台骨を支えるため、日銀としてできる支援を行う。',
        effects: { govRelation: 4, trust: 4, nikkeiPct: 1.0, cpi: 0.1 },
        resultHeadline: '日銀、中小企業の資金繰り支援に配慮姿勢。地方銀行株が底堅い動き。',
        reactionText: '地域の商工会から感謝のコメントが出された。',
      },
      {
        label: '「新陳代謝は避けられない」と金融政策の原則を優先',
        description: 'ゾンビ企業延命を避け、生産性の高い産業へのシフトを促す。',
        effects: { govRelation: -3, trust: -5, cpi: -0.1 },
        resultHeadline: '日銀が中小企業支援に消極的との報道。地方からの反発が強まる。',
        reactionText: '厳しい現実を突きつけた格好となった。',
      },
    ],
  },
  {
    id: 'common_mortgage_rate_fear',
    title: '住宅ローン金利上昇への警戒感拡大',
    category: 'domestic',
    description:
      '大手銀行が住宅ローンの固定・変動金利の見直しを発表。これから家を買おうとする現役世代に動揺が広がっている。',
    choices: [
      {
        label: '「金利のある世界への移行には丁寧な配慮が必要」と緩和的発言',
        description: '急激な金利上昇は望ましくないというメッセージを送る。',
        effects: { trust: 5, usdJpy: 1.8, nikkeiPct: 1.2 },
        resultHeadline: '日銀が急激な金利上昇を牽制。住宅市場の冷え込み懸念が和らぐ。',
        reactionText: 'マイホーム検討層からはホッとしたとの声が聞かれた。',
      },
      {
        label: '「金利上昇は預金者にもメリットがある」とバランス論を強調',
        description: '高齢者などの預金利息が増える側面をアピールする。',
        effects: { trust: -3, usdJpy: -1.0, govRelation: 2 },
        resultHeadline: '総裁の「預金者メリット」発言に、現役世代とシニア世代で賛否両論。',
        reactionText: '世代間の利害対立が浮き彫りになった。',
      },
    ],
  },
  {
    id: 'common_exporters_record_profit',
    title: '輸出大手・自動車メーカーの過去最高益発表',
    category: 'domestic',
    description:
      '円安効果も追い風となり、日本の主力輸出企業が過去最高益を更新！株価を押し上げる一方、「大企業ばかり儲かっている」との声も。',
    choices: [
      {
        label: '「最高益を国内の賃上げと設備投資に還元してほしい」と要請',
        description: '企業の内部留保が家計に回るよう、総裁自ら呼びかける。',
        effects: { trust: 5, nikkeiPct: 1.5, cpi: 0.2 },
        resultHeadline: '日銀総裁が大企業に賃上げ還元を呼びかけ。世論の好感度が上昇。',
        reactionText: '経済の好循環への期待感が株式市場でも好感された。',
      },
      {
        label: '「企業収益の拡大は金融政策の成果」と自賛',
        description: 'これまでの日銀の舵取りが正しかったことをアピールする。',
        effects: { trust: -3, nikkeiPct: 2.0 },
        resultHeadline: '総裁が企業業績を評価。株価は堅調も「庶民の実感とズレている」の声。',
        reactionText: '株式市場は喜んだが、一般家計の温度感とは少し差があった。',
      },
    ],
  },
  {
    id: 'common_regional_bank_slump',
    title: '地方銀行の決算悪化・有価証券評価損',
    category: 'domestic',
    description:
      '人口減少による貸出先不足と保有債券の評価損により、複数の地方銀行で業績予想の下方修正が相次いだ。',
    choices: [
      {
        label: '日銀考査を強化しつつ、当座預金付利などで収益環境に配慮',
        description: '金融システムの安定を第一に、地銀の体力を温存させる。',
        effects: { govRelation: 6, trust: 1, nikkeiPct: 0.5 },
        resultHeadline: '日銀が地銀の収益環境に配慮姿勢。金融システムへの懸念が和らぐ。',
        reactionText: '銀行業界の緊張感が少し緩んだ。',
      },
      {
        label: '「経営統合を含めた抜本的改革が必要」と厳しい注文',
        description: '甘えを許さず、地方金融の再編を促す。',
        effects: { govRelation: -4, trust: 2, nikkeiPct: -1.5 },
        resultHeadline: '日銀総裁が地銀再編に言及。一部地銀株が売られる展開に。',
        reactionText: '正論ではあるが、短期的な金融不安の種にもなりかねない。',
      },
    ],
  },
  {
    id: 'common_retail_panic_sell',
    title: '個人投資家のパニック売り連鎖',
    category: 'domestic',
    description:
      '信用取引の追証（おいしょう）やSNSの煽りにより、日本の個人投資家の間で狼狽売りが連鎖！日経平均が前場だけで大きく下落している。',
    choices: [
      {
        label: '「日本経済の基礎的条件は堅固」と市場の冷静な対応を呼びかけ',
        description: '口頭で市場の過度な悲観を打ち消す。',
        effects: { nikkeiPct: 2.5, trust: 3 },
        resultHeadline: '日銀総裁の安心メッセージが効き、後場にかけて日経平均が下げ幅縮小。',
        reactionText: 'パニック売りの連鎖が止まり、押し目買いが入り始めた。',
      },
      {
        label: '個別の株価動向にはコメントを差し控える',
        description: '「株価は市場が決めるもの」という原則を貫く。',
        effects: { nikkeiPct: -3.5, trust: -4, govRelation: -2 },
        resultHeadline: '日銀のノーコメントを受け売りが加速。個人投資家から怨嗟の声。',
        reactionText: '「何か一言くらい言ってくれ」とネット上が荒れた。',
      },
    ],
  },

  // --- 政界・メディア（7本） ---
  {
    id: 'common_pmo_delay_request',
    title: '首相官邸からの利上げ延期・緩和強化打診',
    category: 'politics',
    description:
      '官邸サイドから「内閣支持率維持のため、今は引き締めを控えて景気を良く見せてほしい」と非公式の圧力がかかった。',
    choices: [
      {
        label: '「金融政策の独立性は譲れない」と丁重かつ毅然と断る',
        description: '中長期的な経済の安定を優先する。',
        effects: { trust: 4, govRelation: 3, usdJpy: -1.2 },
        resultHeadline: '日銀が官邸の意向に距離を置き、中央銀行の独立性をアピール。',
        reactionText: '市場からは「信頼できる総裁」と評価された。',
      },
      {
        label: '政府の経済対策との「ポリシーミックス」として歩み寄る',
        description: '政権との協調路線を取り、政治的安定を優先する。',
        effects: { trust: -4, nikkeiPct: 2.0, usdJpy: 2.0, cpi: 0.2 },
        resultHeadline: '政府と日銀の蜜月アピール。株高には繋がったが独立性に疑問符も。',
        reactionText: '海外投資家は「政治主導の緩和」と見て円を売った。',
      },
    ],
  },
  {
    id: 'common_mistranslation',
    title: '会見の1フレーズが海外で誤訳され急変',
    category: 'politics',
    description:
      '定例会見での日本語の微妙なニュアンスが、海外通信社の速報で「急激な政策転換を示唆」と誤訳されて配信され、アルゴリズム取引が暴走した！',
    choices: [
      {
        label: '即座に日銀広報を通じて英語で公式の訂正・補足声明を出す',
        description: '誤解を放置せず、スピーディに火消しを行う。',
        effects: { usdJpy: 0, trust: 3, govRelation: 2 },
        resultHeadline: '日銀が異例のスピード訂正声明！アルゴリズムの暴走が即座に沈静化。',
        reactionText: '危機管理能力の高さが市場関係者から絶賛された。',
      },
      {
        label: '「発言の真意は議事要旨で伝わる」と静観する',
        description: 'いちいち市場の誤解に付き合わない姿勢を取る。',
        effects: { usdJpy: -3.5, nikkeiPct: -2.5, trust: -5 },
        resultHeadline: '誤訳が独り歩きし為替と株が乱高下！市場から「コミュニケーション不足」と批判。',
        reactionText: '「英語での発信力をもっと鍛えてくれ」と呆れられた。',
      },
    ],
  },
  {
    id: 'common_diet_grilling',
    title: '国会予算委員会での集中砲火',
    category: 'politics',
    description:
      '衆参の予算委員会に参考人招致され、与野党双方から「物価高の責任」「円安の責任」「金利上昇のリスク」について厳しい追及を受けている。',
    choices: [
      {
        label: '専門データと図表を駆使してロジカルに論破・説明する',
        description: '感情論に流されず、経済のメカニズムを丁寧に説く。',
        effects: { trust: 5, govRelation: 2 },
        resultHeadline: '日銀総裁の明快な国会答弁が話題に。「説得力がある」と支持回復。',
        reactionText: '切り抜き動画がSNSで拡散され、好意的なコメントが増えた。',
      },
      {
        label: '「今後の動向を注視する」と官僚的答弁でやり過ごす',
        description: '失言リスクをゼロにするため、無難なフレーズを繰り返す。',
        effects: { trust: -4 },
        resultHeadline: '「また注視するだけか」と国会答弁が空転。世論のフラストレーションが溜まる。',
        reactionText: 'テレビのニュース番組で「中身がない」と酷評された。',
      },
    ],
  },
  {
    id: 'common_weekly_scoop',
    title: '週刊誌の日銀幹部スクープ記事',
    category: 'politics',
    description:
      '週刊誌が「日銀内部で総裁派と反対派が激しく対立している」という内部リーク記事を掲載。市場に不協和音への懸念が広がっている。',
    choices: [
      {
        label: '「多様な議論こそ健全な合議制の証」と堂々と受け止める',
        description: '政策委員会の透明性と健全性をアピールするピンチをチャンスに変える。',
        effects: { trust: 4, nikkeiPct: 0.8 },
        resultHeadline: '日銀総裁、内部対立報道を「健全な議論」と一蹴。市場の動揺を鎮める。',
        reactionText: '器の大きさを感じさせる対応だった。',
      },
      {
        label: '情報管理の徹底を指示し、ノーコメントを貫く',
        description: 'メディアの煽りに乗らず、淡々と業務を遂行する。',
        effects: { trust: -3, usdJpy: -1.0 },
        resultHeadline: '日銀の沈黙に「本当に対立しているのでは」と憶測が飛び交う。',
        reactionText: '決定会合の票割れへの警戒感がやや高まった。',
      },
    ],
  },
  {
    id: 'common_hawk_member',
    title: '審議委員の勝手なタカ派発言',
    category: 'politics',
    description:
      '日銀の審議委員の一人が地方講演で「早期の大幅利上げも選択肢」と踏み込んだ発言を行い、事前の市場予想とズレが生じて円高・株安に振れた。',
    choices: [
      {
        label: '「あくまで一委員の個人的見解」と火消しに走る',
        description: '総裁としてのコンセンサスを優先し、市場の過度な織り込みを修正する。',
        effects: { usdJpy: 1.8, nikkeiPct: 1.2, trust: 2 },
        resultHeadline: '日銀総裁が委員の発言を火消し。市場の過度な利上げ織り込みが剥落。',
        reactionText: '「やっぱり総裁の言葉が基準だ」と市場は安心した。',
      },
      {
        label: '「議論の幅を示す良い機会」と容認する',
        description: '将来の政策変更に向けた地ならし（観測気球）として利用する。',
        effects: { usdJpy: -2.2, nikkeiPct: -1.8, cpi: -0.1 },
        resultHeadline: '日銀がタカ派地ならしに動いたとの見方が広がり、円高・株安へ。',
        reactionText: '次の会合への緊張感が一気に高まった。',
      },
    ],
  },
  {
    id: 'common_gov_stimulus',
    title: '政府の突発的大型給付・減税発表',
    category: 'politics',
    description:
      '政府が景気対策として数兆円規模の大型現金給付・減税を電撃決定！財政出動によるインフレ圧力と国債増発懸念が同時に押し寄せている。',
    choices: [
      {
        label: '「財政との相乗効果で景気が温まる」と歓迎しつつ様子見',
        description: 'デフレ圧力や景気下振れを和らげる効果に期待する。',
        effects: { cpi: 0.4, nikkeiPct: 2.5, usdJpy: 1.5, govRelation: -2 },
        resultHeadline: '政府の大型財政出動を日銀も歓迎。株高・インフレ期待が上昇。',
        reactionText: '財政と金融のアクセル同時踏みで、物価上昇圧力が増している。',
      },
      {
        label: '「財政規律とインフレ再燃に注意が必要」と牽制する',
        description: 'バラマキによる国債信認低下と過度なインフレを警戒する。',
        effects: { cpi: 0.1, trust: 3, govRelation: 3, usdJpy: -1.0 },
        resultHeadline: '日銀が政府のバラマキ策にやんわり釘を刺す。債券市場は安定。',
        reactionText: '中央銀行としての冷静なバランス感覚が評価された。',
      },
    ],
  },
  {
    id: 'common_mof_hotline',
    title: '財務省との極秘覆面介入ホットライン',
    category: 'politics',
    description:
      '深夜、財務官から極秘のホットラインが入った。「為替の投機筋が調子に乗っている。今すぐ連携して市場を驚かせるか、それとも引き金を引くのを待つか」。',
    choices: [
      {
        label: '財務省にGOサインを出し、日銀も資金供給で側面支援',
        description: '外貨準備を少し使ってでも、投機筋に痛手を負わせる。',
        effects: { usdJpy: -3.5, fxReserves: -10, trust: 4 },
        resultHeadline: '【覆面介入観測】為替相場が突如3円以上急反転！投機筋が青ざめる。',
        reactionText: '「日銀と財務省の本気度」がマーケットに強烈な印象を残した。',
      },
      {
        label: '「外貨準備は本当に危険な時のために温存すべき」と慎重論',
        description: '介入の弾薬を無駄遣いせず、金利政策での対応を優先する。',
        effects: { fxReserves: 5, usdJpy: 1.2, trust: -1 },
        resultHeadline: '介入は見送られ、外貨準備は温存。為替は静かな値動きが続いた。',
        reactionText: 'ここぞという時のための余力を残した。',
      },
    ],
  },
  // --- 日銀財務・バランスシート新規イベント（2本） ---
  {
    id: 'common_etf_security_budget',
    title: '政府から「ETF売却益を経済安保の財源にしたい」と売却加速要請',
    category: 'politics',
    condition: (s) => s.balanceSheet.etfBookTrillion >= 5.0,
    description:
      '政府・与党幹部から「日銀が抱える巨額のETF含み益を早期に実現益（国庫納付金）に変え、半導体・経済安全保障の財源に充てたい。売却ペースを年3兆円へ加速せよ」と強い要請が入った！',
    choices: [
      {
        label: '要請を受け入れ「強硬売却（年3兆円ペース）」へ引き上げる',
        description: '政権からの信任は急上昇するが、株式市場への需給悪化ショックが直撃する。',
        effects: {
          trust: 8,
          nikkeiPct: -3.8,
          globalCredibility: -3,
          etfPolicyOverride: 'sell_hard',
        },
        resultHeadline: '日銀が政府要請でETF売却を年3兆円へ急加速！財源期待も日経平均が急反落。',
        reactionText: '「財政ファイナンスの裏返しだ」と海外投資家からは独立性を疑問視する声も出た。',
      },
      {
        label: '「市場を歪めない100年単位の秩序ある処分が原則」と拒否',
        description: '中央銀行の独立性と株式市場の安定を守り、現行ペースを維持する。',
        effects: {
          trust: -4,
          nikkeiPct: 1.5,
          globalCredibility: 6,
          competitivenessScore: 2,
        },
        resultHeadline: '日銀総裁、ETFの拙速な売却加速を拒否。市場の安心感から株価は堅調、国際信認も上昇。',
        reactionText: '政権からは不満が漏れたが、欧米中銀や機関投資家は「見事な規律」と称賛した。',
      },
    ],
  },
  {
    id: 'common_jgb_insolvency_media',
    title: '日銀の保有国債含み損が過去最大更新・海外紙「債務超過リスク」報道',
    category: 'overseas',
    condition: (s) =>
      s.balanceSheet.jgbUnrealizedTrillion <= -35 || s.jgb10y >= 2.1,
    description:
      '長期金利の上昇に伴い、日銀が保有する巨額国債の評価損が過去最大を更新！英米の有力経済紙が一斉に「BOJ Insolvency Risk（日銀の事実上の債務超過リスク）」と報じ、円と日本国債に動揺が走っている。',
    choices: [
      {
        label: '「満期保有が原則であり、ETF含み益と通貨発行益で財務は盤石」とデータで反論',
        description: '国際記者会見でバランスシート全体の健全性を英語で丁寧に説明し、不安を鎮める。',
        effects: {
          globalCredibility: 5,
          govRelation: 3,
          usdJpy: -1.8,
          trust: 3,
        },
        resultHeadline: '日銀総裁、海外メディアの「債務超過説」を論理的に一蹴。ETF含み益との対比説明で市場沈静化。',
        reactionText: '「償却原価法と中銀会計の基本を押さえた明快な発信」と海外債券ファンドも納得した。',
      },
      {
        label: '含み損の拡大を止めるため、臨時国債買入で長期金利を無理やり抑え込む',
        description: '目先の国債価格は戻るが、「利上げと矛盾する」と国際信認と円相場が傷つく。',
        effects: {
          globalCredibility: -7,
          usdJpy: 3.8,
          govRelation: -3,
          competitivenessScore: -2,
        },
        resultHeadline: '日銀が含み損を嫌気し臨時指値オペ！政策の一貫性に疑問が広がり円売りが加速。',
        reactionText: '「日銀は自分のバランスシートが怖くて正常化できない」と海外ファンドに足元を見られた。',
      },
    ],
  },
];
