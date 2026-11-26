import { useEffect, useRef, useState } from "react";

import LayerDiagram from "@/components/games/layers-game/LayerDiagram";
import useLayersQuiz from "@/hooks/useLayersQuiz";
import { DISCOVERIES, TOPICS, getLayer, layersOf } from "@/data/earthLayers";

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
  image: "IMAGE",
  tap: "TAP THE LAYER",
  clue: "CLUE",
  range: "ALTITUDE / DEPTH",
  discovery: "DISCOVERY",
};

const bestKey = (topic, mode) => `earth-layers-best:${topic}:${mode}`;

function readBest(key) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

function writeBest(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    /* storage unavailable — best score just won't persist */
  }
}

/* ───────────────────────── menu ───────────────────────── */

function ChoiceGrid({ items, value, onChange, cols }) {
  return (
    <div className={`grid grid-cols-1 gap-3 ${cols}`}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={value === item.id}
          onClick={() => onChange(item.id)}
          className={`text-left rounded-xl border p-4 transition-colors ${
            value === item.id
              ? "border-cyan-400 bg-cyan-500/10"
              : "border-slate-700 bg-[#101419] hover:border-slate-500"
          }`}
        >
          <div className="font-semibold">
            {item.emoji && <span className="mr-2">{item.emoji}</span>}
            {item.label}
          </div>
          <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
        </button>
      ))}
    </div>
  );
}

