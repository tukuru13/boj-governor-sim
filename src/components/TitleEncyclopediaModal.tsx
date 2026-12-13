import React from 'react';
import { TITLES_20 } from '../data/titles';

interface TitleEncyclopediaModalProps {
  unlockedIds: string[];
  onClose: () => void;
}

const TITLE_HINTS: Record<string, { rankLabel: string; hint: string }> = {
  s_2026: { rankLabel: 'S', hint: '2026年編でCPI 2%前後・ドル円130〜145円・実質成長を維持して完走' },
  s_1989: { rankLabel: 'S', hint: '1989年編で日経平均30,000円以上・政府評価35以上を維持して軟着陸完走' },
  s_2008: { rankLabel: 'S', hint: '2008年編でドル円95円以上・物価＆実質GDPプラスを維持して完走' },
  s_2013: { rankLabel: 'S', hint: '2013年編で物価2%達成かつ副作用60未満に出口戦略を完遂' },
  a_maestro: { rankLabel: 'A', hint: '高い国民支持と政府評価を保って高スコアで全40回会合を完走' },
  a_guardian: { rankLabel: 'A', hint: '国際信認度75以上の鉄壁状態で高スコア完走' },
  a_dove_hawk: { rankLabel: 'A', hint: '実質GDP成長率+1.4%以上の力強い成長を達成して高スコア完走' },
  a_fx_master: { rankLabel: 'A', hint: '為替レートを開始時±12円以内の安定圏に収めて高スコア完走' },
  b_survivor: { rankLabel: 'B', hint: '数々の経済ショックを乗り越えて5年間の任期を満了' },
  b_realist: { rankLabel: 'B', hint: '世論の批判を受けながらも経済破綻を回避して任期満了' },
  b_tightrope: { rankLabel: 'B', hint: '国民支持または政府評価が危険水域に近い綱渡り状態で任期満了' },
  c_procrastinator: { rankLabel: 'C', hint: '課題を残しつつも途中退陣を免れて全40回会合を生き延びる' },
  c_battered: { rankLabel: 'C', hint: '国民支持が低い苦しい政権運営のまま全40回会合を完走' },
  f_hyperinflation: { rankLabel: 'F', hint: '物価+6.0%超または基準為替+45円超の悪性インフレで退陣' },
  f_yen_surge: { rankLabel: 'F', hint: '1ドル70円割れの超円高・産業空洞化で退陣' },
  f_deflation: { rankLabel: 'F', hint: '3会合連続で物価-1.5%未満のデフレスパイラルに陥り退陣' },
  f_market_crash: { rankLabel: 'F', hint: '日経平均が初期値から-45%以下へ大暴落して引責辞任' },
  f_no_trust: { rankLabel: 'F', hint: '国民からの支持が0に到達して辞任' },
  f_bank_run: { rankLabel: 'F', hint: '政府との関係性が0に到達し官邸との全面対立で事実上の更迭' },
  f_bubble_burst: { rankLabel: 'F', hint: '1989年バブル編で株価大暴落により退陣' },
};

export const TitleEncyclopediaModal: React.FC<TitleEncyclopediaModalProps> = ({
  unlockedIds,
  onClose,
}) => {
  const allEntries = Object.values(TITLES_20);
  const unlockedCount = allEntries.filter((t) =>
    unlockedIds.includes(t.id)
  ).length;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="encyclopedia-modal">
        <div className="enc-header">
          <div>
            <span className="enc-sub">コレクション実績図鑑</span>
            <h2 className="enc-title">
              歴代総裁・二つ名図鑑（{unlockedCount} / {allEntries.length}）
            </h2>
          </div>
          <button type="button" className="enc-close-btn" onClick={onClose}>
            閉じる ✕
          </button>
        </div>

        <div className="enc-progress-track">
          <div
            className="enc-progress-fill"
            style={{
              width: `${Math.round((unlockedCount / allEntries.length) * 100)}%`,
            }}
          />
        </div>

        <div className="enc-list">
          {allEntries.map((item) => {
            const isUnlocked = unlockedIds.includes(item.id);
            const meta = TITLE_HINTS[item.id] ?? {
              rankLabel: '?',
              hint: '特定の条件を満たして任期を終える',
            };
            return (
              <div
                key={item.id}
                className={`enc-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              >
                <span className={`enc-rank rank-${meta.rankLabel}`}>
                  {meta.rankLabel}
                </span>
                <div className="enc-info">
                  <div className="enc-name">
                    {isUnlocked ? `「${item.name}」` : '？？？'}
                  </div>
                  <div className="enc-desc">
                    {isUnlocked ? item.desc : `解放ヒント：${meta.hint}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
