import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Shared state for multiple-choice quizzes. `buildQuestions(params)` must return
// an array of questions, each with an `answerId`. Pass a stable (module-level)
// builder; `params` is compared by value, so an inline object literal is fine.
//
// Options:
// - onFinish(summary)   runs once, when the round ends (from `next()`, `finish()`
//                        or an auto-advance), with { score, correctCount, total,
//                        answeredCount, bestStreak, durationSec }
// - onAnswer(question, correct, pickedId)   runs on every answer (pickedId is
//                        null for a skipped question)
// - scoring(correct, streak, skipped)   points for one answer; the default is
//                        +10 per correct answer plus a streak bonus (max +10)
// - autoAdvance         move to the next question straight after answering
//                        (exam / mock-test mode, no feedback step)
//
// `select(null)` skips the current question (counts as not correct).

const defaultScoring = (correct, streak) =>
  correct ? 10 + 2 * Math.min(streak, 5) : 0;

function trailingStreak(list) {
  let s = 0;
  for (let i = list.length - 1; i >= 0 && list[i].correct; i--) s++;
  return s;
}

function longestStreak(list) {
  let best = 0;
  let run = 0;
  for (const a of list) {
    run = a.correct ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

export default function useChoiceQuiz(buildQuestions, params, options = {}) {
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]); // one entry per answered question
  const [finished, setFinished] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  // Always call the latest callbacks without making `select` / `next` change every render.
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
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
  const streak = useMemo(() => trailingStreak(answers), [answers]);
  const bestStreak = useMemo(() => longestStreak(answers), [answers]);

  // Wrong and skipped answers, plus unanswered questions once the round is over.
  const missed = useMemo(
    () =>
      questions
        .map((q, i) => ({ question: q, answer: answers[i] }))
        .filter((x) => (x.answer ? !x.answer.correct : finished)),
    [questions, answers, finished],
  );

  const end = useCallback(
    (list) => {
      setFinished(true);
      optionsRef.current.onFinish?.({
        score: list.reduce((sum, a) => sum + a.points, 0),
        correctCount: list.filter((a) => a.correct).length,
        total,
        answeredCount: list.length,
        bestStreak: longestStreak(list),
        durationSec: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
      });
    },
    [total, startedAt],
  );

  const select = useCallback(
    (pickedId) => {
      if (finished || !question || answers.length > index) return;
      const { scoring = defaultScoring, autoAdvance, onAnswer } = optionsRef.current;
      const skipped = pickedId === null;
      const correct = !skipped && pickedId === question.answerId;
      const points = scoring(correct, streak, skipped);
      const list = [...answers, { pickedId, correct, points }];
      setAnswers(list);
      onAnswer?.(question, correct, pickedId);

      if (autoAdvance) {
        if (index + 1 < total) setIndex(index + 1);
        else end(list);
      }
    },
    [finished, question, answers, index, streak, total, end],
  );

  const next = useCallback(() => {
    if (finished || answers.length <= index) return;
    if (index + 1 < total) setIndex(index + 1);
    else end(answers);
  }, [finished, answers, index, total, end]);

  // Ends the round now, even with questions left (e.g. the timer ran out).
  const finish = useCallback(() => {
    if (!finished) end(answers);
  }, [finished, answers, end]);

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
    answeredCount: answers.length,
    missed,
    finished,
    startedAt,
    progress: total ? (answers.length / total) * 100 : 0,
    select,
    next,
    finish,
    restart,
  };
}
