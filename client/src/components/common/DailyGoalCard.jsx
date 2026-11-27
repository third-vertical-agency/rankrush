import { Flame } from "lucide-react";
import { Link } from "react-router-dom";

import ProgressRing from "@/components/common/ProgressRing";
import SectionLabel from "@/components/quiz/SectionLabel";
import { cn } from "@/lib/utils";

// Today's progress toward the profile's daily goal, plus a streak nudge.
// The one goal widget for every page: Home and Stats show it as is (with an
// Edit link to the profile); Profile hides the link and passes the goal
// stepper and week strip as `children`, rendered under the summary.
export default function DailyGoalCard({
  roundsToday = 0,
  goal = 3,
  dayStreak = 0,
  showEditLink = true,
  ringSize = 64,
  className,
  children,
}) {
  const safeGoal = Math.max(1, Number(goal) || 1);
  const done = roundsToday >= safeGoal;
  const left = Math.max(0, safeGoal - roundsToday);

  let streakLine;
  if (dayStreak === 0) streakLine = "Finish a round to start a streak.";
  else if (roundsToday === 0)
    streakLine = `Play today to keep your ${dayStreak}-day streak.`;
  else streakLine = `${dayStreak}-day streak. Keep it going!`;

  return (
    <section
      aria-label="Today's goal"
      className={cn("rounded-2xl border bg-card p-4", className)}
    >
      <div className="flex items-center gap-4">
        <ProgressRing
          value={roundsToday / safeGoal}
          size={ringSize}
          stroke={ringSize >= 80 ? 8 : 6}
          className={
            done
              ? "text-emerald-500 dark:text-emerald-400"
              : "text-cyan-500 dark:text-cyan-400"
          }
        >
          <span
            className={cn(
              "font-bold tabular-nums",
              ringSize >= 80 ? "text-lg" : "text-sm",
            )}
          >
            {roundsToday}/{safeGoal}
          </span>
        </ProgressRing>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <SectionLabel>Today&apos;s goal</SectionLabel>
            {showEditLink && (
              <Link
                to="/profile"
                aria-label="Change daily goal"
                className="-my-3 -mr-2 inline-flex min-h-11 items-center rounded-full px-2 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Edit
              </Link>
            )}
          </div>
          <p className="mt-0.5 font-semibold" aria-live="polite">
            {done
              ? "Goal complete. Nice work!"
              : `${left} more round${left === 1 ? "" : "s"} to go`}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
            {dayStreak > 0 && (
              <Flame
                aria-hidden="true"
                className="size-3.5 shrink-0 fill-current text-orange-500"
              />
            )}
            <span className="min-w-0">{streakLine}</span>
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}
