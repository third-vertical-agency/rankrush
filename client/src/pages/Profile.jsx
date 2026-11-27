import { useMemo } from "react";
import { Link } from "react-router-dom";
import { BarChart3, ChevronRight } from "lucide-react";

import PageHeader from "@/components/common/PageHeader";
import AchievementList from "@/components/profile/AchievementList";
import GoalSettingsCard from "@/components/profile/GoalSettingsCard";
import ProfileCard from "@/components/profile/ProfileCard";
import SettingsCard from "@/components/profile/SettingsCard";
import { getAchievements } from "@/components/profile/achievements";
import useHistory from "@/hooks/useHistory";
import useNow from "@/hooks/useNow";
import useProfile from "@/hooks/useProfile";
import { getDailyActivity, getGameSummaries, getSummary } from "@/lib/history";

export default function Profile() {
  const profile = useProfile();
  const history = useHistory();
  // Ticks every minute so "today" and the streak roll over at midnight.
  const now = useNow();

  const summary = useMemo(() => getSummary(history, now), [history, now]);
  const games = useMemo(() => getGameSummaries(history), [history]);
  const week = useMemo(() => getDailyActivity(7, history, now), [history, now]);
  const achievements = useMemo(
    () => getAchievements({ history, summary, games }),
    [history, summary, games],
  );

  // Rounds recorded before the profile existed still count toward "member since".
  const oldestRound = history.length ? history[history.length - 1].playedAt : null;
  const memberSince =
    oldestRound && (!profile.createdAt || oldestRound < profile.createdAt)
      ? oldestRound
      : profile.createdAt;

  return (
    <div className="px-4 pb-6">
      <PageHeader
        eyebrow="Your space"
        title="Profile"
        action={
          <Link
            to="/stats"
            className="flex h-11 items-center gap-1.5 rounded-full border bg-card px-4 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            Stats
            <ChevronRight
              className="-mr-1 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
          </Link>
        }
      />

      <div className="space-y-6">
        <ProfileCard
          profile={profile}
          summary={summary}
          memberSince={memberSince}
        />

        <GoalSettingsCard
          goal={profile.dailyGoal}
          week={week}
          dayStreak={summary.dayStreak}
        />

        <AchievementList achievements={achievements} />

        <SettingsCard roundCount={history.length} />

        <p className="text-center text-xs text-muted-foreground">
          Your profile and progress are saved on this device only.
        </p>
      </div>
    </div>
  );
}
