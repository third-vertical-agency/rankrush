import TopicExplorer from "@/components/topic/TopicExplorer";
import {
  BATTLES,
  CENTRES,
  GOVERNORS,
  ORGS,
  SESSIONS,
  TOPICS,
} from "@/data/modernHistory";
import { modernQuiz } from "@/lib/modernQuestions";
import { makeTopicChoices } from "@/lib/topicQuiz";

const of = (list, topicId) => list.filter((r) => r.topic === topicId);

const CONFIG = {
  gameId: "modern-history",
  eyebrow: "History / Modern India",
  title: "Modern India",
  subtitle:
    "Company rule, British acts, 1857, reform movements, the Congress, Gandhi and the road to independence — SSC & government exam practice.",
  footer: "Modern India · Exam practice",
  topics: TOPICS,
  topicChoices: makeTopicChoices(TOPICS, {
    emoji: "📜",
    label: "All topics",
    desc: "1498 – 1947 mix",
  }),
  quiz: modernQuiz,
  modes: [
    { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
    { id: "exam", label: "Exam MCQs", desc: "SSC / PSC style questions" },
    { id: "people", label: "Viceroys & leaders", desc: "Who was in charge, who led 1857" },
    { id: "founders", label: "Founders & papers", desc: "Organisations and newspapers" },
    { id: "sessions", label: "INC sessions", desc: "Years, places and presidents" },
    { id: "battles", label: "Battles & dates", desc: "Years and winners" },
  ],
  kindLabels: {
    mcq: "Exam MCQ",
    governor: "Who's who",
    founder: "Founders",
    session: "INC sessions",
    battle: "Battles",
  },
  grades: [
    { min: 90, title: "Freedom Topper", emoji: "🏅" },
    { min: 70, title: "Exam Ready", emoji: "📜" },
    { min: 50, title: "Getting There", emoji: "🧵" },
    { min: 0, title: "Revise & Retry", emoji: "📖" },
  ],
  factTables: (topicId) => [
    {
      title: "Governors-General & Viceroys",
      rows: of(GOVERNORS, topicId).map((g) => ({
        key: g.event,
        main: g.name,
        side: g.post,
        note: g.event.charAt(0).toUpperCase() + g.event.slice(1),
      })),
    },
    {
      title: "Centres of the 1857 revolt",
      rows: of(CENTRES, topicId).map((c) => ({ key: c.place, main: c.place, side: c.leader, note: c.note })),
    },
    {
      title: "Congress sessions",
      rows: of(SESSIONS, topicId).map((s) => ({
        key: s.year,
        main: `${s.year} · ${s.place}`,
        side: s.president,
        note: s.note,
      })),
    },
    {
      title: "Organisations & newspapers",
      rows: of(ORGS, topicId).map((o) => ({
        key: o.name,
        main: `${o.name} (${o.year})`,
        side: o.founder,
        note: o.note,
      })),
    },
    {
      title: "Battles",
      rows: of(BATTLES, topicId).map((b) => ({
        key: b.name,
        main: b.name,
        side: b.year,
        note: `${b.winner} defeated ${b.loser.replace(/^The /, "the ")}`,
      })),
    },
  ],
};

export default function ModernExplorer() {
  return <TopicExplorer config={CONFIG} />;
}
