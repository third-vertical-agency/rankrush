import { Flame, Gauge, Target, Trophy } from "lucide-react";

import StatCard from "@/components/common/StatCard";
import { formatNumber } from "@/components/common/gameStats";

import { plural } from "./format";

// 2x2 headline numbers: rounds, accuracy, day streak, points. Uses the same
// StatCard (labels, icons, tones) as Home's "Your stats" row.
export default function OverviewTiles({ summary }) {
  const {
    played,
    activeDays,
    accuracy,
    totalCorrect,
    totalQuestions,
    dayStreak,
    longestDayStreak,
    totalPoints,
  } = summary;

  return (
    <section aria-label="Overview" className="grid grid-cols-2 gap-2">
      <StatCard
        icon={Target}
        tone="cyan"
        label="Rounds"
        value={formatNumber(played)}
        hint={`on ${plural(activeDays, "day")}`}
      />
      <StatCard
        icon={Gauge}
        tone="amber"
        label="Accuracy"
        value={totalQuestions ? `${accuracy}%` : "—"}
        hint={`${formatNumber(totalCorrect)} / ${formatNumber(totalQuestions)} correct`}
      />
      <StatCard
        icon={Flame}
        tone="orange"
        label="Day streak"
        value={plural(dayStreak, "day")}
        hint={`Longest ${plural(longestDayStreak, "day")}`}
      />
      <StatCard
        icon={Trophy}
        tone="violet"
        label="Points"
        value={formatNumber(totalPoints)}
        hint={`${plural(totalQuestions, "question")} answered`}
      />
    </section>
  );
}
