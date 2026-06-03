import { useState, useCallback } from 'react';
import EraSelect from './components/EraSelect.jsx';
import FactionSelect from './components/FactionSelect.jsx';
import EventCard from './components/EventCard.jsx';
import Outcome from './components/Outcome.jsx';
import { createGameState, applyChoice } from './engine/gameEngine.js';
import { EVENTS } from './eras/1900/events.js';
import { FACTIONS } from './eras/1900/config.js';

export default function App() {
  const [screen, setScreen] = useState('era'); // era | faction | event | outcome
  const [selectedFaction, setSelectedFaction] = useState(null);
  const [gameState, setGameState] = useState(null);

  const handleSelectEra = useCallback(() => {
    setScreen('faction');
  }, []);

  const handleSelectFaction = useCallback((faction) => {
    setSelectedFaction(faction);
    const gs = createGameState('1900', faction);
    setGameState(gs);
    setScreen('event');
  }, []);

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
    if (selectedFaction) {
      const gs = createGameState('1900', selectedFaction);
      setGameState(gs);
      setScreen('event');
    }
  }, [selectedFaction]);

  const handleBackToEra = useCallback(() => {
    setScreen('faction');
    setSelectedFaction(null);
    setGameState(null);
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
          onSelect={handleSelectFaction}
          onBack={handleBackToEraFromSelect}
        />
      )}

      {screen === 'event' && gameState && !gameState.ended && (
        <EventCard
          event={EVENTS[gameState.currentEventIndex]}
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
