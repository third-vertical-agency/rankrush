import { useState } from "react";
import { ArrowRight } from "lucide-react";

import ChipPicker from "@/components/quiz/ChipPicker";
import ChoiceGrid from "@/components/quiz/ChoiceGrid";
import ChoiceQuizGame from "@/components/quiz/ChoiceQuizGame";
import ExplorerShell from "@/components/quiz/ExplorerShell";
import Panel from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import QuizMenu from "@/components/quiz/QuizMenu";
import SectionLabel from "@/components/quiz/SectionLabel";
import useHistory from "@/hooks/useHistory";
import { getBest } from "@/lib/history";
import { buildMedievalQuestions, poolSize } from "@/lib/medievalQuestions";
import { cn } from "@/lib/utils";
import {
  BATTLES,
  BOOKS,
  MONUMENTS,
  RULERS,
  SAINTS,
  TOPICS,
  getTopic,
} from "@/data/medievalHistory";

const GAME_ID = "medieval-history";
const ROUND_LENGTH = 10;

const TOPIC_CHOICES = [
  { id: "all", emoji: "📜", label: "All topics", desc: "Full syllabus mix" },
  ...TOPICS.map((t) => ({
    id: t.id,
    emoji: t.emoji,
    label: t.short,
    desc: t.period,
  })),
];

