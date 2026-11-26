import { DISCOVERIES, TOPIC_IDS, getLayer, layersOf } from "@/data/earthLayers";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const layerOptions = (topic) =>
  layersOf(topic).map((l) => ({ id: l.id, label: l.name }));

const explainLayer = (l) => `${l.name} (${l.range}): ${l.summary}`;

const discoveryText = (d) => `${d.who} (${d.year}): ${d.detail}`;

// Every generator returns a list of ready-to-play questions for one topic.
// Question shape:
// { key, kind, topic, optionType: "layer" | "person" | "tap", prompt, subPrompt?,
//   options[], answerId, answerLabel, highlightId?, revealId?, explanation }
const GENERATORS = {
  // Diagram with one layer highlighted → pick its name.
  image: (topic) =>
    layersOf(topic).map((l) => ({
      key: `image:${l.id}`,
      kind: "image",
      topic,
      optionType: "layer",
      prompt: "Which layer is highlighted on the diagram?",
      options: layerOptions(topic),
      answerId: l.id,
      answerLabel: l.name,
      highlightId: l.id,
      revealId: l.id,
      explanation: explainLayer(l),
    })),

  // Name given → tap the right layer on the diagram.
  tap: (topic) =>
    layersOf(topic).map((l) => ({
      key: `tap:${l.id}`,
      kind: "tap",
      topic,
      optionType: "tap",
      prompt: `Tap the ${l.name} on the diagram.`,
      options: [],
      answerId: l.id,
      answerLabel: l.name,
      revealId: l.id,
      explanation: explainLayer(l),
    })),

  // A fact → which layer?
  clue: (topic) =>
    layersOf(topic).flatMap((l) =>
      l.facts.map((fact, i) => ({
        key: `clue:${l.id}:${i}`,
        kind: "clue",
        topic,
        optionType: "layer",
        prompt: fact,
        subPrompt: "Which layer is this describing?",
        options: layerOptions(topic),
        answerId: l.id,
        answerLabel: l.name,
        revealId: l.id,
        explanation: explainLayer(l),
      })),
    ),

  // Altitude / depth range → which layer?
  range: (topic) =>
    layersOf(topic).map((l) => ({
      key: `range:${l.id}`,
      kind: "range",
      topic,
      optionType: "layer",
      prompt: `Which layer lies ${l.range}?`,
      options: layerOptions(topic),
      answerId: l.id,
      answerLabel: l.name,
      revealId: l.id,
      explanation: explainLayer(l),
    })),

  // Who discovered it? / which layer did they discover?
  discovery: (topic) =>
    DISCOVERIES.filter((d) => d.topic === topic).flatMap((d) => {
      const pool = DISCOVERIES.filter((x) => x.topic === topic);
      const others = shuffle(pool.filter((x) => x.id !== d.id)).slice(0, 3);

      const who = {
        key: `who:${d.id}`,
        kind: "discovery",
        topic,
        optionType: "person",
        prompt: d.prompt,
        subPrompt: "Who is it?",
        options: shuffle([d, ...others]).map((x) => ({
          id: x.id,
          label: x.who,
        })),
        answerId: d.id,
        answerLabel: d.who,
        revealId: d.layerId ?? null,
        explanation: discoveryText(d),
      };

      if (!d.layerId) return [who];

      return [
        who,
        {
          key: `which:${d.id}`,
          kind: "discovery",
          topic,
          optionType: "layer",
          prompt: d.layerPrompt,
          options: layerOptions(topic),
          answerId: d.layerId,
          answerLabel: getLayer(d.layerId).name,
          revealId: d.layerId,
          explanation: discoveryText(d),
        },
      ];
    }),
};

const MODE_KINDS = {
  mixed: ["image", "tap", "clue", "range", "discovery"],
  image: ["image", "tap"],
  facts: ["clue", "range"],
  discovery: ["discovery"],
};

export function buildQuestions({
  topic = "atmosphere",
  mode = "mixed",
  count = 10,
}) {
  const topics = topic === "both" ? TOPIC_IDS : [topic];
  const kinds = MODE_KINDS[mode] ?? MODE_KINDS.mixed;

  const byKind = Object.fromEntries(
    kinds.map((k) => [k, shuffle(topics.flatMap((t) => GENERATORS[k](t)))]),
  );

  // Round-robin over the question types so a round feels varied.
  const picked = [];
  while (picked.length < count && kinds.some((k) => byKind[k].length)) {
    for (const k of kinds) {
      if (picked.length >= count) break;
      const q = byKind[k].pop();
      if (q) picked.push(q);
    }
  }

  return shuffle(picked);
}
