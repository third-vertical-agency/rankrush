import { useEffect, useRef, useState } from "react";
import { BookOpen, SkipForward, SlidersHorizontal, Timer } from "lucide-react";

import AnswerFeedback from "@/components/quiz/AnswerFeedback";
import AnswerOptions from "@/components/quiz/AnswerOptions";
import Panel, { VisualCanvas } from "@/components/quiz/Panel";
import QuizHeader from "@/components/quiz/QuizHeader";
import QuizButton from "@/components/quiz/QuizButton";
import QuizResult from "@/components/quiz/QuizResult";
import { gradeFor, percent } from "@/components/quiz/grade";
import useChoiceQuiz from "@/hooks/useChoiceQuiz";
import { recordRound } from "@/lib/history";
import { cn } from "@/lib/utils";

// JS smooth scrolling ignores the CSS reduced-motion override, so check it here.
function scrollBehavior() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
  } catch {
    return "auto";
  }
}

const formatClock = (sec) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

const formatScore = (n) => (Number.isInteger(n) ? n : n.toFixed(1));

// Countdown for exam mode. Calls onExpire once when it reaches zero.
function ExamTimer({ deadline, onExpire }) {
  const [now, setNow] = useState(() => Date.now());
  const remaining = Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (remaining === 0) onExpire();
  }, [remaining, onExpire]);

  return (
    <span
      role="timer"
      aria-label={`Time left ${formatClock(remaining)}`}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
        remaining <= 60
          ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
          : "bg-muted text-foreground",
      )}
    >
      <Timer className="size-3.5" />
      {formatClock(remaining)}
    </span>
  );
}

/**
 * One round of a multiple-choice explorer game (map / diagram on top, question
 * below, results at the end). Records the round in history when it finishes.
 *
 * Game-specific parts come in as props:
 * - buildQuestions(params), params        question builder for useChoiceQuiz
 * - gameId, variant, variantLabel         history record identity
 * - grades                                tiers for gradeFor()
 * - visualTitle(question), kindLabels     visual panel header
 * - visualClassName                       size of the visual area (e.g. "aspect-[96/50]")
 * - renderVisual({ question, highlightId, correctId, wrongId, showLabels, onPick })
 *                                         optional; without it there is no visual panel
 * - showWrongOnVisual(question)           false when the picked option isn't drawn on the visual
 * - tapHint                               hint for "tap" questions
 * - optionLayout                          "list" | "grid"
 * - onMenu / menuLabel, onStudy / studyLabel   result-screen buttons
 * - onPlayAgain, playAgainLabel           replaces the default "replay with new questions"
 * - onAnswer(question, correct, pickedId) called for every answer (e.g. to save mistakes)
 * - exam: { timeLimitSec, scoring }       mock-test mode: countdown, no feedback
 *                                         until the end, auto-advance, Skip button
 */
