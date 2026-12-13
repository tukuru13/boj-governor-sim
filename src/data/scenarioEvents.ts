import { GameEvent } from '../types/game';

export const SCENARIO_EVENTS: GameEvent[] = [
  // ==========================================
  // 2026年 現代リアル編（8本）
  // ==========================================
  {
    id: '2026_1_dec_hike',
    scenarioId: '2026',
    title: '就任初日！「金利を上げるんですよね？」世界中の視線が集中',
    category: 'scenario',
    fixedTurn: 1,
    description:
      '就任最初の12月会合。プロの投資家の96%は「日銀は今日、金利を1.50%へ上げるはずだ」と予想しています。予定通り金利を上げて円安を止めるか、それとも住宅ローンや景気を気にして据え置くか？',
    choices: [
      {
        label: '予想通り金利を上げて「円安を止める姿勢」を見せる',
        description: '円の価値を守り、これ以上の輸入物価の値上がりにブレーキをかける。',
        effects: { jpRate: 0.25, usdJpy: -2.2, nikkeiPct: -1.5, trust: 5, govRelation: 2 },
        resultHeadline: '日銀、予想通り1.50%へ利上げ。行き過ぎた円安にブレーキ。',
        reactionText: '「ちゃんと言う通りに動いた」と市場は納得し、円安がいったん落ち着いた。',
      },
      {
        label: '住宅ローンと景気が心配なので「今回は見送り！」',
        description: 'ローン世帯はホッとするが、プロたちの予想を裏切るため円が一気に売られる！',
        effects: { usdJpy: 5.0, nikkeiPct: 2.0, trust: -8, cpi: 0.2 },
        resultHeadline: '【衝撃】日銀が利上げ見送り！「やっぱり日銀は上げられない」と一気に5円も円安へ！',
        reactionText: '海外の投資家が一斉に円を売り浴びせ、ガソリンや食品のさらなる値上げ懸念が広がった。',
      },
    ],
  },
  {
    id: '2026_2_fomc_162',
    scenarioId: '2026',
    title: 'アメリカの金利が高すぎて、1ドル162円の円安ライン攻防！',
    category: 'scenario',
    minTurn: 3,
    maxTurn: 11,
    description:
      'アメリカがなかなか金利を下げないため、「金利が高いドルを持って、金利が低い円を売ろう」という流れが止まらない！ドル円が162円を超えそうになっている。',
    choices: [
      {
        label: '「これ以上の円安には断固対処する！」と強い言葉で睨みを利かせる',
        description: '為替介入や追加利上げを匂わせて、円を売っている投資家をビビらせる。',
        effects: { usdJpy: -3.0, trust: 3, nikkeiPct: -1.0 },
        resultHeadline: '総裁の強いけん制発言が効き、162円突破をギリギリで阻止！',
        reactionText: '「本当に介入してくるかも」と警戒され、円安が少し戻った。',
      },
      {
        label: '「為替レートは市場が決めるもの」と冷静にスルーする',
        description: '無理に口出しせず様子を見るが、「円安放置」と受け取られるリスクがある。',
        effects: { usdJpy: 2.8, cpi: 0.3, trust: -4 },
        resultHeadline: '日銀が円安を黙認したと受け止められ162円突破。スーパーの値上げが続く。',
        reactionText: 'SNSでは「日銀は何もしないのか」「輸入品が高すぎる」と不満の声。',
      },
    ],
  },
  {
    id: '2026_3_mortgage_scream',
    scenarioId: '2026',
    title: 'SNSで「#変動金利終了」がトレンド1位！マイホーム勢の悲鳴',
    category: 'scenario',
    minTurn: 5,
    condition: (s) => s.jpRate >= 1.75,
    description:
      '利上げの影響で住宅ローンの返済額がじわじわ増え、SNSで「#変動金利終了」「毎月2万円も返済が増えた！」と子育て世帯から悲鳴と怒りが噴出している！',
    choices: [
      {
        label: '「これからは急いで金利を上げません」と優しく安心させる',
        description: '住宅ローン世帯の怒りは収まるが、安心した海外勢がまた円を売り始める。',
        effects: { trust: 8, usdJpy: 2.5, nikkeiPct: 1.8 },
        resultHeadline: '総裁が「急激な利上げなし」と明言。マイホーム層は安堵するも再び円安へ。',
        reactionText: '世論の支持は回復したが、円安で輸入コストがまたじわりと上がり始めた。',
      },
      {
        label: '「物価高を止めるには必要な痛みです」と正論を貫く',
        description: 'みんなの物価を守るために嫌われ役を引き受ける。支持は下がるが円は買われる。',
        effects: { trust: -9, usdJpy: -2.0, cpi: -0.2, govRelation: 3 },
        resultHeadline: '総裁の正論に「冷たすぎる」とSNS炎上。一方で円の価値と物価は落ち着く。',
        reactionText: '叩かれはしたものの、物価上昇を抑える効果は着実に出始めた。',
      },
    ],
  },
  {
    id: '2026_4_ai_oil_inflation',
    scenarioId: '2026',
    title: 'AIデータセンターの電力不足＆原油高で電気代が爆上がり',
    category: 'scenario',
    minTurn: 8,
    maxTurn: 20,
    description:
      'AIブームによる電力消費の急増と中東の原油高が重なり、電気代や物流コストが急上昇！暮らしの物価が再び+3%台へ跳ね上がりそうだ。',
    choices: [
      {
        label: '物価高がクセになる前に、金利を少し上げて冷やす',
        description: '物価は落ち着くが、企業の勢いや株価には少しブレーキがかかる。',
        effects: { jpRate: 0.25, cpi: -0.4, nikkeiPct: -2.5, usdJpy: -2.0, trust: -3 },
        resultHeadline: '電気代・物価高を警戒して日銀が利上げ。株価は少し下がるも物価鎮静へ。',
        reactionText: '素早い引き締めでインフレの暴走を食い止めた。',
      },
      {
        label: '「原油高が原因の物価高に利上げは逆効果」と我慢する',
        description: '国内のAI投資や景気を邪魔しないよう金利を据え置く。',
        effects: { cpi: 0.5, nikkeiPct: 2.5, usdJpy: 1.5, trust: 2 },
        resultHeadline: '日銀は成長を優先して金利維持。株価は好調だがスーパーの値札はさらに上昇。',
        reactionText: '投資家は大喜びだが、家計の食費・電気代負担はじわじわ重くなっている。',
      },
    ],
  },
  {
    id: '2026_5_carry_unwind',
    scenarioId: '2026',
    title: '株価が1日で大暴落！新NISA勢がパニック状態に',
    category: 'scenario',
    minTurn: 12,
    maxTurn: 28,
    description:
      'アメリカ株の急落をきっかけに、海外ファンドが一斉に日本株を売って円を買い戻した！たった1日でドル円が8円も円高に振れ、日経平均が急落して新NISA民がパニックになっている！',
    choices: [
      {
        label: '「相場が荒れている間は絶対に利上げしません！」と緊急火消し',
        description: '投資家を安心させて暴落を止める（その代わり少し甘く見られる）。',
        effects: { usdJpy: -4.0, nikkeiPct: -3.5, trust: 4, govRelation: -3 },
        resultHeadline: '日銀が緊急の安心宣言！パニック売りが止まり、株価はなんとか持ち直す。',
        reactionText: '新NISAで積立を始めた人たちの狼狽売りをギリギリで食い止めた。',
      },
      {
        label: '「株価の一時的な上下で日銀の方針は変えません」と動じない',
        description: '筋を通すが、市場のパニックがそのまま直撃して株価が大きく削られる！',
        effects: { usdJpy: -7.5, nikkeiPct: -7.0, trust: -8, govRelation: -6 },
        resultHeadline: '【大暴落】日銀が助け舟を出さず日経平均-7%！SNSは阿鼻叫喚のトレンド一色に。',
        reactionText: '証券アプリに繋がらないほどの売り注文が殺到し、総裁への批判が噴出した。',
      },
    ],
  },
  {
    id: '2026_6_regional_bank_loss',
    scenarioId: '2026',
    title: '地方の銀行がピンチ！「日銀の利上げで国債が値下がりした」',
    category: 'scenario',
    minTurn: 16,
    condition: (s) => s.jpRate >= 1.75 || s.govRelation < 70,
    description:
      '金利が上がると、銀行が昔買った「低い利回りの国債」の価値が下がってしまう。地方銀行が巨額の損を抱えていることがニュースになり、預金者がザワつき始めた！',
    choices: [
      {
        label: '日銀から地方銀行へ「緊急の応援マネー」を貸し出して守る',
        description: '銀行倒産の危機を封じ込める。「銀行ばかり助けるのか」と少し嫌味も言われる。',
        effects: { govRelation: 10, trust: -2, usdJpy: 1.5, cpi: 0.1 },
        resultHeadline: '日銀が地方銀行を緊急サポート。取り付け騒ぎの芽を事前に摘み取る。',
        reactionText: '地域の銀行が守られ、中小企業への融資ストップは回避された。',
      },
      {
        label: '「経営ミスは銀行の自己責任」と突き放して合併を促す',
        description: '甘やかさない姿勢を見せるが、銀行の体力が一気に削られて株価も下がる。',
        effects: { govRelation: -12, nikkeiPct: -4.0, trust: -5 },
        resultHeadline: '日銀が地銀救済に慎重姿勢。銀行株が急落し金融不安がくすぶる。',
        reactionText: '「もし地元の銀行が潰れたら…」と不安が広がり始めた。',
      },
    ],
  },
  {
    id: '2026_7_pmo_phone',
    scenarioId: '2026',
    title: '総理官邸から深夜の電話「選挙が終わるまで利上げしないでくれ」',
    category: 'scenario',
    minTurn: 20,
    maxTurn: 34,
    description:
      '選挙を控えた総理の側近からこっそり電話が入った。「今ローン金利が上がると選挙に負ける。今回だけは金利を上げないでくれないか」。',
    choices: [
      {
        label: '「日銀は政治の道具ではありません」とキッパリ断る',
        description: '海外からの日銀への信頼がアップし、円の価値も守られる！',
        effects: { trust: 6, govRelation: 4, usdJpy: -1.5, nikkeiPct: -1.0, globalCredibility: 5 },
        resultHeadline: '日銀、政治の圧力に屈せず！海外投資家からの「円の信頼度」が大きく上昇。',
        reactionText: '政治家には睨まれたが、「頼もしい総裁だ」と世論の評価は上がった。',
      },
      {
        label: '政権と波風を立てないよう、今回はリクエスト通り見送る',
        description: '目先の株価は上がるが、「政治に負けた」と見透かされて円安が進む。',
        effects: { trust: -7, usdJpy: 3.2, cpi: 0.3, nikkeiPct: 1.5, globalCredibility: -6 },
        resultHeadline: '日銀が「選挙配慮」の現状維持。海外勢に見透かされて円売りが再燃。',
        reactionText: '海外メディアに「独立性を失った日銀」と書かれてしまった。',
      },
    ],
  },
  {
    id: '2026_8_shunto_vs_sme',
    scenarioId: '2026',
    title: '大企業は「給料5%アップ！」でも町の中小企業は「金利が払えず倒産」',
    category: 'scenario',
    minTurn: 26,
    maxTurn: 38,
    description:
      '大企業では歴史的な賃上げが実現した一方、値上げも賃上げもできない町工場や商店街では借金の利払いが増えて倒産が増加。どちらに目線を合わせる？',
    choices: [
      {
        label: '日本全体の給料アップの流れを信じて、普通の金利へ戻していく',
        description: '物価と円の安定を仕上げるが、体力のない企業の淘汰も進む。',
        effects: { jpRate: 0.25, cpi: -0.2, trust: -3, govRelation: 3, usdJpy: -1.8, competitivenessScore: 3 },
        resultHeadline: '賃上げ定着を評価し金利正常化へ前進。日本の国際競争力が一歩改善。',
        reactionText: '成長分野への人材移動が進む一方、地方からは厳しい声も上がった。',
      },
      {
        label: '町の中小企業を守るため「しばらく利上げはお休み」と宣言',
        description: '倒産は減って支持されるが、円安と物価高が少し残りやすくなる。',
        effects: { trust: 5, govRelation: -2, nikkeiPct: 2.0, usdJpy: 2.0, cpi: 0.2 },
        resultHeadline: '中小企業への配慮で利上げ休止を示唆。地域の商店街からは安堵の声。',
        reactionText: '目先の倒産は減ったが、円の購買力回復は少し足踏みとなった。',
      },
    ],
  },

  // ==========================================
  // 1989年 平成バブル絶頂・崩壊前夜（8本）
  // ==========================================
  {
    id: '1989_1_mof_regulation',
    scenarioId: '1989',
    title: '大蔵省「不動産融資の総量規制」通達',
    category: 'scenario',
    fixedTurn: 3,
    description:
      '狂乱する地価を抑えるため、大蔵省が銀行の不動産向け融資の伸びを制限する「総量規制」を発動。日銀も金利を引き上げて追随するか？',
    choices: [
      {
        label: '大蔵省とタッグを組み、金利を大幅引き上げ',
        description: 'バブルの芽を一気に叩き潰すため、強硬な引き締めに踏み切る。',
        effects: { jpRate: 0.5, specialParam: -18, nikkeiPct: -6.0, trust: 7, govRelation: -4 },
        resultHeadline: '日銀＆大蔵省がバブル退治へ電撃連携！日経平均は急反落、庶民は喝采。',
        reactionText: '「鬼平」コールが沸き起こったが、兜町には冷ややかな空気が流れ始めた。',
      },
      {
        label: '総量規制の効果を見極めるため、金利は慎重に維持',
        description: '劇薬の重ね掛けによる急ブレーキ（暴落）を避け、軟着陸を狙う。',
        effects: { specialParam: -5, nikkeiPct: -1.5, trust: -4, govRelation: 2 },
        resultHeadline: '日銀は総量規制に静観の構え。市場は一時安堵するも土地神話はなお根強い。',
        reactionText: '週刊誌は「日銀は弱腰だ」と批判したが、銀行の体力は温存された。',
      },
    ],
  },
  {
    id: '1989_2_onihei_boom',
    scenarioId: '1989',
    title: '「鬼平」コールとマイホーム難民の怒り',
    category: 'scenario',
    minTurn: 4,
    maxTurn: 10,
    description:
      '週刊誌が「サラリーマンは一生家が買えない！」と連日報道。世論は日銀総裁によるバブル退治の英雄「鬼平」の登場を熱望している。',
    choices: [
      {
        label: '世論の声に応え、断固たる引き締めメッセージを放つ',
        description: '「土地神話を打破する」と明言し、国民の味方であることを示す。',
        effects: { trust: 9, specialParam: -10, nikkeiPct: -3.5, usdJpy: -1.5 },
        resultHeadline: '日銀総裁「地価下落は国民のため」宣言！世論支持急騰も株価は軋む。',
        reactionText: '街頭インタビューでは拍手喝采だが、証券会社では青ざめる担当者が続出。',
      },
      {
        label: '「資産価格ではなく物価全般を見る」と冷静な中立答弁',
        description: '世論の熱狂に流されず、経済ファンダメンタルズ重視を貫く。',
        effects: { trust: -6, specialParam: 4, nikkeiPct: 1.5, govRelation: 2 },
        resultHeadline: '日銀総裁の慎重発言に大衆紙が猛批判「庶民の苦しみが見えないのか」。',
        reactionText: '支持率は落ちたが、実体経済への急激なショックは回避された。',
      },
    ],
  },
  {
    id: '1989_3_gulf_crisis',
    scenarioId: '1989',
    title: '湾岸危機・イラクのクウェート侵攻（1990年8月）',
    category: 'scenario',
    minTurn: 6,
    maxTurn: 13,
    description:
      '中東で戦争勃発！原油価格が急騰し、インフレ懸念と世界同時株安が同時に日本を襲う。ここで利上げをすれば株価は暴落しかねない。',
    choices: [
      {
        label: 'インフレ予防のため「予防的利上げ」を断行',
        description: 'オイルショックの二の舞を防ぐため、公定歩合を引き上げる。',
        effects: { jpRate: 0.5, cpi: -0.4, nikkeiPct: -6.5, specialParam: -14, govRelation: -5 },
        resultHeadline: '日銀、湾岸危機のインフレ懸念で予防的利上げ！日経平均が大幅下落。',
        reactionText: '物価は落ち着いたが、株と土地の資産デフレが一気に加速する引き金に。',
      },
      {
        label: '株安ショックを警戒し、金利を据え置いて市場を安定化',
        description: 'エネルギー高は一時的とみなし、金融市場の動揺を抑える。',
        effects: { cpi: 0.6, nikkeiPct: -1.5, trust: -3, usdJpy: 2.0 },
        resultHeadline: '日銀、湾岸ショックを受け金利据え置き。原油高による物価上昇が懸念される。',
        reactionText: '株式市場のパニックは免れたが、インフレ圧力がじわりと高まった。',
      },
    ],
  },
  {
    id: '1989_4_6percent_temptation',
    scenarioId: '1989',
    title: '金利6.0%の誘惑（ブレーキ踏みすぎリスク）',
    category: 'scenario',
    minTurn: 10,
    maxTurn: 18,
    description:
      'バブルの余熱がまだ残っている。ここで金利を6%台へ乗せれば投機マネーは確実に息の根を止められるが、経済ごと凍りつく危険がある。',
    choices: [
      {
        label: '投機を完全に根絶するため強気の利上げ',
        description: '「バブルは徹底的に潰さねばならない」とアクセルを踏み込む。',
        effects: { jpRate: 0.5, specialParam: -20, nikkeiPct: -7.5, govRelation: -8, cpi: -0.5 },
        resultHeadline: '日銀が歴史的高金利へ！バブル完全終焉の代償として株価が大崩れ。',
        reactionText: '不動産会社の倒産が相次ぎ、銀行の融資担当者の顔から血の気が引いた。',
      },
      {
        label: '「引き締めは十分」と判断し、徐々に緩和方向へ緩める',
        description: '過剰なオーバーキルを避け、緩やかな軟着陸に切り替える。',
        effects: { jpRate: -0.25, specialParam: -4, nikkeiPct: 3.0, govRelation: 4, trust: -3 },
        resultHeadline: '日銀が引き締め終了を示唆！株価は反発し、ソフトランディングへの期待。',
        reactionText: '財界は胸を撫で下ろしたが、地価の下落ペースは緩慢にとどまった。',
      },
    ],
  },
  {
    id: '1989_5_securities_scandal',
    scenarioId: '1989',
    title: '大手証券会社の損失補填スキャンダル発覚',
    category: 'scenario',
    minTurn: 14,
    maxTurn: 23,
    description:
      '大口顧客への違法な損失補填が明るみに出て、株式市場への不信感が爆発！個人投資家が市場から逃げ出し、日経平均が急落している。',
    choices: [
      {
        label: '市場の信頼回復のため利下げで流動性を供給',
        description: '証券市場の冷え込みを放置せず、金融面から下支えする。',
        effects: { jpRate: -0.25, nikkeiPct: 2.5, govRelation: 3, trust: -2 },
        resultHeadline: '日銀、証券不祥事による市場冷え込みを受け緩和姿勢。株価は底打ち感。',
        reactionText: '「市場を甘やかすのか」という批判もあったが、連鎖安は食い止めた。',
      },
      {
        label: '「証券業界の自浄作用の問題」と静観',
        description: '不祥事の尻拭いに金融政策は使わないと突っぱねる。',
        effects: { nikkeiPct: -5.0, trust: 4, govRelation: -4 },
        resultHeadline: '日銀静観で証券株が総崩れ。日経平均はさらに下値を模索する展開に。',
        reactionText: '正論ではあったが、株式市場の萎縮が実体経済に波及し始めた。',
      },
    ],
  },
  {
    id: '1989_6_jusen_npl',
    scenarioId: '1989',
    title: '都心オフィス地価急落・住専の不良債権発覚',
    category: 'scenario',
    minTurn: 19,
    maxTurn: 30,
    description:
      'ついに都心の地価が戦後初の急落！住宅金融専門会社（住専）に巨額の不良債権が発覚し、金融健全度が一気に悪化している。',
    choices: [
      {
        label: '「早期に公的資金投入が必要」と政府へ異例の提言',
        description: '世論の猛反発を覚悟の上で、金融システムの膿を今すぐ出し切る。',
        effects: { govRelation: 14, trust: -10, nikkeiPct: 2.0 },
        resultHeadline: '日銀総裁が公的資金投入を提言！「銀行救済に税金を使うな」と世論猛反発。',
        reactionText: '国民からは袋叩きに遭ったが、金融危機の早期終息へ大きな一歩となった。',
      },
      {
        label: '景気回復による地価反発を期待し、処理を先送り',
        description: '世論の反発を避け、銀行の体力で少しずつ償却させる道を選ぶ。',
        effects: { govRelation: -12, trust: 3, nikkeiPct: -3.5 },
        resultHeadline: '住専問題は先送りへ。表面上は平穏も、銀行の不良債権は静かに膨張。',
        reactionText: '目先の批判はかわしたが、日本の金融システムは深い傷を負ったままだ。',
      },
    ],
  },
  {
    id: '1989_7_zaikai_protest',
    scenarioId: '1989',
    title: '財界トップから「今すぐ利下げしろ！」の猛抗議',
    category: 'scenario',
    minTurn: 24,
    maxTurn: 34,
    description:
      '景気後退が鮮明となり、経団連をはじめとする財界トップが「日銀の対応が遅すぎる！今すぐ大幅利下げしろ！」と連日メディアで批判している。',
    choices: [
      {
        label: '景気下支えのため大胆な利下げに踏み切る',
        description: '実体経済の冷え込みを認めて、迅速に金融緩和へ舵を切る。',
        effects: { jpRate: -0.5, nikkeiPct: 4.5, usdJpy: 3.0, cpi: 0.3, trust: 4 },
        resultHeadline: '日銀が0.50%の大幅利下げ！財界は歓迎、日経平均が力強く反発。',
        reactionText: '企業の資金繰りが大きく改善し、雇用悪化にブレーキがかかった。',
      },
      {
        label: '「行き過ぎた緩和は再びバブルを呼ぶ」と小幅にとどめる',
        description: 'バブル再燃へのトラウマから、慎重なペースを崩さない。',
        effects: { nikkeiPct: -2.5, cpi: -0.3, trust: -5, govRelation: -3 },
        resultHeadline: '日銀の慎重姿勢に財界が失望。「平成不況が長期化する」と悲観論拡大。',
        reactionText: 'デフレの足音がすぐそこまで迫っている。',
      },
    ],
  },
  {
    id: '1989_8_100yen_shock',
    scenarioId: '1989',
    title: '1ドル100円突破の円高襲来（1994年）',
    category: 'scenario',
    minTurn: 31,
    maxTurn: 39,
    description:
      '日米貿易摩擦と米国のドル安容認により、ついに1ドル100円を突破する急激な円高が襲来！バブル崩壊後の弱った輸出企業が悲鳴を上げている。',
    choices: [
      {
        label: '追加利下げと協調介入で円高を力尽くで押し戻す',
        description: '輸出産業を守るため、あらゆる緩和カードを切る。',
        effects: { jpRate: -0.25, usdJpy: 5.5, nikkeiPct: 3.5, fxReserves: -15, trust: 5 },
        resultHeadline: '日銀が円高阻止へ総力戦！ドル円は100円台を回復し輸出株が急反発。',
        reactionText: '製造業の国内空洞化に待ったをかけ、景気回復の火を繋いだ。',
      },
      {
        label: '「円高は内需転換の好機」と受け入れ国内構造改革を促す',
        description: '輸入物価下落による消費者メリットを強調し、静観する。',
        effects: { usdJpy: -4.0, cpi: -0.5, nikkeiPct: -3.5, trust: -4 },
        resultHeadline: '超円高が定着し輸出企業のリストラ加速。物価下落（価格破壊）が始まる。',
        reactionText: '「安くて良いもの」が溢れる一方、デフレ経済への入り口が開いた。',
      },
    ],
  },

  // ==========================================
  // 2008年 リーマンショック・超円高地獄（8本）
  // ==========================================
  {
    id: '2008_1_lehman_freeze',
    scenarioId: '2008',
    title: 'リーマン・ブラザーズ破綻・世界の短期金融市場が凍結',
    category: 'scenario',
    fixedTurn: 1,
    description:
      '米大手投資銀行リーマン・ブラザーズが破綻！世界中の銀行がお互いを信用できなくなり、短期金融市場が完全に凍結した。',
    choices: [
      {
        label: '「無制限のドル・円資金供給」を即断し市場に安心感を届ける',
        description: '100年に一度の危機に対し、中央銀行として最大限の流動性を供給する。',
        effects: { govRelation: 12, nikkeiPct: 3.0, trust: 6, usdJpy: 1.5 },
        resultHeadline: '日銀、リーマン破綻を受け無制限の資金供給を即断！日本の金融不安を封じる。',
        reactionText: '「邦銀は大丈夫だ」との安心感が広がり、取り付け騒ぎを回避した。',
      },
      {
        label: '「日本の銀行は健全」と様子見を決め込む',
        description: '対岸の火事とみなし、通常のオペレーションにとどめる。',
        effects: { govRelation: -12, nikkeiPct: -7.5, usdJpy: -4.5, trust: -8 },
        resultHeadline: '【パニック】日銀の初動遅れで東京市場が大暴落！円が安全資産として急騰。',
        reactionText: 'ネット掲示板は「日銀無能」「世界恐慌きた」の書き込みで埋め尽くされた。',
      },
    ],
  },
  {
    id: '2008_2_frb_qe1',
    scenarioId: '2008',
    title: '米国が金利ゼロ＆大量ドル刷り（QE1）発動！',
    category: 'scenario',
    minTurn: 3,
    maxTurn: 9,
    description:
      '米FRBが禁断の量的緩和（QE1）を発動し、大量のドルを刷り始めた！相対的に円が凄まじい勢いで買われ、輸出企業の採算ラインを割り込んでいる。',
    choices: [
      {
        label: '日銀も即座にゼロ金利＆非伝統的緩和へ追随する',
        description: 'FRBに負けない緩和姿勢を示し、円高の津波に対抗する。',
        effects: { jpRate: -0.25, usdJpy: 3.5, nikkeiPct: 3.0, trust: 5 },
        resultHeadline: '日銀も実質ゼロ金利へ追随！過度な円高進行に一旦の歯止め。',
        reactionText: 'マーケットは日銀の機動力を評価し、自動車・電機株が買い戻された。',
      },
      {
        label: '「インフレの種を撒くべきではない」と小幅対応にとどめる',
        description: '将来の副作用を恐れ、FRBほどの規模の緩和は見送る。',
        effects: { usdJpy: -4.5, nikkeiPct: -4.0, cpi: -0.3, trust: -7 },
        resultHeadline: '日銀の「出し惜しみ」に市場が失望！ドル円が一気に急落し円高地獄へ。',
        reactionText: '「FRBは本気なのに日銀は何をしているのか」と輸出業界から怒りの声。',
      },
    ],
  },
  {
    id: '2008_3_haken_mura',
    scenarioId: '2008',
    title: '年越し派遣村と大手メーカーの巨額赤字転落',
    category: 'scenario',
    minTurn: 5,
    maxTurn: 13,
    description:
      '世界同時不況で日本の輸出が蒸発。大手自動車・電機メーカーが軒並み巨額赤字に転落し、非正規雇用の大量雇い止めが社会問題化している。',
    choices: [
      {
        label: '企業の社債・CPを日銀が直接買い取る緊急措置を発動',
        description: '大企業の資金ショートを防ぎ、これ以上の雇用破壊を食い止める。',
        effects: { govRelation: 6, nikkeiPct: 2.5, trust: 7, cpi: 0.2 },
        resultHeadline: '日銀が異例のCP・社債買取を決定！企業の年末資金繰りを全力支援。',
        reactionText: '倒産の連鎖が止まり、雇用情勢の最悪期を脱する希望が見えた。',
      },
      {
        label: '「個別企業の救済は政府の役割」と線引きを貫く',
        description: '中央銀行のバランスシートを傷つけないよう、正統派を貫く。',
        effects: { trust: -9, nikkeiPct: -3.5, cpi: -0.3, govRelation: 2 },
        resultHeadline: '日銀の冷徹な線引きに世論が激怒。「国民が路頭に迷っているのに」と批判殺到。',
        reactionText: '国会でも日銀総裁の責任を問う声が日に日に高まっている。',
      },
    ],
  },
  {
    id: '2008_4_qe2_80yen',
    scenarioId: '2008',
    title: '米国の追加ドル刷り・1ドル80円割れの超円高パニック',
    category: 'scenario',
    minTurn: 11,
    maxTurn: 21,
    description:
      '米FRBが第2弾の量的緩和（QE2）に踏み切り、ドル円が80円を割り込む勢い！経団連から「日本の製造業が全滅する！」と緊急要望書が届いた。',
    choices: [
      {
        label: '財務省に単独・協調の為替介入と資産買入倍増を同時要請',
        description: '円高の流れを断ち切るため、インパクトのあるサプライズを仕掛ける。',
        effects: { usdJpy: 6.0, fxReserves: -20, nikkeiPct: 4.5, trust: 6 },
        resultHeadline: '日銀＆財務省が電撃協調！円売り介入と緩和拡大で80円割れを死守。',
        reactionText: '2chの市況板はお祭り騒ぎとなり、輸出株がストップ高気配に。',
      },
      {
        label: '「為替水準を目標にした緩和はしない」と原則論を述べる',
        description: '海外からの「通貨安競争」批判を恐れ、控えめな対応にとどめる。',
        effects: { usdJpy: -5.0, nikkeiPct: -4.5, cpi: -0.4, trust: -8 },
        resultHeadline: '日銀総裁の消極発言を受けドル円が80円を割り込む！製造業に絶望感。',
        reactionText: '国内工場の閉鎖発表が相次ぎ、デフレ圧力がさらに強まった。',
      },
    ],
  },
  {
    id: '2008_5_euro_crisis',
    scenarioId: '2008',
    title: 'ギリシャ発・欧州債務危機（ユーロ暴落）',
    category: 'scenario',
    minTurn: 16,
    maxTurn: 27,
    description:
      'ギリシャの財政粉飾から欧州全域に信用不安が拡大！リスク回避のマネーが「消去法で安全な円」に殺到し、日本には何の落ち度もないのに円高が加速する。',
    choices: [
      {
        label: 'ECB・FRBとの協調流動性供給と国内緩和を同時発表',
        description: '国際協調の枠組みで円の独歩高を牽制し、市場を落ち着かせる。',
        effects: { usdJpy: 2.5, govRelation: 5, nikkeiPct: 2.0, trust: 4 },
        resultHeadline: '主要中銀が協調声明！円の独歩高にブレーキがかかり、東京市場も反発。',
        reactionText: '国際金融外交での手腕が評価され、信任が回復した。',
      },
      {
        label: '欧州危機の行方を見守るため今回は見送り',
        description: '海外発のショックには国内金利で対応できないと判断する。',
        effects: { usdJpy: -4.0, nikkeiPct: -3.5, trust: -4 },
        resultHeadline: 'ユーロ暴落の余波で「安全資産の円」が買われ続け、円高が止まらない。',
        reactionText: '「何も悪いことをしていない日本が一番苦しむ」という皮肉な現実が続く。',
      },
    ],
  },
  {
    id: '2008_6_75yen_hollowing',
    scenarioId: '2008',
    title: '1ドル75円台突入・空洞化ショック',
    category: 'scenario',
    minTurn: 21,
    condition: (s) => s.usdJpy < 88,
    description:
      '歴史的超円高が長期化し、ついに自動車・電機大手が相次いで国内工場の閉鎖と海外移転を発表！このままでは日本からモノづくりが消える。',
    choices: [
      {
        label: '外為特会を活用した巨額の「円売り介入＋無期限緩和」へ',
        description: '外貨準備を削ってでも、75円台の超円高を力尽くで跳ね返す。',
        effects: { usdJpy: 7.0, fxReserves: -25, nikkeiPct: 5.0, cpi: 0.3, trust: 6 },
        resultHeadline: '日銀と政府が「超円高阻止」へ不退転の決意！ドル円は80円台へ急回復。',
        reactionText: '海外移転計画の見直しを表明する企業も現れ、産業空洞化に歯止め。',
      },
      {
        label: '「円高は海外M&Aのチャンス」と前向きなメッセージを強調',
        description: '無理な介入を控え、企業の海外展開を後押しする姿勢を見せる。',
        effects: { usdJpy: -3.0, nikkeiPct: -3.0, trust: -7, cpi: -0.3 },
        resultHeadline: '総裁の「海外M&A推奨」発言に国内労働者から猛反発！信任が急落。',
        reactionText: '「国内の雇用を捨てるのか」とSNSや掲示板で大炎上した。',
      },
    ],
  },
  {
    id: '2008_7_boj_law_revision',
    scenarioId: '2008',
    title: '政権与党から「日銀法改正（総裁クビ権限）」の圧力',
    category: 'scenario',
    minTurn: 27,
    maxTurn: 36,
    description:
      'デフレ脱却が遅々として進まないことに業を煮やした政権与党が、「日銀法を改正して総裁の解任権を政府に持たせる」と最後通牒を突きつけてきた！',
    choices: [
      {
        label: '「物価安定目標2%」を正式に導入し、政府と共同声明を出す',
        description: '独立性の枠内で大胆なインフレ目標を約束し、政権の矛を収めさせる。',
        effects: { usdJpy: 4.5, nikkeiPct: 4.5, cpi: 0.4, trust: 5 },
        resultHeadline: '日銀と政府が「デフレ脱却共同声明」を発表！歴史的転換に株価急騰。',
        reactionText: 'マーケットは「日銀の本気」を好感し、円安・株高トレンドが芽生えた。',
      },
      {
        label: '「日銀の独立性は憲法に匹敵する」と法改正案を徹底抗戦',
        description: '政治的介入を断固拒否し、中央銀行の矜持を守る。',
        effects: { trust: -8, usdJpy: -3.0, nikkeiPct: -3.0, govRelation: 4 },
        resultHeadline: '日銀と政権が全面対決！市場は政策停滞を嫌気し、再び円高・株安へ。',
        reactionText: '官邸からは「次期総裁は必ず緩和派にする」との露骨な牽制が飛んだ。',
      },
    ],
  },
  {
    id: '2008_8_etf_reit_fruit',
    scenarioId: '2008',
    title: '禁断の一手「日銀が日本株（ETF）を直接買うか？」',
    category: 'scenario',
    minTurn: 31,
    maxTurn: 39,
    description:
      '伝統的な金利引き下げ余地はもうない。市場は日銀が「ETF（上場投資信託）やREIT（不動産投資信託）」を直接買い入れる禁断の果実に手を伸ばすか注目している。',
    choices: [
      {
        label: '禁断のETF・REIT買入を解禁し、リスクプレミアムを押し下げる',
        description: '中央銀行の常識を破り、株式市場に直接マネーを流し込む。',
        effects: { nikkeiPct: 6.0, usdJpy: 3.0, cpi: 0.3, govRelation: -3, trust: 4 },
        resultHeadline: '日銀がETF買入を電撃解禁！日経平均が急騰し、投資家心理が一気に好転。',
        reactionText: '将来の出口に課題は残るものの、当面のデフレ心理打破には劇的な効果。',
      },
      {
        label: '「中央銀行が株を買うべきではない」と国債買入のみに留める',
        description: '市場の価格形成を歪めないよう、原則論を守り抜く。',
        effects: { nikkeiPct: -2.0, govRelation: 4, trust: -2, cpi: -0.2 },
        resultHeadline: '日銀、ETF買入は見送り。市場の期待には届かず株価は上値の重い展開。',
        reactionText: '財政規律派からは称賛されたが、景気浮揚の決定打には欠けた。',
      },
    ],
  },

  // ==========================================
  // 2013年 異次元緩和・アベノミクス開幕（8本）
  // ==========================================
  {
    id: '2013_1_qqe_launch',
    scenarioId: '2013',
    title: '「量・質ともに次元の違う金融緩和」初会合',
    category: 'scenario',
    fixedTurn: 1,
    description:
      '就任直後の初会合。「2年で物価2%」の公約を達成するため、市場の度肝を抜く異次元の緩和バズーカをいきなり撃つべきか？',
    choices: [
      {
        label: '市場予想を遥かに超える「異次元バズーカ」を電撃発射！',
        description: 'マネタリーベース2倍・国債買入倍増でデフレマインドを一撃で吹き飛ばす。',
        effects: { usdJpy: 5.5, nikkeiPct: 6.5, cpi: 0.4, trust: 10, specialParam: 15 },
        resultHeadline: '【速報】日銀が「異次元緩和」電撃決定！ドル円・日経平均がロケットスタート！',
        reactionText: 'Twitterは「これがアベノミクスか！」と熱狂の渦に包まれた。',
      },
      {
        label: '将来の副作用を警戒し、段階的かつ穏健な緩和から始める',
        description: 'バズーカは温存し、まずは小出しで市場の反応を見る。',
        effects: { usdJpy: -2.5, nikkeiPct: -3.0, trust: -8, specialParam: 2 },
        resultHeadline: '日銀の緩和策が「期待外れ」と受け止められ、失望の円高・株安へ。',
        reactionText: '市場から「これでは2年で2%は無理だ」と早速見透かされてしまった。',
      },
    ],
  },
  {
    id: '2013_2_tax_hike_8',
    scenarioId: '2013',
    title: '消費税が5%→8%へ増税！買い物客が激減（2014年4月）',
    category: 'scenario',
    fixedTurn: 9,
    description:
      '政府が予定通り消費税を5%から8%へ引き上げた！駆け込み需要の反動で個人消費が急冷し、せっかく上がり始めたCPIが失速しかけている。',
    choices: [
      {
        label: '追加緩和（ハロウィン緩和）に踏み切り、消費の冷え込みを相殺',
        description: 'デフレ逆戻りを絶対に許さない姿勢を示すため、第2のバズーカを撃つ。',
        effects: { usdJpy: 4.5, nikkeiPct: 4.0, cpi: 0.3, specialParam: 14, trust: 4 },
        resultHeadline: '日銀が電撃の「追加緩和」を敢行！消費増税のショックを株高・円安で吹き飛ばす。',
        reactionText: '市場は驚愕したが、国債市場での日銀の存在感がさらに巨大化した。',
      },
      {
        label: '「増税の悪影響は一時的」と追加緩和を見送る',
        description: 'これ以上のバランスシート拡大を避け、消費の自然回復を待つ。',
        effects: { cpi: -0.5, nikkeiPct: -3.0, usdJpy: -2.0, trust: -5 },
        resultHeadline: '消費増税の直撃でCPIが失速！日銀静観に「デフレ逆戻りでは」と懸念拡大。',
        reactionText: 'スーパーの客足が鈍り、個人消費の弱さが鮮明になった。',
      },
    ],
  },
  {
    id: '2013_3_reverse_oil_shock',
    scenarioId: '2013',
    title: '原油価格の急落（逆オイルショック）',
    category: 'scenario',
    minTurn: 12,
    maxTurn: 20,
    description:
      'シェールガス革命などで世界の原油価格が半分以下に急落！ガソリン安は家計に嬉しいが、CPIが大きく下押しされ「2年で2%」の公約が遠のいている。',
    choices: [
      {
        label: '「原油安のせいで達成が遅れるだけ」と目標達成時期を先送り',
        description: '無理な追加緩和は避け、エネルギーを除く物価（コアコアCPI）を強調する。',
        effects: { cpi: -0.3, trust: -4, govRelation: 3, specialParam: -3 },
        resultHeadline: '日銀、物価2%の達成時期を先送り。「また先送りか」と冷ややかな視線も。',
        reactionText: '公約未達の批判は浴びたが、国債市場の無理な買い入れは避けられた。',
      },
      {
        label: '目標死守のため、さらなる国債・ETF買い入れ拡大を強行',
        description: 'どんな要因であれ2%を達成するため、金融緩和のアクセルをベタ踏みする。',
        effects: { cpi: 0.3, nikkeiPct: 2.5, usdJpy: 2.5, specialParam: 12, govRelation: -4 },
        resultHeadline: '日銀、原油安に対抗して緩和アクセルをさらに踏み込む。副作用への懸念も。',
        reactionText: '株高は演出できたが、国債市場の流動性が目に見えて低下してきた。',
      },
    ],
  },
  {
    id: '2013_4_negative_rate',
    scenarioId: '2013',
    title: '禁断の「マイナス金利政策」導入の決断',
    category: 'scenario',
    minTurn: 16,
    maxTurn: 26,
    description:
      '量的な国債買い入れが限界に近づく中、欧州に倣って日銀当座預金に金利を課す「マイナス金利政策」の導入案が浮上。ただし銀行業界は猛反発している。',
    choices: [
      {
        label: '禁断の「マイナス金利」を電撃導入！金利の壁を突破する',
        description: '銀行の収益悪化を覚悟の上で、円高抑制と貸出促進の劇薬を投じる。',
        effects: { jpRate: -0.2, govRelation: -10, usdJpy: 3.0, cpi: 0.2, trust: -4, specialParam: 10 },
        resultHeadline: '【歴史的決定】日銀が初の「マイナス金利」導入！銀行株は急落、為替は円安へ。',
        reactionText: '全国銀行協会が異例の批判声明を出し、金融界に激震が走った。',
      },
      {
        label: '銀行システムの体力を守るため、マイナス金利は封印する',
        description: '地銀の経営破綻リスクを重く見て、金利のマイナス圏突入を避ける。',
        effects: { govRelation: 6, usdJpy: -2.5, nikkeiPct: -2.0, trust: 3 },
        resultHeadline: '日銀、マイナス金利導入を見送り。銀行株は安堵も、円高圧力がやや強まる。',
        reactionText: '金融健全度は守られたが、緩和の手詰まり感が意識され始めた。',
      },
    ],
  },
  {
    id: '2013_5_etf_whale',
    scenarioId: '2013',
    title: '日銀が日本企業の大株主に！「株の買いすぎ」批判',
    category: 'scenario',
    minTurn: 20,
    maxTurn: 31,
    description:
      '長年の緩和の結果、日銀が多くの日本企業の事実上の筆頭株主となり「官製相場」「市場の歪みが限界だ」と国内外から批判が殺到している。',
    choices: [
      {
        label: '「株価下落時のみ買う」柔軟運用へ切り替え、買入額を縮小',
        description: '市場の新陳代謝を取り戻すため、ステルス・テーパリングを始める。',
        effects: { specialParam: -10, nikkeiPct: -3.0, govRelation: 4, trust: 3 },
        resultHeadline: '日銀、ETF買入の事実上の減額に踏み切る。市場機能回復へ一歩前進。',
        reactionText: '一時的に株価は押したが、健全な相場形成への期待が高まった。',
      },
      {
        label: '「株価維持こそアベノミクスの要」と買入ペースを死守',
        description: '株価崩落による逆資産効果を防ぐため、官製相場を継続する。',
        effects: { specialParam: 8, nikkeiPct: 2.5, govRelation: -4, trust: -3 },
        resultHeadline: '日銀がETF買い支えを継続。日経平均は堅調も「出口なき沼」の指摘も。',
        reactionText: '投資家からは「日銀が買うから安心」とモラルハザードが進んでいる。',
      },
    ],
  },
  {
    id: '2013_6_hedge_fund_ycc',
    scenarioId: '2013',
    title: '海外ファンドが日本国債に売り浴びせ攻撃！',
    category: 'scenario',
    minTurn: 24,
    condition: (s) => s.specialParam >= 45,
    description:
      '海外ヘッジファンドが「日銀の金利抑制（YCC）はもう持たない」と見て、日本国債の巨額空売りを仕掛けてきた！長期金利が上限を突き破りそうだ。',
    choices: [
      {
        label: '「指値オペで無制限に全額買い向かう！」とファンドを返り討ち',
        description: '中央銀行の無限の円発行力を見せつけ、投機筋を踏み上げる。',
        effects: { usdJpy: 3.5, specialParam: 12, govRelation: -5, trust: 4 },
        resultHeadline: '日銀が「無制限指値オペ」で海外ファンドを撃退！ただし国債市場の歪みは極限に。',
        reactionText: '投機筋は撤退したが、国債の取引高が激減し市場機能が麻痺しかけている。',
      },
      {
        label: '長期金利の許容変動幅を拡大し、柔軟化（事実上の利上げ）',
        description: '無理な防衛をやめ、市場の実勢に金利を少しずつ委ねる。',
        effects: { jpRate: 0.25, usdJpy: -3.5, nikkeiPct: -3.0, specialParam: -14, govRelation: 5 },
        resultHeadline: '日銀がYCCの変動幅拡大を発表！市場は「事実上の利上げ」と受け止め円高へ。',
        reactionText: '海外ファンドは勝利宣言したが、国債市場の健全性は大きく回復した。',
      },
    ],
  },
  {
    id: '2013_7_exit_strategy_fear',
    scenarioId: '2013',
    title: 'ついに物価2%突破！でも「後始末（利上げ）」が怖すぎる',
    category: 'scenario',
    minTurn: 29,
    maxTurn: 37,
    description:
      'ついにCPIが2%を突破した！念願のデフレ脱却だが、ここで正常化（利上げ）に舵を切れば「国債含み損＆株価急落」、先送りすれば「止まらない円安」が待っている。',
    choices: [
      {
        label: '勇気を持って「出口戦略（正常化）」の第一歩を踏み出す',
        description: '痛みを伴っても、次の世代に健全な金利のある世界を引き継ぐ。',
        effects: { jpRate: 0.25, specialParam: -18, nikkeiPct: -3.5, usdJpy: -3.0, trust: 5 },
        resultHeadline: '日銀がついに「異次元緩和からの出口」を宣言！歴史的正常化へ舵を切る。',
        reactionText: '株価は一時下落したが、「やり逃げしなかった」と歴史的評価が急上昇。',
      },
      {
        label: '「賃金上昇がまだ不十分」と出口を先送りし緩和を継続',
        description: 'デフレ逆戻りのリスクを極度に恐れ、超緩和を粘り強く続ける。',
        effects: { usdJpy: 4.5, cpi: 0.5, specialParam: 10, trust: -4 },
        resultHeadline: '日銀が出口戦略を先送り！円安がさらに加速し、輸入物価高に国民が悲鳴。',
        reactionText: '株価は高値を保ったが、巨大なバランスシートの処置は次期総裁へ丸投げに。',
      },
    ],
  },
  {
    id: '2013_8_diet_judgment',
    scenarioId: '2013',
    title: '「異次元緩和は成功だったのか？」国会での最終審判',
    category: 'scenario',
    minTurn: 35,
    maxTurn: 39,
    description:
      '任期満了を目前に控え、国会で5年間の金融政策を総括する集中審議が開かれた。「デフレは終わったのか、それとも副作用を残しただけか」。',
    choices: [
      {
        label: '「デフレマインドを払拭した成果」を堂々と胸を張って説明',
        description: '雇用改善と名目GDP拡大のデータを示し、政策の正当性を訴える。',
        effects: { trust: 6, nikkeiPct: 2.0 },
        resultHeadline: '日銀総裁、国会で5年間の成果を堂々総括。市場は安定を維持。',
        reactionText: '賛否両論はありつつも、時代を切り開いた胆力に一定の評価が集まった。',
      },
      {
        label: '「副作用と市場の歪み」を率直に認め、今後の正常化を託す',
        description: '功罪の両面を誠実に語り、次期総裁へのバトンタッチを準備する。',
        effects: { govRelation: 5, specialParam: -6, trust: 3, usdJpy: -1.5 },
        resultHeadline: '日銀総裁が緩和の副作用にも言及。「誠実な総括」と債券市場が好感。',
        reactionText: '誠実な姿勢が評価され、任期最終盤の混乱が抑えられた。',
      },
    ],
  },
];
