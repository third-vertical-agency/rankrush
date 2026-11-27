import { useState } from "react";
import { CalendarCheck, ChevronRight, RotateCcw, Timer } from "lucide-react";

import ChoiceGrid from "@/components/quiz/ChoiceGrid";
import ChoiceQuizGame from "@/components/quiz/ChoiceQuizGame";
import ExplorerShell from "@/components/quiz/ExplorerShell";
import Panel from "@/components/quiz/Panel";
import QuizButton from "@/components/quiz/QuizButton";
import QuizMenu from "@/components/quiz/QuizMenu";
import SectionLabel from "@/components/quiz/SectionLabel";
import TopicStudy from "@/components/topic/TopicStudy";
import useHistory from "@/hooks/useHistory";
import useNow from "@/hooks/useNow";
import { dayKey, getBest } from "@/lib/history";
import { clearMistakes, recordAnswer, useMistakeKeys } from "@/lib/mistakes";
import { cn } from "@/lib/utils";

const ROUND_LENGTH = 10;
const MOCK_LENGTH = 25;
const MOCK_SECONDS_PER_QUESTION = 36; // SSC CGL Tier 1: 100 questions in 60 minutes
const MISTAKES_ROUND = 10;

// SSC-style marking for mock tests: +2 correct, -0.5 wrong, 0 skipped.
const mockScoring = (correct, _streak, skipped) =>
  correct ? 2 : skipped ? 0 : -0.5;

const variantOf = (topic, mode) => `${topic}:${mode}`;
const labelOf = (list, id) => list.find((x) => x.id === id)?.label ?? id;

/* ───────────────────────── menu ───────────────────────── */

function QuickRow({ icon: Icon, title, desc, badge, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-16 w-full items-center gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-45"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="text-sm font-semibold">{title}</span>
          {badge && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                badge.tone === "done"
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-400",
              )}
            >
              {badge.label}
            </span>
          )}
        </span>
        <span className="block text-xs text-muted-foreground">{desc}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </button>
  );
}

function Menu({ config, topic, setTopic, mode, setMode, onStart, onStudy }) {
  const { gameId, quiz, modes, topicChoices } = config;
  const history = useHistory();
  const now = useNow();
  const mistakeKeys = useMistakeKeys(gameId).filter(quiz.hasKey);

  const best = getBest(gameId, variantOf(topic, mode), history);
  const pool = quiz.poolSize(topic, mode);
  const mockCount = Math.min(MOCK_LENGTH, quiz.poolSize(topic, "mixed"));
  const today = dayKey(now);
  const daily = history.find(
    (r) => r.gameId === gameId && r.variant === "daily" && dayKey(r.playedAt) === today,
  );
  const topicLabel = labelOf(topicChoices, topic);

  const modeItems = modes.map((m) => ({ ...m, disabled: quiz.poolSize(topic, m.id) === 0 }));

  // Switching topic can leave a mode with no questions (e.g. no battles in a topic).
  function chooseTopic(id) {
    setTopic(id);
    if (quiz.poolSize(id, mode) === 0) setMode("mixed");
  }

  let notice = null;
  if (pool === 0) notice = "No questions for this combination — pick another mode.";
  else if (pool < ROUND_LENGTH)
    notice = `This combination has ${pool} question${pool === 1 ? "" : "s"}, so the round will be short.`;

  return (
    <>
      <QuizMenu
        rules={`${Math.min(ROUND_LENGTH, pool) || ROUND_LENGTH} questions · +10 per correct answer · streak bonus up to +10`}
        best={best}
        bestLabel="Best score"
        onStart={() => onStart({ type: "practice" })}
        onStudy={onStudy}
        studyLabel="Study mode — revise first"
        startDisabled={pool === 0}
        notice={notice}
      >
        <div>
          <SectionLabel className="mb-3">1 · Choose a topic</SectionLabel>
          <ChoiceGrid
            label="Topic"
            items={topicChoices}
            value={topic}
            onChange={chooseTopic}
            columns={2}
          />
        </div>

        <div>
          <SectionLabel className="mb-3">2 · Choose a game mode</SectionLabel>
          <ChoiceGrid
            label="Game mode"
            items={modeItems}
            value={mode}
            onChange={setMode}
            columns={2}
          />
        </div>
      </QuizMenu>

      <Panel title="More ways to practise">
        <div className="divide-y">
          <QuickRow
            icon={CalendarCheck}
            title="Daily challenge"
            desc="Same 10 questions for everyone today, from every topic"
            badge={
              daily
                ? { tone: "done", label: `Done · ${daily.correct}/${daily.total}` }
                : { tone: "new", label: "New" }
            }
            onClick={() => onStart({ type: "daily", seed: `${gameId}:${today}` })}
          />
          <QuickRow
            icon={Timer}
            title="Mock test"
            desc={`${mockCount} questions · ${Math.round((mockCount * MOCK_SECONDS_PER_QUESTION) / 60)} min · +2 / −0.5 · ${topicLabel}`}
            disabled={mockCount === 0}
            onClick={() => onStart({ type: "mock", count: mockCount })}
          />
          <QuickRow
            icon={RotateCcw}
            title="Revise mistakes"
            desc={
              mistakeKeys.length
                ? `${mistakeKeys.length} question${mistakeKeys.length === 1 ? "" : "s"} you got wrong — answer right to clear`
                : "Questions you get wrong will collect here"
            }
            badge={mistakeKeys.length ? { tone: "new", label: mistakeKeys.length } : null}
            disabled={mistakeKeys.length === 0}
            onClick={() => onStart({ type: "mistakes", keys: mistakeKeys })}
          />
        </div>
        {mistakeKeys.length > 0 && (
          <div className="border-t px-4 py-2 text-right">
            <button
              type="button"
              onClick={() => clearMistakes(gameId)}
              className="min-h-10 rounded-lg px-2 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Clear saved mistakes
            </button>
          </div>
        )}
      </Panel>
    </>
  );
}

