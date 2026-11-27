// Badges computed from round history. Nothing is stored: a badge is unlocked
// whenever the history meets its rule, so clearing history locks them again.

import {
  CheckCheck,
  Compass,
  Flame,
  Footprints,
  Medal,
  Repeat,
  Target,
  Zap,
} from "lucide-react";

import { availableGames } from "@/data/games";

// Accent classes for unlocked badges (light + dark).
const TONES = {
  sky: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  violet: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
  amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  emerald: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  orange: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  rose: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  cyan: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
  indigo: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
};

const DEFINITIONS = [
  {
    id: "first-round",
    title: "First Steps",
    hint: "Finish your first round of any game.",
    icon: Footprints,
    tone: "sky",
    target: 1,
    value: (s) => s.summary.played,
  },
  {
    id: "ten-rounds",
    title: "Warming Up",
    hint: "Finish 10 rounds.",
    icon: Repeat,
    tone: "violet",
    target: 10,
    value: (s) => s.summary.played,
  },
  {
    id: "perfect-round",
    title: "Flawless",
    hint: "Answer every question right in one round.",
    icon: CheckCheck,
    tone: "emerald",
    target: 1,
    value: (s) =>
      s.history.some((r) => r.total > 0 && r.correct >= r.total) ? 1 : 0,
  },
  {
    id: "answer-streak",
    title: "On a Roll",
    hint: "Get 10 answers right in a row in one round.",
    icon: Zap,
    tone: "amber",
    target: 10,
    value: (s) =>
      s.history.reduce((best, r) => Math.max(best, r.bestStreak ?? 0), 0),
  },
  {
    id: "day-streak",
    title: "Habit Formed",
    hint: "Play on 5 days in a row.",
    icon: Flame,
    tone: "orange",
    target: 5,
    value: (s) => s.summary.longestDayStreak,
  },
  {
    id: "every-game",
    title: "Explorer",
    hint: `Finish a round in each of the ${availableGames.length} games.`,
    icon: Compass,
    tone: "cyan",
    target: availableGames.length,
    value: (s) => availableGames.filter((g) => s.games[g.id]).length,
  },
  {
    id: "hundred-correct",
    title: "Century",
    hint: "Give 100 correct answers in total.",
    icon: Target,
    tone: "rose",
    target: 100,
    value: (s) => s.summary.totalCorrect,
  },
  {
    id: "fifty-rounds",
    title: "Dedicated",
    hint: "Finish 50 rounds.",
    icon: Medal,
    tone: "indigo",
    target: 50,
    value: (s) => s.summary.played,
  },
];

/**
 * @param {{ history: object[], summary: object, games: object }} stats
 *   history from useHistory(), summary from getSummary(), games from getGameSummaries().
 * @returns {{ id, title, hint, icon, toneClass, unlocked, current, target }[]}
 */
export function getAchievements(stats) {
  return DEFINITIONS.map(({ value, tone, ...def }) => {
    const raw = Math.max(0, Number(value(stats)) || 0);
    return {
      ...def,
      toneClass: TONES[tone],
      unlocked: raw >= def.target,
      current: Math.min(raw, def.target),
    };
  });
}
