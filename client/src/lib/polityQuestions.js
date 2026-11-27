import {
  AMENDMENTS,
  ARTICLES,
  MCQS,
  SCHEDULES,
  SOURCES,
  TOPIC_IDS,
} from "@/data/polity";
import { createTopicQuiz, factGenerator, mcqGenerator } from "@/lib/topicQuiz";

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export const polityQuiz = createTopicQuiz({
  topicIds: TOPIC_IDS,
  modeKinds: {
    mixed: ["mcq", "article", "schedule", "amendment"],
    exam: ["mcq"],
    articles: ["article"],
    schedules: ["schedule"],
    amendments: ["amendment"],
  },
  generators: {
    mcq: [mcqGenerator(MCQS)],
    article: [
      factGenerator({
        kind: "article",
        keyPrefix: "article-subject",
        rows: ARTICLES,
        field: "subject",
        id: (a) => a.num,
        prompt: (a) => `${a.num} of the Constitution deals with —`,
        explanation: (a) => `${a.num}: ${a.subject}.`,
      }),
      factGenerator({
        kind: "article",
        keyPrefix: "article-num",
        rows: ARTICLES,
        field: "num",
        id: (a) => a.num,
        prompt: (a) => `Which Article deals with ${a.subject}?`,
        explanation: (a) => `${a.num}: ${capitalize(a.subject)}.`,
      }),
    ],
    schedule: [
      factGenerator({
        kind: "schedule",
        keyPrefix: "schedule-subject",
        rows: SCHEDULES,
        field: "subject",
        id: (s) => s.num,
        prompt: (s) => `The ${s.num} of the Constitution deals with —`,
        explanation: (s) => `${s.num}: ${s.subject}.`,
      }),
      factGenerator({
        kind: "schedule",
        keyPrefix: "schedule-num",
        rows: SCHEDULES,
        field: "num",
        id: (s) => s.num,
        prompt: (s) => `Which Schedule deals with ${s.subject}?`,
        explanation: (s) => `${s.num}: ${capitalize(s.subject)}.`,
      }),
      factGenerator({
        kind: "schedule",
        keyPrefix: "source",
        rows: SOURCES,
        field: "country",
        id: (s) => s.feature,
        prompt: (s) => `'${s.feature}' was borrowed from the constitution of —`,
        explanation: (s) => `${s.feature} — borrowed from ${s.country}.`,
      }),
    ],
    amendment: [
      factGenerator({
        kind: "amendment",
        rows: AMENDMENTS,
        field: "label",
        id: (a) => a.label,
        prompt: (a) => `Which amendment ${a.change}?`,
        explanation: (a) => `The ${a.label} ${a.change}.`,
      }),
    ],
  },
});
