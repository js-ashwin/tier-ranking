const STORAGE_KEY = "tforge2";

export function loadState() {
  try {
    const s = window.localStorage.getItem(STORAGE_KEY);
    if (!s) {
      return {
        tiers: { S: [], A: [], B: [], C: [], D: [] },
        tray: [],
      };
    }
    const parsed = JSON.parse(s);
    return (
      parsed || {
        tiers: { S: [], A: [], B: [], C: [], D: [] },
        tray: [],
      }
    );
  } catch {
    return {
      tiers: { S: [], A: [], B: [], C: [], D: [] },
      tray: [],
    };
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}
