import React, { useMemo, useState } from 'react';
import {
  ADS_CONFIG,
  MicroAdItem,
  resolveAdPayload,
  selectContextualAd,
} from '../config/adsConfig';
import { GameState } from '../types/game';

interface MicroAdSlotProps {
  /** 'minimal-line': タイトル画面最下部の新聞1行案内風 / 'footnote': 結果画面の処方箋・参考資料風 */
  variant: 'minimal-line' | 'footnote';
  state?: GameState | null;
}

export const MicroAdSlot: React.FC<MicroAdSlotProps> = ({ variant, state }) => {
  const isPreviewMode = useMemo(() => {
    if (!ADS_CONFIG.allowQueryPreview || typeof window === 'undefined') {
      return false;
    }
    return new URLSearchParams(window.location.search).get('adPreview') === '1';
  }, []);

  const autoSelected = useMemo(() => selectContextualAd(state), [state]);
  const [overrideId, setOverrideId] = useState<string | null>(null);

  if (!ADS_CONFIG.enabled && !isPreviewMode) {
    return null;
  }

  const activeAd: MicroAdItem =
    ADS_CONFIG.items.find((i) => i.id === overrideId) ?? autoSelected;
  const payload = resolveAdPayload(activeAd);
  const yohaku = ADS_CONFIG.yohakuRanking;

  return (
    <aside
      className={`micro-ad-slot variant-${variant}`}
      aria-label="スポンサーリンク"
    >
      <div className="micro-ad-inner">
        {/* 1段目：A8高単価メイン枠（証券口座・クレジットカード・FX・住宅ローンの文脈自動出し分け） */}
        <div className="micro-ad-row">
          <span className="micro-ad-badge">PR</span>
          <span className="micro-ad-context">{activeAd.contextLabel}：</span>
          <a
            href={payload.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="micro-ad-link"
          >
            {payload.anchorText}
          </a>
          {payload.trackingPixelUrl ? (
            <img
              src={payload.trackingPixelUrl}
              alt=""
              width={1}
              height={1}
              className="micro-ad-pixel"
            />
          ) : null}
        </div>

        {/* 2段目：余白ランキング（Amazon・楽天連携済みサイト）への控えめな回遊1行枠 */}
        {yohaku.enabled && (
          <div className="micro-ad-row micro-ad-subrow">
            <span className="micro-ad-subbadge">PR</span>
            <span className="micro-ad-context">{yohaku.label}：</span>
            <a
              href={yohaku.url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="micro-ad-link sub"
            >
              {yohaku.anchorText}
            </a>
          </div>
        )}
      </div>

      {isPreviewMode && (
        <div className="micro-ad-preview-bar">
          <span>[A8高単価枠プレビュー ?adPreview=1]</span>
          {ADS_CONFIG.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeAd.id === item.id ? 'active' : ''}
              onClick={() => setOverrideId(item.id)}
            >
              {item.category}
            </button>
          ))}
        </div>
      )}
    </aside>
  );
};
