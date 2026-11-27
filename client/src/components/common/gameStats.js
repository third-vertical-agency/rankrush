// Display helpers shared by Home, Games, GameSetup, Result, Stats and Profile:
// per-game stats derived from the round history, recommendations and the
// formatters every page uses (so the same value reads the same everywhere).

import { availableGames, games } from "@/data/games";
import { getBest, getGameSummaries } from "@/lib/history";

export const gamesById = Object.fromEntries(games.map((g) => [g.id, g]));

/** Game metadata for a recorded gameId, with a fallback for removed games. */
export function gameMeta(gameId) {
  return (
    gamesById[gameId] ?? {
      id: gameId,
      title: gameId,
      icon: "🎮",
      gradient: "from-slate-500 to-slate-700",
      status: "Unavailable",
    }
  );
}

/** 1234 -> "1,234" (locale aware); missing values read as 0. */
export const formatNumber = (n) => Number(n || 0).toLocaleString();

/**
 * { [gameId]: { played, best, accuracy, lastPlayedAt } } for every game in
 * data/games.js. `best` also honours legacy bests (via getBest).
 */
export function buildGameStats(history) {
  const summaries = getGameSummaries(history);
  const out = {};
  for (const game of games) {
    const s = summaries[game.id];
    out[game.id] = {
      played: s?.played ?? 0,
      best: getBest(game.id, undefined, history),
      accuracy: s ? s.accuracy : null,
      lastPlayedAt: s?.lastPlayedAt ?? null,
    };
  }
  return out;
}

/**
 * Available games worth playing next: never-played games first (in catalogue
 * order), then the ones played least recently.
 */
export function recommendGames(stats, { exclude = [], limit = 4 } = {}) {
  return availableGames
    .filter((g) => !exclude.includes(g.id))
    .map((game, index) => ({ game, index, s: stats[game.id] }))
    .sort((a, b) => {
      const aNew = !a.s?.played;
      const bNew = !b.s?.played;
      if (aNew !== bNew) return aNew ? -1 : 1;
      const al = a.s?.lastPlayedAt ?? "";
      const bl = b.s?.lastPlayedAt ?? "";
      if (al !== bl) return al < bl ? -1 : 1;
      return a.index - b.index;
    })
    .slice(0, limit)
    .map((x) => x.game);
}

/** "MATHS" -> "Maths"; short acronyms stay as they are ("GK"). */
export function formatCategory(category) {
  if (!category) return "";
  if (String(category).length <= 2) return String(category);
  const s = String(category).toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** 42 -> "42s", 125 -> "2m 05s", null -> "—". */
export function formatDuration(sec) {
  if (sec === null || sec === undefined || !Number.isFinite(Number(sec))) {
    return "—";
  }
  const total = Math.max(0, Math.round(Number(sec)));
  if (total < 60) return `${total}s`;
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, "0");
  return `${m}m ${s}s`;
}

const UNITS = [
  ["year", 31_557_600],
  ["month", 2_629_800],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

/** "just now", "5 minutes ago", "yesterday", ... ("never" without a date). */
export function formatRelativeTime(iso, now = new Date()) {
  if (!iso) return "never";
  const time = new Date(iso).getTime();
  if (!Number.isFinite(time)) return "";
  const diffSec = Math.round((time - now.getTime()) / 1000);
  if (Math.abs(diffSec) < 45) return "just now";

  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  for (const [unit, size] of UNITS) {
    if (Math.abs(diffSec) >= size) {
      return rtf.format(Math.round(diffSec / size), unit);
    }
  }
  return rtf.format(Math.round(diffSec / 60), "minute");
}

/** Time-of-day greeting for the local clock. */
export function greetingFor(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 12) return "Good morning";
  if (h >= 12 && h < 17) return "Good afternoon";
  return "Good evening";
}

/** Short result line for a round record, e.g. "8/10 correct" or "120 pts · 8/10 correct". */
export function formatRoundScore(record, game) {
  if (!record) return "";
  const ratio = `${record.correct}/${record.total}`;
  return game?.type === "quiz"
    ? `${ratio} correct`
    : `${record.score} pts · ${ratio} correct`;
}
