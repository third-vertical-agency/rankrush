import { useState } from "react";
import { ArrowRight } from "lucide-react";

import WorldMap from "@/components/games/continents-game/WorldMap";
import ChipPicker from "@/components/quiz/ChipPicker";
import ChoiceGrid from "@/components/quiz/ChoiceGrid";
import ChoiceQuizGame from "@/components/quiz/ChoiceQuizGame";
import ExplorerShell from "@/components/quiz/ExplorerShell";
import Panel, { VisualCanvas } from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import QuizMenu from "@/components/quiz/QuizMenu";
import SectionLabel from "@/components/quiz/SectionLabel";
import StatTile from "@/components/quiz/StatTile";
import useHistory from "@/hooks/useHistory";
import { buildContinentQuestions } from "@/lib/continentQuestions";
import { getBest } from "@/lib/history";
import {
  CONTINENTS,
  LANDMARKS,
  getContinent,
  getLandmark,
} from "@/data/continents";

const GAME_ID = "continents-explorer";

const MODE_CHOICES = [
  {
    id: "mixed",
    emoji: "🌍",
    label: "Mixed",
    desc: "Map, facts, rankings and landmarks",
  },
  {
    id: "map",
    emoji: "🗺️",
    label: "Map challenge",
    desc: "Identify continents and tap them on the map",
  },
  {
    id: "facts",
    emoji: "📊",
    label: "Facts & rankings",
    desc: "Clues, size, population and country counts",
  },
  {
    id: "landmarks",
    emoji: "🏔️",
    label: "Landmarks",
    desc: "Peaks, rivers, deserts, lakes and more",
  },
];

const KIND_LABEL = {
  image: "Map",
  tap: "Tap the map",
  clue: "Clue",
  rank: "Ranking",
  landmark: "Landmark",
  record: "Records",
};

const GRADES = [
  { min: 90, title: "World Master", emoji: "🌏" },
  { min: 70, title: "Globe Trotter", emoji: "✈️" },
  { min: 50, title: "Map Reader", emoji: "🧭" },
  { min: 0, title: "Keep Exploring", emoji: "🔭" },
];

const LANDMARK_GROUPS = [
  ["peak", "Peaks"],
  ["river", "Rivers"],
  ["desert", "Deserts"],
  ["range", "Mountain ranges"],
  ["water", "Lakes, falls & reefs"],
  ["place", "Places"],
];

const MAP_AREA = "aspect-[96/50]";

const modeLabel = (mode) =>
  MODE_CHOICES.find((m) => m.id === mode)?.label ?? mode;

/* ───────────────────────── menu ───────────────────────── */

function Menu({ mode, setMode, onStart, onStudy }) {
  const history = useHistory();
  const best = getBest(GAME_ID, mode, history);

  return (
    <QuizMenu
      rules="10 questions · +10 per correct answer · streak bonus up to +10"
      best={best}
      bestLabel="Best score"
      onStart={onStart}
      onStudy={onStudy}
      studyLabel="Study the continents first"
    >
      <div>
        <SectionLabel className="mb-3">Choose a game mode</SectionLabel>
        <ChoiceGrid
          label="Game mode"
          items={MODE_CHOICES}
          value={mode}
          onChange={setMode}
          columns={2}
        />
      </div>
    </QuizMenu>
  );
}

/* ───────────────────────── study ───────────────────────── */

