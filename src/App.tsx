import { useMemo, useState } from 'react';
import { CentralMonitor } from './components/CentralMonitor';
import { DashboardHeader } from './components/DashboardHeader';
import { EventModal } from './components/EventModal';
import { NewsTicker } from './components/NewsTicker';
import { PolicyPanel } from './components/PolicyPanel';
import { ResultScreen } from './components/ResultScreen';
import { TitleScreen } from './components/TitleScreen';
import { TrilemmaMonitor } from './components/TrilemmaMonitor';
import {
  applyEventChoice,
  clearAutosave,
  createInitialState,
  executeOneYearSkip,
  executePolicyTurn,
  loadAutosave,
  saveAutosave,
} from './engine/economy';
import {
  evaluateGame,
  loadCollectionProgress,
  loadUnlockedTitles,
  saveCollectionProgress,
} from './engine/evaluator';
import {
  playDecisionSe,
  playEventAlertSe,
  playResultSe,
  playSelectSe,
} from './engine/sound';
import {
  BackgroundId,
  CollectionProgress,
  EtfPolicy,
  ForeignBondPolicy,
  GameState,
  PolicyCreedId,
  PressTone,
  RateDelta,
  ScenarioId,
  SkipDigest,
} from './types/game';

export function App() {
  const [collection, setCollection] = useState<CollectionProgress>(() =>
    loadCollectionProgress()
  );
  const [unlockedTitles, setUnlockedTitles] = useState<string[]>(() =>
    loadUnlockedTitles()
  );
  const [savedGame, setSavedGame] = useState<GameState | null>(() =>
    loadAutosave()
  );
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [skipDigest, setSkipDigest] = useState<SkipDigest | null>(null);

  const handleStart = (
    scenarioId: ScenarioId,
    backgroundId: BackgroundId,
    governorName: string,
    creedId: PolicyCreedId
  ) => {
    playDecisionSe();
    const initial = createInitialState(
      scenarioId,
      backgroundId,
      governorName,
      creedId
    );
    if (initial.activeEvent) {
      playEventAlertSe();
    }
    saveAutosave(initial);
    setSavedGame(initial);
    setSkipDigest(null);
    setGameState(initial);
  };

  const handleResume = () => {
    if (!savedGame) return;
    playDecisionSe();
    setSkipDigest(null);
    setGameState(savedGame);
  };

  const handleSuspendToTitle = () => {
    playSelectSe();
    if (gameState && !gameState.isFinished) {
      saveAutosave(gameState);
      setSavedGame(gameState);
    }
    setSkipDigest(null);
    setGameState(null);
  };

  const finalizeIfNeeded = (next: GameState): GameState => {
    if (next.isFinished) {
      clearAutosave();
      setSavedGame(null);
      const ev = evaluateGame(next);
      const updatedCollection = saveCollectionProgress(next, ev);
      setCollection(updatedCollection);
      setUnlockedTitles(loadUnlockedTitles());
      playResultSe(ev.rank !== 'F');
    } else {
      saveAutosave(next);
      setSavedGame(next);
      if (next.activeEvent) {
        playEventAlertSe();
      }
    }
    return next;
  };

  const handleDecide = (
    rateDelta: RateDelta,
    tone: PressTone,
    commandId: string | null,
    etfPolicy: EtfPolicy,
    foreignBondPolicy: ForeignBondPolicy
  ) => {
    if (!gameState) return;
    playDecisionSe();
    const next = executePolicyTurn(
      gameState,
      rateDelta,
      tone,
      commandId,
      etfPolicy,
      foreignBondPolicy
    );
    setGameState(finalizeIfNeeded(next));
  };

  const handleSkipOneYear = (
    rateDelta: RateDelta,
    tone: PressTone,
    etfPolicy: EtfPolicy,
    foreignBondPolicy: ForeignBondPolicy
  ) => {
    if (!gameState) return;
    playDecisionSe();
    const { nextState, digest } = executeOneYearSkip(
      gameState,
      rateDelta,
      tone,
      etfPolicy,
      foreignBondPolicy
    );
    setGameState(finalizeIfNeeded(nextState));
    setSkipDigest(digest);
  };

  const handleEventChoice = (choiceIndex: 0 | 1) => {
    if (!gameState) return;
    playDecisionSe();
    const next = applyEventChoice(gameState, choiceIndex);
    setGameState(finalizeIfNeeded(next));
  };

  const evaluation = useMemo(() => {
    if (!gameState || !gameState.isFinished) return null;
    return evaluateGame(gameState);
  }, [gameState]);

  if (!gameState) {
    return (
      <div className="app-shell">
        <TitleScreen
          collection={collection}
          unlockedTitles={unlockedTitles}
          savedGame={savedGame}
          onResume={handleResume}
          onStart={handleStart}
        />
      </div>
    );
  }

  if (gameState.isFinished && evaluation) {
    return (
      <div className="app-shell">
        <ResultScreen
          state={gameState}
          evaluation={evaluation}
          collection={collection}
          onRestart={() => {
            playSelectSe();
            setSkipDigest(null);
            setGameState(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <DashboardHeader state={gameState} onQuit={handleSuspendToTitle} />
      <main className="game-main">
        <TrilemmaMonitor state={gameState} />
        <CentralMonitor state={gameState} />
        <NewsTicker state={gameState} />
        <PolicyPanel
          state={gameState}
          onDecide={handleDecide}
          onSkipOneYear={handleSkipOneYear}
        />
      </main>

      {/* 1年間の経過ダイジェストモーダル */}
      {skipDigest && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="skip-digest-modal">
            <div className="sd-badge">
              {skipDigest.stoppedEarlyReason === 'event'
                ? '⚠️ 重大イベント発生のため途中停止'
                : '⏩ 1年間のスキップ完了'}
            </div>
            <h2 className="sd-title">
              1年間の経過ダイジェスト（{skipDigest.meetingsAdvanced}会合 / 約
              {skipDigest.monthsApprox}ヶ月経過）
            </h2>
            <div className="sd-period">
              {skipDigest.before.dateLabel} → {skipDigest.after.dateLabel}
            </div>
            <div className="sd-grid">
              <div className="sd-row">
                <span>政策金利</span>
                <strong>
                  {skipDigest.before.jpRate.toFixed(2)}% →{' '}
                  {skipDigest.after.jpRate.toFixed(2)}%
                </strong>
              </div>
              <div className="sd-row">
                <span>1ドルの値段</span>
                <strong>
                  {skipDigest.before.usdJpy.toFixed(1)}円 →{' '}
                  {skipDigest.after.usdJpy.toFixed(1)}円
                </strong>
              </div>
              <div className="sd-row">
                <span>株価(日経平均)</span>
                <strong>
                  {Math.round(skipDigest.before.nikkei).toLocaleString()}円 →{' '}
                  {Math.round(skipDigest.after.nikkei).toLocaleString()}円
                </strong>
              </div>
              <div className="sd-row">
                <span>暮らしの物価</span>
                <strong>
                  {skipDigest.before.cpi >= 0 ? '+' : ''}
                  {skipDigest.before.cpi.toFixed(1)}% →{' '}
                  {skipDigest.after.cpi >= 0 ? '+' : ''}
                  {skipDigest.after.cpi.toFixed(1)}%
                </strong>
              </div>
              <div className="sd-row">
                <span>国民の支持</span>
                <strong>
                  {skipDigest.before.trust} → {skipDigest.after.trust}
                </strong>
              </div>
              <div className="sd-row">
                <span>政府との関係性</span>
                <strong>
                  {skipDigest.before.govRelation} →{' '}
                  {skipDigest.after.govRelation}
                </strong>
              </div>
            </div>
            <button
              type="button"
              className="btn-decide"
              onClick={() => setSkipDigest(null)}
            >
              {gameState.activeEvent
                ? '確認して発生イベントへ進む'
                : '確認して会合へ戻る'}
            </button>
          </div>
        </div>
      )}

      {/* イベントモーダル（ダイジェストを閉じた後に表示） */}
      {!skipDigest && gameState.activeEvent && (
        <EventModal
          event={gameState.activeEvent}
          onChoose={handleEventChoice}
        />
      )}
    </div>
  );
}

export default App;
