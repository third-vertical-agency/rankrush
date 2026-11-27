// Chart / day formatting helpers for the Stats page. Game metadata, relative
// times and number formatting live in components/common/gameStats.js.

import { formatNumber } from "@/components/common/gameStats";
import { percent as wholePercent } from "@/components/quiz/grade";
import { dayKey } from "@/lib/history";

/** "YYYY-MM-DD" (local) -> Date at local midnight. */
export function parseDayKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** "Thu, Nov 27" for a "YYYY-MM-DD" key; "Today" / "Yesterday" when close. */
export function dayLabel(key, now = new Date()) {
  const todayKey = dayKey(now);
  if (key === todayKey) return "Today";
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (key === dayKey(yesterday)) return "Yesterday";
  return parseDayKey(key).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export const plural = (n, one, many = `${one}s`) =>
  `${formatNumber(n)} ${n === 1 ? one : many}`;

/** Like quiz/grade's percent, but null (not 0) when there were no answers, so charts can skip the day. */
export const percent = (correct, total) =>
  total ? wholePercent(correct, total) : null;
