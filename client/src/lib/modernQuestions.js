import {
  BATTLES,
  CENTRES,
  GOVERNORS,
  MCQS,
  ORGS,
  SESSIONS,
  TOPIC_IDS,
} from "@/data/modernHistory";
import { createTopicQuiz, factGenerator, mcqGenerator } from "@/lib/topicQuiz";

// "The Dutch" → "the Dutch" in the middle of a sentence.
const midSentence = (s) => s.replace(/^The /, "the ");

export const modernQuiz = createTopicQuiz({
  topicIds: TOPIC_IDS,
  modeKinds: {
    mixed: ["mcq", "governor", "session", "founder", "battle"],
    exam: ["mcq"],
    people: ["governor"],
    founders: ["founder"],
    sessions: ["session"],
    battles: ["battle"],
  },
  generators: {
    mcq: [mcqGenerator(MCQS)],
    governor: [
      factGenerator({
        kind: "governor",
        rows: GOVERNORS,
        field: "name",
        id: (g) => g.event,
        prompt: (g) => `Who was the ${g.post} when ${g.event}?`,
        explanation: (g) => `${g.name} (${g.post}) — ${g.event}.`,
      }),
      factGenerator({
        kind: "governor",
        keyPrefix: "revolt-leader",
        rows: CENTRES,
        field: "leader",
        id: (c) => c.place,
        prompt: (c) => `Who led the Revolt of 1857 at ${c.place}?`,
        explanation: (c) => `${c.place}: ${c.leader}. ${c.note}`,
      }),
    ],
    session: [
      factGenerator({
        kind: "session",
        keyPrefix: "session-president",
        rows: SESSIONS,
        field: "president",
        id: (s) => s.year,
        prompt: (s) => `Who presided over the ${s.year} Congress session at ${s.place}?`,
        explanation: (s) => `${s.year}, ${s.place}: ${s.president}. ${s.note}`,
      }),
      factGenerator({
        kind: "session",
        keyPrefix: "session-place",
        rows: SESSIONS,
        field: "place",
        id: (s) => s.year,
        prompt: (s) => `Where was the ${s.year} session of the Indian National Congress held?`,
        explanation: (s) => `${s.year}, ${s.place} (president ${s.president}). ${s.note}`,
      }),
    ],
    founder: [
      factGenerator({
        kind: "founder",
        rows: ORGS,
        field: "founder",
        id: (o) => o.name,
        prompt: (o) =>
          o.type === "paper"
            ? `Who started the newspaper '${o.name}'?`
            : `Who founded the ${o.name} (${o.year})?`,
        explanation: (o) => `${o.name} (${o.year}) — ${o.founder}. ${o.note}`,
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
        explanation: (b) => `${b.name} (${b.year}): ${b.winner} defeated ${midSentence(b.loser)}.`,
      }),
      factGenerator({
        kind: "battle",
        keyPrefix: "battle-winner",
        rows: BATTLES,
        field: "winner",
        id: (b) => b.name,
        prompt: (b) => `Who defeated ${midSentence(b.loser)} in the ${b.name} (${b.year})?`,
        explanation: (b) => `${b.name} (${b.year}): ${b.winner} defeated ${midSentence(b.loser)}.`,
      }),
    ],
  },
});
