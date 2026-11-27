import { useEffect, useRef, useState } from "react";

import WorldMap from "@/components/games/continents-game/WorldMap";
import useContinentsQuiz from "@/hooks/useContinentsQuiz";
import {
  CONTINENTS,
  LANDMARKS,
  getContinent,
  getLandmark,
} from "@/data/continents";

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
  image: "MAP",
  tap: "TAP THE MAP",
  clue: "CLUE",
  rank: "RANKING",
  landmark: "LANDMARK",
  record: "RECORDS",
};

const LANDMARK_GROUPS = [
  ["peak", "Peaks"],
  ["river", "Rivers"],
  ["desert", "Deserts"],
  ["range", "Mountain ranges"],
  ["water", "Lakes, falls & reefs"],
  ["place", "Places"],
];

const bestKey = (mode) => `continents-best:${mode}`;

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

function Menu({ mode, setMode, onStart, onStudy }) {
  const best = readBest(bestKey(mode));

  return (
    <div className="max-w-3xl mx-auto bg-[#171D25] border border-slate-800 rounded-2xl p-5 md:p-8">
      <p className="text-xs text-slate-400 tracking-wider mb-3">
        CHOOSE A GAME MODE
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MODE_CHOICES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`text-left rounded-xl border p-4 transition-colors ${
              mode === item.id
                ? "border-cyan-400 bg-cyan-500/10"
                : "border-slate-700 bg-[#101419] hover:border-slate-500"
            }`}
          >
            <div className="font-semibold">
              <span className="mr-2">{item.emoji}</span>
              {item.label}
            </div>
            <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
          </button>
        ))}
      </div>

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
          Study the continents first
        </button>
      </div>
    </div>
  );
}

/* ───────────────────────── study ───────────────────────── */

function Stat({ label, value }) {
  return (
    <div className="bg-[#202833] rounded-xl p-3">
      <p className="text-[11px] text-slate-400 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-semibold mt-1">{value}</p>
    </div>
  );
}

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
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 lg:gap-6 items-start">
      <section className="bg-[#171D25] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 flex items-center justify-between border-b border-slate-800">
          <h2 className="font-semibold">The 7 Continents</h2>
          <span className="text-xs text-cyan-400">STUDY MODE</span>
        </div>

        <div className="aspect-[96/50] w-full p-2">
          <WorldMap
            showLabels
            highlightId={selectedId}
            onContinentClick={pick}
          />
        </div>
      </section>

      <aside className="bg-[#171D25] border border-slate-800 rounded-2xl p-4 lg:p-5 h-fit lg:sticky lg:top-4">
        <p className="text-xs text-slate-400 tracking-wider">
          TAP A CONTINENT TO LEARN MORE
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {CONTINENTS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => pick(c.id)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                selectedId === c.id
                  ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
                  : "border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span
                className="inline-block w-2.5 h-2.5 rounded-full mr-2"
                style={{ backgroundColor: c.color }}
              />
              {c.shortName ?? c.name}
            </button>
          ))}
        </div>

        {selected ? (
          <div className="mt-5">
            <h2 className="text-xl font-bold">{selected.name}</h2>
            <p className="text-sm text-slate-300 mt-1">{selected.summary}</p>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <Stat
                label="Area"
                value={`${selected.area} (#${selected.areaRank})`}
              />
              <Stat label="Countries" value={selected.countries || "None"} />
              <Stat
                label="Population"
                value={`${selected.population} (#${selected.popRank})`}
              />
              <Stat label="Highest peak" value={peak ? peak.name : "—"} />
              <Stat
                label="Longest river"
                value={river ? river.name : "No rivers (ice)"}
              />
            </div>

            <ul className="mt-4 space-y-2 text-sm text-slate-300 list-disc pl-5">
              {selected.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="mt-5 border-t border-slate-800 pt-4 space-y-3">
              <p className="text-xs text-slate-400 tracking-wider">LANDMARKS</p>
              {LANDMARK_GROUPS.map(([type, title]) => {
                const items = landmarks.filter((l) => l.type === type);
                if (!items.length) return null;
                return (
                  <div key={type}>
                    <p className="text-xs text-cyan-400 mb-1">{title}</p>
                    <ul className="space-y-1">
                      {items.map((l) => (
                        <li key={l.id} className="text-xs text-slate-400">
                          <span className="font-semibold text-slate-200">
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
          <p className="mt-5 text-sm text-slate-400">
            Pick a continent on the map or from the list above to see its size,
            population, countries, highest peak, longest river and famous
            landmarks.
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
  if (pct >= 90) return { title: "World Master", emoji: "🌏" };
  if (pct >= 70) return { title: "Globe Trotter", emoji: "✈️" };
  if (pct >= 50) return { title: "Map Reader", emoji: "🧭" };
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
          Study continents
        </button>
        <button
          type="button"
          onClick={onMenu}
          className="border border-slate-700 text-slate-300 rounded-lg p-3 hover:bg-slate-800"
        >
          Change mode
        </button>
      </div>
    </div>
  );
}

function Game({ mode, onMenu, onStudy }) {
  const quiz = useContinentsQuiz({ mode, count: 10 });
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

  const [best, setBest] = useState(() => readBest(bestKey(mode)));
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

    const prev = readBest(bestKey(mode));
    if (score > 0 && (prev === null || score > prev)) {
      writeBest(bestKey(mode), score);
      setBest(score);
      setIsNewBest(true);
    }
  }, [finished, score, mode]);

  // Keyboard: number keys pick an option, Enter goes to the next question.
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
    answered && !current.correct && q.optionType !== "landmark"
      ? current.pickedId
      : null;

  function optionClass(option) {
    const base =
      "w-full text-left rounded-lg border px-3 py-2.5 text-sm transition-colors flex items-center gap-2";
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
      {/* MAP */}
      <section className="bg-[#171D25] border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 flex justify-between items-center border-b border-slate-800">
          <h2 className="font-semibold">World Map</h2>
          <span className="text-xs text-cyan-400">{KIND_LABEL[q.kind]}</span>
        </div>

        <div className="aspect-[96/50] w-full p-2">
          <WorldMap
            highlightId={highlightId}
            correctId={correctId}
            wrongId={wrongId}
            showLabels={answered}
            onContinentClick={isTap && !answered ? select : undefined}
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
            Tap the correct continent on the map.
          </p>
        )}

        {q.options.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {q.options.map((option, i) => (
              <button
                key={option.id}
                type="button"
                disabled={answered}
                onClick={() => select(option.id)}
                className={optionClass(option)}
              >
                <span className="hidden lg:inline-flex w-5 h-5 shrink-0 items-center justify-center rounded border border-slate-600 text-[10px] text-slate-400">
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

export default function ContinentsExplorer() {
  const [screen, setScreen] = useState("menu"); // menu | study | game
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
            GEOGRAPHY / WORLD
          </p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">
            Continents Explorer
          </h1>
          <p className="text-slate-400 text-sm mt-1 hidden sm:block">
            Learn the 7 continents — where they are, how they rank, and their
            famous landmarks.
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
          mode={mode}
          setMode={setMode}
          onStart={startGame}
          onStudy={() => setScreen("study")}
        />
      )}

      {screen === "study" && <Study onPlay={startGame} />}

      {screen === "game" && (
        <Game
          key={gameKey}
          mode={mode}
          onMenu={() => setScreen("menu")}
          onStudy={() => setScreen("study")}
        />
      )}

      <footer className="max-w-7xl mx-auto mt-8 text-center text-xs text-slate-500">
        CONTINENTS EXPLORER · GEOGRAPHY PRACTICE
      </footer>
    </main>
  );
}
