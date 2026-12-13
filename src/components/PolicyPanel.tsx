import React, { useEffect, useState } from 'react';
import { SCENARIOS } from '../data/scenarios';
import {
  estimateEtfCompletionYears,
  getUniversalPolicyForecast,
} from '../engine/economy';
import { playSelectSe } from '../engine/sound';
import {
  EtfPolicy,
  ForeignBondPolicy,
  GameState,
  PressTone,
  RateDelta,
} from '../types/game';

interface PolicyPanelProps {
  state: GameState;
  onDecide: (
    rateDelta: RateDelta,
    tone: PressTone,
    commandId: string | null,
    etfPolicy: EtfPolicy,
    foreignBondPolicy: ForeignBondPolicy
  ) => void;
  onSkipOneYear: (
    rateDelta: RateDelta,
    tone: PressTone,
    etfPolicy: EtfPolicy,
    foreignBondPolicy: ForeignBondPolicy
  ) => void;
}

const RATE_OPTIONS: { value: RateDelta; label: string; sub: string }[] = [
  { value: 0.5, label: '大きく上げる', sub: '+0.50%' },
  { value: 0.25, label: '少し上げる', sub: '+0.25%' },
  { value: 0, label: '動かさない', sub: '±0%' },
  { value: -0.25, label: '少し下げる', sub: '-0.25%' },
  { value: -0.5, label: '大きく下げる', sub: '-0.50%' },
];

const TONE_OPTIONS: { value: PressTone; quote: string; sub: string }[] = [
  {
    value: 'hawkish',
    quote: '「まだ利上げするぞ」',
    sub: '円高・物価抑制 ／ 株と政府評価は逆風',
  },
  {
    value: 'neutral',
    quote: '「データを見て慎重に」',
    sub: '市場を驚かせない無難な答弁',
  },
  {
    value: 'dovish',
    quote: '「当面は上げないよ」',
    sub: '株高・官邸ニコニコ ／ 円安へ',
  },
  {
    value: 'verbal',
    quote: '「為替の暴走は許さん！」',
    sub: '行き過ぎた円安・円高を言葉で牽制',
  },
];

const ETF_SUMMARY_LABEL: Record<EtfPolicy, string> = {
  buy_large: '株を大量買入',
  hold: 'そのまま維持',
  sell_slow: '超ゆっくり売却',
  sell_accel: '少しずつ売却',
  sell_hard: '急いで大量売却',
};

const FB_SUMMARY_LABEL: Record<ForeignBondPolicy, string> = {
  foreign_buy: '買い増し',
  foreign_hold: 'そのまま',
  foreign_sell: '売って円防衛',
};

