import { useState } from "react";
import { ArrowRight } from "lucide-react";

import LayerDiagram from "@/components/games/layers-game/LayerDiagram";
import ChipPicker from "@/components/quiz/ChipPicker";
import ChoiceGrid from "@/components/quiz/ChoiceGrid";
import ChoiceQuizGame from "@/components/quiz/ChoiceQuizGame";
import ExplorerShell from "@/components/quiz/ExplorerShell";
import Panel, { VisualCanvas } from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import QuizMenu from "@/components/quiz/QuizMenu";
import SectionLabel from "@/components/quiz/SectionLabel";
import useHistory from "@/hooks/useHistory";
import { getBest } from "@/lib/history";
import { buildQuestions } from "@/lib/layerQuestions";
import { DISCOVERIES, TOPICS, getLayer, layersOf } from "@/data/earthLayers";

const GAME_ID = "earth-layers";

const TOPIC_CHOICES = [
  {
    id: "atmosphere",
    emoji: "🌤️",
    label: "Atmosphere",
    desc: "5 layers, from the ground to space",
  },
  {
    id: "interior",
    emoji: "🌋",
    label: "Earth's interior",
    desc: "Crust, mantle and core",
  },
  { id: "both", emoji: "🌍", label: "Both", desc: "A mix of everything" },
];

const MODE_CHOICES = [
  { id: "mixed", label: "Mixed", desc: "Images, facts and discoveries" },
  {
    id: "image",
    label: "Image challenge",
    desc: "Identify layers and tap them on the diagram",
  },
  {
    id: "facts",
    label: "Facts & depths",
    desc: "Clues plus altitude / depth ranges",
  },
  {
    id: "discovery",
    label: "Discoveries",
    desc: "Scientists and what they found",
  },
];

const KIND_LABEL = {
  image: "Image",
  tap: "Tap the layer",
  clue: "Clue",
  range: "Altitude / depth",
  discovery: "Discovery",
};

const GRADES = [
  { min: 90, title: "Planet Master", emoji: "🪐" },
  { min: 70, title: "Layer Expert", emoji: "🌋" },
  { min: 50, title: "Rock Hound", emoji: "🪨" },
  { min: 0, title: "Keep Exploring", emoji: "🔭" },
];

const DIAGRAM_AREA = "h-[42vh] min-h-[260px] max-h-[480px]";

const labelOf = (list, id) => list.find((x) => x.id === id)?.label ?? id;
const variantOf = (topic, mode) => `${topic}:${mode}`;

/* ───────────────────────── menu ───────────────────────── */

