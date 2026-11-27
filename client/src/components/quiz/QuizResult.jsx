import { PartyPopper, RotateCcw } from "lucide-react";

import Panel from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import SectionLabel from "@/components/quiz/SectionLabel";
import StatTile from "@/components/quiz/StatTile";

// End-of-round summary.
// stats:   [{ label, value }] shown as tiles (up to 3 per row)
// missed:  [{ key, prompt, answerLabel, explanation?, tag? }] review list (optional)
// actions: [{ label, onClick, icon? }] secondary buttons under "Play again"
export default function QuizResult({
  emoji,
  title,
  subtitle,
  isNewBest = false,
  stats = [],
  bestLabel = "Best score",
  bestValue,
  missed = [],
  onPlayAgain,
  playAgainLabel = "Play again",
  actions = [],
  bare = false,
}) {
  const body = (
    <div className="p-5">
      <div className="text-center">
        {emoji && <div className="mb-2 text-5xl leading-none">{emoji}</div>}
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        )}
        {isNewBest && (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <PartyPopper className="size-4" /> New best score!
          </p>
        )}
      </div>

      {stats.length > 0 && (
        <div
          className={`mt-5 grid gap-2 ${
            stats.length >= 3 ? "grid-cols-3" : "grid-cols-2"
          }`}
        >
          {stats.map((s) => (
            <StatTile key={s.label} label={s.label} value={s.value} align="center" />
          ))}
        </div>
      )}

      {bestValue !== undefined && bestValue !== null && (
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {bestLabel}:{" "}
          <b className="text-cyan-700 tabular-nums dark:text-cyan-400">
            {bestValue}
          </b>
        </p>
      )}

      {missed.length > 0 && (
        <div className="mt-6">
          <SectionLabel className="mb-2">Review what you missed</SectionLabel>
          <ul className="space-y-2">
            {missed.map((m) => (
              <li key={m.key} className="rounded-xl border bg-background p-3">
                {m.tag && (
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    {m.tag}
                  </p>
                )}
                <p className="text-sm font-semibold">{m.prompt}</p>
                <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  Answer: {m.answerLabel}
                </p>
                {m.explanation && (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {m.explanation}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 space-y-2">
        <QuizButton onClick={onPlayAgain}>
          <RotateCcw className="size-4" /> {playAgainLabel}
        </QuizButton>
        {actions.length > 0 && (
          <div className={`grid gap-2 ${actions.length > 1 ? "grid-cols-2" : ""}`}>
            {actions.map(({ label, onClick, icon: Icon }) => (
              <QuizButton key={label} variant="outline" onClick={onClick}>
                {Icon && <Icon className="size-4" />}
                {label}
              </QuizButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // `bare` renders without the card, for placing inside an existing panel.
  return bare ? body : <Panel>{body}</Panel>;
}
