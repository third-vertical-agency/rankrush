import {
  BOOKS,
  COUNCILS,
  MCQS,
  RIVERS,
  RULERS,
  SITES,
  TOPIC_IDS,
} from "@/data/ancientHistory";
import { createTopicQuiz, factGenerator, mcqGenerator } from "@/lib/topicQuiz";

export const ancientQuiz = createTopicQuiz({
  topicIds: TOPIC_IDS,
  modeKinds: {
    mixed: ["mcq", "ruler", "book", "council", "site"],
    exam: ["mcq"],
    people: ["ruler"],
    culture: ["book", "council"],
    places: ["site"],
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
        explanation: (r) => `${r.name}: ${r.dynasty} dynasty. ${r.note}`,
      }),
    ],
    book: [
      factGenerator({
        kind: "book",
        rows: BOOKS,
        field: "author",
        id: (b) => b.title,
        prompt: (b) => `Who wrote '${b.title}'?`,
        explanation: (b) => `'${b.title}' — ${b.author}. ${b.note}`,
      }),
    ],
    council: [
      factGenerator({
        kind: "council",
        keyPrefix: "council-place",
        rows: COUNCILS,
        field: "place",
        id: (c) => c.name,
        prompt: (c) => `Where was the ${c.name} held?`,
        explanation: (c) =>
          `${c.name}: ${c.place}, ${c.year}${c.patron ? `, under ${c.patron}` : ""}, presided over by ${c.president}.`,
      }),
      factGenerator({
        kind: "council",
        keyPrefix: "council-president",
        rows: COUNCILS,
        field: "president",
        id: (c) => c.name,
        prompt: (c) => `Who presided over the ${c.name} (${c.place})?`,
        explanation: (c) =>
          `${c.name}: presided over by ${c.president}${c.patron ? ` in the reign of ${c.patron}` : ""}.`,
      }),
      factGenerator({
        kind: "council",
        keyPrefix: "council-patron",
        rows: COUNCILS,
        field: "patron",
        when: (c) => c.patron,
        pool: () => COUNCILS.filter((c) => c.patron),
        id: (c) => c.name,
        prompt: (c) => `The ${c.name} at ${c.place} was held in the reign of —`,
        explanation: (c) => `${c.name}: ${c.place}, ${c.year}, under ${c.patron}.`,
      }),
    ],
    site: [
      factGenerator({
        kind: "site",
        keyPrefix: "site-location",
        rows: SITES,
        field: "location",
        id: (s) => s.name,
        prompt: (s) => `The Harappan site ${s.name} is in present-day —`,
        explanation: (s) => `${s.name}: ${s.location}. ${s.note}`,
      }),
      factGenerator({
        kind: "site",
        keyPrefix: "site-find",
        rows: SITES,
        field: "name",
        id: (s) => s.name,
        prompt: (s) => `Which Harappan site is known for ${s.find}?`,
        explanation: (s) => `${s.name} (${s.location}) is known for ${s.find}. ${s.note}`,
      }),
      factGenerator({
        kind: "site",
        keyPrefix: "river",
        rows: RIVERS,
        field: "modern",
        id: (r) => r.ancient,
        prompt: (r) => `The Rigvedic river '${r.ancient}' is known today as the —`,
        explanation: (r) => `${r.ancient} is the Vedic name of the ${r.modern}.`,
      }),
    ],
  },
});