function Menu({ topic, setTopic, mode, setMode, onStart, onStudy }) {
  const history = useHistory();
  const best = getBest(GAME_ID, variantOf(topic, mode), history);

  return (
    <QuizMenu
      rules="10 questions · +10 per correct answer · streak bonus up to +10"
      best={best}
      bestLabel="Best score"
      onStart={onStart}
      onStudy={onStudy}
      studyLabel="Study the layers first"
    >
      <div>
        <SectionLabel className="mb-3">1 · Choose a topic</SectionLabel>
        <ChoiceGrid
          label="Topic"
          items={TOPIC_CHOICES}
          value={topic}
          onChange={setTopic}
          columns={3}
        />
      </div>

      <div>
        <SectionLabel className="mb-3">2 · Choose a game mode</SectionLabel>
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

function Study({ initialTopic, onPlay }) {
  const [topic, setTopic] = useState(
    initialTopic === "interior" ? "interior" : "atmosphere",
  );
  const [selectedId, setSelectedId] = useState(null);

  const layers = layersOf(topic);
  const selected = selectedId ? getLayer(selectedId) : null;
  const found = selected
    ? DISCOVERIES.filter((d) => d.layerId === selected.id)
    : [];

  function pick(id) {
    setSelectedId((cur) => (cur === id ? null : id));
  }

  function switchTopic(t) {
    setTopic(t);
    setSelectedId(null);
  }

  return (
    <>
      <Panel
        title={
          <div className="flex gap-1 rounded-xl bg-muted p-1" role="group" aria-label="Topic">
            {["atmosphere", "interior"].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => switchTopic(t)}
                className={`min-h-11 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                  topic === t
                    ? "bg-card text-foreground shadow-sm dark:bg-input/50"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {TOPICS[t].emoji} {TOPICS[t].title}
              </button>
            ))}
          </div>
        }
        tag="Study"
      >
        <VisualCanvas className={DIAGRAM_AREA}>
          <LayerDiagram
            topic={topic}
            showLabels
            highlightId={selectedId}
            onLayerClick={pick}
          />
        </VisualCanvas>
      </Panel>

      <Panel className="p-4">
        <SectionLabel className="mb-3">Tap a layer to learn more</SectionLabel>

        <ChipPicker
          label="Layers"
          items={layers.map((l) => ({ id: l.id, label: l.name, color: l.color }))}
          value={selectedId}
          onChange={pick}
        />

        {selected ? (
          <div className="mt-5">
            <h2 className="text-xl font-bold">{selected.name}</h2>
            <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-400">
              {selected.range}
            </p>
            <p className="mt-3 text-sm">{selected.summary}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              <b className="text-foreground">Temperature:</b>{" "}
              {selected.temperature}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
              {selected.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            {found.length > 0 && (
              <div className="mt-5 border-t pt-4">
                <SectionLabel className="mb-2">Discoveries</SectionLabel>
                <ul className="space-y-3">
                  {found.map((d) => (
                    <li key={d.id} className="text-sm">
                      <span className="font-semibold">{d.who}</span>{" "}
                      <span className="text-cyan-700 dark:text-cyan-400">
                        · {d.year}
                      </span>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {d.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-5 text-sm text-muted-foreground">
            Pick a layer on the diagram or from the list above to see its range,
            temperature, key facts and who discovered it.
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

export default function LayersExplorer() {
  const [screen, setScreen] = useState("menu"); // menu | study | game
  const [topic, setTopic] = useState("atmosphere");
  const [mode, setMode] = useState("mixed");
  const [gameKey, setGameKey] = useState(0);

  function startGame() {
    setGameKey((k) => k + 1);
    setScreen("game");
  }

  return (
    <ExplorerShell
      eyebrow="Earth science / Layers"
      title="Earth Layers Explorer"
      subtitle="Learn the layers of the atmosphere and of Earth's interior — and who discovered them."
      footer="Earth Layers Explorer · Science practice"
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
          topic={topic}
          setTopic={setTopic}
          mode={mode}
          setMode={setMode}
          onStart={startGame}
          onStudy={() => setScreen("study")}
        />
      )}

      {screen === "study" && <Study initialTopic={topic} onPlay={startGame} />}

      {screen === "game" && (
        <ChoiceQuizGame
          key={gameKey}
          gameId={GAME_ID}
          buildQuestions={buildQuestions}
          params={{ topic, mode, count: 10 }}
          variant={variantOf(topic, mode)}
          variantLabel={`${labelOf(TOPIC_CHOICES, topic)} · ${labelOf(MODE_CHOICES, mode)}`}
          grades={GRADES}
          visualTitle={(q) => TOPICS[q.topic].title}
          kindLabels={KIND_LABEL}
          visualClassName={DIAGRAM_AREA}
          renderVisual={({
            question,
            highlightId,
            correctId,
            wrongId,
            showLabels,
            onPick,
          }) => (
            <LayerDiagram
              topic={question.topic}
              highlightId={highlightId}
              correctId={correctId}
              wrongId={wrongId}
              showLabels={showLabels}
              onLayerClick={onPick}
            />
          )}
          showWrongOnVisual={(q) => q.optionType !== "person"}
          tapHint="Tap the correct layer on the picture."
          optionLayout="list"
          onMenu={() => setScreen("menu")}
          menuLabel="Change settings"
          onStudy={() => setScreen("study")}
          studyLabel="Study layers"
        />
      )}
    </ExplorerShell>
  );
}
