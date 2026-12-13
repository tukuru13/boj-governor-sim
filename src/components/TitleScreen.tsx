import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  BACKGROUND_ORDER,
  BACKGROUNDS,
  CREED_ORDER,
  POLICY_CREEDS,
} from '../data/backgrounds';
import { SCENARIO_ORDER, SCENARIOS } from '../data/scenarios';
import { TITLES_20 } from '../data/titles';
import { formatTurnDate } from '../engine/economy';
import { playSelectSe } from '../engine/sound';
import {
  BackgroundId,
  CollectionProgress,
  GameState,
  PolicyCreedId,
  ScenarioId,
} from '../types/game';
import { MicroAdSlot } from './MicroAdSlot';
import { SupportBox } from './SupportBox';
import { TitleEncyclopediaModal } from './TitleEncyclopediaModal';

interface TitleScreenProps {
  collection: CollectionProgress;
  unlockedTitles: string[];
  savedGame: GameState | null;
  onResume: () => void;
  onStart: (
    scenarioId: ScenarioId,
    backgroundId: BackgroundId,
    governorName: string,
    creedId: PolicyCreedId
  ) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  collection,
  unlockedTitles,
  savedGame,
  onResume,
  onStart,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>('2026');
  const [selectedBg, setSelectedBg] = useState<BackgroundId>('professor');
  const [selectedCreed, setSelectedCreed] =
    useState<PolicyCreedId>('price_stability');
  const [governorName, setGovernorName] = useState<string>('あなた');
  const [showEncyclopedia, setShowEncyclopedia] = useState<boolean>(false);
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);

  const clearedCount = SCENARIO_ORDER.filter(
    (id) => collection[id]?.cleared
  ).length;
  const totalTitlesCount = Object.keys(TITLES_20).length;

  const activeScenario = SCENARIOS[selectedScenario];
  const activeBg = BACKGROUNDS[selectedBg];

  const handleSelectScenario = (id: ScenarioId) => {
    playSelectSe();
    setSelectedScenario(id);
    // 選んだ時代と相性の良いおすすめタイプを自動セット（あとで自由に変更可）
    const rec = SCENARIOS[id].recommendedPreset;
    setSelectedBg(rec.backgroundId);
    setSelectedCreed(rec.creedId);
  };

  return (
    <div className="title-screen">
      <header className="banknote-hero">
        <div className="hero-top-meta">
          <span className="banknote-serial">NIPPON GINKO // VOL.1</span>
        </div>

        <div className="banknote-title-row">
          <div className="hanko-seal" aria-hidden="true">
            <span>総裁</span>
            <span>之印</span>
          </div>
          <div>
            <h1 className="hero-title">
              日銀総裁シミュレーション
              <span className="hero-sub">〜利上げと円安と世論の板挟み〜</span>
            </h1>
          </div>
        </div>

        <div className="everyday-hook-bubble">
          「金利が上がると住宅ローンがきついのに、なんで利上げするの？」
          <br />
          「円安や物価高って日銀が止められないの？」
          <span className="hook-answer">
            —— 今日からあなたが日銀のトップです。実際にレバーを動かして体験してみてください。
          </span>
        </div>

        <div className="rule-chips">
          <span>📅 リアル準拠：会合は毎月ではなく「年8回」</span>
          <span>⏱️ 5年間（全40回）・約3分</span>
        </div>

        <div className="collection-banner">
          <div className="collection-left">
            <span className="collection-label">4大時代クリア</span>
            <span className="collection-count">
              <strong>{clearedCount}</strong> / 4
            </span>
          </div>
          <button
            type="button"
            className="btn-encyclopedia-open"
            onClick={() => {
              playSelectSe();
              setShowEncyclopedia(true);
            }}
          >
            📖 二つ名図鑑 {unlockedTitles.length}/{totalTitlesCount}
          </button>
        </div>
      </header>

      {savedGame && (
        <div className="resume-banner">
          <div className="resume-info">
            <span className="resume-tag">途中のセーブデータあり</span>
            <strong>
              {SCENARIOS[savedGame.scenarioId].shortTitle}｜
              {savedGame.governorName}総裁
            </strong>
            <small>
              {formatTurnDate(savedGame.scenarioId, savedGame.turn)}（第
              {savedGame.turn}/{savedGame.maxTurns}回会合・1ドル{savedGame.usdJpy}
              円）
            </small>
          </div>
          <button type="button" className="btn-resume" onClick={onResume}>
            ▶ 続きから再開
          </button>
        </div>
      )}

      {/* 知識ゼロでも30秒でわかる超入門カンペ */}
      <div className="beginner-guide-card">
        <button
          type="button"
          className="beginner-guide-toggle"
          onClick={() => {
            playSelectSe();
            setShowCheatSheet((v) => !v);
          }}
        >
          <span>💡 経済に詳しくなくても大丈夫！30秒ルール解説</span>
          <strong>{showCheatSheet ? '閉じる ▲' : '見る ▼'}</strong>
        </button>
        {showCheatSheet && (
          <div className="beginner-guide-body">
            <div className="bg-rule-row up">
              <strong>🔼 金利を上げると…</strong>
              <p>
                円の価値が上がり（円高）、スーパーの物価高が落ち着きます。
                <br />
                ただし<strong>住宅ローンの返済が増え、株価や景気は冷えます。</strong>
              </p>
            </div>
            <div className="bg-rule-row down">
              <strong>🔽 金利を下げると…</strong>
              <p>
                住宅ローンが楽になり、会社がお金を借りやすくなって株高・好景気に！
                <br />
                ただし<strong>円安が進んで輸入品や電気代・食費が値上がりします。</strong>
              </p>
            </div>
            <p className="bg-rule-foot">
              ※日銀の決定会合は<strong>実際と同じ「年8回（約1.5ヶ月に1回）」</strong>開催。5年間（40回）クビにならずに乗り切ればクリアです！
            </p>
          </div>
        )}
      </div>

      <section className="panel-section">
        <h2 className="section-heading">STEP 1：いつの日本を指揮する？</h2>
        <div className="scenario-grid">
          {SCENARIO_ORDER.map((id) => {
            const sc = SCENARIOS[id];
            const prog = collection[id];
            const isSelected = selectedScenario === id;
            return (
              <button
                key={id}
                type="button"
                className={`scenario-card era-${id} ${
                  isSelected ? 'selected' : ''
                }`}
                onClick={() => handleSelectScenario(id)}
              >
                <div className="scenario-card-top">
                  <span className="era-pill">
                    {sc.startYear}年（{sc.eraLabel}）
                  </span>
                  {prog ? (
                    <span className={`rank-pill rank-${prog.bestRank}`}>
                      最高 {prog.bestRank} {prog.cleared ? '✓' : ''}
                    </span>
                  ) : sc.isDefault ? (
                    <span className="default-pill">一番人気</span>
                  ) : null}
                </div>
                <div className="scenario-card-title">{sc.title}</div>
                <div className="scenario-card-meta">
                  <span>金利 {sc.initialStats.jpRate.toFixed(2)}%</span>
                  <span>1ドル {sc.initialStats.usdJpy}円</span>
                  <span>
                    物価 {sc.initialStats.cpi >= 0 ? '+' : ''}
                    {sc.initialStats.cpi}%
                  </span>
                </div>
                <div className="scenario-card-diff">{sc.difficulty}</div>
              </button>
            );
          })}
        </div>

        <div className="scenario-brief">
          <div className="brief-header">
            <strong>📌 この時代の状況（{activeScenario.shortTitle}）</strong>
            <span className="media-style-tag">
              世間の声：{activeScenario.mediaStyleLabel}
            </span>
          </div>
          <p>{activeScenario.mission}</p>
        </div>
      </section>

      <section className="panel-section">
        <h2 className="section-heading">STEP 2：あなたの総裁タイプを選ぶ</h2>

        <div className="name-input-row">
          <label htmlFor="gov-name">総裁の名前</label>
          <input
            id="gov-name"
            type="text"
            maxLength={16}
            value={governorName}
            onChange={(e) => setGovernorName(e.target.value)}
            placeholder="あなた（自由に入力OK）"
          />
        </div>

        <div className="bg-list">
          {BACKGROUND_ORDER.map((bgId) => {
            const bg = BACKGROUNDS[bgId];
            const isSelected = selectedBg === bgId;
            return (
              <button
                key={bgId}
                type="button"
                className={`bg-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  playSelectSe();
                  setSelectedBg(bgId);
                }}
              >
                <div className="bg-card-head">
                  <span className="bg-name">{bg.name}</span>
                  <span className="bg-badge">{bg.badge}</span>
                </div>
                <div className="bg-effects">
                  <span className="pro">◎ 得意：{bg.pros}</span>
                  <span className="con">△ 弱点：{bg.cons}</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="bg-detail-note">{activeBg.description}</div>

        <div className="sub-label" style={{ marginTop: '12px' }}>
          一番大切にしたい方針（ボーナス効果）
        </div>
        <div className="creed-list">
          {CREED_ORDER.map((cId) => {
            const c = POLICY_CREEDS[cId];
            const isSelected = selectedCreed === cId;
            return (
              <button
                key={cId}
                type="button"
                className={`creed-btn ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  playSelectSe();
                  setSelectedCreed(cId);
                }}
              >
                <strong>{c.name}</strong>
                <span>{c.summary}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="start-cta-wrap">
        <button
          type="button"
          className="btn-primary-lg"
          onClick={() =>
            onStart(selectedScenario, selectedBg, governorName, selectedCreed)
          }
        >
          🏛️ 日銀総裁に就任する！（全40回の会合へ）
        </button>
      </div>

      <SupportBox placement="title" collection={collection} />

      <MicroAdSlot variant="minimal-line" />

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
          ※本作品はフィクションの経済体験ゲームです。実際の日本銀行の制度（年8回の金融政策決定会合など）や歴史局面を参考にしていますが、ゲーム内の数値や出来事はすべてシミュレーション用にデフォルメされたものであり、特定の投資行動や金融商品を推奨・助言するものではありません。
        </p>
      </footer>

      {showEncyclopedia && (
        <TitleEncyclopediaModal
          unlockedIds={unlockedTitles}
          onClose={() => setShowEncyclopedia(false)}
        />
      )}
    </div>
  );
};
