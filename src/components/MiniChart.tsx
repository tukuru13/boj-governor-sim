import React, { useState } from 'react';
import { playSelectSe } from '../engine/sound';
import { HistoryPoint } from '../types/game';

interface MiniChartProps {
  history: HistoryPoint[];
}

type ChartMode = 'market' | 'macro' | 'foundation';

export const MiniChart: React.FC<MiniChartProps> = ({ history }) => {
  const [mode, setMode] = useState<ChartMode>('market');

  const handleMode = (next: ChartMode) => {
    playSelectSe();
    setMode(next);
  };

  const width = 340;
  const height = 84;
  const pad = 8;

  const buildPoints = (vals: number[], minV: number, maxV: number) => {
    const span = maxV - minV || 1;
    return vals
      .map((v, i) => {
        const x = pad + (i / Math.max(1, vals.length - 1)) * (width - pad * 2);
        const y = height - pad - ((v - minV) / span) * (height - pad * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  let line1Pts = '';
  let line2Pts = '';
  let line3Pts = '';
  let legend1 = { label: '■ 日経平均', color: '#0F2342' };
  let legend2 = { label: '┄ ドル円', color: '#1E6B52' };
  let legend3: { label: string; color: string } | null = null;

  if (history.length >= 2) {
    if (mode === 'market') {
      const nikkeis = history.map((h) => h.nikkei);
      const minN = Math.min(...nikkeis) * 0.97;
      const maxN = Math.max(...nikkeis) * 1.03 || 1;

      const fxs = history.map((h) => h.usdJpy);
      const minF = Math.min(...fxs) - 2;
      const maxF = Math.max(...fxs) + 2 || 1;

      line1Pts = buildPoints(nikkeis, minN, maxN);
      line2Pts = buildPoints(fxs, minF, maxF);
    } else if (mode === 'macro') {
      const rates = history.map((h) => h.jpRate);
      const cpis = history.map((h) => h.cpi);
      const gdps = history.map((h) => h.realGdp);
      const all = [...rates, ...cpis, ...gdps, 0, 2];
      const minM = Math.min(...all) - 0.4;
      const maxM = Math.max(...all) + 0.4;

      line1Pts = buildPoints(rates, minM, maxM);
      line2Pts = buildPoints(cpis, minM, maxM);
      line3Pts = buildPoints(gdps, minM, maxM);

      legend1 = { label: '■ 金利', color: '#0F2342' };
      legend2 = { label: '┄ 物価', color: '#C53030' };
      legend3 = { label: '■ 景気成長', color: '#1E6B52' };
    } else {
      const trusts = history.map((h) => h.trust);
      const govs = history.map((h) => h.govRelation);

      line1Pts = buildPoints(trusts, 0, 100);
      line2Pts = buildPoints(govs, 0, 100);

      legend1 = { label: '■ 国民の支持', color: '#B78D28' };
      legend2 = { label: '┄ 政府との関係性', color: '#1E6B52' };
    }
  }

  return (
    <div className="mini-chart-card">
      <div className="chart-head-row">
        <div className="chart-mode-tabs">
          <button
            type="button"
            className={mode === 'market' ? 'active' : ''}
            onClick={() => handleMode('market')}
          >
            株価と円
          </button>
          <button
            type="button"
            className={mode === 'macro' ? 'active' : ''}
            onClick={() => handleMode('macro')}
          >
            金利と物価
          </button>
          <button
            type="button"
            className={mode === 'foundation' ? 'active' : ''}
            onClick={() => handleMode('foundation')}
          >
            支持と政府
          </button>
        </div>

        <div className="chart-legend">
          <span style={{ color: legend1.color }}>{legend1.label}</span>
          <span style={{ color: legend2.color }}>{legend2.label}</span>
          {legend3 && (
            <span style={{ color: legend3.color }}>{legend3.label}</span>
          )}
        </div>
      </div>

      {history.length < 2 ? (
        <div className="chart-empty-msg">
          第1回決定会合を採決すると推移グラフが描画されます
        </div>
      ) : (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mini-chart-svg"
          preserveAspectRatio="none"
        >
          <polyline
            fill="none"
            stroke={legend1.color}
            strokeWidth="2.2"
            points={line1Pts}
          />
          <polyline
            fill="none"
            stroke={legend2.color}
            strokeWidth="2.2"
            strokeDasharray="4 2"
            points={line2Pts}
          />
          {line3Pts && legend3 && (
            <polyline
              fill="none"
              stroke={legend3.color}
              strokeWidth="2"
              points={line3Pts}
            />
          )}
        </svg>
      )}
    </div>
  );
};