export default function ChoiceQuizGame({
  buildQuestions,
  params,
  gameId,
  variant = null,
  variantLabel = null,
  grades,
  visualTitle,
  kindLabels = {},
  visualClassName,
  renderVisual,
  showWrongOnVisual = () => true,
  tapHint,
  optionLayout = "list",
  onMenu,
  menuLabel = "Change mode",
  onStudy,
  studyLabel = "Study",
  onPlayAgain,
  playAgainLabel,
  onAnswer,
  exam = null,
}) {
  const [outcome, setOutcome] = useState(null); // { isNewBest, previousBest } of the last round

  const quiz = useChoiceQuiz(buildQuestions, params, {
    onAnswer,
    scoring: exam?.scoring,
    autoAdvance: Boolean(exam),
    onFinish: (summary) =>
      setOutcome(
        recordRound({
          gameId,
          variant,
          variantLabel,
          score: summary.score,
          correct: summary.correctCount,
          total: summary.total,
          durationSec: summary.durationSec,
          bestStreak: summary.bestStreak,
        }),
      ),
  });
  const {
    question: q,
    current,
    answered,
    index,
    total,
    score,
    streak,
    finished,
    select,
    next,
    finish,
  } = quiz;

  const feedbackRef = useRef(null);
  const firstRender = useRef(true);

  // Keyboard: number keys pick an option, Enter goes to the next question.
  useEffect(() => {
    if (finished || !q) return undefined;

    function onKey(event) {
      const onControl =
        event.target instanceof Element &&
        event.target.closest("button,[role=button]");

      if (event.key === "Enter" && answered && !exam && !onControl) {
        event.preventDefault();
        next();
        return;
      }

      const n = Number(event.key);
      if (!answered && n >= 1 && n <= q.options.length)
        select(q.options[n - 1].id);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, q, answered, next, select, exam]);

  // Keep the feedback / Next button in view after answering; back to the top on a new question.
  useEffect(() => {
    if (answered)
      feedbackRef.current?.scrollIntoView({
        block: "nearest",
        behavior: scrollBehavior(),
      });
  }, [answered]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }, [index]);

  if (finished) {
    const pct = percent(quiz.correctCount, quiz.total);
    const grade = gradeFor(pct, grades);
    const best = outcome?.isNewBest ? score : (outcome?.previousBest ?? score);
    const attempted = quiz.missed.filter((m) => m.answer?.pickedId).length + quiz.correctCount;
    const wrong = attempted - quiz.correctCount;

    return (
      <QuizResult
        emoji={grade.emoji}
        title={grade.title}
        subtitle={
          exam
            ? `${quiz.correctCount} correct · ${wrong} wrong · ${quiz.total - attempted} not answered`
            : `${quiz.correctCount} of ${quiz.total} correct`
        }
        isNewBest={Boolean(outcome?.isNewBest)}
        stats={
          exam
            ? [
                { label: "Marks", value: formatScore(score) },
                { label: "Accuracy", value: `${percent(quiz.correctCount, attempted)}%` },
                { label: "Attempted", value: `${attempted}/${quiz.total}` },
              ]
            : [
                { label: "Score", value: score },
                { label: "Accuracy", value: `${pct}%` },
                { label: "Best streak", value: quiz.bestStreak },
              ]
        }
        bestLabel={exam ? "Best marks for this test" : "Best score for this mode"}
        bestValue={formatScore(best)}
        missed={quiz.missed.map(({ question, answer }) => ({
          key: question.key,
          prompt: question.prompt,
          answerLabel: question.answerLabel,
          explanation: question.explanation,
          tag: answer?.pickedId ? null : "Not answered",
        }))}
        onPlayAgain={onPlayAgain ?? quiz.restart}
        playAgainLabel={playAgainLabel}
        actions={[
          onStudy && { label: studyLabel, onClick: onStudy, icon: BookOpen },
          onMenu && {
            label: menuLabel,
            onClick: onMenu,
            icon: SlidersHorizontal,
          },
        ].filter(Boolean)}
      />
    );
  }
  if (!q) return null;

  const isTap = q.kind === "tap";
  const title = typeof visualTitle === "function" ? visualTitle(q) : visualTitle;

  return (
    <>
      {renderVisual && (
        <Panel title={title} tag={kindLabels[q.kind]}>
          <VisualCanvas className={visualClassName}>
            {renderVisual({
              question: q,
              highlightId: !answered && q.kind === "image" ? q.highlightId : null,
              correctId: answered ? q.revealId : null,
              wrongId:
                answered && !current.correct && showWrongOnVisual(q)
                  ? current.pickedId
                  : null,
              showLabels: answered,
              onPick: isTap && !answered ? select : undefined,
            })}
          </VisualCanvas>
        </Panel>
      )}

      <Panel className="space-y-4 p-4">
        <QuizHeader
          index={index}
          total={total}
          score={exam ? null : score}
          streak={exam ? 0 : streak}
          progress={quiz.progress}
          meta={
            exam && (
              <ExamTimer
                key={quiz.startedAt}
                deadline={quiz.startedAt + exam.timeLimitSec * 1000}
                onExpire={finish}
              />
            )
          }
        />

        {/* Without a visual panel, show its title / question type here instead. */}
        {!renderVisual && (title || kindLabels[q.kind]) && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
            {title && <span className="text-muted-foreground">{title}</span>}
            {kindLabels[q.kind] && (
              <span className="text-cyan-700 dark:text-cyan-400">
                {kindLabels[q.kind]}
              </span>
            )}
          </div>
        )}

        <div>
          <h2 className="text-lg font-bold leading-snug">{q.prompt}</h2>
          {q.subPrompt && (
            <p className="mt-1 text-sm text-muted-foreground">{q.subPrompt}</p>
          )}
          {isTap && !answered && tapHint && (
            <p className="mt-1 text-sm text-muted-foreground">{tapHint}</p>
          )}
        </div>

        <AnswerOptions
          options={q.options}
          answerId={q.answerId}
          pickedId={current?.pickedId}
          answered={answered && !exam}
          onSelect={select}
          layout={optionLayout}
        />

        {exam && (
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Answers are revealed at the end.
            </p>
            <QuizButton
              variant="outline"
              className="min-h-11 w-auto px-3"
              onClick={() => select(null)}
            >
              <SkipForward className="size-4" /> Skip
            </QuizButton>
          </div>
        )}

        {answered && !exam && (
          <AnswerFeedback
            ref={feedbackRef}
            correct={current.correct}
            points={current.points}
            answerLabel={q.answerLabel}
            explanation={q.explanation}
            isLast={index + 1 >= total}
            onNext={next}
          />
        )}
      </Panel>
    </>
  );
}
