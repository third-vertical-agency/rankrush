import { useMemo, useState } from "react";

import DailyGoalCard from "@/components/common/DailyGoalCard";
import PageHeader from "@/components/common/PageHeader";
import {
  buildGameStats,
  formatRelativeTime,
} from "@/components/common/gameStats";
import AccuracyTrend from "@/components/stats/AccuracyTrend";
import ActivityChart from "@/components/stats/ActivityChart";
import EmptyState from "@/components/stats/EmptyState";
import GameBreakdown from "@/components/stats/GameBreakdown";
import OverviewTiles from "@/components/stats/OverviewTiles";
import RecentRounds from "@/components/stats/RecentRounds";
import useHistory from "@/hooks/useHistory";
import useNow from "@/hooks/useNow";
import useProfile from "@/hooks/useProfile";
import { getDailyActivity, getGameSummaries, getSummary } from "@/lib/history";
import { cn } from "@/lib/utils";

const RANGES = [7, 14];
const RECENT_LIMIT = 10;

// 14 thin columns are hard to read and tap on small phones, so start at 7 there.
function initialRange() {
  try {
    return window.matchMedia("(max-width: 400px)").matches ? 7 : 14;
  } catch {
    return 14;
  }
}

function RangeToggle({ value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Chart range"
      className="flex gap-1 rounded-xl bg-muted p-1"
    >
      {RANGES.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={value === n}
          onClick={() => onChange(n)}
          className={cn(
            "min-h-10 flex-1 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            value === n
              ? "bg-card text-foreground shadow-sm dark:bg-input/50"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          Last {n} days
        </button>
      ))}
    </div>
  );
}

export default function Stats() {
  const history = useHistory();
  const profile = useProfile();
  const now = useNow();

  const [range, setRange] = useState(initialRange);
  // Index into the chart window; both charts share it so they read together.
  const [selectedDay, setSelectedDay] = useState(range - 1);

  const summary = useMemo(() => getSummary(history, now), [history, now]);
  const gameSummaries = useMemo(() => getGameSummaries(history), [history]);
  const gameStats = useMemo(() => buildGameStats(history), [history]);
  const days = useMemo(
    () => getDailyActivity(range, history, now),
    [range, history, now],
  );
  const recent = history.slice(0, RECENT_LIMIT);
  const roundsToday = days[days.length - 1]?.rounds ?? 0;
  const hasHistory = history.length > 0;

  return (
    <div className="px-4 pb-6">
      <PageHeader
        eyebrow="Your progress"
        title="Stats"
        subtitle={
          hasHistory
            ? `Last played ${formatRelativeTime(summary.lastPlayedAt, now)}`
            : "Play a few rounds to see how you're doing."
        }
      />

      <div className="space-y-6">
        {!hasHistory ? (
          <EmptyState />
        ) : (
          <>
            <OverviewTiles summary={summary} />
            <DailyGoalCard
              roundsToday={roundsToday}
              goal={profile.dailyGoal}
              dayStreak={summary.dayStreak}
            />
            <div className="space-y-3">
              <RangeToggle
                value={range}
                onChange={(n) => {
                  setRange(n);
                  setSelectedDay(n - 1);
                }}
              />
              <ActivityChart
                days={days}
                selected={selectedDay}
                onSelect={setSelectedDay}
                now={now}
              />
              <AccuracyTrend
                days={days}
                selected={selectedDay}
                onSelect={setSelectedDay}
                now={now}
              />
            </div>
            <GameBreakdown
              summaries={gameSummaries}
              gameStats={gameStats}
              now={now}
            />
            <RecentRounds rounds={recent} now={now} />
          </>
        )}
      </div>
    </div>
  );
}
