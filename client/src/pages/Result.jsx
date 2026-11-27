import { useMemo } from "react";
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { House, SlidersHorizontal } from "lucide-react";

import PageHeader from "@/components/common/PageHeader";
import { formatDuration } from "@/components/common/gameStats";
import QuizResult from "@/components/quiz/QuizResult";
import { gradeFor, percent } from "@/components/quiz/grade";
import { quizGames } from "@/data/games";
import useHistory from "@/hooks/useHistory";
import { getBest } from "@/lib/history";

const GRADES = [
  { min: 100, title: "Perfect round!", emoji: "🏆" },
  { min: 80, title: "Great work!", emoji: "🎉" },
  { min: 50, title: "Nice effort", emoji: "👍" },
  { min: 0, title: "Keep practising", emoji: "💪" },
];

export default function Result() {
  const { gameId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const history = useHistory();

  const score = Number(params.get("score")) || 0;
  const total = Number(params.get("total")) || 0;
  const time = Number(params.get("time")) || 0;
  const isNewBest = params.get("newBest") === "1";

  // Quiz.jsx records the round before navigating here, so the newest record for
  // this game is this round (checked against the URL in case it is stale).
  const record = useMemo(() => {
    const latest = history.find((r) => r.gameId === gameId);
    return latest && latest.score === score && latest.total === total
      ? latest
      : null;
  }, [history, gameId, score, total]);

  const variant = record?.variant;
  const best = useMemo(
    () => getBest(gameId, variant, history),
    [gameId, variant, history],
  );

  const game = quizGames.find((g) => g.id === gameId);
  if (!game) return <Navigate to="/games" replace />;

  const pct = percent(score, total);
  const grade = gradeFor(pct, GRADES);

  const subtitle = [
    `${score} of ${total} correct`,
    record?.bestStreak ? `best run ${record.bestStreak} in a row` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  // variant is "<difficulty>:<count>" (older records hold just the difficulty).
  const difficulty = variant ? String(variant).split(":")[0] : null;
  const playAgain = () =>
    navigate(
      difficulty && total
        ? `/play/${gameId}/quiz?count=${total}&difficulty=${difficulty}`
        : `/play/${gameId}`,
      { replace: true },
    );

  return (
    <div className="px-4 pb-6">
      <PageHeader
        backTo={`/play/${gameId}`}
        backLabel="Back to game setup"
        eyebrow="Round complete"
        title={game.title}
        subtitle={record?.variantLabel ?? undefined}
      />

      <QuizResult
        emoji={grade.emoji}
        title={grade.title}
        subtitle={subtitle}
        isNewBest={isNewBest}
        stats={[
          { label: "Score", value: `${score}/${total}` },
          { label: "Accuracy", value: `${pct}%` },
          { label: "Time", value: formatDuration(time) },
        ]}
        bestLabel={record?.variantLabel ? `Best on ${record.variantLabel}` : "Best score"}
        bestValue={best}
        onPlayAgain={playAgain}
        actions={[
          {
            label: "Settings",
            icon: SlidersHorizontal,
            onClick: () => navigate(`/play/${gameId}`, { replace: true }),
          },
          {
            label: "Home",
            icon: House,
            onClick: () => navigate("/", { replace: true }),
          },
        ]}
      />
    </div>
  );
}
