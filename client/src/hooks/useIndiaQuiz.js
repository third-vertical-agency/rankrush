import { useEffect, useRef, useState } from "react";

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function normalize(value = "") {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

const aliases = {
  andamanandnicobarislands: ["andamanandnicobar", "andamanandnicobarisland"],
  dadranagarhavelianddamananddiu: ["dadranagarhaveli", "damananddiu"],
  delhi: ["nctofdelhi", "nationalcapitalterritoryofdelhi"],
};

function isCorrectAnswer(input, feature) {
  const expected = normalize(feature.properties.name);
  const submitted = normalize(input);

  const accepted = [expected, ...(aliases[expected] || [])];

  return accepted.some((name) => normalize(name) === submitted);
}

// `options.onFinish(summary)` runs once when the last question is passed, with
// { score, correct, total, durationSec }. The question list is shuffled once on
// mount; remount (change the component key) to play a different feature set.
export default function useIndiaQuiz(features, options = {}) {
  const [questions, setQuestions] = useState(() => shuffle(features ?? []));
  const [currentIndex, setCurrentIndex] = useState(0);

  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);

  const [completedIds, setCompletedIds] = useState(() => new Set());

  const [feedback, setFeedback] = useState(null);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  // Guards against reporting the same round twice (e.g. auto-advance + click).
  const reportedRef = useRef(false);
  const onFinishRef = useRef(options.onFinish);
  useEffect(() => {
    onFinishRef.current = options.onFinish;
  });

  const currentFeature = questions[currentIndex];

  const currentId = currentFeature
    ? currentFeature.properties.iso ||
      currentFeature.properties.id ||
      currentFeature.properties.name
    : null;

  const finished = questions.length > 0 && currentIndex >= questions.length;

  const nextQuestion = () => {
    if (finished) return;

    if (currentIndex + 1 >= questions.length && !reportedRef.current) {
      reportedRef.current = true;
      onFinishRef.current?.({
        score,
        correct: completedIds.size,
        total: questions.length,
        durationSec: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
      });
    }

    setCurrentIndex((index) => index + 1);
    setAnswer("");
    setFeedback(null);
  };

  const submitAnswer = () => {
    if (!currentFeature || !answer.trim() || feedback?.type === "correct") {
      return;
    }

    if (isCorrectAnswer(answer, currentFeature)) {
      setCompletedIds((previous) => {
        const next = new Set(previous);
        next.add(currentId);
        return next;
      });

      setScore((previous) => previous + 10);

      setFeedback({
        type: "correct",
        message: "Correct! Well done.",
      });
    } else {
      setFeedback({
        type: "wrong",
        message: "Incorrect. Try again!",
      });
    }
  };

  const skipQuestion = () => {
    if (finished) return;
    nextQuestion();
  };

  const restartGame = () => {
    setQuestions(shuffle(features ?? []));
    setCurrentIndex(0);
    setScore(0);
    setCompletedIds(new Set());
    setAnswer("");
    setFeedback(null);
    setStartedAt(Date.now());
    reportedRef.current = false;
  };

  const progress = questions.length
    ? (completedIds.size / questions.length) * 100
    : 0;

  return {
    currentFeature,
    currentId,
    currentIndex,
    total: questions.length,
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
  };
}
