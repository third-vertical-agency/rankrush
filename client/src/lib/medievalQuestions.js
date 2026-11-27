import {
  BATTLES,
  BOOKS,
  MCQS,
  MONUMENTS,
  RULERS,
  SAINTS,
  TOPIC_IDS,
} from "@/data/medievalHistory";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Builds 4 shuffled options: the answer plus 3 distinct distractors, taken
// first from the same topic and then from everything else.
function withDistractors(answer, rows, field, topic) {
  const values = (list) =>
    shuffle([...new Set(list.map((r) => r[field]))]).filter(
      (v) => v !== answer,
    );
  const near = values(rows.filter((r) => r.topic === topic));
  const far = values(rows.filter((r) => r.topic !== topic)).filter(
    (v) => !near.includes(v),
  );
  const picked = [...near, ...far].slice(0, 3);
  return shuffle([answer, ...picked]).map((label) => ({
    id: slug(label),
    label,
  }));
}

function question({ key, kind, topic, prompt, subPrompt, options, answer, explanation }) {
  return {
    key,
    kind,
    topic,
    prompt,
    subPrompt,
    options,
    answerId: slug(answer),
    answerLabel: answer,
    explanation,
  };
}

// Question shape (as used by ChoiceQuizGame):
// { key, kind, topic, prompt, subPrompt?, options[{id,label}], answerId, answerLabel, explanation }
const GENERATORS = {
  // Hand-written exam MCQs. options[0] is the correct answer.
  mcq: (topic) =>
    MCQS.filter((m) => m.topic === topic).map((m, i) =>
      question({
        key: `mcq:${topic}:${i}`,
        kind: "mcq",
        topic,
        prompt: m.q,
        options: shuffle(m.options).map((label) => ({ id: slug(label), label })),
        answer: m.options[0],
        explanation: m.explain,
      }),
    ),

  ruler: (topic) =>
    RULERS.filter((r) => r.topic === topic).map((r) =>
      question({
        key: `ruler:${slug(r.name)}`,
        kind: "ruler",
        topic,
        prompt: `${r.name} — ${r.note}`,
        subPrompt: "Which dynasty did this ruler belong to?",
        options: withDistractors(r.dynasty, RULERS, "dynasty", topic),
        answer: r.dynasty,
        explanation: `${r.name} belonged to the ${r.dynasty} dynasty. ${r.note}`,
      }),
    ),

  saint: (topic) =>
    SAINTS.filter((s) => s.topic === topic).flatMap((s) => {
      const sufi = s.topic === "sufi";
      const pool = SAINTS.filter((x) => x.topic === s.topic);
      const items = [
        question({
          key: `saint:${slug(s.name)}`,
          kind: "saint",
          topic,
          prompt: sufi
            ? `${s.name} belonged to which Sufi order (silsila)?`
            : `${s.name} was a Bhakti saint from which region?`,
          options: withDistractors(s.group, pool, "group", s.topic),
          answer: s.group,
          explanation: `${s.name} — ${s.group}${sufi ? " order" : ""}. ${s.note}`,
        }),
      ];
      if (sufi) {
        items.push(
          question({
            key: `dargah:${slug(s.name)}`,
            kind: "saint",
            topic,
            prompt: `The dargah (shrine) of ${s.name} is at —`,
            options: withDistractors(s.place, pool, "place", s.topic),
            answer: s.place,
            explanation: `${s.name} (${s.group} order) is buried at ${s.place}. ${s.note}`,
          }),
        );
      }
      return items;
    }),

  monument: (topic) =>
    MONUMENTS.filter((m) => m.topic === topic).map((m) =>
      question({
        key: `monument:${slug(m.name)}`,
        kind: "monument",
        topic,
        prompt: `Who built the ${m.name}?`,
        options: withDistractors(m.builder, MONUMENTS, "builder", topic),
        answer: m.builder,
        explanation: `${m.name} — built by ${m.builder}. ${m.note}`,
      }),
    ),

  book: (topic) =>
    BOOKS.filter((b) => b.topic === topic).map((b) =>
      question({
        key: `book:${slug(b.title)}`,
        kind: "book",
        topic,
        prompt: `Who wrote '${b.title}'?`,
        options: withDistractors(b.author, BOOKS, "author", topic),
        answer: b.author,
        explanation: `'${b.title}' was written by ${b.author}. ${b.note}`,
      }),
    ),

  battle: (topic) =>
    BATTLES.filter((b) => b.topic === topic).flatMap((b) => {
      const summary = `${b.name} (${b.year}): ${b.winner} defeated ${b.loser}.`;
      return [
        question({
          key: `battle-year:${slug(b.name)}`,
          kind: "battle",
          topic,
          prompt: `In which year was the ${b.name} fought?`,
          options: withDistractors(b.year, BATTLES, "year", topic),
          answer: b.year,
          explanation: summary,
        }),
        question({
          key: `battle-winner:${slug(b.name)}`,
          kind: "battle",
          topic,
          prompt: `Who defeated ${b.loser} in the ${b.name} (${b.year})?`,
          options: withDistractors(b.winner, BATTLES, "winner", topic),
          answer: b.winner,
          explanation: summary,
        }),
      ];
    }),
};

export const MODE_KINDS = {
  mixed: ["mcq", "ruler", "saint", "monument", "book", "battle"],
  exam: ["mcq"],
  people: ["ruler", "saint"],
  culture: ["monument", "book"],
  battles: ["battle"],
};

export function buildMedievalQuestions({
  topic = "all",
  mode = "mixed",
  count = 10,
}) {
  const topics = topic === "all" ? TOPIC_IDS : [topic];
  const kinds = MODE_KINDS[mode] ?? MODE_KINDS.mixed;

  const byKind = Object.fromEntries(
    kinds.map((k) => [k, shuffle(topics.flatMap((t) => GENERATORS[k](t)))]),
  );

  // Exam MCQs are the core of the game, so in mixed mode they get extra turns.
  const rotation = mode === "mixed" ? ["mcq", ...kinds] : kinds;

  const picked = [];
  while (picked.length < count && kinds.some((k) => byKind[k].length)) {
    for (const k of rotation) {
      if (picked.length >= count) break;
      const q = byKind[k].pop();
      if (q) picked.push(q);
    }
  }

  return shuffle(picked);
}

/** How many questions a topic/mode combination can produce (for the menu). */
export function poolSize(topic, mode) {
  const topics = topic === "all" ? TOPIC_IDS : [topic];
  const kinds = MODE_KINDS[mode] ?? MODE_KINDS.mixed;
  return kinds.reduce(
    (n, k) => n + topics.reduce((m, t) => m + GENERATORS[k](t).length, 0),
    0,
  );
}
