import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SCENARIOS } from '../data/scenarios';
import { generateShareCardDataUrl } from '../engine/shareCard';
import {
  CollectionProgress,
  EvaluationResult,
  GameState,
} from '../types/game';
import { MicroAdSlot } from './MicroAdSlot';
import { SupportBox } from './SupportBox';

interface ResultScreenProps {
  state: GameState;
  evaluation: EvaluationResult;
  collection: CollectionProgress;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  state,
  evaluation,
  collection,
  onRestart,
}) => {
  const [cardUrl, setCardUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [copiedChronicle, setCopiedChronicle] = useState(false);

  const cfg = SCENARIOS[state.scenarioId];
  const rankDiff = state.initialWorldRank - state.worldRank;
  const rankDiffShort =
    rankDiff > 0
      ? `+${rankDiff}ランク改善！`
      : rankDiff < 0
      ? `${rankDiff}ランク後退`
      : '順位維持';

  useEffect(() => {
    const url = generateShareCardDataUrl(state, evaluation);
    setCardUrl(url);
  }, [state, evaluation]);

  const handleDownload = () => {
    if (!cardUrl) return;
    const a = document.createElement('a');
    a.href = cardUrl;
    a.download = `boj_sim_${state.scenarioId}_rank_${evaluation.rank}.png`;
    a.click();
  };

  const bs = state.balanceSheet;
  const shareText = `${evaluation.extraHeadline}\n【日銀総裁シミュレーション】${cfg.shortTitle}で評価「${evaluation.rank}」（${evaluation.titleName}）を獲得！\n🌏国際競争力：世界${state.initialWorldRank}位→${state.worldRank}位（${rankDiffShort}）\n📊日銀財務：ETF含み${bs.etfUnrealizedTrillion >= 0 ? '+' : ''}${bs.etfUnrealizedTrillion.toFixed(1)}兆 / 国債評価${bs.jgbUnrealizedTrillion >= 0 ? '+' : ''}${bs.jgbUnrealizedTrillion.toFixed(1)}兆\n${SITE_CONFIG.hashtag}`;

  const handleShareX = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyThreads = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const handleCopyChronicle = async () => {
    const lines = state.chronicle
      .slice(-10)
      .map((c) => `・${c.dateLabel} [${c.tag}] ${c.text}`)
      .join('\n');
    const fullText = `${shareText}\n\n【総裁任期ハイライト年表】\n${lines}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedChronicle(true);
      setTimeout(() => setCopiedChronicle(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="result-screen">
      <div className="result-header">
        <div className="result-badge">
          {evaluation.rank === 'F'
            ? `第${state.turn}回会合で途中退陣`
            : '5年間（全40回会合）任期満了！'}
        </div>
        <div className="extra-newspaper-banner">
          <span className="extra-tag">新聞1面・号外</span>
          <h1 className="extra-headline">{evaluation.extraHeadline}</h1>
        </div>
      </div>

      <div className="result-summary-card">
        <div className="result-rank-row">
          <div className={`rank-stamp rank-${evaluation.rank}`}>
            <span>歴史評価</span>
            <strong>{evaluation.rank}</strong>
          </div>
          <div className="result-title-info">
            <div className="result-era">
              {cfg.shortTitle}｜{state.governorName} 総裁
            </div>
            <div className="result-nickname">「{evaluation.titleName}」</div>
            <p className="result-ending-desc">{evaluation.endingSummary}</p>
          </div>
        </div>

        <div className="hist-compare-box">
          <div className="hist-label">【史実との比較】</div>
          <p>{evaluation.historicalComparison}</p>
        </div>

        <div className="growth-diag-box">
          <div className="diag-label">【実質GDP・物価バランス診断】</div>
          <p>{evaluation.growthDiagnosis}</p>
        </div>

        <div className="intl-bs-eval-grid">
          <div className="eval-sub-card">
            <div className="esc-label">🌏 国際競争力への寄与</div>
            <div className="esc-main">{evaluation.competitivenessSummary}</div>
          </div>
          <div className="eval-sub-card">
            <div className="esc-label">🏦 日銀財務・外債バランスシート着地</div>
            <div className="esc-main">{evaluation.balanceSheetSummary}</div>
          </div>
        </div>

        <div className="result-metrics-row">
          <div>
            <span>金利 / 長期金利</span>
            <strong>
              {state.jpRate.toFixed(2)}% / {state.jgb10y.toFixed(2)}%
            </strong>
          </div>
          <div>
            <span>最終1ドル</span>
            <strong>{state.usdJpy.toFixed(1)}円</strong>
          </div>
          <div>
            <span>最終株価</span>
            <strong>{Math.round(state.nikkei).toLocaleString()}円</strong>
          </div>
          <div>
            <span>物価 / 景気成長</span>
            <strong>
              {state.cpi >= 0 ? '+' : ''}
              {state.cpi.toFixed(1)}% / {state.realGdp >= 0 ? '+' : ''}
              {state.realGdp.toFixed(1)}%
            </strong>
          </div>
        </div>
      </div>

      {cardUrl && (
        <div className="canvas-preview-wrap">
          <div className="preview-label">SNSシェア用 通知表カード（1080×1080）</div>
          <img
            src={cardUrl}
            alt="日銀総裁シミュレーション 通知表カード"
            className="share-card-img"
          />
        </div>
      )}

      <div className="share-actions">
        <button
          type="button"
          className="btn-share-save"
          onClick={handleDownload}
        >
          画像を保存する
        </button>
        <button type="button" className="btn-share-x" onClick={handleShareX}>
          Xで結果をポスト
        </button>
        <button
          type="button"
          className="btn-share-copy"
          onClick={handleCopyThreads}
        >
          {copied ? 'コピーしました！' : '結果をコピー（Threads用）'}
        </button>
      </div>

      {state.chronicle.length > 0 && (
        <section className="chronicle-card">
          <div className="chronicle-head">
            <h3>📜 総裁任期ハイライト年表（決断回顧録）</h3>
            <button
              type="button"
              className="btn-copy-chronicle"
              onClick={handleCopyChronicle}
            >
              {copiedChronicle ? '✓ 年表コピー済' : '年表つきでコピー'}
            </button>
          </div>
          <ul className="chronicle-list">
            {state.chronicle.slice(-12).map((item, idx) => (
              <li key={idx} className="chronicle-item">
                <div className="chronicle-meta">
                  <span className="chronicle-date">{item.dateLabel}</span>
                  <span className="chronicle-tag">{item.tag}</span>
                </div>
                <p className="chronicle-text">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <SupportBox
        placement="result"
        state={state}
        evaluation={evaluation}
        collection={collection}
      />

      <button type="button" className="btn-primary-lg" onClick={onRestart}>
        タイトルへ戻る（別シナリオ・再挑戦）
      </button>

      <MicroAdSlot variant="footnote" state={state} />

      <footer className="app-footer">
        <p className="credit-line">
          制作：{SITE_CONFIG.studioName}｜{' '}
          <a href={SITE_CONFIG.noteUrl} target="_blank" rel="noopener noreferrer">
            開発裏話（note）
          </a>{' '}
          /{' '}
          <a
            href={SITE_CONFIG.fanLetterUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            応援・ファンレター
          </a>
        </p>
        <p className="disclaimer-line">
          ※本作品はフィクションのシミュレーションゲームです。特定の金融商品や投資行動を推奨・助言するものではありません。
        </p>
      </footer>
    </div>
  );
};
