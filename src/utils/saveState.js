const STORAGE_KEY = 'era_survival_v1';

let saveTimer = null;

export function saveGameState(data) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('[era-survival] Save failed:', e);
    }
  }, 250);
}

export function loadGameState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') {
      clearGameState();
      return null;
    }
    if (!data.screen || !data.gameState || !data.selectedFaction) {
      clearGameState();
      return null;
    }
    if (data.screen === 'event' && !data.currentEvent) {
      clearGameState();
      return null;
    }
    return data;
  } catch {
    clearGameState();
    return null;
  }
}

export function clearGameState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