function Study({ onPlay }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = selectedId ? getContinent(selectedId) : null;
  const peak = selected?.peakId ? getLandmark(selected.peakId) : null;
  const river = selected?.riverId ? getLandmark(selected.riverId) : null;
  const landmarks = selected
    ? LANDMARKS.filter((l) => l.continent === selected.id)
    : [];

  function pick(id) {
    setSelectedId((cur) => (cur === id ? null : id));
  }

  return (
    <>
      <Panel title="The 7 Continents" tag="Study mode">
        <VisualCanvas className={MAP_AREA}>
          <WorldMap
            showLabels
            highlightId={selectedId}
            onContinentClick={pick}
          />
        </VisualCanvas>
      </Panel>

      <Panel className="p-4">
        <SectionLabel className="mb-3">Tap a continent to learn more</SectionLabel>

        <ChipPicker
          label="Continents"
          items={CONTINENTS.map((c) => ({
            id: c.id,
            label: c.shortName ?? c.name,
            color: c.color,
          }))}
          value={selectedId}
          onChange={pick}
        />

        {selected ? (
          <div className="mt-5">
            <h2 className="text-xl font-bold">{selected.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {selected.summary}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <StatTile
                size="sm"
                label="Area"
                value={`${selected.area} (#${selected.areaRank})`}
              />
              <StatTile
                size="sm"
                label="Countries"
                value={selected.countries || "None"}
              />
              <StatTile
                size="sm"
                label="Population"
                value={`${selected.population} (#${selected.popRank})`}
              />
              <StatTile
                size="sm"
                label="Highest peak"
                value={peak ? peak.name : "—"}
              />
              <StatTile
                size="sm"
                label="Longest river"
                value={river ? river.name : "No rivers (ice)"}
              />
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
              {selected.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 border-t pt-4">
              <SectionLabel>Landmarks</SectionLabel>
              {LANDMARK_GROUPS.map(([type, title]) => {
                const items = landmarks.filter((l) => l.type === type);
                if (!items.length) return null;
                return (
                  <div key={type}>
                    <p className="mb-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                      {title}
                    </p>
                    <ul className="space-y-1">
                      {items.map((l) => (
                        <li key={l.id} className="text-xs text-muted-foreground">
                          <span className="font-semibold text-foreground">
                            {l.name}
                          </span>{" "}
                          — {l.note}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="mt-5 text-sm text-muted-foreground">
            Pick a continent on the map or from the list above to see its size,
            population, countries, highest peak, longest river and famous
            landmarks.
          </p>
        )}

        <QuizButton className="mt-6" onClick={onPlay}>
          Ready — start the game <ArrowRight className="size-4" />
        </QuizButton>
      </Panel>
    </>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function ContinentsExplorer() {
  const [screen, setScreen] = useState("menu"); // menu | study | game
  const [mode, setMode] = useState("mixed");
  const [gameKey, setGameKey] = useState(0);

  function startGame() {
    setGameKey((k) => k + 1);
    setScreen("game");
  }

  return (
    <ExplorerShell
      eyebrow="Geography / World"
      title="Continents Explorer"
      subtitle="Learn the 7 continents — where they are, how they rank, and their famous landmarks."
      footer="Continents Explorer · Geography practice"
      action={
        screen !== "menu" && (
          <QuizButton
            variant="outline"
            className="min-h-11 w-auto px-3"
            onClick={() => setScreen("menu")}
          >
            Menu
          </QuizButton>
        )
      }
    >
      {screen === "menu" && (
        <Menu
          mode={mode}
          setMode={setMode}
          onStart={startGame}
          onStudy={() => setScreen("study")}
        />
      )}

      {screen === "study" && <Study onPlay={startGame} />}

      {screen === "game" && (
        <ChoiceQuizGame
          key={gameKey}
          gameId={GAME_ID}
          buildQuestions={buildContinentQuestions}
          params={{ mode, count: 10 }}
          variant={mode}
          variantLabel={modeLabel(mode)}
          grades={GRADES}
          visualTitle="World Map"
          kindLabels={KIND_LABEL}
          visualClassName={MAP_AREA}
          renderVisual={({ highlightId, correctId, wrongId, showLabels, onPick }) => (
            <WorldMap
              highlightId={highlightId}
              correctId={correctId}
              wrongId={wrongId}
              showLabels={showLabels}
              onContinentClick={onPick}
            />
          )}
          showWrongOnVisual={(q) => q.optionType !== "landmark"}
          tapHint="Tap the correct continent on the map."
          optionLayout="grid"
          onMenu={() => setScreen("menu")}
          menuLabel="Change mode"
          onStudy={() => setScreen("study")}
          studyLabel="Study continents"
        />
      )}
    </ExplorerShell>
  );
}
