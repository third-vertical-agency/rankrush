/** Whole-number percentage of `correct` out of `total` (0 when total is 0). */
export function percent(correct, total) {
  return total ? Math.round((correct / total) * 100) : 0;
}

/**
 * Picks the first tier whose `min` the percentage reaches.
 * `tiers` is ordered high to low: [{ min: 90, title, emoji }, ..., { min: 0, title, emoji }].
 */
export function gradeFor(pct, tiers) {
  return tiers.find((tier) => pct >= tier.min) ?? tiers[tiers.length - 1];
}
