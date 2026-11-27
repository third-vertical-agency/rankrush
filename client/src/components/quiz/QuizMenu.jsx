import { ArrowRight, BookOpen, Trophy } from "lucide-react";

import Panel from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";

// Setup card for a choice quiz: the game's own pickers go in `children`, followed
// by the rules line, the best score for the current selection and the start /
// study buttons.
export default function QuizMenu({
  children,
  rules,
  best,
  bestLabel = "Best",
  startLabel = "Start game",
  studyLabel,
  onStart,
  onStudy,
  startDisabled = false,
  notice,
}) {
  return (
    <Panel className="p-4">
      <div className="space-y-6">{children}</div>

      <div className="my-5 border-t" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        {rules && <span>{rules}</span>}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 font-medium">
          <Trophy className="size-3.5 text-amber-500" />
          {bestLabel}:{" "}
          <b className="text-foreground tabular-nums">{best ?? "—"}</b>
        </span>
      </div>

      {notice && (
        <p role="status" className="mb-3 text-sm text-muted-foreground">
          {notice}
        </p>
      )}

      <div className="space-y-2">
        <QuizButton onClick={onStart} disabled={startDisabled}>
          {startLabel} <ArrowRight className="size-4" />
        </QuizButton>
        {onStudy && (
          <QuizButton variant="outline" onClick={onStudy}>
            <BookOpen className="size-4" /> {studyLabel}
          </QuizButton>
        )}
      </div>
    </Panel>
  );
}
