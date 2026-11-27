import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, RotateCcw, SkipForward } from "lucide-react";

import IndiaMap from "@/components/games/india-game/IndiaMap";
import ExplorerShell from "@/components/quiz/ExplorerShell";
import Panel, { VisualCanvas } from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import QuizHeader from "@/components/quiz/QuizHeader";
import QuizResult from "@/components/quiz/QuizResult";
import { percent } from "@/components/quiz/grade";
import useIndiaQuiz from "@/hooks/useIndiaQuiz";
import { recordRound } from "@/lib/history";
import { cn } from "@/lib/utils";

import indiaGeoJSON from "@/data/indian-states.json";

const GAME_ID = "india-explorer";

// GeoJSON files vary in which property holds the name — try the usual suspects.
function getFeatureName(feature) {
  const p = feature?.properties || {};
  const raw =
    p.name ??
    p.NAME ??
    p.Name ??
    p.ST_NM ??
    p.st_nm ??
    p.STATE ??
    p.state ??
    p.STATE_NAME ??
    p.state_name ??
    p.NAME_1 ??
    p.stname ??
    "";
  return String(raw).trim();
}

// Auto-advance delay after a correct answer.
// 650ms = quick enough to feel like a flow, slow enough to register the ✓.
const AUTO_ADVANCE_MS = 650;

// Map legend swatches — these match the colours drawn by StateFeature.
const LEGEND = [
  { label: "Not attempted", swatch: "bg-[#202A35]" },
  { label: "Current question", swatch: "bg-[#123F55] border border-cyan-400" },
  { label: "Completed", swatch: "bg-[#164E45]" },
];

