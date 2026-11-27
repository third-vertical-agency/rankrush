import { Flame } from "lucide-react";

// Question counter, score, streak and progress bar shown above a question.
// `progress` is 0-100. `meta` is optional extra text next to the counter.
export default function QuizHeader({
  index,
  total,
  score,
  streak = 0,
  progress = 0,
  meta,
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold uppercase tracking-wide text-muted-foreground">
          Question{" "}
          <span className="text-foreground tabular-nums">
            {index + 1}/{total}
          </span>
          {meta && (
            <span className="ml-2 font-normal normal-case tracking-normal">
              {meta}
            </span>
          )}
        </span>

        <span className="flex items-center gap-3">
          {streak > 1 && (
            <span className="inline-flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
              <Flame className="size-3.5 fill-current" />
              {streak}
            </span>
          )}
          {score !== null && score !== undefined && (
            <span className="text-muted-foreground">
              Score{" "}
              <b className="text-sm text-foreground tabular-nums">{score}</b>
            </span>
          )}
        </span>
      </div>

      <div
        className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="h-full rounded-full bg-cyan-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
