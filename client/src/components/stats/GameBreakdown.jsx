import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import GameIcon from "@/components/common/GameIcon";
import SectionHeading from "@/components/common/SectionHeading";
import { formatNumber, formatRelativeTime } from "@/components/common/gameStats";
import { availableGames, getGamePath } from "@/data/games";
import { cn } from "@/lib/utils";

import { plural } from "./format";

// `best` comes from buildGameStats (getBest), so legacy bests migrated from the
// old per-game keys count here exactly as they do on Home and Games.
function GameRow({ game, summary, best, now }) {
  const played = summary?.played ?? 0;
  const hasAnswers = played > 0 && summary.totalQuestions > 0;
  const lastPlayed = played > 0 ? formatRelativeTime(summary.lastPlayedAt, now) : "";

  return (
    <li>
      <Link
        to={getGamePath(game)}
        aria-label={
          played
            ? `${game.title}: ${plural(played, "round")}, best ${formatNumber(best)}, ${hasAnswers ? `${summary.accuracy}% accuracy` : "no answers yet"}, last played ${lastPlayed}`
            : `${game.title}: not played yet`
        }
        className="flex items-center gap-3 rounded-xl px-2 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/60 active:scale-[0.99] motion-reduce:active:scale-100"
      >
        <GameIcon
          game={game}
          size="sm"
          className={cn(!played && "opacity-50 grayscale")}
        />

        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-sm font-semibold">{game.title}</span>
            {played > 0 && (
              <span className="shrink-0 text-xs text-muted-foreground">
                {lastPlayed}
              </span>
            )}
          </span>

          {played > 0 ? (
            <>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground tabular-nums">
                {plural(played, "round")} · Best{" "}
                <span className="font-semibold text-foreground">
                  {formatNumber(best)}
                </span>
              </span>
              <span className="mt-2 flex items-center gap-2">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className="block h-full rounded-full bg-cyan-600 dark:bg-cyan-400"
                    style={{ width: `${hasAnswers ? summary.accuracy : 0}%` }}
                  />
                </span>
                <span className="w-9 shrink-0 text-right text-xs font-medium tabular-nums">
                  {hasAnswers ? `${summary.accuracy}%` : "—"}
                </span>
              </span>
            </>
          ) : (
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Not played yet · Tap to start
            </span>
          )}
        </span>

        <ChevronRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
        />
      </Link>
    </li>
  );
}

// Every available game with its play count, best score, accuracy and last played.
// Played games come first (most recent first); unplayed ones follow.
// `summaries` is getGameSummaries(history); `gameStats` is buildGameStats(history).
export default function GameBreakdown({ summaries, gameStats, now }) {
  const rows = [...availableGames].sort((a, b) => {
    const la = summaries[a.id]?.lastPlayedAt ?? "";
    const lb = summaries[b.id]?.lastPlayedAt ?? "";
    return la < lb ? 1 : la > lb ? -1 : 0;
  });

  return (
    <section aria-labelledby="stats-games">
      <SectionHeading id="stats-games" title="By game" />
      <ul className="divide-y divide-border rounded-2xl border bg-card px-2">
        {rows.map((game) => (
          <GameRow
            key={game.id}
            game={game}
            summary={summaries[game.id]}
            best={gameStats[game.id]?.best ?? summaries[game.id]?.bestScore}
            now={now}
          />
        ))}
      </ul>
    </section>
  );
}
