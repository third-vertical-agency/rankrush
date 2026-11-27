import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

import QuizButton from "@/components/quiz/QuizButton";
import { cn } from "@/lib/utils";

// Shown after answering: right / wrong message, the Next button and the explanation.
// Pass `ref` to scroll it into view.
export default function AnswerFeedback({
  ref,
  correct,
  points,
  answerLabel,
  explanation,
  isLast,
  onNext,
}) {
  const Icon = correct ? CheckCircle2 : XCircle;

  return (
    <div ref={ref} className="space-y-3">
      <div
        role="status"
        className={cn(
          "flex items-start gap-2 rounded-xl p-3 text-sm font-medium",
          correct
            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            : "bg-red-500/10 text-red-700 dark:text-red-400",
        )}
      >
        <Icon className="mt-0.5 size-4 shrink-0" />
        <span>
          {correct
            ? `Correct! +${points} points`
            : `Not quite — the answer is ${answerLabel}.`}
        </span>
      </div>

      <QuizButton autoFocus onClick={onNext}>
        {isLast ? (
          "See results"
        ) : (
          <>
            Next question <ArrowRight className="size-4" />
          </>
        )}
      </QuizButton>

      {explanation && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {explanation}
        </p>
      )}
    </div>
  );
}
