// Round history store. Every finished round in every game is recorded here, and
// the Stats / Profile pages derive everything (bests, streaks, activity) from it.
//
// Round record:
// { id, gameId, variant, variantLabel, score, correct, total, durationSec,
//   bestStreak, playedAt }

import {
  emit,
  listKeys,
  readJSON,
  readRaw,
  subscribeKey,
  writeJSON,
} from "@/lib/storage";

export const HISTORY_KEY = "rankrush:history:v1";
export const HISTORY_EVENT = "rankrush:history-change";
export const LEGACY_BESTS_KEY = "rankrush:legacy-bests:v1";
export const HISTORY_LIMIT = 500;

// Per-game best-score keys written before the history store existed.
const LEGACY_PREFIXES = [
  { prefix: "earth-layers-best:", gameId: "earth-layers" }, // earth-layers-best:<topic>:<mode>
  { prefix: "continents-best:", gameId: "continents-explorer" }, // continents-best:<mode>
];

const EMPTY = Object.freeze([]);

/* ───────────────────────── helpers ───────────────────────── */

const toNumber = (value, fallback = 0) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};

const toNullableNumber = (value) =>
  value === null || value === undefined || value === ""
    ? null
    : toNumber(value, null);

const makeId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Local calendar date of `date` as "YYYY-MM-DD". */
export function dayKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Whole-day index for a "YYYY-MM-DD" key (UTC math, so DST never skews it).
function dayNumber(key) {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000);
}

function normalizeRecord(raw) {
  if (!raw || typeof raw !== "object" || !raw.gameId) return null;
  return {
    id: String(raw.id ?? makeId()),
    gameId: String(raw.gameId),
    variant: raw.variant ?? null,
    variantLabel: raw.variantLabel ?? null,
    score: toNumber(raw.score),
    correct: toNumber(raw.correct),
    total: toNumber(raw.total),
    durationSec: toNullableNumber(raw.durationSec),
    bestStreak: toNullableNumber(raw.bestStreak),
    playedAt: raw.playedAt ?? new Date().toISOString(),
  };
}

const byNewest = (a, b) => (a.playedAt < b.playedAt ? 1 : a.playedAt > b.playedAt ? -1 : 0);

/* ───────────────────────── read / write ───────────────────────── */

let cachedRaw;
let cachedHistory = EMPTY;

/** All recorded rounds, newest first. Same array reference until the store changes. */
export function getHistory() {
  const raw = readRaw(HISTORY_KEY);
  if (raw === cachedRaw) return cachedHistory;

  cachedRaw = raw;
  let parsed;
  try {
    parsed = raw ? JSON.parse(raw) : [];
  } catch {
    parsed = [];
  }
  cachedHistory = Array.isArray(parsed)
    ? Object.freeze(parsed.map(normalizeRecord).filter(Boolean).sort(byNewest))
    : EMPTY;
  return cachedHistory;
}

function saveHistory(list) {
  writeJSON(HISTORY_KEY, list.slice(0, HISTORY_LIMIT));
  emit(HISTORY_EVENT);
}

/** Subscribes to history changes (this tab and other tabs). Returns an unsubscribe function. */
export function subscribeHistory(callback) {
  return subscribeKey(HISTORY_KEY, HISTORY_EVENT, callback);
}

/* ───────────────────────── legacy bests ───────────────────────── */

// { [gameId]: { [variant]: bestScore } } — migrated once from the old per-game keys.
function getLegacyBests() {
  const stored = readJSON(LEGACY_BESTS_KEY, null);
  if (stored && typeof stored === "object") return stored;

  const map = {};
  for (const { prefix, gameId } of LEGACY_PREFIXES) {
    for (const key of listKeys(prefix)) {
      const value = toNullableNumber(readRaw(key));
      if (value === null) continue;
      const variant = key.slice(prefix.length);
      map[gameId] ??= {};
      map[gameId][variant] = Math.max(map[gameId][variant] ?? value, value);
    }
  }
  writeJSON(LEGACY_BESTS_KEY, map);
  return map;
}

/* ───────────────────────── public API ───────────────────────── */

/**
 * Best score for `gameId`. With `variant` given (including null), only rounds of
 * that variant count; with `variant` undefined, every variant counts.
 * Returns null when there is no score yet.
 */
