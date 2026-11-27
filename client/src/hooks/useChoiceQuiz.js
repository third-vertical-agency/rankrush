import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Shared state for multiple-choice quizzes. `buildQuestions(params)` must return
// an array of questions, each with an `answerId`. Pass a stable (module-level)
// builder; `params` is compared by value, so an inline object literal is fine.
//
// `options.onFinish(summary)` runs once, from the `next()` call that ends the
// round, with { score, correctCount, total, bestStreak, durationSec }.
export default function useChoiceQuiz(buildQuestions, params, options = {}) {
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]); // one entry per answered question
  const [finished, setFinished] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  // Always call the latest onFinish without making `next` change every render.
  const onFinishRef = useRef(options.onFinish);
  useEffect(() => {
    onFinishRef.current = options.onFinish;
  });

  const paramsKey = JSON.stringify(params);

  // `round` is a dependency on purpose: bumping it builds a fresh set of questions.
  // `paramsKey` stands in for `params` so a new object with the same values doesn't rebuild.
  const questions = useMemo(
    () => buildQuestions(params),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [buildQuestions, paramsKey, round],
  );

  const total = questions.length;
  const question = questions[index];
  const current = answers[index]; // undefined until this question is answered

  const score = answers.reduce((sum, a) => sum + a.points, 0);
  const correctCount = answers.filter((a) => a.correct).length;

  const streak = useMemo(() => {
    let s = 0;
    for (let i = answers.length - 1; i >= 0 && answers[i].correct; i--) s++;
    return s;
  }, [answers]);

  const bestStreak = useMemo(() => {
    let best = 0;
    let run = 0;
    for (const a of answers) {
      run = a.correct ? run + 1 : 0;
      best = Math.max(best, run);
    }
    return best;
  }, [answers]);

  const missed = useMemo(
    () =>
      questions
        .map((q, i) => ({ question: q, answer: answers[i] }))
        .filter((x) => x.answer && !x.answer.correct),
    [questions, answers],
  );

  // +10 per correct answer, +2 for every correct answer already in the streak (max +10).
  const select = useCallback(
    (pickedId) => {
      if (!question || answers.length > index) return;
      const correct = pickedId === question.answerId;
      const points = correct ? 10 + 2 * Math.min(streak, 5) : 0;
      setAnswers((prev) => [...prev, { pickedId, correct, points }]);
    },
    [question, answers.length, index, streak],
  );

  const next = useCallback(() => {
    if (finished || answers.length <= index) return;
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    setFinished(true);
    onFinishRef.current?.({
      score,
      correctCount,
      total,
      bestStreak,
      durationSec: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
    });
  }, [
    finished,
    answers.length,
    index,
    total,
    score,
    correctCount,
    bestStreak,
    startedAt,
  ]);

  const restart = useCallback(() => {
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setFinished(false);
    setStartedAt(Date.now());
  }, []);

  return {
    question,
    index,
    total,
    current,
    answered: Boolean(current),
    score,
    streak,
    bestStreak,
    correctCount,
    missed,
    finished,
    progress: total ? (answers.length / total) * 100 : 0,
    select,
    next,
    restart,
  };
}
