// Generic question engine for the "topic" exam games (Medieval, Ancient,
// Modern India, Polity, Static GK). A game supplies its topics, hand-written
// MCQs and fact tables; this module turns them into multiple-choice rounds.
//
// Question shape (as used by ChoiceQuizGame):
// { key, kind, topic, prompt, subPrompt?, options[{id,label}], answerId, answerLabel, explanation }
//
// `key` is stable across sessions (it is derived from the content, not from
// array positions), so it can be stored for "revise mistakes".

/* ───────────────────────── randomness ───────────────────────── */

function hashString(s) {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

/** Deterministic random function (mulberry32) seeded from a string. */
export function seededRandom(seed) {
  let a = hashString(String(seed));
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toOption = (label) => ({ id: slug(label), label: String(label) });

/* ───────────────────────── question helpers ───────────────────────── */

// The answer plus 3 distinct distractors from `rows[field]`, taken first from
// rows of the same topic and then from everything else, in random order.
function withDistractors(answer, rows, field, topic, rng) {
  const answerId = slug(answer);
  const seen = new Set([answerId]);
  const values = (list) =>
    shuffle(list.map((r) => r[field]), rng).filter((v) => {
      const id = slug(v);
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  const near = values(rows.filter((r) => r.topic === topic));
  const far = values(rows.filter((r) => r.topic !== topic));
  return shuffle([answer, ...[...near, ...far].slice(0, 3)], rng).map(toOption);
}

function makeQuestion({ key, kind, topic, prompt, subPrompt, options, answer, explanation }) {
  return {
    key,
    kind,
    topic,
    prompt,
    subPrompt,
    options,
    answerId: slug(answer),
    answerLabel: String(answer),
    explanation,
  };
}

/**
 * Generator for hand-written MCQs: [{ topic, q, options[4], explain }] where
 * options[0] is the correct answer.
 */
export function mcqGenerator(mcqs, kind = "mcq") {
  return (topic, rng) =>
    mcqs
      .filter((m) => m.topic === topic)
      .map((m) =>
        makeQuestion({
          key: `${kind}:${slug(m.q).slice(0, 90)}`,
          kind,
          topic,
          prompt: m.q,
          options: shuffle(m.options, rng).map(toOption),
          answer: m.options[0],
          explanation: m.explain,
        }),
      );
}

/**
 * Generator that turns each row of a fact table into one question.
 * - field:        the row field holding the answer (distractors come from the same field)
 * - id(row):      unique id of the row within this generator (for the question key)
 * - prompt(row), subPrompt?(row), explanation(row)
 * - pool?(row):   rows to draw distractors from (default: every row)
 * - when?(row):   only rows passing this make questions
 */
export function factGenerator({ kind, rows, field, id, prompt, subPrompt, explanation, pool, when, keyPrefix = kind }) {
  return (topic, rng) =>
    rows
      .filter((r) => r.topic === topic && (!when || when(r)))
      .map((r) =>
        makeQuestion({
          key: `${keyPrefix}:${slug(id(r))}`,
          kind,
          topic,
          prompt: prompt(r),
          subPrompt: subPrompt?.(r),
          options: withDistractors(r[field], pool ? pool(r) : rows, field, topic, rng),
          answer: r[field],
          explanation: explanation(r),
        }),
      );
}

/* ───────────────────────── round builder ───────────────────────── */

/**
 * createTopicQuiz({ topicIds, generators: { name: [generatorFn, ...] }, modeKinds, boostKind })
 *
 * - generators: each kind maps to one or more generator functions
 * - modeKinds:  { modeId: [kind, ...] } — "mixed" should list every kind
 * - boostKind:  kind that gets an extra turn in mixed mode (the exam MCQs)
 *
 * Returns { build, buildFromKeys, poolSize, allQuestions }. `build` and
 * `buildFromKeys` are stable functions, safe to pass to useChoiceQuiz.
 */
export function createTopicQuiz({ topicIds, generators, modeKinds, boostKind = "mcq" }) {
  const gen = (kind, topic, rng) =>
    (generators[kind] ?? []).flatMap((g) => g(topic, rng));

  const topicsOf = (topic) => (topic === "all" ? topicIds : [topic]);
  const kindsOf = (mode) => modeKinds[mode] ?? modeKinds.mixed;

  // Counts never depend on randomness, so cache them.
  const sizes = new Map();
  function poolSize(topic, mode) {
    const id = `${topic}|${mode}`;
    if (!sizes.has(id)) {
      let n = 0;
      for (const k of kindsOf(mode))
        for (const t of topicsOf(topic)) n += gen(k, t, Math.random).length;
      sizes.set(id, n);
    }
    return sizes.get(id);
  }

  /** Every question the game can ask (all topics, all kinds). */
  function allQuestions(rng = Math.random) {
    const kinds = Object.keys(generators);
    return topicIds.flatMap((t) => kinds.flatMap((k) => gen(k, t, rng)));
  }

  /**
   * A round of up to `count` questions, rotating through the mode's kinds so
   * each type shows up. Pass `seed` for a repeatable round (daily challenge).
   */
  function build({ topic = "all", mode = "mixed", count = 10, seed } = {}) {
    const rng = seed === undefined ? Math.random : seededRandom(seed);
    const kinds = kindsOf(mode);
    const byKind = Object.fromEntries(
      kinds.map((k) => [k, shuffle(topicsOf(topic).flatMap((t) => gen(k, t, rng)), rng)]),
    );
    const rotation =
      mode === "mixed" && kinds.includes(boostKind) ? [boostKind, ...kinds] : kinds;

    const picked = [];
    while (picked.length < count && kinds.some((k) => byKind[k].length)) {
      for (const k of rotation) {
        if (picked.length >= count) break;
        const q = byKind[k].pop();
        if (q) picked.push(q);
      }
    }
    return shuffle(picked, rng);
  }

  /** A round made of specific questions (by key), e.g. saved mistakes. */
  function buildFromKeys({ keys = [], count = 10 } = {}) {
    const wanted = new Set(keys);
    const found = allQuestions().filter((q) => wanted.has(q.key));
    return shuffle(found).slice(0, count);
  }

  let keySet = null;
  /** Whether a question with this key still exists (saved keys can go stale). */
  const hasKey = (key) => (keySet ??= new Set(allQuestions().map((q) => q.key))).has(key);

  return { build, buildFromKeys, poolSize, allQuestions, hasKey, modeIds: Object.keys(modeKinds) };
}

/** Topic list for a game menu, with "All topics" first. */
export function makeTopicChoices(topics, allTopics) {
  return [
    { id: "all", ...allTopics },
    ...topics.map((t) => ({ id: t.id, emoji: t.emoji, label: t.short, desc: t.period })),
  ];
}
