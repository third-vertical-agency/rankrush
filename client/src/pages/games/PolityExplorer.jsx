import TopicExplorer from "@/components/topic/TopicExplorer";
import {
  AMENDMENTS,
  ARTICLES,
  SCHEDULES,
  SOURCES,
  TOPICS,
} from "@/data/polity";
import { polityQuiz } from "@/lib/polityQuestions";
import { makeTopicChoices } from "@/lib/topicQuiz";

const of = (list, topicId) => list.filter((r) => r.topic === topicId);
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const CONFIG = {
  gameId: "indian-polity",
  eyebrow: "Polity / Constitution",
  title: "Indian Polity",
  subtitle:
    "Making of the Constitution, Fundamental Rights, DPSP, Parliament, President, judiciary, states and amendments — SSC & government exam practice.",
  footer: "Indian Polity · Exam practice",
  topics: TOPICS,
  topicChoices: makeTopicChoices(TOPICS, {
    emoji: "📘",
    label: "All topics",
    desc: "Whole Constitution mix",
  }),
  quiz: polityQuiz,
  modes: [
    { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
    { id: "exam", label: "Exam MCQs", desc: "SSC / PSC style questions" },
    { id: "articles", label: "Articles", desc: "Number ↔ subject, both ways" },
    { id: "schedules", label: "Schedules & sources", desc: "12 Schedules, borrowed features" },
    { id: "amendments", label: "Amendments", desc: "Key amendments and years" },
  ],
  kindLabels: {
    mcq: "Exam MCQ",
    article: "Articles",
    schedule: "Schedules & sources",
    amendment: "Amendments",
  },
  grades: [
    { min: 90, title: "Constitution Expert", emoji: "⚖️" },
    { min: 70, title: "Exam Ready", emoji: "📘" },
    { min: 50, title: "Getting There", emoji: "🏛️" },
    { min: 0, title: "Revise & Retry", emoji: "📖" },
  ],
  factTables: (topicId) => [
    {
      title: "Articles",
      rows: of(ARTICLES, topicId).map((a) => ({ key: a.num, main: a.num, side: capitalize(a.subject) })),
    },
    {
      title: "Schedules",
      rows: of(SCHEDULES, topicId).map((s) => ({ key: s.num, main: s.num, side: capitalize(s.subject) })),
    },
    {
      title: "Borrowed features",
      rows: of(SOURCES, topicId).map((s) => ({ key: s.feature, main: s.feature, side: s.country })),
    },
    {
      title: "Amendments",
      rows: of(AMENDMENTS, topicId).map((a) => ({ key: a.label, main: a.label, side: capitalize(a.change) })),
    },
  ],
};

export default function PolityExplorer() {
  return <TopicExplorer config={CONFIG} />;
}
