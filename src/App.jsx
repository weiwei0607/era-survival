import { useState, useCallback, useEffect } from 'react';
import EraSelect from './components/EraSelect.jsx';
import FactionSelect from './components/FactionSelect.jsx';
import EventCard from './components/EventCard.jsx';
import Outcome from './components/Outcome.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import { createGameState, applyChoice } from './engine/gameEngine.js';
import { ERA_NAME } from './eras/1900/config.js';
import { getGroqKey, saveGroqKey, generateNextEvent } from './utils/groq.js';
import { saveGameState, loadGameState, clearGameState } from './utils/saveState.js';

const TOTAL_EVENTS = 5;

let staticEventsPromise = null;

async function loadStaticEvents() {
  if (!staticEventsPromise) {
    staticEventsPromise = import('./eras/1900/events.js')
      .then((m) => m.EVENTS)
      .catch(() => null);
  }
  return staticEventsPromise;
}

function isValidEvent(event) {
  return (
    event &&
    typeof event === 'object' &&
    typeof event.title === 'string' &&
    typeof event.desc === 'string' &&
    Array.isArray(event.choices) &&
    event.choices.length > 0 &&
    event.choices.every(
      (c) => typeof c.label === 'string' && c.label.length > 0 && typeof c.delta === 'object'
    )
  );
}

const initialState = (() => {
  const saved = loadGameState();
  if (saved) {
    let restoredScreen = saved.screen;
    if (restoredScreen === 'loading' || (restoredScreen === 'event' && !saved.currentEvent)) {
      restoredScreen = saved.currentEvent ? 'event' : 'faction';
    }
    return {
      screen: restoredScreen,
      selectedFaction: saved.selectedFaction,
      gameState: saved.gameState,
      currentEvent: saved.currentEvent,
    };
  }
  return { screen: 'era', selectedFaction: null, gameState: null, currentEvent: null };
})();

