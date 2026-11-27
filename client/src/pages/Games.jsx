import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import GameCard from "@/components/common/GameCard";
import PageHeader from "@/components/common/PageHeader";
import SectionHeading from "@/components/common/SectionHeading";
import { buildGameStats, formatCategory } from "@/components/common/gameStats";
import ChipPicker from "@/components/quiz/ChipPicker";
import { availableGames, upcomingGames } from "@/data/games";
import useHistory from "@/hooks/useHistory";

const ALL = "all";

// Categories in catalogue order: [{ id: "maths", label: "Maths", games: [...] }].
const CATEGORIES = availableGames.reduce((list, game) => {
  const id = game.category.toLowerCase();
  let group = list.find((c) => c.id === id);
  if (!group) {
    group = { id, label: formatCategory(game.category), games: [] };
    list.push(group);
  }
  group.games.push(game);
  return list;
}, []);

const FILTERS = [
  { id: ALL, label: "All" },
  ...CATEGORIES.map(({ id, label }) => ({ id, label })),
];

export default function Games() {
  const history = useHistory();
  const gameStats = useMemo(() => buildGameStats(history), [history]);

  // The filter lives in the URL (?category=maths) so back/forward keeps it.
  const [params, setParams] = useSearchParams();
  const requested = params.get("category");
  const filter = CATEGORIES.some((c) => c.id === requested) ? requested : ALL;

  const setFilter = (id) =>
    setParams(id === ALL ? {} : { category: id }, { replace: true });

  const groups =
    filter === ALL ? CATEGORIES : CATEGORIES.filter((c) => c.id === filter);
  const upcoming =
    filter === ALL
      ? upcomingGames
      : upcomingGames.filter((g) => g.category.toLowerCase() === filter);

  return (
    <div className="px-4 pb-6">
      <PageHeader
        eyebrow="Learn through play"
        title="Games"
        subtitle={`${availableGames.length} games to play. Pick one and start a round.`}
      />

      <div className="space-y-6">
        <ChipPicker
          label="Filter by category"
          items={FILTERS}
          value={filter}
          onChange={setFilter}
        />

        {groups.map((group) => (
          <section key={group.id}>
            <SectionHeading title={group.label} count={group.games.length} />
            <div className="space-y-3">
              {group.games.map((game) => (
                <GameCard key={game.id} game={game} stats={gameStats[game.id]} />
              ))}
            </div>
          </section>
        ))}

        {upcoming.length > 0 && (
          <section>
            <SectionHeading title="Coming soon" count={upcoming.length} />
            <div className="space-y-3">
              {upcoming.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
