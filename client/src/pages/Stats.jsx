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

const CHART_DAYS = 14;
const RECENT_LIMIT = 10;

export default function Stats() {
  const history = useHistory();
  const profile = useProfile();
  const now = useNow();

  // Index into the 14-day window; both charts share it so they read together.
  const [selectedDay, setSelectedDay] = useState(CHART_DAYS - 1);

  const summary = useMemo(() => getSummary(history, now), [history, now]);
  const gameSummaries = useMemo(() => getGameSummaries(history), [history]);
  const gameStats = useMemo(() => buildGameStats(history), [history]);
  const days = useMemo(
    () => getDailyActivity(CHART_DAYS, history, now),
    [history, now],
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
