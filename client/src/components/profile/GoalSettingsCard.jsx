import { Minus, Plus } from "lucide-react";

import DailyGoalCard from "@/components/common/DailyGoalCard";
import { DAILY_GOAL_MAX, DAILY_GOAL_MIN, updateProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const weekdayLabel = (dateKey) => {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: "narrow" });
};

const rounds = (n) => `${n} ${n === 1 ? "round" : "rounds"}`;

// The shared daily-goal card plus a goal stepper and the last 7 days.
// `week` is getDailyActivity(7, history, now): oldest first, today last.
export default function GoalSettingsCard({ goal, week, dayStreak }) {
  const today = week[week.length - 1] ?? { rounds: 0 };

  const setGoal = (value) =>
    updateProfile({
      dailyGoal: Math.min(DAILY_GOAL_MAX, Math.max(DAILY_GOAL_MIN, value)),
    });

  const stepClass =
    "flex size-11 items-center justify-center rounded-full border bg-background text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 dark:bg-input/30";

  return (
    <DailyGoalCard
      roundsToday={today.rounds}
      goal={goal}
      dayStreak={dayStreak}
      showEditLink={false}
      ringSize={88}
    >
      <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4">
        <p id="goal-stepper-label" className="text-sm font-medium">
          Rounds per day
        </p>
        <div
          role="group"
          aria-labelledby="goal-stepper-label"
          className="flex items-center gap-2"
        >
          <button
            type="button"
            className={stepClass}
            onClick={() => setGoal(goal - 1)}
            disabled={goal <= DAILY_GOAL_MIN}
            aria-label="Lower daily goal"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <p
            className="min-w-8 text-center text-lg font-bold tabular-nums"
            aria-live="polite"
          >
            {goal}
          </p>
          <button
            type="button"
            className={stepClass}
            onClick={() => setGoal(goal + 1)}
            disabled={goal >= DAILY_GOAL_MAX}
            aria-label="Raise daily goal"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <ol
        aria-label="Goal met in the last 7 days"
        className="mt-4 grid grid-cols-7 gap-1.5"
      >
        {week.map((day, i) => {
          const met = day.rounds >= goal;
          const partial = !met && day.rounds > 0;
          const isToday = i === week.length - 1;
          return (
            <li key={day.date} className="flex flex-col items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2.5 w-full rounded-full",
                  met
                    ? "bg-emerald-500 dark:bg-emerald-400"
                    : partial
                      ? "bg-cyan-500/40 dark:bg-cyan-400/40"
                      : "bg-muted",
                )}
              />
              <span
                className={cn(
                  "text-[11px] text-muted-foreground",
                  isToday && "font-bold text-foreground",
                )}
              >
                <span aria-hidden="true">{weekdayLabel(day.date)}</span>
                <span className="sr-only">
                  {`${day.date}: ${rounds(day.rounds)}${met ? ", goal met" : ""}`}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </DailyGoalCard>
  );
}
