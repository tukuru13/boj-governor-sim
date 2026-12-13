import React from 'react';
import { EffectDelta, GameEvent } from '../types/game';

interface EventModalProps {
  event: GameEvent;
  onChoose: (choiceIndex: 0 | 1) => void;
}

const CATEGORY_LABELS: Record<GameEvent['category'], string> = {
  scenario: '歴史の分岐点',
  overseas: '海外ショック',
  domestic: '国内の暮らし・経済',
  politics: '政界・メディアの圧力',
};

function getChoiceDecisionTag(effects: EffectDelta, idx: number): string {
  if ((effects.jpRate ?? 0) > 0 || (effects.usdJpy ?? 0) <= -2) return '【強硬・引き締め】';
  if ((effects.jpRate ?? 0) < 0 || (effects.nikkeiPct ?? 0) >= 2.5) return '【緩和・景気配慮】';
  if ((effects.govRelation ?? 0) >= 4) return '【協調・官邸配慮】';
  if ((effects.globalCredibility ?? 0) >= 4) return '【独立性堅持】';
  return idx === 0 ? '【積極対応】' : '【慎重・静観】';
}

function getChoiceForecastArrows(d: EffectDelta): string[] {
  const tags: string[] = [];
  if (d.jpRate) tags.push(`金利 ${d.jpRate > 0 ? '↑' : '↓'}`);
  if (d.usdJpy) tags.push(`ドル円 ${d.usdJpy > 0 ? '↑(円安)' : '↓(円高)'}`);
  if (d.nikkeiPct) tags.push(`株価 ${d.nikkeiPct > 0 ? '↗' : '↘'}`);
  if (d.cpi) tags.push(`物価 ${d.cpi > 0 ? '↗' : '↘'}`);
  if (d.trust) tags.push(`国民支持 ${d.trust > 0 ? '↗' : '↘'}`);
  if (d.govRelation) tags.push(`政府評価 ${d.govRelation > 0 ? '↗' : '↘'}`);
  if (d.globalCredibility) tags.push(`国際信認 ${d.globalCredibility > 0 ? '↗' : '↘'}`);
  return tags.slice(0, 4);
}

export const EventModal: React.FC<EventModalProps> = ({ event, onChoose }) => {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="event-modal">
        <div className="event-cat-badge">
          {CATEGORY_LABELS[event.category]}
        </div>
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>

        <div className="event-choices">
          {event.choices.map((choice, idx) => {
            const tag = getChoiceDecisionTag(choice.effects, idx);
            const arrows = getChoiceForecastArrows(choice.effects);
            return (
              <button
                key={idx}
                type="button"
                className="event-choice-btn"
                onClick={() => onChoose(idx as 0 | 1)}
              >
                <div className="choice-title">
                  <span className="choice-decision-tag">{tag}</span>
                  {choice.label}
                </div>
                <div className="choice-desc">💡 {choice.description}</div>
                {arrows.length > 0 && (
                  <div className="choice-preview-pills">
                    <span className="cp-head">先読み：</span>
                    {arrows.map((a, i) => (
                      <span key={i} className="cp-pill">
                        {a}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