const MODE_CHOICES = [
  { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
  { id: "exam", label: "Exam MCQs", desc: "SSC / PSC style questions" },
  { id: "people", label: "Who's who", desc: "Rulers, dynasties and saints" },
  { id: "culture", label: "Monuments & books", desc: "Who built it, who wrote it" },
  { id: "battles", label: "Battles & dates", desc: "Years and winners" },
];

const KIND_LABEL = {
  mcq: "Exam MCQ",
  ruler: "Who's who",
  saint: "Saints",
  monument: "Monuments",
  book: "Books",
  battle: "Battles",
};

const GRADES = [
  { min: 90, title: "Itihaas Topper", emoji: "👑" },
  { min: 70, title: "Exam Ready", emoji: "📜" },
  { min: 50, title: "Getting There", emoji: "🏰" },
  { min: 0, title: "Revise & Retry", emoji: "📖" },
];

const labelOf = (list, id) => list.find((x) => x.id === id)?.label ?? id;
const variantOf = (topic, mode) => `${topic}:${mode}`;

/* ───────────────────────── menu ───────────────────────── */

function Menu({ topic, setTopic, mode, setMode, onStart, onStudy }) {
  const history = useHistory();
  const best = getBest(GAME_ID, variantOf(topic, mode), history);
  const pool = poolSize(topic, mode);

  const modes = MODE_CHOICES.map((m) => ({
    ...m,
    disabled: poolSize(topic, m.id) === 0,
  }));

  // Switching topic can leave a mode with no questions (e.g. Bhakti has no battles).
  function chooseTopic(id) {
    setTopic(id);
    if (poolSize(id, mode) === 0) setMode("mixed");
  }

  let notice = null;
  if (pool === 0) notice = "No questions for this combination — pick another mode.";
  else if (pool < ROUND_LENGTH)
    notice = `This combination has ${pool} question${pool === 1 ? "" : "s"}, so the round will be short.`;

  return (
    <QuizMenu
      rules={`${Math.min(ROUND_LENGTH, pool) || ROUND_LENGTH} questions · +10 per correct answer · streak bonus up to +10`}
      best={best}
      bestLabel="Best score"
      onStart={onStart}
      onStudy={onStudy}
      studyLabel="Study mode — revise first"
      startDisabled={pool === 0}
      notice={notice}
    >
      <div>
        <SectionLabel className="mb-3">1 · Choose a topic</SectionLabel>
        <ChoiceGrid
          label="Topic"
          items={TOPIC_CHOICES}
          value={topic}
          onChange={chooseTopic}
          columns={2}
        />
      </div>

      <div>
        <SectionLabel className="mb-3">2 · Choose a game mode</SectionLabel>
        <ChoiceGrid
          label="Game mode"
          items={modes}
          value={mode}
          onChange={setMode}
          columns={2}
        />
      </div>
    </QuizMenu>
  );
}

/* ───────────────────────── study ───────────────────────── */

const STUDY_TABS = [
  { id: "notes", label: "Notes" },
  { id: "timeline", label: "Timeline" },
  { id: "facts", label: "Quick facts" },
];

function FactTable({ title, rows }) {
  if (!rows.length) return null;
  return (
    <div>
      <SectionLabel className="mb-2">{title}</SectionLabel>
      <ul className="divide-y rounded-xl border">
        {rows.map((r) => (
          <li key={r.key} className="px-3 py-2.5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="font-semibold">{r.main}</span>
              <span className="text-cyan-700 dark:text-cyan-400">{r.side}</span>
            </div>
            {r.note && (
              <p className="mt-0.5 text-xs text-muted-foreground">{r.note}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuickFacts({ topicId }) {
  const of = (list) => list.filter((r) => r.topic === topicId);
  const sufi = topicId === "sufi";

  return (
    <div className="space-y-5">
      <FactTable
        title="Rulers & dynasties"
        rows={of(RULERS).map((r) => ({
          key: r.name,
          main: r.name,
          side: r.dynasty,
          note: r.note,
        }))}
      />
      <FactTable
        title={sufi ? "Sufi saints" : "Saints"}
        rows={of(SAINTS).map((s) => ({
          key: s.name,
          main: s.name,
          side: sufi ? `${s.group} · ${s.place}` : s.group,
          note: s.note,
        }))}
      />
      <FactTable
        title="Battles"
        rows={of(BATTLES).map((b) => ({
          key: b.name,
          main: `${b.name}`,
          side: b.year,
          note: `${b.winner} defeated ${b.loser}`,
        }))}
      />
      <FactTable
        title="Monuments"
        rows={of(MONUMENTS).map((m) => ({
          key: m.name,
          main: m.name,
          side: m.builder,
          note: m.note,
        }))}
      />
      <FactTable
        title="Books & authors"
        rows={of(BOOKS).map((b) => ({
          key: b.title,
          main: b.title,
          side: b.author,
          note: b.note,
        }))}
      />
    </div>
  );
}

function Study({ initialTopic, onPractice }) {
  const [topicId, setTopicId] = useState(
    initialTopic && initialTopic !== "all" ? initialTopic : TOPICS[0].id,
  );
  const [tab, setTab] = useState("notes");
  const topic = getTopic(topicId);

  return (
    <>
      <Panel className="p-4">
        <SectionLabel className="mb-3">Choose a topic to revise</SectionLabel>
        <ChipPicker
          label="Topics"
          items={TOPICS.map((t) => ({ id: t.id, label: `${t.emoji} ${t.short}` }))}
          value={topicId}
          onChange={setTopicId}
        />
      </Panel>

      <Panel
        title={
          <span className="flex items-center gap-2">
            <span aria-hidden="true">{topic.emoji}</span>
            <span className="truncate">{topic.title}</span>
          </span>
        }
        tag={topic.period}
      >
        <div className="space-y-4 p-4">
          <p className="text-sm">{topic.summary}</p>

          <div
            className="flex gap-1 rounded-xl bg-muted p-1"
            role="group"
            aria-label="Study section"
          >
            {STUDY_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "min-h-11 flex-1 rounded-lg px-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  tab === t.id
                    ? "bg-card text-foreground shadow-sm dark:bg-input/50"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "notes" && (
            <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed">
              {topic.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}

          {tab === "timeline" && (
            <ol className="relative space-y-4 border-l-2 border-cyan-500/40 pl-5">
              {topic.timeline.map((e) => (
                <li key={`${e.year}-${e.event}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[27px] size-3 rounded-full border-2 border-card bg-cyan-500"
                  />
                  <p className="text-xs font-bold tabular-nums text-cyan-700 dark:text-cyan-400">
                    {e.year}
                  </p>
                  <p className="text-sm">{e.event}</p>
                </li>
              ))}
            </ol>
          )}

          {tab === "facts" && <QuickFacts topicId={topicId} />}

          <QuizButton onClick={() => onPractice(topicId)}>
            Practice {topic.short} <ArrowRight className="size-4" />
          </QuizButton>
        </div>
      </Panel>
    </>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function MedievalExplorer() {
  const [screen, setScreen] = useState("menu"); // menu | study | game
  const [topic, setTopic] = useState("all");
  const [mode, setMode] = useState("mixed");
  const [gameKey, setGameKey] = useState(0);

  function startGame() {
    setGameKey((k) => k + 1);
    setScreen("game");
  }

  function practice(topicId) {
    setTopic(topicId);
    if (poolSize(topicId, mode) === 0) setMode("mixed");
    startGame();
  }

  return (
    <ExplorerShell
      eyebrow="History / Medieval India"
      title="Medieval India"
      subtitle="Delhi Sultanate, Mughals, Vijayanagara, Bhakti & Sufi movements, Marathas and more — SSC & government exam practice."
      footer="Medieval India · Exam practice"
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

      {screen === "study" && (
        <Study initialTopic={topic} onPractice={practice} />
      )}

      {screen === "game" && (
        <ChoiceQuizGame
          key={gameKey}
          gameId={GAME_ID}
          buildQuestions={buildMedievalQuestions}
          params={{ topic, mode, count: ROUND_LENGTH }}
          variant={variantOf(topic, mode)}
          variantLabel={`${labelOf(TOPIC_CHOICES, topic)} · ${labelOf(MODE_CHOICES, mode)}`}
          grades={GRADES}
          visualTitle={(q) => getTopic(q.topic)?.short}
          kindLabels={KIND_LABEL}
          optionLayout="list"
          onMenu={() => setScreen("menu")}
          menuLabel="Change topic"
          onStudy={() => setScreen("study")}
          studyLabel="Study mode"
        />
      )}
    </ExplorerShell>
  );
}
