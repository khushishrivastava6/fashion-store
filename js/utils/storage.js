// Safe localStorage wrapper with in-memory fallback for non-browser / restricted contexts.
const memoryStore = new Map();

function getBrowserStorage() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch (_) {
    return null;
  }
  return null;
}

export function readStorage(key, fallback = null) {
  const store = getBrowserStorage();
  try {
    const raw = store ? store.getItem(key) : memoryStore.get(key);
    if (raw === undefined || raw === null) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

export function writeStorage(key, value) {
  const serialized = JSON.stringify(value);
  const store = getBrowserStorage();
  try {
    if (store) {
      store.setItem(key, serialized);
    } else {
      memoryStore.set(key, serialized);
    }
    return true;
  } catch (_) {
    return false;
  }
}

export function removeStorage(key) {
  const store = getBrowserStorage();
  try {
    if (store) {
      store.removeItem(key);
    } else {
      memoryStore.delete(key);
    }
  } catch (_) {
    // Ignore storage removal errors
  }
}
