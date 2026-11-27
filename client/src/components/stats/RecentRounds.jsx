import GameIcon from "@/components/common/GameIcon";
import SectionHeading from "@/components/common/SectionHeading";
import {
  formatNumber,
  formatRelativeTime,
  gameMeta,
} from "@/components/common/gameStats";

import { percent } from "./format";

// Maths quizzes score one point per correct answer, so their headline is the
// correct count; explorer games show points.
function RoundScore({ round, game }) {
  const acc = percent(round.correct, round.total);
  const isQuiz = game.type === "quiz";
  return (
    <div className="shrink-0 text-right tabular-nums">
      <p className="text-sm font-bold">
        {isQuiz ? (
          <>
            {round.correct}
            <span className="text-muted-foreground">/{round.total}</span>
          </>
        ) : (
          <>
            {formatNumber(round.score)}
            <span className="ml-0.5 text-[11px] font-medium text-muted-foreground">
              pts
            </span>
          </>
        )}
      </p>
      <p className="text-xs text-muted-foreground">
        {isQuiz
          ? acc !== null
            ? `${acc}% correct`
            : "correct"
          : `${round.correct}/${round.total}${acc !== null ? ` · ${acc}%` : ""}`}
      </p>
    </div>
  );
}

// The most recent rounds: game, variant, score, correct/total and when.
export default function RecentRounds({ rounds, now }) {
  return (
    <section aria-labelledby="stats-recent">
      <SectionHeading id="stats-recent" title="Recent rounds" />
      <ul className="divide-y divide-border rounded-2xl border bg-card px-2">
        {rounds.map((r) => {
          const game = gameMeta(r.gameId);
          return (
            <li key={r.id} className="flex items-center gap-3 px-2 py-3">
              <GameIcon game={game} size="sm" />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{game.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {[r.variantLabel, formatRelativeTime(r.playedAt, now)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>

              <RoundScore round={r} game={game} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