function GameContent({ data }) {
  const [outcome, setOutcome] = useState(null); // { isNewBest, previousBest } of the last round

  const quiz = useIndiaQuiz(data.features, {
    onFinish: ({ score, correct, total, durationSec }) =>
      setOutcome(
        recordRound({
          gameId: GAME_ID,
          variant: null,
          variantLabel: null,
          score,
          correct,
          total,
          durationSec,
          bestStreak: null,
        }),
      ),
  });

  const {
    currentId,
    currentIndex,
    total,
    answer,
    setAnswer,
    score,
    completedIds,
    feedback,
    finished,
    progress,
    submitAnswer,
    nextQuestion,
    skipQuestion,
    restartGame,
  } = quiz;

  const inputRef = useRef(null);
  const nextRef = useRef(null);

  // ── Suggestion dropdown state ─────────────────────────────
  const [suggestionsEnabled, setSuggestionsEnabled] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const allNames = useMemo(() => {
    const names = data.features.map(getFeatureName).filter(Boolean);
    return Array.from(new Set(names)).sort((a, b) => a.localeCompare(b));
  }, [data.features]);

  const suggestions = useMemo(() => {
    const q = answer.trim().toLowerCase();
    if (!q) return allNames.slice(0, 10);
    return allNames.filter((n) => n.toLowerCase().includes(q)).slice(0, 10);
  }, [answer, allNames]);

  function selectSuggestion(name) {
    setAnswer(name);
    setShowSuggestions(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }

  function toggleSuggestions() {
    setSuggestionsEnabled((v) => !v);
    setShowSuggestions(false);
    setHighlightedIndex(-1);
  }

  function handleKeyDown(event) {
    if (!showSuggestions || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1,
      );
    } else if (event.key === "Enter" && highlightedIndex >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[highlightedIndex]);
    } else if (event.key === "Escape") {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
    }
  }

  // Focus input on new question / wrong answer, "Next" after correct
  useEffect(() => {
    if (finished) return;

    if (feedback?.type === "correct") {
      nextRef.current?.focus();
    } else {
      inputRef.current?.focus();
    }
  }, [currentId, feedback, finished]);

  // Keep a stable ref to nextQuestion so the auto-advance timer doesn't reset
  // every render (the hook returns a fresh function each time).
  const nextQuestionRef = useRef(nextQuestion);
  useEffect(() => {
    nextQuestionRef.current = nextQuestion;
  }, [nextQuestion]);

  // Auto-advance to the next question after a correct answer.
  const feedbackType = feedback?.type;
  useEffect(() => {
    if (feedbackType !== "correct" || finished) return;

    const timer = setTimeout(() => {
      nextQuestionRef.current?.();
    }, AUTO_ADVANCE_MS);

    return () => clearTimeout(timer);
  }, [feedbackType, finished]);

  function handleSubmit(event) {
    event.preventDefault();
    submitAnswer();
  }

  const isCorrect = feedback?.type === "correct";
  const suggestionsOpen =
    suggestionsEnabled && showSuggestions && !isCorrect && suggestions.length > 0;
  const activeOptionId =
    suggestionsOpen && highlightedIndex >= 0
      ? `india-opt-${highlightedIndex}`
      : undefined;

  return (
    <ExplorerShell
      eyebrow="Geography / India"
      title="India Explorer"
      subtitle="Learn India's states and Union Territories."
      footer="India Explorer · Geography practice"
      action={
        <QuizButton
          variant="outline"
          className="min-h-11 w-auto px-3"
          onClick={restartGame}
        >
          <RotateCcw className="size-4" /> Restart
        </QuizButton>
      }
    >
      {/* Local keyframes for smooth transitions */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes questionFade {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* MAP */}
      <Panel title="Interactive India Map" tag="Random challenge">
        <VisualCanvas className="h-[420px]">
          <IndiaMap
            data={data}
            selectedId={finished ? null : currentId}
            completedIds={completedIds}
          />
        </VisualCanvas>

        <div className="flex flex-wrap gap-x-5 gap-y-2 border-t px-4 py-3 text-xs text-muted-foreground">
          {LEGEND.map((item) => (
            <span key={item.label} className="flex items-center gap-2">
              <span className={cn("size-3 rounded-sm", item.swatch)} />
              {item.label}
            </span>
          ))}
        </div>
      </Panel>

      {/* QUIZ PANEL — sticks above the bottom nav while the map scrolls */}
      {finished ? (
        <Panel>
          <QuizResult
            bare
            emoji="🏆"
            title="Challenge Complete!"
            subtitle={`You identified ${completedIds.size} of ${total} locations.`}
            isNewBest={Boolean(outcome?.isNewBest)}
            stats={[
              { label: "Points", value: score },
              { label: "Identified", value: `${completedIds.size}/${total}` },
              {
                label: "Accuracy",
                value: `${percent(completedIds.size, total)}%`,
              },
            ]}
            bestValue={
              outcome?.isNewBest ? score : (outcome?.previousBest ?? score)
            }
            onPlayAgain={restartGame}
          />
        </Panel>
      ) : (
        <Panel className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-20 p-4 shadow-[0_-8px_24px_rgba(0,0,0,0.18)] dark:shadow-[0_-8px_24px_rgba(0,0,0,0.5)]">
          <div
            key={currentId}
            className="space-y-3"
            style={{ animation: "questionFade 200ms ease-out" }}
          >
            <QuizHeader
              index={currentIndex}
              total={total}
              score={score}
              progress={progress}
              meta={`· ${completedIds.size} done`}
            />

            <h2 className="text-lg font-bold leading-snug">
              Which state or Union Territory is highlighted?
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* LABEL + SUGGESTIONS TOGGLE */}
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="india-answer"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Your answer
                </label>

                <button
                  type="button"
                  onClick={toggleSuggestions}
                  aria-pressed={suggestionsEnabled}
                  className="-mr-2 flex min-h-11 items-center gap-2 rounded-lg px-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span
                    className={cn(
                      "relative inline-block h-4 w-8 rounded-full transition-colors",
                      suggestionsEnabled ? "bg-cyan-500" : "bg-muted-foreground/40",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow transition-transform",
                        suggestionsEnabled ? "translate-x-4" : "translate-x-0",
                      )}
                    />
                  </span>
                  Suggestions {suggestionsEnabled ? "ON" : "OFF"}
                </button>
              </div>

              {/* INPUT + SUGGESTIONS DROPDOWN */}
              <div className="relative">
                <input
                  id="india-answer"
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={suggestionsOpen}
                  aria-controls="india-suggestions"
                  aria-activedescendant={activeOptionId}
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setHighlightedIndex(-1);
                    if (suggestionsEnabled) setShowSuggestions(true);
                  }}
                  onClick={() => {
                    if (suggestionsEnabled) setShowSuggestions(true);
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      setShowSuggestions(false);
                      setHighlightedIndex(-1);
                    }, 150);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Type location name..."
                  disabled={isCorrect}
                  autoComplete="off"
                  className="min-h-12 w-full rounded-xl border bg-background px-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-cyan-500 focus:ring-3 focus:ring-cyan-500/20 disabled:opacity-60"
                />

                {suggestionsOpen && (
                  <ul
                    id="india-suggestions"
                    role="listbox"
                    aria-label="Suggestions"
                    className="absolute right-0 bottom-full left-0 z-30 mb-1 max-h-56 overflow-y-auto rounded-xl border bg-popover text-popover-foreground shadow-xl"
                  >
                    {/* Options stay out of the tab order: the input keeps focus
                        and points at the highlighted one via aria-activedescendant. */}
                    {suggestions.map((name, index) => (
                      <li
                        key={name}
                        id={`india-opt-${index}`}
                        role="option"
                        aria-selected={index === highlightedIndex}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => selectSuggestion(name)}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center px-3 text-left text-sm transition-colors",
                          index === highlightedIndex
                            ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                            : "hover:bg-muted",
                        )}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* FEEDBACK — smooth fade-in */}
              {feedback && (
                <div
                  role="status"
                  className={cn(
                    "rounded-xl p-3 text-sm font-medium",
                    isCorrect
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-red-500/10 text-red-700 dark:text-red-400",
                  )}
                  style={{ animation: "fadeInUp 180ms ease-out" }}
                >
                  {feedback.message}
                </div>
              )}

              {/* PRIMARY ACTION — submit or advance; skip alongside */}
              {isCorrect ? (
                <>
                  <QuizButton ref={nextRef} variant="soft" onClick={nextQuestion}>
                    Next location <ArrowRight className="size-4" />
                  </QuizButton>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Auto-advancing…
                  </p>
                </>
              ) : (
                <div className="flex gap-2">
                  <QuizButton type="submit" disabled={!answer.trim()}>
                    Check answer
                  </QuizButton>
                  <QuizButton
                    variant="outline"
                    className="w-auto px-4"
                    onClick={skipQuestion}
                  >
                    Skip <SkipForward className="size-4" />
                  </QuizButton>
                </div>
              )}
            </form>
          </div>
        </Panel>
      )}
    </ExplorerShell>
  );
}

export default function IndiaExplorer() {
  const data = indiaGeoJSON;

  if (!data?.features || data.features.length !== 36) {
    return (
      <div className="flex min-h-[60dvh] flex-col items-center justify-center p-6 text-center text-destructive">
        <h2 className="text-xl font-bold">Map data loading failed</h2>
        <p className="mt-2 text-sm">
          Expected 36 locations, received {data?.features?.length ?? 0}.
        </p>
      </div>
    );
  }

  return <GameContent data={data} />;
}
