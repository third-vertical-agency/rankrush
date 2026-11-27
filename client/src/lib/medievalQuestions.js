import {
  BATTLES,
  BOOKS,
  MCQS,
  MONUMENTS,
  RULERS,
  SAINTS,
  TOPIC_IDS,
} from "@/data/medievalHistory";
import { createTopicQuiz, factGenerator, mcqGenerator } from "@/lib/topicQuiz";

const sameTopicSaints = (s) => SAINTS.filter((x) => x.topic === s.topic);

export const medievalQuiz = createTopicQuiz({
  topicIds: TOPIC_IDS,
  modeKinds: {
    mixed: ["mcq", "ruler", "saint", "monument", "book", "battle"],
    exam: ["mcq"],
    people: ["ruler", "saint"],
    culture: ["monument", "book"],
    battles: ["battle"],
  },
  generators: {
    mcq: [mcqGenerator(MCQS)],
    ruler: [
      factGenerator({
        kind: "ruler",
        rows: RULERS,
        field: "dynasty",
        id: (r) => r.name,
        prompt: (r) => `${r.name} — ${r.note}`,
        subPrompt: () => "Which dynasty did this ruler belong to?",
        explanation: (r) => `${r.name} belonged to the ${r.dynasty} dynasty. ${r.note}`,
      }),
    ],
    saint: [
      factGenerator({
        kind: "saint",
        rows: SAINTS,
        field: "group",
        id: (s) => s.name,
        pool: sameTopicSaints,
        prompt: (s) =>
          s.topic === "sufi"
            ? `${s.name} belonged to which Sufi order (silsila)?`
            : `${s.name} was a Bhakti saint from which region?`,
        explanation: (s) =>
          `${s.name} — ${s.group}${s.topic === "sufi" ? " order" : ""}. ${s.note}`,
      }),
      factGenerator({
        kind: "saint",
        keyPrefix: "dargah",
        rows: SAINTS,
        field: "place",
        when: (s) => s.topic === "sufi",
        id: (s) => s.name,
        pool: sameTopicSaints,
        prompt: (s) => `The dargah (shrine) of ${s.name} is at —`,
        explanation: (s) => `${s.name} (${s.group} order) is buried at ${s.place}. ${s.note}`,
      }),
    ],
    monument: [
      factGenerator({
        kind: "monument",
        rows: MONUMENTS,
        field: "builder",
        id: (m) => m.name,
        prompt: (m) => `Who built the ${m.name}?`,
        explanation: (m) => `${m.name} — built by ${m.builder}. ${m.note}`,
      }),
    ],
    book: [
      factGenerator({
        kind: "book",
        rows: BOOKS,
        field: "author",
        id: (b) => b.title,
        prompt: (b) => `Who wrote '${b.title}'?`,
        explanation: (b) => `'${b.title}' was written by ${b.author}. ${b.note}`,
      }),
    ],
    battle: [
      factGenerator({
        kind: "battle",
        keyPrefix: "battle-year",
        rows: BATTLES,
        field: "year",
        id: (b) => b.name,
        prompt: (b) => `In which year was the ${b.name} fought?`,
        explanation: (b) => `${b.name} (${b.year}): ${b.winner} defeated ${b.loser}.`,
      }),
      factGenerator({
        kind: "battle",
        keyPrefix: "battle-winner",
        rows: BATTLES,
        field: "winner",
        id: (b) => b.name,
        prompt: (b) => `Who defeated ${b.loser} in the ${b.name} (${b.year})?`,
        explanation: (b) => `${b.name} (${b.year}): ${b.winner} defeated ${b.loser}.`,
      }),
    ],
  },
});
