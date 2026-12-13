import React, { useState } from 'react';
import { estimateEtfCompletionYears } from '../engine/economy';
import { playSelectSe } from '../engine/sound';
import { EtfPolicy, GameState } from '../types/game';
import { MiniChart } from './MiniChart';

interface CentralMonitorProps {
  state: GameState;
}

type PrimaryTab = 'chart' | 'finance' | 'global';

const ETF_POLICY_SHORT: Record<EtfPolicy, string> = {
  buy_large: '株を大量買い支え中',
  hold: '売らずに保有維持',
  sell_slow: '超ゆっくり売却中',
  sell_accel: '少しずつ売却中',
  sell_hard: '急いで大量売却中',
};

export const CentralMonitor: React.FC<CentralMonitorProps> = ({ state }) => {
  const [tab, setTab] = useState<PrimaryTab>('chart');

  const switchTab = (next: PrimaryTab) => {
    playSelectSe();
    setTab(next);
  };

  const bs = state.balanceSheet;
  const etfYears = estimateEtfCompletionYears(bs.etfBookTrillion, bs.etfPolicy);
  const rankDiff = state.initialWorldRank - state.worldRank;

  const posGain = Math.max(0, bs.etfUnrealizedTrillion);
  const negLoss = Math.abs(Math.min(0, bs.jgbUnrealizedTrillion));
  const totalPolar = Math.max(1, posGain + negLoss);
  const gainWidthPct = Math.round((posGain / totalPolar) * 100);
  const lossWidthPct = Math.round((negLoss / totalPolar) * 100);

  return (
    <section className="central-monitor">
      <div className="central-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'chart'}
          className={`central-tab-btn ${tab === 'chart' ? 'active' : ''}`}
          onClick={() => switchTab('chart')}
        >
          📈 推移グラフ
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'finance'}
          className={`central-tab-btn ${tab === 'finance' ? 'active' : ''}`}
          onClick={() => switchTab('finance')}
        >
          🏦 日銀の財布
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'global'}
          className={`central-tab-btn ${tab === 'global' ? 'active' : ''}`}
          onClick={() => switchTab('global')}
        >
          🌏 世界と比較
          <span
            className={`tab-mini-badge ${
              rankDiff > 0 ? 'up' : rankDiff < 0 ? 'down' : ''
            }`}
          >
            {state.worldRank}位
          </span>
        </button>
      </div>

      {tab === 'chart' && <MiniChart history={state.history} />}

      {tab === 'finance' && (
        <div className="monitor-panel finance-panel">
          <div className="macro-detail-grid">
            <div className="detail-cell">
              <span>景気の伸び(実質GDP)</span>
              <strong className={state.realGdp >= 0 ? 'pos' : 'neg'}>
                {state.realGdp >= 0 ? '+' : ''}
                {state.realGdp.toFixed(1)}%
              </strong>
            </div>
            <div className="detail-cell">
              <span>給料の実質伸び</span>
              <strong className={state.realWage >= 0 ? 'pos' : 'neg'}>
                {state.realWage >= 0 ? '+' : ''}
                {state.realWage.toFixed(1)}%
              </strong>
            </div>
            <div className="detail-cell">
              <span>長期金利(固定ローン基準)</span>
              <strong>{state.jgb10y.toFixed(2)}%</strong>
            </div>
            <div className="detail-cell">
              <span>円の買い物力(100基準)</span>
              <strong className={state.reer < 75 ? 'neg' : ''}>
                {state.reer.toFixed(1)}
              </strong>
            </div>
          </div>

          <div className="bs-box">
            <div className="bs-title-row">
              <strong>🏦 日銀が抱える資産と借金証書（家計簿）</strong>
              {bs.cumulativeRemittanceTrillion > 0 && (
                <span className="remit-pill">
                  国へ納めた株の売却益 +{bs.cumulativeRemittanceTrillion.toFixed(2)}兆円
                </span>
              )}
            </div>

            <div className="bs-item-row">
              <div className="bs-item-left">
                <span className="bs-name">日銀が買った日本株(ETF)</span>
                <small className="bs-sub">
                  {bs.etfBookTrillion <= 0
                    ? '保有なし'
                    : etfYears !== null && etfYears > 0
                    ? `${ETF_POLICY_SHORT[bs.etfPolicy]}（完済まで約${etfYears}年）`
                    : ETF_POLICY_SHORT[bs.etfPolicy]}
                </small>
              </div>
              <div className="bs-item-right">
                <strong>元本 {bs.etfBookTrillion.toFixed(1)}兆円</strong>
                <span
                  className={`bs-pl ${
                    bs.etfUnrealizedTrillion >= 0 ? 'pos' : 'neg'
                  }`}
                >
                  含み益 {bs.etfUnrealizedTrillion >= 0 ? '+' : ''}
                  {bs.etfUnrealizedTrillion.toFixed(1)}兆（時価
                  {bs.etfMarketTrillion.toFixed(1)}兆）
                </span>
              </div>
            </div>

            <div className="bs-item-row">
              <div className="bs-item-left">
                <span className="bs-name">日銀が抱える日本の国債</span>
                <small className="bs-sub">金利を上げるほど値下がりして含み損が増える</small>
              </div>
              <div className="bs-item-right">
                <strong>残高 {bs.jgbBookTrillion.toFixed(0)}兆円</strong>
                <span
                  className={`bs-pl ${
                    bs.jgbUnrealizedTrillion >= 0 ? 'pos' : 'neg'
                  }`}
                >
                  含み損益 {bs.jgbUnrealizedTrillion >= 0 ? '+' : ''}
                  {bs.jgbUnrealizedTrillion.toFixed(1)}兆円
                </span>
              </div>
            </div>

            {(posGain > 0 || negLoss > 0) && (
              <div className="bs-polar-bar-wrap">
                <div className="polar-labels">
                  <span className="pos">
                    株の含み益 +{posGain.toFixed(1)}兆
                  </span>
                  <span className="neg">
                    国債の含み損 -{negLoss.toFixed(1)}兆
                  </span>
                </div>
                <div className="polar-track">
                  <div
                    className="polar-gain"
                    style={{ width: `${gainWidthPct}%` }}
                  />
                  <div
                    className="polar-loss"
                    style={{ width: `${lossWidthPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="bs-item-row foreign-row">
              <div className="bs-item-left">
                <span className="bs-name">日本が持つアメリカ等の国債</span>
                <small className="bs-sub">
                  米国の長期金利 {state.peers[0].bond10y.toFixed(2)}% ｜ 外貨の弾薬{' '}
                  {state.fxReserves}
                </small>
              </div>
              <div className="bs-item-right">
                <strong>{bs.foreignBondTrillion.toFixed(1)}兆円</strong>
                <span className="bs-pl">
                  {bs.foreignBondPolicy === 'foreign_buy'
                    ? '買い増し中'
                    : bs.foreignBondPolicy === 'foreign_sell'
                    ? '売って円防衛中'
                    : 'そのまま利息受取'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'global' && (
        <div className="monitor-panel global-panel">
          <div className="global-kpi-row">
            <div className="global-kpi-box">
              <span className="gk-label">日本の国際競争力ランキング</span>
              <div className="gk-val-row">
                <strong>世界 {state.worldRank}位</strong>
                <em
                  className={`gk-diff ${
                    rankDiff > 0 ? 'pos' : rankDiff < 0 ? 'neg' : ''
                  }`}
                >
                  {rankDiff > 0
                    ? `▲+${rankDiff}アップ`
                    : rankDiff < 0
                    ? `▼${rankDiff}ダウン`
                    : `開始時${state.initialWorldRank}位`}
                </em>
              </div>
              <small>円安放置や不況が続くと世界順位が下がります</small>
            </div>

            <div className="global-kpi-box">
              <span className="gk-label">海外プロからの日銀信頼度</span>
              <div className="gk-val-row">
                <strong>{state.globalCredibility}</strong>
                <small> / 100点</small>
              </div>
              <small>円の買い物パワー: {state.reer.toFixed(1)}</small>
            </div>
          </div>

          <div className="global-table-wrap">
            <div className="gt-caption">
              世界の主要国と金利・物価を比べてみよう（金利が低い国のお金は売られやすい！）
            </div>
            <table className="global-compare-table">
              <thead>
                <tr>
                  <th>国・中銀</th>
                  <th>政策金利</th>
                  <th>長期金利</th>
                  <th>物価</th>
                  <th>景気成長</th>
                </tr>
              </thead>
              <tbody>
                <tr className="jp-row">
                  <td>
                    <strong>🇯🇵 日本(日銀)</strong>
                  </td>
                  <td>{state.jpRate.toFixed(2)}%</td>
                  <td>{state.jgb10y.toFixed(2)}%</td>
                  <td>
                    {state.cpi >= 0 ? '+' : ''}
                    {state.cpi.toFixed(1)}%
                  </td>
                  <td>
                    {state.realGdp >= 0 ? '+' : ''}
                    {state.realGdp.toFixed(1)}%
                  </td>
                </tr>
                {state.peers.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.id === 'US' ? '🇺🇸 ' : p.id === 'EU' ? '🇪🇺 ' : '🇬🇧 '}
                      {p.name}
                    </td>
                    <td>{p.policyRate.toFixed(2)}%</td>
                    <td>{p.bond10y.toFixed(2)}%</td>
                    <td>
                      {p.cpi >= 0 ? '+' : ''}
                      {p.cpi.toFixed(1)}%
                    </td>
                    <td>
                      {p.realGdp >= 0 ? '+' : ''}
                      {p.realGdp.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
