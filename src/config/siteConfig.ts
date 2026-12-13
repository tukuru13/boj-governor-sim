export interface RoadmapVoteOption {
  id: string;
  label: string;
  tag: string;
}

/**
 * 運用リンク・投げ銭（応援）・クレジット設定
 */
export const SITE_CONFIG = {
  gameTitle: '日銀総裁シミュレーション 〜利上げと円安と世論〜',
  hashtag: '#日銀総裁シミュレーション',
  studioName: '余白ラボ（AIと時短の実験室）',
  fanLetterUrl: 'https://ofuse.me/',
  fanLetterLabel: '☕ OFUSEで応援・ファンレターを送る（¥0〜）',
  noteUrl: 'https://note.com/',
  noteSupportLabel: '開発裏話（note）でサポート',
  portalUrl: '#',
};

export const ROADMAP_VOTE_OPTIONS: RoadmapVoteOption[] = [
  {
    id: 'vote_1997',
    tag: '新シナリオ',
    label: '1997年 山一證券破綻・平成金融危機編',
  },
  {
    id: 'vote_1973',
    tag: '新シナリオ',
    label: '1973年 オイルショック・狂乱物価編',
  },
  {
    id: 'vote_jgb10y',
    tag: '経済モデル',
    label: '長期金利（10年国債利回り）＆実質賃金グラフ',
  },
  {
    id: 'vote_reappoint',
    tag: 'やり込み',
    label: '総裁再任（10年・長期政権モード）',
  },
];
