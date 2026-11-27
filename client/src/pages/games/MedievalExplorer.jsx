import TopicExplorer from "@/components/topic/TopicExplorer";
import {
  BATTLES,
  BOOKS,
  MONUMENTS,
  RULERS,
  SAINTS,
  TOPICS,
} from "@/data/medievalHistory";
import { medievalQuiz } from "@/lib/medievalQuestions";
import { makeTopicChoices } from "@/lib/topicQuiz";

const of = (list, topicId) => list.filter((r) => r.topic === topicId);

const CONFIG = {
  gameId: "medieval-history",
  eyebrow: "History / Medieval India",
  title: "Medieval India",
  subtitle:
    "Delhi Sultanate, Mughals, Vijayanagara, Bhakti & Sufi movements, Marathas and more — SSC & government exam practice.",
  footer: "Medieval India · Exam practice",
  topics: TOPICS,
  topicChoices: makeTopicChoices(TOPICS, {
    emoji: "📜",
    label: "All topics",
    desc: "Full syllabus mix",
  }),
  quiz: medievalQuiz,
  modes: [
    { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
    { id: "exam", label: "Exam MCQs", desc: "SSC / PSC style questions" },
    { id: "people", label: "Who's who", desc: "Rulers, dynasties and saints" },
    { id: "culture", label: "Monuments & books", desc: "Who built it, who wrote it" },
    { id: "battles", label: "Battles & dates", desc: "Years and winners" },
  ],
  kindLabels: {
    mcq: "Exam MCQ",
    ruler: "Who's who",
    saint: "Saints",
    monument: "Monuments",
    book: "Books",
    battle: "Battles",
  },
  grades: [
    { min: 90, title: "Itihaas Topper", emoji: "👑" },
    { min: 70, title: "Exam Ready", emoji: "📜" },
    { min: 50, title: "Getting There", emoji: "🏰" },
    { min: 0, title: "Revise & Retry", emoji: "📖" },
  ],
  factTables: (topicId) => {
    const sufi = topicId === "sufi";
    return [
      {
        title: "Rulers & dynasties",
        rows: of(RULERS, topicId).map((r) => ({ key: r.name, main: r.name, side: r.dynasty, note: r.note })),
      },
      {
        title: sufi ? "Sufi saints" : "Saints",
        rows: of(SAINTS, topicId).map((s) => ({
          key: s.name,
          main: s.name,
          side: sufi ? `${s.group} · ${s.place}` : s.group,
          note: s.note,
        })),
      },
      {
        title: "Battles",
        rows: of(BATTLES, topicId).map((b) => ({
          key: b.name,
          main: b.name,
          side: b.year,
          note: `${b.winner} defeated ${b.loser}`,
        })),
      },
      {
        title: "Monuments",
        rows: of(MONUMENTS, topicId).map((m) => ({ key: m.name, main: m.name, side: m.builder, note: m.note })),
      },
      {
        title: "Books & authors",
        rows: of(BOOKS, topicId).map((b) => ({ key: b.title, main: b.title, side: b.author, note: b.note })),
      },
    ];
  },
};

export default function MedievalExplorer() {
  return <TopicExplorer config={CONFIG} />;
}
