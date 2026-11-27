// Player level from total points (XP). Going from level n to n + 1 costs
// XP_STEP * n, so level 2 is at 50 XP, level 3 at 150, level 4 at 300, ...

export const XP_STEP = 50;

const TITLES = [
  { min: 25, title: "Legend" },
  { min: 17, title: "Master" },
  { min: 12, title: "Expert" },
  { min: 8, title: "Scholar" },
  { min: 5, title: "Explorer" },
  { min: 3, title: "Learner" },
  { min: 1, title: "Rookie" },
];

/** Total XP needed to reach `level` (level 1 starts at 0). */
export function xpForLevel(level) {
  return (XP_STEP * level * (level - 1)) / 2;
}

/**
 * { level, title, xp, levelStart, nextAt, xpIntoLevel, xpNeeded, progress (0-100) }
 */
export function getLevel(totalPoints) {
  const xp = Math.max(0, Math.floor(Number(totalPoints) || 0));
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;

  const levelStart = xpForLevel(level);
  const nextAt = xpForLevel(level + 1);
  const xpIntoLevel = xp - levelStart;
  const span = nextAt - levelStart;

  return {
    level,
    title: TITLES.find((t) => level >= t.min)?.title ?? "Rookie",
    xp,
    levelStart,
    nextAt,
    xpIntoLevel,
    xpNeeded: nextAt - xp,
    progress: Math.min(100, Math.round((xpIntoLevel / span) * 100)),
  };
}
