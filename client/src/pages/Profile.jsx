import { useMemo } from "react";
import { Link } from "react-router-dom";
import { BarChart3, ChevronRight } from "lucide-react";

import AchievementList from "@/components/profile/AchievementList";
import DailyGoalCard from "@/components/profile/DailyGoalCard";
import ProfileCard from "@/components/profile/ProfileCard";
import SettingsCard from "@/components/profile/SettingsCard";
import { getAchievements } from "@/components/profile/achievements";
import useHistory from "@/hooks/useHistory";
import useProfile from "@/hooks/useProfile";
import { getDailyActivity, getGameSummaries, getSummary } from "@/lib/history";

export default function Profile() {
  const profile = useProfile();
  const history = useHistory();

  const summary = useMemo(() => getSummary(history), [history]);
  const games = useMemo(() => getGameSummaries(history), [history]);
  const week = useMemo(() => getDailyActivity(7, history), [history]);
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
    <div className="space-y-6 px-4 py-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            YOUR SPACE
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        </div>
        <Link
          to="/stats"
          className="flex h-11 items-center gap-1.5 rounded-full border bg-card px-4 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          Stats
          <ChevronRight className="-mr-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </Link>
      </header>

      <ProfileCard profile={profile} summary={summary} memberSince={memberSince} />

      <DailyGoalCard goal={profile.dailyGoal} week={week} />

      <AchievementList achievements={achievements} />

      <SettingsCard roundCount={history.length} />

      <p className="text-center text-xs text-muted-foreground">
        Your profile and progress are saved on this device only.
      </p>
    </div>
  );
}
