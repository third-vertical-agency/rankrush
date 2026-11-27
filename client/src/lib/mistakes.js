// Questions the player got wrong (or skipped), per game, so they can be
// revised later. A wrong answer adds the question; a correct answer to the same
// question (in any round) removes it.
//
// Stored shape: { [gameId]: { [questionKey]: { misses, at } } }

import { useMemo, useSyncExternalStore } from "react";

import { createJSONStore } from "@/lib/jsonStore";

export const MISTAKES_KEY = "rankrush:mistakes:v1";
const PER_GAME_LIMIT = 200;

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

const store = createJSONStore(MISTAKES_KEY, (parsed) => {
  if (!isObject(parsed)) return Object.freeze({});
  const out = {};
  for (const [gameId, entries] of Object.entries(parsed)) {
    if (!isObject(entries)) continue;
    const clean = {};
    for (const [key, e] of Object.entries(entries)) {
      if (!isObject(e)) continue;
      clean[key] = {
        misses: Math.max(1, Number(e.misses) || 1),
        at: typeof e.at === "string" ? e.at : new Date(0).toISOString(),
      };
    }
    out[gameId] = clean;
  }
  return Object.freeze(out);
});

export const getMistakes = store.get;

/** Keys of saved mistakes for `gameId`, most recent first. */
export function getMistakeKeys(gameId, all = store.get()) {
  return Object.entries(all[gameId] ?? {})
    .sort((a, b) => (a[1].at < b[1].at ? 1 : a[1].at > b[1].at ? -1 : 0))
    .map(([key]) => key);
}

/** Records the result of one answer. `correct` false also covers skipped questions. */
export function recordAnswer(gameId, questionKey, correct) {
  if (!gameId || !questionKey) return;
  const all = store.get();
  const game = { ...(all[gameId] ?? {}) };

  if (correct) {
    if (!(questionKey in game)) return;
    delete game[questionKey];
  } else {
    const prev = game[questionKey];
    game[questionKey] = {
      misses: (prev?.misses ?? 0) + 1,
      at: new Date().toISOString(),
    };
    const keys = getMistakeKeys(gameId, { [gameId]: game });
    for (const old of keys.slice(PER_GAME_LIMIT)) delete game[old];
  }
  store.set({ ...all, [gameId]: game });
}

export function clearMistakes(gameId) {
  const all = { ...store.get() };
  delete all[gameId];
  store.set(all);
}

/** Saved mistake keys for `gameId` (most recent first); re-renders on change. */
export function useMistakeKeys(gameId) {
  const all = useSyncExternalStore(store.subscribe, store.get, store.getServerSnapshot);
  return useMemo(() => getMistakeKeys(gameId, all), [all, gameId]);
}
