import {
  CONTINENTS,
  LANDMARKS,
  getContinent,
  getLandmark,
} from "@/data/continents";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Alphabetical, so the order of the buttons never hints at size or population.
const continentOptions = () =>
  [...CONTINENTS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((c) => ({ id: c.id, label: c.name }));

const explainContinent = (c) =>
  `${c.name}: ${c.area}, ${c.countries ? `${c.countries} countries` : "no countries"}. ${c.summary}`;

const ORDINAL = ["", "", "2nd", "3rd", "4th", "5th", "6th", "7th"];

function continentQuestion(c, extra) {
  return {
    optionType: "continent",
    options: continentOptions(),
    answerId: c.id,
    answerLabel: c.name,
    revealId: c.id,
    explanation: explainContinent(c),
    ...extra,
  };
}

// Question shape:
// { key, kind, optionType: "continent" | "landmark" | "tap", prompt, subPrompt?,
//   options[], answerId, answerLabel, highlightId?, revealId?, explanation }
const GENERATORS = {
  // Map with one continent highlighted → pick its name.
  image: () =>
    CONTINENTS.map((c) =>
      continentQuestion(c, {
        key: `image:${c.id}`,
        kind: "image",
        prompt: "Which continent is highlighted on the map?",
        highlightId: c.id,
      }),
    ),

  // Name given → tap it on the map.
  tap: () =>
    CONTINENTS.map((c) => ({
      key: `tap:${c.id}`,
      kind: "tap",
      optionType: "tap",
      prompt: `Tap ${c.name} on the map.`,
      options: [],
      answerId: c.id,
      answerLabel: c.name,
      revealId: c.id,
      explanation: explainContinent(c),
    })),

  // A fact → which continent?
  clue: () =>
    CONTINENTS.flatMap((c) =>
      c.facts.map((fact, i) =>
        continentQuestion(c, {
          key: `clue:${c.id}:${i}`,
          kind: "clue",
          prompt: fact,
          subPrompt: "Which continent is this?",
        }),
      ),
    ),

  // Size, population and country-count rankings.
  rank: () => [
    ...CONTINENTS.map((c) =>
      continentQuestion(c, {
        key: `area:${c.id}`,
        kind: "rank",
        prompt:
          c.areaRank === 7
            ? "Which is the smallest continent by area?"
            : `Which is the ${ORDINAL[c.areaRank] ? `${ORDINAL[c.areaRank]} ` : ""}largest continent by area?`,
      }),
    ),
    ...CONTINENTS.filter((c) => c.popRank <= 6).map((c) =>
      continentQuestion(c, {
        key: `pop:${c.id}`,
        kind: "rank",
        prompt: `Which is the ${ORDINAL[c.popRank] ? `${ORDINAL[c.popRank]} ` : ""}most populous continent?`,
      }),
    ),
    ...["africa", "north-america", "south-america"].map((id) => {
      const c = getContinent(id);
      return continentQuestion(c, {
        key: `countries:${c.id}`,
        kind: "rank",
        prompt: `Which continent has ${c.countries} countries?`,
      });
    }),
  ],

  // Landmark → which continent?
  landmark: () =>
    LANDMARKS.map((l) => {
      const c = getContinent(l.continent);
      const verb =
        l.type === "river" ? "flows through" : `${l.verb ?? "is"} in`;
      return continentQuestion(c, {
        key: `landmark:${l.id}`,
        kind: "landmark",
        prompt: `${l.display} ${verb} which continent?`,
        explanation: `${l.name} — ${c.name}. ${l.note}`,
      });
    }),

  // Continent → its highest peak / longest river.
  record: () =>
    CONTINENTS.flatMap((c) => {
      const scope = c.scope ?? c.name;
      const out = [];

      for (const [field, type, ask] of [
        ["peakId", "peak", `What is the highest peak of ${scope}?`],
        ["riverId", "river", `What is the longest river of ${scope}?`],
      ]) {
        if (!c[field]) continue;
        const answer = getLandmark(c[field]);
        const others = shuffle(
          CONTINENTS.filter((x) => x.id !== c.id && x[field]).map((x) =>
            getLandmark(x[field]),
          ),
        ).slice(0, 3);

        out.push({
          key: `record:${type}:${c.id}`,
          kind: "record",
          optionType: "landmark",
          prompt: ask,
          options: shuffle([answer, ...others]).map((l) => ({
            id: l.id,
            label: l.name,
          })),
          answerId: answer.id,
          answerLabel: answer.name,
          revealId: c.id,
          explanation: `${answer.name}: ${answer.note}`,
        });
      }
      return out;
    }),
};

const MODE_KINDS = {
  mixed: ["image", "tap", "clue", "rank", "landmark", "record"],
  map: ["image", "tap"],
  facts: ["clue", "rank"],
  landmarks: ["landmark", "record"],
};

export function buildContinentQuestions({ mode = "mixed", count = 10 }) {
  const kinds = MODE_KINDS[mode] ?? MODE_KINDS.mixed;
  const byKind = Object.fromEntries(
    kinds.map((k) => [k, shuffle(GENERATORS[k]())]),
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