export const PolicyPanel: React.FC<PolicyPanelProps> = ({
  state,
  onDecide,
  onSkipOneYear,
}) => {
  const [rateDelta, setRateDelta] = useState<RateDelta>(0);
  const [tone, setTone] = useState<PressTone>('neutral');
  const [selectedCmd, setSelectedCmd] = useState<string | null>(null);
  const [etfPolicy, setEtfPolicy] = useState<EtfPolicy>(
    state.balanceSheet.etfPolicy
  );
  const [foreignBondPolicy, setForeignBondPolicy] =
    useState<ForeignBondPolicy>(state.balanceSheet.foreignBondPolicy);
  const [showAssetDrawer, setShowAssetDrawer] = useState<boolean>(false);
  const [showSkipConfirm, setShowSkipConfirm] = useState<boolean>(false);

  useEffect(() => {
    setEtfPolicy(state.balanceSheet.etfPolicy);
  }, [state.balanceSheet.etfPolicy, state.scenarioId]);

  useEffect(() => {
    setForeignBondPolicy(state.balanceSheet.foreignBondPolicy);
  }, [state.balanceSheet.foreignBondPolicy, state.scenarioId]);

  const cfg = SCENARIOS[state.scenarioId];
  const bs = state.balanceSheet;
  const hasEtf = bs.etfBookTrillion > 0.05;
  const canBuyEtf = cfg.initialStats.allowEtfBuyLarge;
  const currentEtfYears = estimateEtfCompletionYears(
    bs.etfBookTrillion,
    etfPolicy
  );

  const nextRatePreview = Math.max(
    -0.5,
    Math.min(9.0, Math.round((state.jpRate + rateDelta) * 100) / 100)
  );

  const forecast = getUniversalPolicyForecast(
    state,
    rateDelta,
    tone,
    selectedCmd,
    etfPolicy,
    foreignBondPolicy
  );

  const handleSubmit = () => {
    onDecide(rateDelta, tone, selectedCmd, etfPolicy, foreignBondPolicy);
    setSelectedCmd(null);
  };

  const handleConfirmSkip = () => {
    setShowSkipConfirm(false);
    setSelectedCmd(null);
    onSkipOneYear(rateDelta, tone, etfPolicy, foreignBondPolicy);
  };

  const etfOptions: {
    value: EtfPolicy;
    label: string;
    desc: string;
    disabled: boolean;
  }[] = [
    {
      value: 'buy_large',
      label: '株(ETF)を大量に買い支える（月5,000億円）',
      desc: canBuyEtf
        ? '株価が上がる ／ 海外から「官製相場」と批判される'
        : '2008・2013年編のみ選択できます',
      disabled: !canBuyEtf,
    },
    {
      value: 'hold',
      label: '売らず買わず、そのまま持っておく',
      desc: '株価への影響なし',
      disabled: false,
    },
    {
      value: 'sell_slow',
      label: `超ゆっくり売る（年3,300億${
        hasEtf
          ? `・約${Math.max(1, Math.round(bs.etfBookTrillion / 0.33))}年`
          : ''
      }）`,
      desc: '株価をほぼ傷つけずに少しずつ正常化',
      disabled: !hasEtf,
    },
    {
      value: 'sell_accel',
      label: `現実ペースで売る（年8,600億${
        hasEtf
          ? `・約${Math.max(1, Math.round(bs.etfBookTrillion / 0.86))}年`
          : ''
      }）`,
      desc: '売却益が国の財源になり政府評価UP ／ 株は少し重くなる',
      disabled: !hasEtf,
    },
    {
      value: 'sell_hard',
      label: `急いで大量に売る（年3兆円${
        hasEtf
          ? `・約${Math.max(1, Math.round(bs.etfBookTrillion / 3.0))}年`
          : ''
      }）`,
      desc: '国の収入は大増収で政府大喜び ／ 株価急落リスク大！',
      disabled: !hasEtf,
    },
  ];

  return (
    <section className="policy-panel">
      <div className="desk-header-ribbon">
        <span>🏛️ 総裁の決断デスク</span>
        <small>年8回開催・約1.5ヶ月進行</small>
      </div>

      <div className="policy-block">
        <div className="policy-label">
          <span>STEP 1：金利のレバーをどうする？</span>
          <span className="next-rate-badge">
            {state.jpRate.toFixed(2)}% → <strong>{nextRatePreview.toFixed(2)}%</strong>
          </span>
        </div>
        <div className="rate-btn-grid">
          {RATE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`choice-btn ${rateDelta === opt.value ? 'active' : ''}`}
              onClick={() => {
                playSelectSe();
                setRateDelta(opt.value);
              }}
            >
              <strong>{opt.label}</strong>
              <span>{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="policy-block">
        <div className="policy-label">
          <span>STEP 2：15時30分・記者会見のマイクで何を語る？</span>
        </div>
        <div className="tone-btn-grid">
          {TONE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`choice-btn press-quote-btn ${
                tone === opt.value ? 'active' : ''
              }`}
              onClick={() => {
                playSelectSe();
                setTone(opt.value);
              }}
            >
              <strong>{opt.quote}</strong>
              <span>{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="policy-block">
        <div className="policy-label">
          <span>STEP 3：ここぞの切り札（任意・3回休み）</span>
          {(state.scenarioId === '2026' || state.scenarioId === '2008') && (
            <span className="fx-reserves-pill">
              外貨の弾薬: {state.fxReserves}
            </span>
          )}
        </div>
        <div className="cmd-btn-grid">
          {cfg.commands.map((cmd) => {
            const cd = state.commandCooldowns[cmd.id] ?? 0;
            const needsReserves =
              cmd.id === 'fx_intervene' || cmd.id === 'g7_intervene';
            const noReserves = needsReserves && state.fxReserves < 25;
            const disabled = cd > 0 || noReserves;
            const isSelected = selectedCmd === cmd.id;

            return (
              <button
                key={cmd.id}
                type="button"
                disabled={disabled}
                className={`cmd-btn ${isSelected ? 'active' : ''} ${
                  disabled ? 'disabled' : ''
                }`}
                onClick={() => {
                  playSelectSe();
                  setSelectedCmd(isSelected ? null : cmd.id);
                }}
              >
                <div className="cmd-head">
                  <strong>{cmd.name}</strong>
                  {cd > 0 ? (
                    <span className="cd-badge">あと{cd}回休み</span>
                  ) : noReserves ? (
                    <span className="cd-badge">弾薬不足</span>
                  ) : isSelected ? (
                    <span className="cd-badge on">使う！</span>
                  ) : null}
                </div>
                <div className="cmd-effect">{cmd.effectSummary}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 全総裁タイプ標準搭載：先読みナビ＆優しい1行注釈 */}
      <div className="plain-preview-box">
        <div className="pp-title">🧭 先読みナビ（この決定による変化の予想）</div>
        <div className="pp-tags">
          {forecast.arrows.map((a, idx) => (
            <span key={idx} className={`pp-tag dir-${a.dir}`}>
              {a.text}
            </span>
          ))}
        </div>
        <p className="pp-guide-line">💡 {forecast.guideLine}</p>
        <div className="pp-prof-extra">{forecast.lagNote}</div>
      </div>

      {/* 上級設定（ETF・米国債） */}
      <div className="asset-drawer-wrap">
        <button
          type="button"
          className={`asset-drawer-toggle ${showAssetDrawer ? 'open' : ''}`}
          onClick={() => {
            playSelectSe();
            setShowAssetDrawer((v) => !v);
          }}
        >
          <span className="adt-left">
            ⚙️ 上級設定（日銀の株・米国債）：
            <strong>
              {!hasEtf && etfPolicy !== 'buy_large'
                ? '株なし'
                : `${ETF_SUMMARY_LABEL[etfPolicy]}${
                    currentEtfYears ? `(約${currentEtfYears}年)` : ''
                  }`}
            </strong>
            {' ／ '}
            <strong>米国債:{FB_SUMMARY_LABEL[foreignBondPolicy]}</strong>
          </span>
          <span className="adt-arrow">
            {showAssetDrawer ? '閉じる ▲' : '開く ▼'}
          </span>
        </button>

        {showAssetDrawer && (
          <div className="asset-drawer-body">
            <div className="asset-sub-block">
              <div className="asset-sub-head">
                <span>
                  日銀が持っている日本株（ETF）の運用（元本{' '}
                  {bs.etfBookTrillion.toFixed(1)}兆円）
                </span>
                {hasEtf && (
                  <small>
                    含み益 {bs.etfUnrealizedTrillion >= 0 ? '+' : ''}
                    {bs.etfUnrealizedTrillion.toFixed(1)}兆円
                  </small>
                )}
              </div>
              <div className="etf-option-list">
                {etfOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={opt.disabled}
                    className={`etf-opt-btn ${
                      etfPolicy === opt.value ? 'active' : ''
                    } ${opt.disabled ? 'disabled' : ''}`}
                    onClick={() => {
                      playSelectSe();
                      setEtfPolicy(opt.value);
                    }}
                  >
                    <strong>{opt.label}</strong>
                    <span>{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="asset-sub-block">
              <div className="asset-sub-head">
                <span>
                  日本が持つアメリカの国債（残高{' '}
                  {bs.foreignBondTrillion.toFixed(1)}兆円）
                </span>
                <small>米国の長期金利 {state.peers[0].bond10y.toFixed(2)}%</small>
              </div>
              <div className="fb-option-grid">
                <button
                  type="button"
                  className={`choice-btn ${
                    foreignBondPolicy === 'foreign_buy' ? 'active' : ''
                  }`}
                  onClick={() => {
                    playSelectSe();
                    setForeignBondPolicy('foreign_buy');
                  }}
                >
                  <strong>買い増す</strong>
                  <span>+1.5兆・円安方向</span>
                </button>
                <button
                  type="button"
                  className={`choice-btn ${
                    foreignBondPolicy === 'foreign_hold' ? 'active' : ''
                  }`}
                  onClick={() => {
                    playSelectSe();
                    setForeignBondPolicy('foreign_hold');
                  }}
                >
                  <strong>そのまま</strong>
                  <span>利息を受け取る</span>
                </button>
                <button
                  type="button"
                  disabled={bs.foreignBondTrillion < 2.0}
                  className={`choice-btn ${
                    foreignBondPolicy === 'foreign_sell' ? 'active' : ''
                  }`}
                  onClick={() => {
                    playSelectSe();
                    setForeignBondPolicy('foreign_sell');
                  }}
                >
                  <strong>売って円を買う</strong>
                  <span>-2.0兆・円高防衛</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="decision-cta-stack">
        <button type="button" className="btn-decide" onClick={handleSubmit}>
          🎤 決定を発表し、15:30 記者会見へ（次の会合へ）
        </button>
        <button
          type="button"
          className="btn-skip-year"
          onClick={() => {
            playSelectSe();
            setShowSkipConfirm(true);
          }}
        >
          ⏩ 現在の方針で1年（12ヶ月）スキップ
        </button>
      </div>

      {showSkipConfirm && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="confirm-modal">
            <h3 className="confirm-title">⏩ 1年スキップの確認</h3>
            <p className="confirm-body">
              現在の政策方針のまま1年間（12ヶ月）スキップします。よろしいですか？
            </p>
            <p className="confirm-note">
              ※途中で重大イベントや退陣ラインに達した場合は自動的に停止します
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn-confirm-cancel"
                onClick={() => setShowSkipConfirm(false)}
              >
                キャンセル
              </button>
              <button
                type="button"
                className="btn-confirm-ok"
                onClick={handleConfirmSkip}
              >
                1年スキップを実行
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
