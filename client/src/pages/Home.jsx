import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Flame, Play, Target, Trophy } from "lucide-react";

import DailyGoalCard from "@/components/common/DailyGoalCard";
import Avatar from "@/components/common/Avatar";
import GameCard from "@/components/common/GameCard";
import GameIcon from "@/components/common/GameIcon";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import StatCard from "@/components/common/StatCard";
import StreakBadge from "@/components/common/StreakBadge";
import ThemeToggle from "@/components/common/ThemeToggle";
import {
  buildGameStats,
  formatRelativeTime,
  formatRoundScore,
  gamesById,
  greetingFor,
  recommendGames,
} from "@/components/common/gameStats";
import { getGamePath } from "@/data/games";
import useHistory from "@/hooks/useHistory";
import useNow from "@/hooks/useNow";
import useProfile from "@/hooks/useProfile";
import { getDailyActivity, getSummary } from "@/lib/history";

// Big tappable card: either "continue where you left off" or a first-game prompt.
function ContinueCard({ game, eyebrow, title, detail, cta }) {
  return (
    <Link
      to={getGamePath(game)}
      className="group flex items-center gap-4 rounded-2xl border bg-card p-4 outline-none transition-colors hover:border-foreground/20 hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <GameIcon game={game} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-muted-foreground">{eyebrow}</p>
        <p className="truncate font-semibold">{title}</p>
        <p className="truncate text-sm text-muted-foreground">{detail}</p>
      </div>
      <span
        aria-hidden="true"
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-sm transition-colors group-hover:bg-cyan-400"
      >
        <Play className="ml-0.5 size-5 fill-current" />
      </span>
      <span className="sr-only">{cta}</span>
    </Link>
  );
}

function Logo() {
  return (
    <Link
      to="/"
      aria-label="RankRush home"
      className="flex items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {/* Each logo file is drawn for one theme. */}
      <img
        src="/text-logo-white-mode.svg"
        alt=""
        className="h-7 w-auto dark:hidden"
      />
      <img
        src="/text-logo.svg"
        alt=""
        className="hidden h-7 w-auto dark:block"
      />
    </Link>
  );
}

export default function Home() {
  const profile = useProfile();
  const history = useHistory();
  // Ticks every minute so "today", the goal ring and the streak roll over at midnight.
  const now = useNow();

  const summary = useMemo(() => getSummary(history, now), [history, now]);
  const roundsToday = useMemo(
    () => getDailyActivity(1, history, now)[0]?.rounds ?? 0,
    [history, now],
  );
  const gameStats = useMemo(() => buildGameStats(history), [history]);

  const last = history[0] ?? null;
  const lastGame = last ? gamesById[last.gameId] : null;

  const recommended = useMemo(
    () =>
      recommendGames(gameStats, {
        exclude: lastGame ? [lastGame.id] : [],
        limit: lastGame ? 4 : 5,
      }),
    [gameStats, lastGame],
  );
  // With no history the first recommendation becomes the "Start here" card,
  // so the row shows the rest.
  const starter = lastGame ? null : recommended[0];
  const rowGames = starter ? recommended.slice(1) : recommended;

  const subtitle =
    summary.played === 0
      ? "Ready for your first round?"
      : `${summary.totalPoints.toLocaleString()} points earned so far.`;

  return (
    <div className="px-4 pb-6">
      <div className="flex h-16 items-center justify-between gap-3">
        <Logo />
        <div className="flex items-center gap-2">
          <StreakBadge days={summary.dayStreak} />
          <ThemeToggle />
        </div>
      </div>

      <PageHeader
        className="pt-2"
        eyebrow={greetingFor()}
        title={profile.name}
        subtitle={subtitle}
        action={
          <Link
            to="/profile"
            aria-label="Open profile"
            className="block rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:scale-100"
          >
            <Avatar avatar={profile.avatar} image={profile.avatarImage} size="lg" />
          </Link>
        }
      />

      <div className="space-y-6">
        <DailyGoalCard
          roundsToday={roundsToday}
          goal={profile.dailyGoal}
          dayStreak={summary.dayStreak}
        />

        {lastGame ? (
          <section>
            <SectionHeading title="Continue" />
            <ContinueCard
              game={lastGame}
              eyebrow={[formatRelativeTime(last.playedAt, now), last.variantLabel]
                .filter(Boolean)
                .join(" · ")}
              title={lastGame.title}
              detail={formatRoundScore(last, lastGame)}
              cta={`Play ${lastGame.title} again`}
            />
          </section>
        ) : (
          starter && (
            <section>
              <SectionHeading title="Start here" />
              <ContinueCard
                game={starter}
                eyebrow="Recommended first game"
                title={starter.title}
                detail={starter.description}
                cta={`Play ${starter.title}`}
              />
            </section>
          )
        )}

        <section>
          <SectionHeading title="Your stats" linkTo="/stats" />
          <div className="grid grid-cols-3 gap-2">
            <StatCard
              icon={Target}
              tone="cyan"
              label="Played"
              value={summary.played}
              hint={summary.played === 1 ? "round" : "rounds"}
            />
            <StatCard
              icon={Trophy}
              tone="amber"
              label="Accuracy"
              value={summary.totalQuestions ? `${summary.accuracy}%` : "—"}
              hint={`${summary.totalCorrect} correct`}
            />
            <StatCard
              icon={Flame}
              tone="orange"
              label="Longest"
              value={summary.longestDayStreak}
              hint={summary.longestDayStreak === 1 ? "day" : "days"}
            />
          </div>
        </section>

        {rowGames.length > 0 && (
          <section>
            <SectionHeading
              title={summary.played === 0 ? "Explore" : "Try next"}
              linkTo="/games"
              linkLabel="All games"
            />
            <div className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
              {rowGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  stats={gameStats[game.id]}
                  variant="compact"
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
