import { Link } from "react-router-dom";
import { ChevronRight, Lock, Trophy } from "lucide-react";

import GameIcon from "@/components/common/GameIcon";
import { formatCategory } from "@/components/common/gameStats";
import { getGamePath } from "@/data/games";
import { cn } from "@/lib/utils";

const DIFFICULTY_DOT = {
  Easy: "bg-emerald-500",
  Medium: "bg-amber-500",
  Hard: "bg-red-500",
};

const CARD =
  "rounded-2xl border bg-card text-card-foreground outline-none transition-[background-color,border-color,transform] focus-visible:ring-3 focus-visible:ring-ring/50";
const INTERACTIVE =
  "hover:border-foreground/20 hover:bg-muted/40 active:scale-[0.99] motion-reduce:active:scale-100";

function StatsLine({ stats, compact }) {
  const played = stats?.played ?? 0;
  const best = stats?.best ?? null;

  if (!played && best === null) {
    return (
      <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
        New
      </span>
    );
  }

  return (
    <span className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
      {best !== null && (
        <span className="inline-flex items-center gap-1">
          <Trophy aria-hidden="true" className="size-3.5 text-amber-500" />
          <span>
            Best{" "}
            <b className="font-semibold text-foreground tabular-nums">{best}</b>
          </span>
        </span>
      )}
      {!compact && played > 0 && (
        <span className="tabular-nums">{played} played</span>
      )}
    </span>
  );
}

/**
 * Game tile used on Home and Games.
 * `stats`: { played, best } from buildGameStats (optional).
 * `variant`: "row" (full-width list item) | "compact" (small tile for a scroller).
 * Games that are not "Available" render as a non-interactive "Soon" card.
 */
export default function GameCard({ game, stats, variant = "row", className }) {
  const available = game.status === "Available";

  if (variant === "compact") {
    return (
      <Link
        to={getGamePath(game)}
        className={cn(
          CARD,
          INTERACTIVE,
          "flex w-40 shrink-0 snap-start flex-col gap-3 p-3.5",
          className,
        )}
      >
        <GameIcon game={game} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-muted-foreground">
            {formatCategory(game.category)}
          </p>
          <p className="line-clamp-2 text-sm font-semibold leading-snug">
            {game.title}
          </p>
        </div>
        <StatsLine stats={stats} compact />
      </Link>
    );
  }

  const body = (
    <>
      <GameIcon
        game={game}
        className={cn(!available && "opacity-60 grayscale")}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{game.title}</p>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {game.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                DIFFICULTY_DOT[game.difficulty] ?? "bg-muted-foreground",
              )}
            />
            {game.difficulty}
          </span>
          {available ? (
            <StatsLine stats={stats} />
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
              <Lock aria-hidden="true" className="size-3" />
              Soon
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (!available) {
    return (
      <div
        aria-disabled="true"
        className={cn(
          CARD,
          "flex items-center gap-4 border-dashed bg-transparent p-4",
          className,
        )}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      to={getGamePath(game)}
      className={cn(
        CARD,
        INTERACTIVE,
        "group flex items-center gap-4 p-4",
        className,
      )}
    >
      {body}
      <ChevronRight
        aria-hidden="true"
        className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}