export default function App() {
  const [screen, setScreen] = useState(initialState.screen);
  const [selectedFaction, setSelectedFaction] = useState(initialState.selectedFaction);
  const [gameState, setGameState] = useState(initialState.gameState);
  const [currentEvent, setCurrentEvent] = useState(initialState.currentEvent);
  const [loadError, setLoadError] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle'); // idle | saving | saved | error
  const [fallbackNotice, setFallbackNotice] = useState(false);

  const aiMode = !!getGroqKey();

  // Auto-save with debounce
  useEffect(() => {
    if (!gameState || screen === 'loading') {
      setSaveStatus('idle');
      return;
    }
    setSaveStatus('saving');
    saveGameState({ screen, selectedFaction, gameState, currentEvent });

    const savedTimer = setTimeout(() => setSaveStatus('saved'), 300);
    const idleTimer = setTimeout(() => setSaveStatus('idle'), 1800);

    return () => {
      clearTimeout(savedTimer);
      clearTimeout(idleTimer);
    };
  }, [gameState, screen, selectedFaction, currentEvent]);

  const loadEvent = useCallback(
    async (faction, eventIndex, history) => {
      setLoadError(null);
      setScreen('loading');
      try {
        if (!aiMode) {
          const events = await loadStaticEvents();
          if (!events || !events[eventIndex]) {
            throw new Error('無法載入劇情資料，請重新開始遊戲');
          }
          const ev = events[eventIndex];
          if (!isValidEvent(ev)) {
            throw new Error('劇情資料格式錯誤，請重新開始遊戲');
          }
          setCurrentEvent(ev);
          setScreen('event');
          return;
        }

        const ev = await generateNextEvent({
          faction,
          eraName: ERA_NAME,
          history,
          eventIndex,
        });
        if (!isValidEvent(ev)) {
          throw new Error('AI 回應格式錯誤，請重試');
        }
        setCurrentEvent(ev);
        setScreen('event');
      } catch (err) {
        // AI 失敗時自動降級到內建靜態劇情，讓遊戲可以繼續，而不是卡在錯誤畫面
        if (aiMode) {
          try {
            const events = await loadStaticEvents();
            const ev = events && events[eventIndex];
            if (ev && isValidEvent(ev)) {
              setCurrentEvent(ev);
              setScreen('event');
              setFallbackNotice(true);
              setTimeout(() => setFallbackNotice(false), 4000);
              return;
            }
          } catch {
            // 靜態備援也失敗，落回下方顯示錯誤
          }
        }
        setLoadError(err.message);
      }
    },
    [aiMode]
  );

  const handleSelectEra = useCallback(() => {
    clearGameState();
    setScreen('faction');
  }, []);

  const handleSelectFaction = useCallback(
    async (faction) => {
      setSelectedFaction(faction);
      const gs = createGameState('1900', faction);
      setGameState(gs);
      setIsTransitioning(false);
      setCurrentEvent(null);
      await loadEvent(faction, 0, []);
    },
    [loadEvent]
  );

  const handleChoose = useCallback(
    async (choice) => {
      if (isTransitioning || !gameState) return;
      setIsTransitioning(true);
      try {
        const nextGs = applyChoice(gameState, choice);
        setGameState(nextGs);

        if (nextGs.ended) {
          await new Promise((r) => setTimeout(r, 800));
          setScreen('outcome');
          return;
        }

        const nextIndex = nextGs.currentEventIndex;
        await loadEvent(selectedFaction, nextIndex, nextGs.history);
      } finally {
        setIsTransitioning(false);
      }
    },
    [gameState, selectedFaction, isTransitioning, loadEvent]
  );

  const handleRetry = useCallback(async () => {
    if (!gameState || !selectedFaction) return;
    await loadEvent(selectedFaction, gameState.currentEventIndex, gameState.history);
  }, [gameState, selectedFaction, loadEvent]);

  const handleGiveUpAi = useCallback(async () => {
    saveGroqKey('');
    if (!gameState || !selectedFaction) return;
    setLoadError(null);
    setScreen('loading');
    try {
      const events = await loadStaticEvents();
      const ev = events && events[gameState.currentEventIndex];
      if (ev && isValidEvent(ev)) {
        setCurrentEvent(ev);
        setScreen('event');
      } else {
        setLoadError('無法載入劇情資料，請重新開始遊戲');
      }
    } catch {
      setLoadError('無法載入劇情資料，請重新開始遊戲');
    }
  }, [gameState, selectedFaction]);

  const handleRestart = useCallback(async () => {
    if (!selectedFaction) return;
    const gs = createGameState('1900', selectedFaction);
    setGameState(gs);
    setIsTransitioning(false);
    setCurrentEvent(null);
    await loadEvent(selectedFaction, 0, []);
  }, [selectedFaction, loadEvent]);

  const handleBackToEra = useCallback(() => {
    setScreen('faction');
    setSelectedFaction(null);
    setGameState(null);
    setCurrentEvent(null);
    clearGameState();
  }, []);

  const handleBackToEraFromSelect = useCallback(() => {
    setScreen('era');
    clearGameState();
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1410] relative">
      {/* Save indicator */}
      <div
        className={`fixed top-3 right-3 z-50 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all duration-300 ${
          saveStatus === 'saving'
            ? 'bg-[#c9a84c]/20 text-[#c9a84c] opacity-100'
            : saveStatus === 'saved'
            ? 'bg-[#6a6]/20 text-[#6a6] opacity-100'
            : saveStatus === 'error'
            ? 'bg-[#c44]/20 text-[#c44] opacity-100'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {saveStatus === 'saving' && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
        )}
        {saveStatus === 'saving' && '儲存中...'}
        {saveStatus === 'saved' && '已儲存'}
        {saveStatus === 'error' && '儲存失敗'}
      </div>

      {screen === 'era' && <EraSelect onSelect={handleSelectEra} />}

      {screen === 'faction' && (
        <FactionSelect onSelect={handleSelectFaction} onBack={handleBackToEraFromSelect} />
      )}

      {screen === 'loading' && (
        <LoadingScreen
          faction={selectedFaction}
          eventIndex={gameState?.currentEventIndex ?? 0}
          error={loadError}
          onRetry={handleRetry}
          onGiveUpAi={handleGiveUpAi}
          mode={aiMode ? 'ai' : 'static'}
        />
      )}

      {fallbackNotice && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-full text-[11px] font-bold bg-[#c9a84c]/20 text-[#c9a84c] text-center max-w-[90vw]">
          AI 暫時無法使用，已切換為預寫劇情，遊戲可以繼續
        </div>
      )}

      {screen === 'event' && gameState && currentEvent && !gameState.ended && (
        <EventCard
          event={currentEvent}
          eventIndex={gameState.currentEventIndex}
          gameState={gameState}
          onChoose={handleChoose}
          isLoading={isTransitioning}
        />
      )}

      {screen === 'outcome' && gameState && (
        <Outcome
          gameState={gameState}
          onRestart={handleRestart}
          onBackToEra={handleBackToEra}
        />
      )}
    </div>
  );
}
