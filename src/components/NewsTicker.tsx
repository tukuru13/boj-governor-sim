import React from 'react';
import { SCENARIOS } from '../data/scenarios';
import { GameState } from '../types/game';

interface NewsTickerProps {
  state: GameState;
}

export const NewsTicker: React.FC<NewsTickerProps> = ({ state }) => {
  const cfg = SCENARIOS[state.scenarioId];

  return (
    <section className={`news-section media-${cfg.mediaStyle}`}>
      <div className="ticker-bar">
        <span className="ticker-badge">速報</span>
        <span className="ticker-text">{state.headlines[0]}</span>
      </div>

      <div className="media-feed">
        <div className="media-feed-head">
          <span>世論・メディア反応</span>
          <span className="media-tag">{cfg.mediaStyleLabel}</span>
        </div>
        <div className="media-posts">
          {state.mediaPosts.slice(0, 2).map((post) => (
            <div key={post.id} className={`media-post sent-${post.sentiment}`}>
              <div className="post-meta">
                <strong>{post.author}</strong>
                {post.handle && <span className="post-handle">{post.handle}</span>}
              </div>
              <p className="post-body">{post.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