/* ───────────────────────── page ───────────────────────── */

/**
 * Full page for a topic exam game (menu, study, game). Everything game-specific
 * comes from `config`:
 * { gameId, eyebrow, title, subtitle, footer, topics, quiz (createTopicQuiz),
 *   modes [{id,label,desc}], kindLabels, grades, topicChoices (makeTopicChoices),
 *   factTables(topicId) => [{ title, rows: [{ key, main, side, note }] }] }
 */
export default function TopicExplorer({ config }) {
  const { gameId, quiz, topics, modes, kindLabels, grades, topicChoices } = config;
  const [screen, setScreen] = useState("menu"); // menu | study | game
  const [topic, setTopic] = useState("all");
  const [mode, setMode] = useState("mixed");
  const [run, setRun] = useState(null); // { type, id, ... } of the current game
  const mistakeKeys = useMistakeKeys(gameId).filter(quiz.hasKey);

  // `keys` / `seed` / `count` are captured when the run starts so they stay fixed
  // during the round (answering correctly removes a key from the mistake list).
  function start(spec) {
    setRun({ ...spec, id: (run?.id ?? 0) + 1 });
    setScreen("game");
  }

  function practice(topicId) {
    setTopic(topicId);
    if (quiz.poolSize(topicId, mode) === 0) setMode("mixed");
    start({ type: "practice" });
  }

  const onAnswer = (question, correct) => recordAnswer(gameId, question.key, correct);
  const topicLabel = labelOf(topicChoices, topic);

  let game = null;
  if (screen === "game" && run) {
    const common = {
      key: run.id,
      gameId,
      grades,
      kindLabels,
      visualTitle: (q) => topics.find((t) => t.id === q.topic)?.short,
      optionLayout: "list",
      onAnswer,
      onMenu: () => setScreen("menu"),
      onStudy: () => setScreen("study"),
      studyLabel: "Study mode",
    };

    if (run.type === "daily") {
      game = (
        <ChoiceQuizGame
          {...common}
          buildQuestions={quiz.build}
          params={{ topic: "all", mode: "mixed", count: ROUND_LENGTH, seed: run.seed }}
          variant="daily"
          variantLabel="Daily challenge"
          menuLabel="Menu"
          playAgainLabel="Replay today's challenge"
        />
      );
    } else if (run.type === "mock") {
      game = (
        <ChoiceQuizGame
          {...common}
          buildQuestions={quiz.build}
          params={{ topic, mode: "mixed", count: run.count }}
          variant={`mock:${topic}`}
          variantLabel={`Mock test · ${topicLabel}`}
          exam={{
            timeLimitSec: run.count * MOCK_SECONDS_PER_QUESTION,
            scoring: mockScoring,
          }}
          menuLabel="Menu"
        />
      );
    } else if (run.type === "mistakes") {
      game = (
        <ChoiceQuizGame
          {...common}
          buildQuestions={quiz.buildFromKeys}
          params={{ keys: run.keys, count: MISTAKES_ROUND }}
          variant="mistakes"
          variantLabel="Revise mistakes"
          menuLabel="Menu"
          onPlayAgain={
            mistakeKeys.length
              ? () => start({ type: "mistakes", keys: mistakeKeys })
              : () => setScreen("menu")
          }
          playAgainLabel={
            mistakeKeys.length
              ? `Next ${Math.min(MISTAKES_ROUND, mistakeKeys.length)} mistakes`
              : "All cleared — back to menu"
          }
        />
      );
    } else {
      game = (
        <ChoiceQuizGame
          {...common}
          buildQuestions={quiz.build}
          params={{ topic, mode, count: ROUND_LENGTH }}
          variant={variantOf(topic, mode)}
          variantLabel={`${topicLabel} · ${labelOf(modes, mode)}`}
          menuLabel="Change topic"
        />
      );
    }
  }

  return (
    <ExplorerShell
      eyebrow={config.eyebrow}
      title={config.title}
      subtitle={config.subtitle}
      footer={config.footer}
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
          config={config}
          topic={topic}
          setTopic={setTopic}
          mode={mode}
          setMode={setMode}
          onStart={start}
          onStudy={() => setScreen("study")}
        />
      )}

      {screen === "study" && (
        <TopicStudy config={config} initialTopic={topic} onPractice={practice} />
      )}

      {game}
    </ExplorerShell>
  );
}