function Menu({ topic, setTopic, mode, setMode, onStart, onStudy }) {
  const best = readBest(bestKey(topic, mode));

  return (
    <div className="max-w-3xl mx-auto bg-[#171D25] border border-slate-800 rounded-2xl p-5 md:p-8">
      <p className="text-xs text-slate-400 tracking-wider mb-3">
        1 · CHOOSE A TOPIC
      </p>
      <ChoiceGrid
        items={TOPIC_CHOICES}
        value={topic}
        onChange={setTopic}
        cols="sm:grid-cols-3"
      />

      <p className="text-xs text-slate-400 tracking-wider mt-8 mb-3">
        2 · CHOOSE A GAME MODE
      </p>
      <ChoiceGrid
        items={MODE_CHOICES}
        value={mode}
        onChange={setMode}
        cols="sm:grid-cols-2"
      />

      <div className="border-t border-slate-800 my-6" />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-4">
        <span>
          10 questions · +10 per correct answer · streak bonus up to +10
        </span>
        <span>
          Best score: <b className="text-cyan-400">{best ?? "—"}</b>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onStart}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg p-3 transition-colors"
        >
          Start game →
        </button>
        <button
          type="button"
          onClick={onStudy}
          className="border border-slate-700 text-slate-300 rounded-lg p-3 hover:bg-slate-800"
        >
          Study the layers first
        </button>
      </div>
    </div>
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

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 lg:gap-6 items-start">
      <section className="bg-[#171D25] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 flex items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex gap-2">
            {["atmosphere", "interior"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTopic(t);
                  setSelectedId(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  topic === t
                    ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
                    : "border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {TOPICS[t].emoji} {TOPICS[t].title}
              </button>
            ))}
          </div>
          <span className="text-xs text-cyan-400 hidden sm:block">
            STUDY MODE
          </span>
        </div>

        <div className="h-[36vh] min-h-[230px] lg:h-[calc(100vh-15rem)] lg:min-h-[460px] p-2">
          <LayerDiagram
            topic={topic}
            showLabels
            highlightId={selectedId}
            onLayerClick={pick}
          />
        </div>
      </section>

      <aside className="bg-[#171D25] border border-slate-800 rounded-2xl p-4 lg:p-5 h-fit lg:sticky lg:top-4">
        <p className="text-xs text-slate-400 tracking-wider">
          TAP A LAYER TO LEARN MORE
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {layers.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => pick(l.id)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                selectedId === l.id
                  ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
                  : "border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span
                className="inline-block w-2.5 h-2.5 rounded-full mr-2"
                style={{ backgroundColor: l.color }}
              />
              {l.name}
            </button>
          ))}
        </div>

        {selected ? (
          <div className="mt-5">
            <h2 className="text-xl font-bold">{selected.name}</h2>
            <p className="text-sm text-cyan-400 mt-1">{selected.range}</p>
            <p className="text-sm text-slate-300 mt-3">{selected.summary}</p>
            <p className="text-xs text-slate-400 mt-3">
              <b className="text-slate-300">Temperature:</b>{" "}
              {selected.temperature}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-300 list-disc pl-5">
              {selected.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            {found.length > 0 && (
              <div className="mt-5 border-t border-slate-800 pt-4">
                <p className="text-xs text-slate-400 tracking-wider mb-2">
                  DISCOVERIES
                </p>
                <ul className="space-y-3">
                  {found.map((d) => (
                    <li key={d.id} className="text-sm">
                      <span className="font-semibold text-white">{d.who}</span>{" "}
                      <span className="text-cyan-400">· {d.year}</span>
                      <p className="text-slate-400 text-xs mt-1">{d.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-5 text-sm text-slate-400">
            Pick a layer on the diagram or from the list above to see its range,
            temperature, key facts and who discovered it.
          </p>
        )}

        <button
          type="button"
          onClick={onPlay}
          className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg p-3 mt-6 transition-colors"
        >
          Ready — start the game →
        </button>
      </aside>
    </div>
  );
}

/* ───────────────────────── game ───────────────────────── */

function gradeFor(pct) {
  if (pct >= 90) return { title: "Planet Master", emoji: "🪐" };
  if (pct >= 70) return { title: "Layer Expert", emoji: "🌋" };
  if (pct >= 50) return { title: "Rock Hound", emoji: "🪨" };
  return { title: "Keep Exploring", emoji: "🔭" };
}

function Result({ quiz, best, isNewBest, onMenu, onStudy }) {
  const pct = quiz.total
    ? Math.round((quiz.correctCount / quiz.total) * 100)
    : 0;
  const grade = gradeFor(pct);

  return (
    <div className="max-w-3xl mx-auto bg-[#171D25] border border-slate-800 rounded-2xl p-5 md:p-8">
      <div className="text-center">
        <div className="text-5xl mb-3">{grade.emoji}</div>
        <h2 className="text-2xl font-bold">{grade.title}</h2>
        <p className="text-slate-400 text-sm mt-1">
          {quiz.correctCount} of {quiz.total} correct
        </p>
        {isNewBest && (
          <p className="text-emerald-400 text-sm font-semibold mt-2">
            🎉 New best score!
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          ["SCORE", quiz.score],
          ["ACCURACY", `${pct}%`],
          ["BEST STREAK", quiz.bestStreak],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#202833] p-4 rounded-xl text-center">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-slate-400 mt-3">
        Best score for this mode:{" "}
        <b className="text-cyan-400">{best ?? quiz.score}</b>
      </p>

      {quiz.missed.length > 0 && (
        <div className="mt-8">
          <p className="text-xs text-slate-400 tracking-wider mb-3">
            REVIEW WHAT YOU MISSED
          </p>
          <ul className="space-y-3">
            {quiz.missed.map(({ question: q }) => (
              <li
                key={q.key}
                className="bg-[#101419] border border-slate-800 rounded-xl p-4"
              >
                <p className="text-sm font-semibold">{q.prompt}</p>
                <p className="text-sm text-emerald-400 mt-1">
                  Answer: {q.answerLabel}
                </p>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {q.explanation}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
        <button
          type="button"
          onClick={quiz.restart}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg p-3 transition-colors"
        >
          Play again
        </button>
        <button
          type="button"
          onClick={onStudy}
          className="border border-slate-700 text-slate-300 rounded-lg p-3 hover:bg-slate-800"
        >
          Study layers
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="border border-slate-700 text-slate-300 rounded-lg p-3 hover:bg-slate-800"
        >
          Change settings
        </button>
      </div>
    </div>
  );
}

function Game({ topic, mode, onMenu, onStudy }) {
  const quiz = useLayersQuiz({ topic, mode, count: 10 });
  const {
    question: q,
    current,
    answered,
    index,
    total,
    score,
    streak,
    finished,
    select,
    next,
  } = quiz;

  const [best, setBest] = useState(() => readBest(bestKey(topic, mode)));
  const [isNewBest, setIsNewBest] = useState(false);
  const savedRef = useRef(false);
  const feedbackRef = useRef(null);
  const firstRender = useRef(true);

  // Save the best score once, when the round ends.
  useEffect(() => {
    if (!finished) {
      savedRef.current = false;
      setIsNewBest(false);
      return;
    }
    if (savedRef.current) return;
    savedRef.current = true;

    const prev = readBest(bestKey(topic, mode));
    if (score > 0 && (prev === null || score > prev)) {
      writeBest(bestKey(topic, mode), score);
      setBest(score);
      setIsNewBest(true);
    }
  }, [finished, score, topic, mode]);

  // Keyboard: 1–5 picks an option, Enter goes to the next question.
  useEffect(() => {
    if (finished || !q) return undefined;

    function onKey(event) {
      const onControl =
        event.target instanceof Element &&
        event.target.closest("button,[role=button]");

      if (event.key === "Enter" && answered && !onControl) {
        event.preventDefault();
        next();
        return;
      }

      const n = Number(event.key);
      if (!answered && n >= 1 && n <= q.options.length)
        select(q.options[n - 1].id);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, q, answered, next, select]);

  // Keep the feedback / Next button in view after answering; return to the top on a new question.
  useEffect(() => {
    if (answered)
      feedbackRef.current?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
  }, [answered]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);

  if (finished) {
    return (
      <Result
        quiz={quiz}
        best={best}
        isNewBest={isNewBest}
        onMenu={onMenu}
        onStudy={onStudy}
      />
    );
  }
  if (!q) return null;

  const isTap = q.kind === "tap";
  const highlightId = !answered && q.kind === "image" ? q.highlightId : null;
  const correctId = answered ? q.revealId : null;
  const wrongId =
    answered && !current.correct && q.optionType !== "person"
      ? current.pickedId
      : null;

  function optionClass(option) {
    const base =
      "w-full text-left rounded-lg border px-3 py-2.5 text-sm md:text-base transition-colors flex items-center gap-3";
    if (!answered) {
      return `${base} border-slate-700 bg-[#101419] hover:border-cyan-400 hover:bg-slate-800`;
    }
    if (option.id === q.answerId)
      return `${base} border-emerald-500 bg-emerald-500/10 text-emerald-300`;
    if (option.id === current.pickedId)
      return `${base} border-red-500 bg-red-500/10 text-red-300`;
    return `${base} border-slate-800 bg-[#101419] text-slate-500 opacity-60`;
  }

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 lg:gap-6 items-start">
      {/* DIAGRAM */}
      <section className="bg-[#171D25] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 flex justify-between items-center border-b border-slate-800">
          <h2 className="font-semibold">{TOPICS[q.topic].title}</h2>
          <span className="text-xs text-cyan-400">{KIND_LABEL[q.kind]}</span>
        </div>

        <div className="h-[36vh] min-h-[230px] lg:h-[calc(100vh-15rem)] lg:min-h-[460px] p-2">
          <LayerDiagram
            topic={q.topic}
            highlightId={highlightId}
            correctId={correctId}
            wrongId={wrongId}
            showLabels={answered}
            onLayerClick={isTap && !answered ? select : undefined}
          />
        </div>
      </section>

      {/* QUESTION */}
      <aside className="bg-[#171D25] border border-slate-800 rounded-2xl p-4 lg:p-5 h-fit lg:sticky lg:top-4">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400 tracking-wider">
            QUESTION {index + 1} OF {total}
          </span>
          <span className="text-slate-300">
            Score <b className="text-white">{score}</b>
            {streak > 1 && (
              <span className="ml-3 text-amber-400">🔥 {streak}</span>
            )}
          </span>
        </div>

        <div className="h-1.5 rounded-full bg-slate-700 overflow-hidden mt-3">
          <div
            className="h-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${quiz.progress}%` }}
          />
        </div>

        <h2 className="text-lg lg:text-xl font-bold mt-4 leading-snug">
          {q.prompt}
        </h2>
        {q.subPrompt && (
          <p className="text-sm text-slate-400 mt-1">{q.subPrompt}</p>
        )}
        {isTap && !answered && (
          <p className="text-sm text-slate-400 mt-1">
            Tap the correct layer on the picture.
          </p>
        )}

        {q.options.length > 0 && (
          <div className="mt-4 space-y-2">
            {q.options.map((option, i) => (
              <button
                key={option.id}
                type="button"
                disabled={answered}
                onClick={() => select(option.id)}
                className={optionClass(option)}
              >
                <span className="hidden sm:inline-flex w-6 h-6 shrink-0 items-center justify-center rounded border border-slate-600 text-xs text-slate-400">
                  {i + 1}
                </span>
                {option.label}
              </button>
            ))}
          </div>
        )}

        {answered && (
          <div ref={feedbackRef} className="mt-4">
            <div
              className={`text-sm p-3 rounded-lg ${
                current.correct
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {current.correct
                ? `Correct! +${current.points} points`
                : `Not quite — the answer is ${q.answerLabel}.`}
            </div>

            <button
              type="button"
              autoFocus
              onClick={next}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg p-3 mt-3 transition-colors"
            >
              {index + 1 >= total ? "See results" : "Next question →"}
            </button>

            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              {q.explanation}
            </p>
          </div>
        )}
      </aside>
    </div>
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
    <main className="min-h-screen bg-[#101419] text-white p-4 md:p-8">
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-4 md:mb-6">
        <div>
          <p className="text-cyan-400 text-xs tracking-[0.25em] font-bold">
            EARTH SCIENCE / LAYERS
          </p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">
            Earth Layers Explorer
          </h1>
          <p className="text-slate-400 text-sm mt-1 hidden sm:block">
            Learn the layers of the atmosphere and of Earth's interior — and who
            discovered them.
          </p>
        </div>

        {screen !== "menu" && (
          <button
            type="button"
            onClick={() => setScreen("menu")}
            className="border border-slate-700 px-4 py-2 rounded-lg hover:bg-slate-800 text-sm"
          >
            Menu
          </button>
        )}
      </header>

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
        <Game
          key={gameKey}
          topic={topic}
          mode={mode}
          onMenu={() => setScreen("menu")}
          onStudy={() => setScreen("study")}
        />
      )}

      <footer className="max-w-7xl mx-auto mt-8 text-center text-xs text-slate-500">
        EARTH LAYERS EXPLORER · SCIENCE PRACTICE
      </footer>
    </main>
  );
}
