// pages/GameSetup.jsx
import { useMemo, useState } from "react";
import { useNavigate, useParams, Navigate } from "react-router-dom";

import GameIcon from "@/components/common/GameIcon";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import {
  formatCategory,
  formatDuration,
  formatRelativeTime,
} from "@/components/common/gameStats";
import ChoiceGrid from "@/components/quiz/ChoiceGrid";
import QuizMenu from "@/components/quiz/QuizMenu";
import SectionLabel from "@/components/quiz/SectionLabel";
import { quizGames } from "@/data/games";
import useHistory from "@/hooks/useHistory";
import { getBest } from "@/lib/history";

const COUNTS = [10, 20, 30];
const COUNT_CHOICES = COUNTS.map((c) => ({
  id: String(c),
  label: String(c),
  desc: "questions",
}));
const LEVELS = [
  { id: "easy", label: "Easy", desc: "Forward only, small range" },
  { id: "medium", label: "Medium", desc: "Mixed directions" },
  { id: "hard", label: "Hard", desc: "Mixed + reverse drills" },
];

export default function GameSetup() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const history = useHistory();

  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState("easy");

  // Bests are tracked per difficulty and round length (see Quiz.jsx).
  const best = useMemo(
    () => getBest(gameId, `${difficulty}:${count}`, history),
    [gameId, difficulty, count, history],
  );
  const recent = useMemo(
    () => history.filter((r) => r.gameId === gameId).slice(0, 3),
    [history, gameId],
  );

  const game = quizGames.find((g) => g.id === gameId);
  if (!game) return <Navigate to="/games" replace />;

  const level = LEVELS.find((l) => l.id === difficulty) ?? LEVELS[0];

  return (
    <div className="px-4 pb-6">
      <PageHeader
        backTo="/games"
        backLabel="Back to games"
        eyebrow={formatCategory(game.category)}
        title={game.title}
        subtitle={game.description}
        action={<GameIcon game={game} size="lg" />}
      />

      <div className="space-y-6">
        <QuizMenu
          rules={`${count} questions · type each answer · 1 point per correct answer`}
          best={best}
          bestLabel={`Best on ${level.label} · ${count} questions`}
          startLabel="Start round"
          onStart={() =>
            navigate(
              `/play/${gameId}/quiz?count=${count}&difficulty=${difficulty}`,
            )
          }
        >
          <div>
            <SectionLabel className="mb-3">Questions</SectionLabel>
            <ChoiceGrid
              label="Number of questions"
              columns={3}
              items={COUNT_CHOICES}
              value={String(count)}
              onChange={(id) => setCount(Number(id))}
            />
          </div>
          <div>
            <SectionLabel className="mb-3">Difficulty</SectionLabel>
            <ChoiceGrid
              label="Difficulty"
              items={LEVELS}
              value={difficulty}
              onChange={setDifficulty}
            />
          </div>
        </QuizMenu>

        {recent.length > 0 && (
          <section>
            <SectionHeading title="Recent rounds" />
            <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
              {recent.map((r) => (
                <li
                  key={r.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {r.variantLabel ?? "Round"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {formatRelativeTime(r.playedAt)}
                      {r.durationSec !== null &&
                        ` · ${formatDuration(r.durationSec)}`}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums">
                    {r.correct}
                    <span className="text-muted-foreground">/{r.total}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