export function getBest(gameId, variant, history = getHistory()) {
  let best = null;
  const anyVariant = variant === undefined;

  for (const r of history) {
    if (r.gameId !== gameId) continue;
    if (!anyVariant && r.variant !== variant) continue;
    if (best === null || r.score > best) best = r.score;
  }

  const legacy = getLegacyBests()[gameId];
  if (legacy) {
    for (const [v, score] of Object.entries(legacy)) {
      if (!anyVariant && v !== variant) continue;
      if (best === null || score > best) best = score;
    }
  }
  return best;
}

/**
 * Records a finished round. Call exactly once per round.
 * Returns { record, isNewBest, previousBest } — isNewBest is true when the score
 * is above zero and beats the previous best for the same game + variant.
 */
export function recordRound(partial) {
  const record = normalizeRecord({
    ...partial,
    id: makeId(),
    playedAt: partial?.playedAt ?? new Date().toISOString(),
  });
  if (!record) throw new Error("recordRound: gameId is required");

  const previousBest = getBest(record.gameId, record.variant);
  const isNewBest =
    record.score > 0 && (previousBest === null || record.score > previousBest);

  saveHistory([record, ...getHistory()]);
  return { record, isNewBest, previousBest };
}

/** Deletes every recorded round and the migrated legacy bests. */
export function clearHistory() {
  writeJSON(LEGACY_BESTS_KEY, {}); // keep the "migrated" marker so old keys aren't re-imported
  saveHistory([]);
}

/** Overall totals and day streaks. `now` is only for testing. */
export function getSummary(history = getHistory(), now = new Date()) {
  let totalCorrect = 0;
  let totalQuestions = 0;
  let totalPoints = 0;
  let lastPlayedAt = null;
  const days = new Set();

  for (const r of history) {
    totalCorrect += r.correct;
    totalQuestions += r.total;
    totalPoints += r.score;
    days.add(dayKey(r.playedAt));
    if (lastPlayedAt === null || r.playedAt > lastPlayedAt) lastPlayedAt = r.playedAt;
  }

  const dayNumbers = new Set([...days].map(dayNumber));
  const today = dayNumber(dayKey(now));

  // Current streak: consecutive days ending today, or yesterday if today has no round yet.
  let dayStreak = 0;
  let cursor = dayNumbers.has(today) ? today : today - 1;
  while (dayNumbers.has(cursor)) {
    dayStreak++;
    cursor--;
  }

  let longestDayStreak = 0;
  let run = 0;
  let prev = null;
  for (const n of [...dayNumbers].sort((a, b) => a - b)) {
    run = prev !== null && n === prev + 1 ? run + 1 : 1;
    longestDayStreak = Math.max(longestDayStreak, run);
    prev = n;
  }

  return {
    played: history.length,
    totalCorrect,
    totalQuestions,
    accuracy: totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
    totalPoints,
    dayStreak,
    longestDayStreak,
    activeDays: days.size,
    lastPlayedAt,
  };
}

/**
 * Per-game totals, as an object keyed by gameId:
 * { [gameId]: { gameId, played, accuracy, bestScore, lastPlayedAt, totalCorrect, totalQuestions } }
 * Games with no rounds are absent.
 */
export function getGameSummaries(history = getHistory()) {
  const out = {};
  for (const r of history) {
    const g = (out[r.gameId] ??= {
      gameId: r.gameId,
      played: 0,
      accuracy: 0,
      bestScore: null,
      lastPlayedAt: null,
      totalCorrect: 0,
      totalQuestions: 0,
    });
    g.played++;
    g.totalCorrect += r.correct;
    g.totalQuestions += r.total;
    if (g.bestScore === null || r.score > g.bestScore) g.bestScore = r.score;
    if (g.lastPlayedAt === null || r.playedAt > g.lastPlayedAt) g.lastPlayedAt = r.playedAt;
  }
  for (const g of Object.values(out)) {
    g.accuracy = g.totalQuestions
      ? Math.round((g.totalCorrect / g.totalQuestions) * 100)
      : 0;
  }
  return out;
}

/**
 * Rounds per local calendar day for the last `days` days (ending today),
 * oldest first: [{ date: "YYYY-MM-DD", rounds, correct, total }].
 */
export function getDailyActivity(days = 7, history = getHistory(), now = new Date()) {
  const count = Math.max(0, Math.floor(days));
  const list = [];
  const index = new Map();

  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const entry = { date: dayKey(d), rounds: 0, correct: 0, total: 0 };
    index.set(entry.date, entry);
    list.push(entry);
  }

  for (const r of history) {
    const entry = index.get(dayKey(r.playedAt));
    if (!entry) continue;
    entry.rounds++;
    entry.correct += r.correct;
    entry.total += r.total;
  }
  return list;
}
