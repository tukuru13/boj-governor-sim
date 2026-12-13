import React from 'react';
import { computeTrilemmaVoices } from '../engine/economy';
import { GameState } from '../types/game';

interface TrilemmaMonitorProps {
  state: GameState;
}

export const TrilemmaMonitor: React.FC<TrilemmaMonitorProps> = ({ state }) => {
  const voices = computeTrilemmaVoices(state);

  return (
    <section className="trilemma-card" aria-label="3方向からの板挟み状況">
      <div className="trilemma-head">
        <span className="trilemma-title">⚡ 総裁を悩ませる「3方向の板挟み」ライブ</span>
        <span className="trilemma-hint">全員を同時に喜ばせるのは不可能！</span>
      </div>
      <div className="trilemma-list">
        {voices.map((v) => (
          <div key={v.id} className={`trilemma-item mood-${v.mood}`}>
            <div className="tri-who">
              <span className="tri-icon">{v.icon}</span>
              <strong>{v.title}</strong>
              <span className={`tri-badge mood-${v.mood}`}>{v.moodLabel}</span>
            </div>
            <p className="tri-quote">{v.quote}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
