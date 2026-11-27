import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Check, X } from "lucide-react";

import QuizButton from "@/components/quiz/QuizButton";
import QuizHeader from "@/components/quiz/QuizHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generators, normalize } from "@/lib/generators";
import { recordRound } from "@/lib/history";
import { cn } from "@/lib/utils";

export default function Quiz() {
  const { gameId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const count = Number(params.get("count")) || 10;
  const difficulty = params.get("difficulty") || "easy";
  const generate = generators[gameId];

  const questions = useMemo(
    () => (generate ? generate(count, difficulty) : []),
    [generate, count, difficulty],
  );

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("idle"); // idle | correct | wrong
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [startedAt] = useState(() => Date.now());

  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const q = questions[index];

  useEffect(() => {
    inputRef.current?.focus();
  }, [index]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  if (!generate) {
    navigate("/", { replace: true });
    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (status !== "idle" || !q || !input.trim()) return;

    const ok = normalize(input) === normalize(q.answer);
    const newScore = score + (ok ? 1 : 0);
    const newStreak = ok ? streak + 1 : 0;
    const newBestStreak = Math.max(bestStreak, newStreak);

    setScore(newScore);
    setStreak(newStreak);
    setBestStreak(newBestStreak);
    setStatus(ok ? "correct" : "wrong");

    timerRef.current = setTimeout(
      () => {
        setStatus("idle");
        setInput("");

        if (index + 1 >= questions.length) {
          const time = Math.round((Date.now() - startedAt) / 1000);
          const total = questions.length;
          // Score is the raw correct count, so bests are kept per difficulty
          // AND round length (a 30-question round can't be beaten in 10).
          const { isNewBest } = recordRound({
            gameId,
            variant: `${difficulty}:${total}`,
            variantLabel: `${difficulty.charAt(0).toUpperCase()}${difficulty.slice(1)} · ${total} questions`,
            score: newScore,
            correct: newScore,
            total: questions.length,
            durationSec: time,
            bestStreak: newBestStreak,
          });
          navigate(
            `/play/${gameId}/result?score=${newScore}&total=${questions.length}&time=${time}${isNewBest ? "&newBest=1" : ""}`,
            { replace: true },
          );
        } else {
          setIndex((i) => i + 1);
        }
      },
      ok ? 450 : 1200,
    );
  }

  return (
    <div className="flex min-h-dvh flex-col px-4">
      <header className="flex items-center gap-2 py-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Quit quiz"
          className="-ml-2 size-11 shrink-0 rounded-full text-muted-foreground"
          onClick={() => navigate(-1)}
        >
          <X aria-hidden="true" className="size-5" />
        </Button>
        <div className="min-w-0 flex-1">
          <QuizHeader
            index={index}
            total={questions.length}
            score={score}
            streak={streak}
            progress={(index / questions.length) * 100}
          />
        </div>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 pb-16">
        <p className="text-sm font-medium text-muted-foreground">{q?.helper}</p>

        <div className="text-6xl font-bold tracking-tight tabular-nums">
          {q?.prompt}
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            inputMode={q?.inputMode}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            disabled={status !== "idle"}
            placeholder={q?.inputMode === "numeric" ? "Number" : "Letter"}
            className={cn(
              "h-14 text-center text-2xl font-semibold",
              status === "correct" &&
                "border-emerald-500 text-emerald-700 disabled:opacity-100 dark:text-emerald-400",
              status === "wrong" &&
                "border-red-500 text-red-700 disabled:opacity-100 dark:text-red-400",
            )}
          />

          {/* Always mounted so screen readers announce each verdict. */}
          <p
            role="status"
            className="flex min-h-5 items-center justify-center gap-1.5 text-center text-sm"
          >
            {status === "correct" && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                <Check aria-hidden="true" className="size-4 shrink-0" />
                Correct!
              </span>
            )}
            {status === "wrong" && q && (
              <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
                <X aria-hidden="true" className="size-4 shrink-0" />
                <span>
                  Correct answer:{" "}
                  <span className="font-semibold">{q.answer}</span>
                </span>
              </span>
            )}
          </p>

          <QuizButton
            type="submit"
            disabled={!input.trim() || status !== "idle"}
          >
            Check
          </QuizButton>
        </form>
      </div>
    </div>
  );
}
