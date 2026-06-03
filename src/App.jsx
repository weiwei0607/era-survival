import { useState, useCallback } from 'react';
import EraSelect from './components/EraSelect.jsx';
import FactionSelect from './components/FactionSelect.jsx';
import EventCard from './components/EventCard.jsx';
import Outcome from './components/Outcome.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import { createGameState, applyChoice } from './engine/gameEngine.js';
import { EVENTS as STATIC_EVENTS } from './eras/1900/events.js';
import { ERA_NAME } from './eras/1900/config.js';
import { getGroqKey, generateNextEvent } from './utils/groq.js';

const TOTAL_EVENTS = 5;

export default function App() {
  const [screen, setScreen] = useState('era'); // era | faction | loading | event | outcome
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [pendingChoice, setPendingChoice] = useState(null); // choice waiting for next event

  const aiMode = !!getGroqKey();

  async function loadEvent(faction, eventIndex, history) {
    setLoadError(null);
    setScreen('loading');
    try {
      const event = await generateNextEvent({ faction, eraName: ERA_NAME, history, eventIndex });
      setCurrentEvent(event);
      setScreen('event');
    } catch (err) {
      setLoadError(err.message);
    }
  }

  const handleSelectEra = useCallback(() => setScreen('faction'), []);

  const handleSelectFaction = useCallback(async (faction) => {
    setSelectedFaction(faction);
    const gs = createGameState('1900', faction);
    setGameState(gs);
    setPendingChoice(null);

    if (aiMode) {
      await loadEvent(faction, 0, []);
    } else {
      setCurrentEvent(STATIC_EVENTS[0]);
      setScreen('event');
    }
  }, [aiMode]);

  const handleChoose = useCallback(async (choice) => {
    const nextGs = applyChoice(gameState, choice);
    setGameState(nextGs);

    if (nextGs.ended) {
      setTimeout(() => setScreen('outcome'), 800);
      return;
    }

    const nextIndex = nextGs.currentEventIndex;

    if (aiMode) {
      await loadEvent(selectedFaction, nextIndex, nextGs.history);
    } else {
      setCurrentEvent(STATIC_EVENTS[nextIndex]);
    }
  }, [gameState, aiMode, selectedFaction]);

  const handleRetry = useCallback(async () => {
    if (!gameState || !selectedFaction) return;
    await loadEvent(selectedFaction, gameState.currentEventIndex, gameState.history);
  }, [gameState, selectedFaction]);

  const handleRestart = useCallback(async () => {
    if (!selectedFaction) return;
    const gs = createGameState('1900', selectedFaction);
    setGameState(gs);
    setPendingChoice(null);
    if (aiMode) {
      await loadEvent(selectedFaction, 0, []);
    } else {
      setCurrentEvent(STATIC_EVENTS[0]);
      setScreen('event');
    }
  }, [selectedFaction, aiMode]);

  const handleBackToEra = useCallback(() => {
    setScreen('faction');
    setSelectedFaction(null);
    setGameState(null);
    setCurrentEvent(null);
  }, []);

  const handleBackToEraFromSelect = useCallback(() => setScreen('era'), []);

  return (
    <div className="min-h-screen bg-[#1a1410]">
      {screen === 'era' && (
        <EraSelect onSelect={handleSelectEra} />
      )}

      {screen === 'faction' && (
        <FactionSelect
          onSelect={handleSelectFaction}
          onBack={handleBackToEraFromSelect}
        />
      )}

      {screen === 'loading' && (
        <LoadingScreen
          faction={selectedFaction}
          eventIndex={gameState?.currentEventIndex ?? 0}
          error={loadError}
          onRetry={handleRetry}
        />
      )}

      {screen === 'event' && gameState && currentEvent && !gameState.ended && (
        <EventCard
          event={currentEvent}
          eventIndex={gameState.currentEventIndex}
          gameState={gameState}
          onChoose={handleChoose}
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
