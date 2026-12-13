import React, { useState } from 'react';
import { SCENARIOS } from '../data/scenarios';
import {
  getGovRelationStatus,
  getMacroRegimeLabel,
  getMeetingCalendarInfo,
} from '../engine/economy';
import {
  isSoundEnabled,
  playSelectSe,
  setSoundEnabled,
} from '../engine/sound';
import { GameState } from '../types/game';

interface DashboardHeaderProps {
  state: GameState;
  onQuit: () => void;
}

function formatDelta(
  val: number | undefined,
  decimals: number,
  suffix = ''
): string | null {
  if (val === undefined || Math.abs(val) < (decimals === 0 ? 1 : 0.05)) {
    return null;
  }
  const sign = val > 0 ? '+' : '';
  const num =
    decimals === 0 ? Math.round(val).toLocaleString() : val.toFixed(decimals);
  return `${sign}${num}${suffix}`;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  state,
  onQuit,
}) => {
  const [seOn, setSeOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSe = () => {
    const next = !seOn;
    setSoundEnabled(next);
    setSeOn(next);
    if (next) playSelectSe();
  };

  const cfg = SCENARIOS[state.scenarioId];
  const cal = getMeetingCalendarInfo(state.scenarioId, state.turn);
  const progressPct = Math.round((state.turn / state.maxTurns) * 100);

  const nikkeiChangePct = Math.round(
    ((state.nikkei - cfg.initialStats.nikkei) / cfg.initialStats.nikkei) * 100
  );

  const regime = getMacroRegimeLabel(state.realGdp, state.cpi);
  const govStatus = getGovRelationStatus(state.govRelation);
  const d = state.lastDeltas;

  const isCpiDanger = state.cpi >= 4.8 || state.cpi <= -1.2;
  const isFxDanger =
    state.usdJpy <= 76 || state.usdJpy >= cfg.initialStats.usdJpy + 35;
  const isTrustDanger = state.trust <= 20;
  const isGovDanger = state.govRelation <= 29 || state.govRelation >= 90;
  const isNikkeiDanger = nikkeiChangePct <= -32;
  const isGdpDanger = state.realGdp <= -1.5;

  const rateDeltaTxt = formatDelta(d?.jpRate, 2, '%');
  const fxDeltaTxt = formatDelta(d?.usdJpy, 1, '円');
  const nikkeiDeltaTxt = formatDelta(d?.nikkei, 0, '円');
  const cpiDeltaTxt = formatDelta(d?.cpi, 2, '%');
  const trustDeltaTxt = formatDelta(d?.trust, 0);
  const govDeltaTxt = formatDelta(d?.govRelation, 0);

  return (
    <header className={`dash-header era-${state.scenarioId}`}>
      <div className="dash-top-row">
        <div className="dash-title-group">
          <span className="dash-era-badge">{cfg.shortTitle}</span>
          <span className="dash-gov-name">{state.governorName} 総裁</span>
        </div>
        <div className="dash-header-actions">
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={handleToggleSe}
            aria-label="効果音の切り替え"
          >
            {seOn ? '🔊 SE' : '🔇 消音'}
          </button>
          <button type="button" className="btn-ghost-sm" onClick={onQuit}>
            中断
          </button>
        </div>
      </div>

      <div className="dash-date-row">
        <div className="dash-date-left">
          <span className="dash-date">{cal.dateLabel}</span>
          {cal.isOutlookReport && (
            <span className="outlook-report-pill">📊 展望レポート回</span>
          )}
        </div>
        <div className="dash-turn">
          第 <strong>{state.turn}</strong> / {state.maxTurns}回 会合
        </div>
      </div>

      <div className="turn-progress-bar">
        <div
          className="turn-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 会見テロップ1行演出 */}
      {state.pressTelop && (
        <div key={`telop_${state.turn}`} className="press-telop-strip">
          <span className="telop-live-tag">会見速報</span>
          <span className="telop-msg">{state.pressTelop}</span>
        </div>
      )}

      <div className="regime-status-bar">
        <span className={`regime-pill tone-${regime.tone}`}>{regime.label}</span>
        <span className="jgb-mini-tag">
          長期金利 <strong>{state.jgb10y.toFixed(2)}%</strong> ｜ 競争力{' '}
          <strong>{state.worldRank}位</strong>
        </span>
      </div>

      <div className="metrics-grid" key={`metrics_${state.turn}`}>
        <div className="metric-box">
          <span className="metric-label">
            🏦 金利(日本/米国)
            {rateDeltaTxt && <em className="delta-tag flash">{rateDeltaTxt}</em>}
          </span>
          <span className="metric-val">
            {state.jpRate.toFixed(2)}% <small>/ 米{state.usRate.toFixed(2)}%</small>
          </span>
        </div>

        <div className={`metric-box ${isFxDanger ? 'danger' : ''}`}>
          <span className="metric-label">
            💴 1ドルの値段
            {fxDeltaTxt && <em className="delta-tag flash">{fxDeltaTxt}</em>}
          </span>
          <span className="metric-val">{state.usdJpy.toFixed(1)}円</span>
        </div>

        <div className={`metric-box ${isNikkeiDanger ? 'danger' : ''}`}>
          <span className="metric-label">
            📈 株価(日経平均)
            {nikkeiDeltaTxt && (
              <em
                className={`delta-tag flash ${
                  (d?.nikkei ?? 0) >= 0 ? 'pos' : 'neg'
                }`}
              >
                {nikkeiDeltaTxt}
              </em>
            )}
          </span>
          <span className="metric-val">
            {Math.round(state.nikkei).toLocaleString()}円
            <small className={nikkeiChangePct >= 0 ? 'up' : 'down'}>
              ({nikkeiChangePct >= 0 ? '+' : ''}
              {nikkeiChangePct}%)
            </small>
          </span>
        </div>

        <div className={`metric-box ${isCpiDanger || isGdpDanger ? 'danger' : ''}`}>
          <span className="metric-label">
            🛒 物価 / 景気成長
            {cpiDeltaTxt && <em className="delta-tag flash">{cpiDeltaTxt}</em>}
          </span>
          <span className="metric-val">
            {state.cpi >= 0 ? '+' : ''}
            {state.cpi.toFixed(1)}%{' '}
            <small className={state.realGdp >= 0 ? 'up' : 'down'}>
              / 景気{state.realGdp >= 0 ? '+' : ''}
              {state.realGdp.toFixed(1)}%
            </small>
          </span>
        </div>

        <div className={`metric-box ${isTrustDanger ? 'danger' : ''}`}>
          <span className="metric-label">
            🗣️ 国民の支持
            {trustDeltaTxt && (
              <em
                className={`delta-tag flash ${
                  (d?.trust ?? 0) >= 0 ? 'pos' : 'neg'
                }`}
              >
                {trustDeltaTxt}
              </em>
            )}
          </span>
          <span className="metric-val">
            {state.trust} <small>/ 100</small>
          </span>
        </div>

        <div
          className={`metric-box ${isGovDanger ? 'danger' : ''}`}
          title={govStatus.note}
        >
          <span className="metric-label">
            🏛️ 政府との関係性
            {govDeltaTxt && (
              <em
                className={`delta-tag flash ${
                  (d?.govRelation ?? 0) >= 0 ? 'pos' : 'neg'
                }`}
              >
                {govDeltaTxt}
              </em>
            )}
          </span>
          <span className="metric-val gov-rel-val">
            {state.govRelation}
            <span className={`gov-rel-badge tone-${govStatus.tone}`}>
              {govStatus.label}
            </span>
          </span>
        </div>
      </div>

      {cfg.specialParamLabel && (
        <div className="special-param-bar">
          <div className="sp-top">
            <span>⚠️ {cfg.specialParamLabel}</span>
            <strong>{state.specialParam} / 100</strong>
          </div>
          <div className="sp-track">
            <div
              className={`sp-fill ${state.specialParam >= 80 ? 'danger' : ''}`}
              style={{ width: `${state.specialParam}%` }}
            />
          </div>
        </div>
      )}
    </header>
  );
};
