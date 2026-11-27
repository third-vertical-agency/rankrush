// Facts the player saved from a Study screen.
//
// Stored shape: [{ id, gameId, topicId, text, detail, savedAt }], newest first.
// `id` is unique within a game.

import { useMemo, useSyncExternalStore } from "react";

import { createJSONStore } from "@/lib/jsonStore";
import { slug } from "@/lib/topicQuiz";

export const BOOKMARKS_KEY = "rankrush:bookmarks:v1";
const LIMIT = 500;

const store = createJSONStore(BOOKMARKS_KEY, (parsed) =>
  Object.freeze(
    (Array.isArray(parsed) ? parsed : [])
      .filter((b) => b && typeof b === "object" && b.id && b.gameId && b.text)
      .map((b) => ({
        id: String(b.id),
        gameId: String(b.gameId),
        topicId: b.topicId ? String(b.topicId) : null,
        text: String(b.text),
        detail: b.detail ? String(b.detail) : null,
        savedAt: typeof b.savedAt === "string" ? b.savedAt : new Date(0).toISOString(),
      })),
  ),
);

export const getBookmarks = store.get;

/** Stable id for a fact: its topic plus the start of its key (or text). */
export const bookmarkId = (topicId, key) =>
  `${topicId ?? "x"}:${slug(key).slice(0, 140)}`;

/**
 * Adds the bookmark, or removes it if it is already saved. Returns the new
 * saved state. `key` identifies the fact when its text alone is not unique.
 */
export function toggleBookmark({ gameId, topicId, text, detail = null, key = text }) {
  const id = bookmarkId(topicId, key);
  const list = store.get();
  const exists = list.some((b) => b.gameId === gameId && b.id === id);
  if (exists) {
    store.set(list.filter((b) => !(b.gameId === gameId && b.id === id)));
    return false;
  }
  const entry = { id, gameId, topicId, text, detail, savedAt: new Date().toISOString() };
  store.set([entry, ...list].slice(0, LIMIT));
  return true;
}

export function removeBookmark(gameId, id) {
  store.set(store.get().filter((b) => !(b.gameId === gameId && b.id === id)));
}

/** Bookmarks of `gameId`, newest first; re-renders on change. */
export function useBookmarks(gameId) {
  const list = useSyncExternalStore(store.subscribe, store.get, store.getServerSnapshot);
  return useMemo(() => list.filter((b) => b.gameId === gameId), [list, gameId]);
}
