import TopicExplorer from "@/components/topic/TopicExplorer";
import {
  BOOKS,
  COUNCILS,
  RIVERS,
  RULERS,
  SITES,
  TOPICS,
} from "@/data/ancientHistory";
import { ancientQuiz } from "@/lib/ancientQuestions";
import { makeTopicChoices } from "@/lib/topicQuiz";

const of = (list, topicId) => list.filter((r) => r.topic === topicId);

const CONFIG = {
  gameId: "ancient-history",
  eyebrow: "History / Ancient India",
  title: "Ancient India",
  subtitle:
    "Harappa, the Vedic age, Buddhism & Jainism, Mauryas, Guptas, Harsha and the early south — SSC & government exam practice.",
  footer: "Ancient India · Exam practice",
  topics: TOPICS,
  topicChoices: makeTopicChoices(TOPICS, {
    emoji: "📜",
    label: "All topics",
    desc: "Full syllabus mix",
  }),
  quiz: ancientQuiz,
  modes: [
    { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
    { id: "exam", label: "Exam MCQs", desc: "SSC / PSC style questions" },
    { id: "people", label: "Who's who", desc: "Rulers and dynasties" },
    { id: "culture", label: "Books & councils", desc: "Authors and religious councils" },
    { id: "places", label: "Sites & rivers", desc: "Harappan sites, Vedic rivers" },
  ],
  kindLabels: {
    mcq: "Exam MCQ",
    ruler: "Who's who",
    book: "Books",
    council: "Councils",
    site: "Sites & rivers",
  },
  grades: [
    { min: 90, title: "Itihaas Topper", emoji: "👑" },
    { min: 70, title: "Exam Ready", emoji: "🏺" },
    { min: 50, title: "Getting There", emoji: "🛕" },
    { min: 0, title: "Revise & Retry", emoji: "📖" },
  ],
  factTables: (topicId) => [
    {
      title: "Harappan sites",
      rows: of(SITES, topicId).map((s) => ({
        key: s.name,
        main: s.name,
        side: s.location,
        note: `Known for ${s.find}. ${s.note}`,
      })),
    },
    {
      title: "Rigvedic rivers",
      rows: of(RIVERS, topicId).map((r) => ({ key: r.ancient, main: r.ancient, side: r.modern })),
    },
    {
      title: "Councils",
      rows: of(COUNCILS, topicId).map((c) => ({
        key: c.name,
        main: c.name,
        side: c.place,
        note: `${c.year}${c.patron ? ` · patron ${c.patron}` : ""} · president ${c.president}`,
      })),
    },
    {
      title: "Rulers & dynasties",
      rows: of(RULERS, topicId).map((r) => ({ key: r.name, main: r.name, side: r.dynasty, note: r.note })),
    },
    {
      title: "Books & authors",
      rows: of(BOOKS, topicId).map((b) => ({ key: b.title, main: b.title, side: b.author, note: b.note })),
    },
  ],
};

export default function AncientExplorer() {
  return <TopicExplorer config={CONFIG} />;
}
