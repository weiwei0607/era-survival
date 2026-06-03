import { useState, useCallback } from 'react';
import EraSelect from './components/EraSelect.jsx';
import FactionSelect from './components/FactionSelect.jsx';
import EventCard from './components/EventCard.jsx';
import Outcome from './components/Outcome.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import { createGameState, applyChoice } from './engine/gameEngine.js';
import { EVENTS as STATIC_EVENTS } from './eras/1900/events.js';
import { ERA_NAME } from './eras/1900/config.js';
import { getGroqKey, generateEvents } from './utils/groq.js';

export default function App() {
  const [screen, setScreen] = useState('era'); // era | faction | loading | event | outcome
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [events, setEvents] = useState(STATIC_EVENTS);
  const [loadError, setLoadError] = useState(null);

  const handleSelectEra = useCallback(() => {
    setScreen('faction');
  }, []);

  const startGame = useCallback(async (faction) => {
    setSelectedFaction(faction);
    setLoadError(null);

    if (getGroqKey()) {
      setScreen('loading');
      try {
        const aiEvents = await generateEvents(faction, ERA_NAME);
        setEvents(aiEvents);
        setGameState(createGameState('1900', faction));
        setScreen('event');
      } catch (err) {
        setLoadError(err.message);
      }
    } else {
      setEvents(STATIC_EVENTS);
      setGameState(createGameState('1900', faction));
      setScreen('event');
    }
  }, []);

  const handleRetry = useCallback(() => {
    if (selectedFaction) startGame(selectedFaction);
  }, [selectedFaction, startGame]);

  const handleChoose = useCallback((choice) => {
    setGameState(prev => {
      const next = applyChoice(prev, choice);
      if (next.ended) {
        setTimeout(() => setScreen('outcome'), 800);
      }
      return next;
    });
  }, []);

  const handleRestart = useCallback(() => {
    if (selectedFaction) startGame(selectedFaction);
  }, [selectedFaction, startGame]);

  const handleBackToEra = useCallback(() => {
    setScreen('faction');
    setSelectedFaction(null);
    setGameState(null);
    setEvents(STATIC_EVENTS);
  }, []);

  const handleBackToEraFromSelect = useCallback(() => {
    setScreen('era');
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1410]">
      {screen === 'era' && (
        <EraSelect onSelect={handleSelectEra} />
      )}

      {screen === 'faction' && (
        <FactionSelect
          onSelect={startGame}
          onBack={handleBackToEraFromSelect}
        />
      )}

      {screen === 'loading' && (
        <LoadingScreen
          faction={selectedFaction}
          error={loadError}
          onRetry={handleRetry}
        />
      )}

      {screen === 'event' && gameState && !gameState.ended && (
        <EventCard
          event={events[gameState.currentEventIndex]}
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
