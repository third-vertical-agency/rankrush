import { emit, readRaw, subscribeKey, writeJSON } from "@/lib/storage";

/**
 * A small localStorage-backed JSON store for useSyncExternalStore.
 * `normalize(parsed)` must turn whatever was stored (possibly garbage) into a
 * valid value. `get()` returns the same reference until the stored text changes.
 */
export function createJSONStore(key, normalize) {
  const event = `${key}:change`;
  const empty = normalize(undefined);
  let cachedRaw;
  let cached = empty;

  function get() {
    const raw = readRaw(key);
    if (raw === cachedRaw) return cached;
    cachedRaw = raw;
    let parsed;
    try {
      parsed = raw === null ? undefined : JSON.parse(raw);
    } catch {
      parsed = undefined;
    }
    cached = normalize(parsed);
    return cached;
  }

  function set(value) {
    const ok = writeJSON(key, value);
    emit(event);
    return ok;
  }

  const subscribe = (callback) => subscribeKey(key, event, callback);
  const getServerSnapshot = () => empty;

  return { get, set, subscribe, getServerSnapshot };
}
