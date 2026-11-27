// Safe localStorage helpers. Every access is wrapped in try/catch because storage
// can be unavailable (private mode, blocked site data, SSR / node) or full.

function getStore() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/** Raw string value for `key`, or null when missing / unavailable. */
export function readRaw(key) {
  try {
    return getStore()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/** Parsed JSON value for `key`, or `fallback` when missing, unreadable or invalid. */
export function readJSON(key, fallback = null) {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/** Stores a raw string `value`. Returns true on success. */
export function writeRaw(key, value) {
  try {
    const store = getStore();
    if (!store) return false;
    store.setItem(key, String(value));
    return true;
  } catch {
    return false;
  }
}

/** Stores `value` as JSON. Returns true on success. */
export function writeJSON(key, value) {
  try {
    const store = getStore();
    if (!store) return false;
    store.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** Removes `key`. Returns true on success. */
export function removeKey(key) {
  try {
    const store = getStore();
    if (!store) return false;
    store.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

/** All storage keys that start with `prefix`. */
export function listKeys(prefix = "") {
  try {
    const store = getStore();
    if (!store) return [];
    const keys = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key !== null && key.startsWith(prefix)) keys.push(key);
    }
    return keys;
  } catch {
    return [];
  }
}

/** Fires a same-tab change notification (the "storage" event only reaches other tabs). */
export function emit(eventName) {
  try {
    globalThis.dispatchEvent?.(new Event(eventName));
  } catch {
    /* no event target available (e.g. node) */
  }
}

/**
 * Subscribes `callback` to same-tab `eventName` events and cross-tab "storage"
 * events for `key`. Returns an unsubscribe function.
 */
export function subscribeKey(key, eventName, callback) {
  const target = globalThis.window;
  if (!target?.addEventListener) return () => {};

  const onStorage = (event) => {
    if (event.key === null || event.key === key) callback();
  };

  target.addEventListener(eventName, callback);
  target.addEventListener("storage", onStorage);
  return () => {
    target.removeEventListener(eventName, callback);
    target.removeEventListener("storage", onStorage);
  };
}
