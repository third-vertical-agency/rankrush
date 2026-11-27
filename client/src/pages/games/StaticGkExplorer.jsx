import TopicExplorer from "@/components/topic/TopicExplorer";
import {
  ART_FORMS,
  AWARDS,
  CITY_RIVERS,
  DAMS,
  FESTIVALS,
  FIRSTS,
  HQS,
  MUSICIANS,
  PARKS,
  TERMS,
  TOPICS,
  TROPHIES,
} from "@/data/staticGk";
import { parkName, staticGkQuiz } from "@/lib/staticGkQuestions";
import { makeTopicChoices } from "@/lib/topicQuiz";

const of = (list, topicId) => list.filter((r) => r.topic === topicId);
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const CONFIG = {
  gameId: "static-gk",
  eyebrow: "General Knowledge / Static GK",
  title: "Static GK",
  subtitle:
    "National parks, dances, rivers & dams, festivals, firsts, sports, national symbols and organisations — SSC & government exam practice.",
  footer: "Static GK · Exam practice",
  topics: TOPICS,
  topicChoices: makeTopicChoices(TOPICS, {
    emoji: "🧠",
    label: "All topics",
    desc: "Full static GK mix",
  }),
  quiz: staticGkQuiz,
  modes: [
    { id: "mixed", label: "Mixed", desc: "Exam MCQs plus every question type" },
    { id: "exam", label: "Exam MCQs", desc: "SSC / railway style questions" },
    { id: "places", label: "Which state?", desc: "Parks, dances, festivals" },
    { id: "rivers", label: "Rivers & dams", desc: "Dams and cities on rivers" },
    { id: "people", label: "Who's who", desc: "Firsts and musicians" },
    { id: "sports", label: "Sports", desc: "Trophies and terms" },
    { id: "world", label: "Orgs & awards", desc: "Headquarters and award fields" },
  ],
  kindLabels: {
    mcq: "Exam MCQ",
    place: "Which state?",
    river: "Rivers & dams",
    person: "Who's who",
    sport: "Sports",
    org: "Orgs & awards",
  },
  grades: [
    { min: 90, title: "GK Champion", emoji: "🏆" },
    { min: 70, title: "Exam Ready", emoji: "🧠" },
    { min: 50, title: "Getting There", emoji: "🌱" },
    { min: 0, title: "Revise & Retry", emoji: "📖" },
  ],
  factTables: (topicId) => [
    {
      title: "National parks",
      rows: of(PARKS, topicId).map((p) => ({
        key: p.name,
        main: parkName(p),
        side: p.state,
        note: p.known ? `Known for ${p.known}` : null,
      })),
    },
    {
      title: "Dances & paintings",
      rows: of(ART_FORMS, topicId).map((a) => ({ key: a.name, main: a.name, side: a.state, note: capitalize(a.kind) })),
    },
    {
      title: "Musicians",
      rows: of(MUSICIANS, topicId).map((m) => ({ key: m.name, main: m.name, side: m.instrument })),
    },
    {
      title: "Dams",
      rows: of(DAMS, topicId).map((d) => ({ key: d.name, main: d.name, side: d.river })),
    },
    {
      title: "Cities & rivers",
      rows: of(CITY_RIVERS, topicId).map((c) => ({ key: c.city, main: c.city, side: c.river })),
    },
    {
      title: "Festivals",
      rows: of(FESTIVALS, topicId).map((f) => ({ key: f.name, main: f.name, side: f.state })),
    },
    {
      title: "Firsts",
      rows: of(FIRSTS, topicId).map((f) => ({ key: f.title, main: f.person, side: capitalize(f.title.replace(/^the /, "")) })),
    },
    {
      title: "Trophies",
      rows: of(TROPHIES, topicId).map((t) => ({ key: t.name, main: t.name, side: t.sport })),
    },
    {
      title: "Sports terms",
      rows: of(TERMS, topicId).map((t) => ({ key: t.term, main: t.term, side: t.sport })),
    },
    {
      title: "Headquarters",
      rows: of(HQS, topicId).map((h) => ({ key: h.org, main: h.org, side: h.city })),
    },
    {
      title: "Awards",
      rows: of(AWARDS, topicId).map((a) => ({ key: a.name, main: a.name, side: a.field })),
    },
  ],
};

export default function StaticGkExplorer() {
  return <TopicExplorer config={CONFIG} />;
}
