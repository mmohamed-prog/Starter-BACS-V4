// FIX #8 : clé v2 pour éviter un conflit avec une éventuelle sauvegarde v1 incompatible.
// L'ancienne clé v1 est lue en fallback si v2 est vide (migration transparente).
const STORAGE_KEY = 'ecoverta_bacs_wizard_v2';
const STORAGE_KEY_LEGACY = 'ecoverta_bacs_wizard_v1';

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, savedAt: new Date().toISOString() }));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    // Fallback : tenter de migrer une sauvegarde v1 existante
    const legacy = localStorage.getItem(STORAGE_KEY_LEGACY);
    return legacy ? JSON.parse(legacy) : null;
  } catch {
    return null;
  }
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STORAGE_KEY_LEGACY);
}
