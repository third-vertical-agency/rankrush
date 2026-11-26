export const TOPICS = {
  atmosphere: { id: "atmosphere", title: "Atmosphere", emoji: "🌤️" },
  interior: { id: "interior", title: "Earth's Interior", emoji: "🌋" },
};

export const TOPIC_IDS = Object.keys(TOPICS);

// Layers are listed in the same order as they appear on the diagram
// (atmosphere: space → ground, interior: outside → centre).
// `facts` are clues: they must never contain the layer's own name.
export const LAYERS = [
  // ───────────────────────── ATMOSPHERE ─────────────────────────
  {
    id: "exosphere",
    topic: "atmosphere",
    name: "Exosphere",
    range: "about 600–10,000 km above the surface",
    short: "600–10,000 km",
    color: "#6366f1",
    summary: "The outer edge of the atmosphere, slowly fading into space.",
    temperature: "Hard to define — particles are extremely far apart.",
    facts: [
      "It is the outermost layer of the atmosphere and has no sharp upper edge — it just fades into space.",
      "Its air is so thin that atoms can travel hundreds of kilometres without colliding; hydrogen and helium slowly escape into space from here.",
      "Satellites in low-Earth orbit above about 600 km move through this layer.",
      "Its upper limit is roughly 10,000 km above the surface.",
    ],
  },
  {
    id: "thermosphere",
    topic: "atmosphere",
    name: "Thermosphere",
    range: "about 85–600 km above the surface",
    short: "85–600 km",
    color: "#a855f7",
    summary:
      "A very thin but extremely hot layer with auroras and the space station.",
    temperature:
      "Rises from about −90 °C to 1,500 °C or more, depending on solar activity.",
    facts: [
      "Although it is extremely thin, its temperature can climb above 1,500 °C.",
      "The International Space Station orbits at about 400 km, inside this layer.",
      "Auroras — the northern and southern lights — glow in this layer.",
      "It contains the ionosphere, whose charged particles reflect radio waves.",
      "The Kármán line, the usual 100 km boundary of space, lies at the bottom of this layer.",
    ],
  },
  {
    id: "mesosphere",
    topic: "atmosphere",
    name: "Mesosphere",
    range: "about 50–85 km above the surface",
    short: "50–85 km",
    color: "#8b5cf6",
    summary: "The layer where most meteors burn up.",
    temperature:
      "Falls from about 0 °C to −90 °C — the coldest place in the atmosphere.",
    facts: [
      "It is the coldest layer, falling to about −90 °C near its top.",
      "Most meteors burn up here, producing 'shooting stars'.",
      "Night-shining (noctilucent) clouds form near the top of this layer.",
      "Too high for aircraft and balloons but too low for satellites, it is the least explored layer.",
    ],
  },
  {
    id: "stratosphere",
    topic: "atmosphere",
    name: "Stratosphere",
    range: "about 12–50 km above the surface",
    short: "12–50 km",
    color: "#3b82f6",
    summary:
      "Home of the ozone layer, which shields life from harmful UV rays.",
    temperature:
      "Rises from about −56 °C to about 0 °C because ozone absorbs UV light.",
    facts: [
      "It contains the ozone layer, which absorbs most of the Sun's harmful ultraviolet radiation.",
      "Temperature rises with height here because ozone absorbs UV light.",
      "Its air is calm and stable, with almost no weather or turbulence.",
      "The Antarctic 'ozone hole' forms in this layer.",
    ],
  },
  {
    id: "troposphere",
    topic: "atmosphere",
    name: "Troposphere",
    range: "about 0–12 km above the surface",
    short: "0–12 km",
    color: "#38bdf8",
    summary: "The lowest layer — where we live and where all weather happens.",
    temperature:
      "Falls from about 15 °C at the ground to about −56 °C at the top.",
    facts: [
      "All weather — clouds, rain, storms — happens in this layer.",
      "It holds about 75–80% of the atmosphere's mass and nearly all of its water vapour.",
      "Temperature falls with height here, by roughly 6.5 °C per kilometre.",
      "It is the layer we live in, and it is thicker over the equator (~18 km) than over the poles (~8 km).",
      "Mount Everest's summit (8.8 km) is inside this layer.",
    ],
  },

  // ───────────────────────── EARTH'S INTERIOR ─────────────────────────
  {
    id: "crust",
    topic: "interior",
    name: "Crust",
    range: "about 0–35 km deep (average)",
    short: "0–35 km",
    color: "#8b5e34",
    summary: "The thin, rocky outer skin of Earth that we live on.",
    temperature: "From surface temperature up to a few hundred °C at its base.",
    facts: [
      "It is the thin, rocky outer skin of Earth, only 5–70 km thick.",
      "It is thinnest under the oceans (5–10 km) and thickest under big mountain ranges (up to 70 km).",
      "It makes up only about 1% of Earth's volume.",
      "Its base is marked by the Mohorovičić discontinuity, or 'Moho'.",
    ],
  },
  {
    id: "upper-mantle",
    topic: "interior",
    name: "Upper mantle",
    range: "about 35–660 km deep",
    short: "35–660 km",
    color: "#c2410c",
    summary:
      "Solid rock with a soft, flowing zone that lets tectonic plates move.",
    temperature:
      "From roughly 500–900 °C at the top to about 1,600 °C at 660 km.",
    facts: [
      "It contains the asthenosphere, a soft, slowly flowing zone that lets tectonic plates glide.",
      "Its rigid top joins the crust to form the lithosphere.",
      "Most of the magma that feeds volcanoes begins its journey here.",
      "It stretches from the Moho down to about 660 km.",
    ],
  },
  {
    id: "lower-mantle",
    topic: "interior",
    name: "Lower mantle",
    range: "about 660–2,890 km deep",
    short: "660–2,890 km",
    color: "#b91c1c",
    summary:
      "The biggest layer by volume — hot, dense rock under enormous pressure.",
    temperature: "From about 1,600 °C to about 3,700 °C at its base.",
    facts: [
      "It is the largest layer of Earth by volume — hot, dense, solid rock under huge pressure.",
      "It lies between about 660 and 2,890 km below the surface.",
      "Its rock is solid, yet it creeps like very thick putty over millions of years.",
      "Its base is the Gutenberg discontinuity at about 2,900 km depth.",
    ],
  },
  {
    id: "outer-core",
    topic: "interior",
    name: "Outer core",
    range: "about 2,890–5,150 km deep",
    short: "2,890–5,150 km",
    color: "#f59e0b",
    summary:
      "A liquid ocean of molten iron and nickel that creates Earth's magnetic field.",
    temperature: "About 4,000–5,000 °C.",
    facts: [
      "It is a liquid layer of molten iron and nickel.",
      "Flowing metal here generates Earth's magnetic field.",
      "S-waves (shear waves) from earthquakes cannot pass through it, proving it is liquid.",
      "It is about 2,260 km thick.",
    ],
  },
  {
    id: "inner-core",
    topic: "interior",
    name: "Inner core",
    range: "about 5,150–6,371 km deep",
    short: "5,150–6,371 km",
    color: "#fde047",
    summary: "A solid ball of iron and nickel at the very centre of Earth.",
    temperature: "About 5,200–5,400 °C — roughly as hot as the Sun's surface.",
    facts: [
      "It is a solid ball of iron and nickel, about as hot as the surface of the Sun.",
      "It stays solid despite the extreme heat because of the immense pressure (~3.6 million atmospheres).",
      "Its radius is about 1,220 km — smaller than the Moon.",
      "It is the very centre of Earth.",
    ],
  },
];

export const layersOf = (topic) => LAYERS.filter((l) => l.topic === topic);
export const getLayer = (id) => LAYERS.find((l) => l.id === id);

// `layerId` links a discovery to the layer it is about (optional).
export const DISCOVERIES = [
  // ── atmosphere ──
  {
    id: "teisserenc",
    topic: "atmosphere",
    who: "Léon Teisserenc de Bort",
    year: 1902,
    layerId: "stratosphere",
    prompt:
      "Who discovered the stratosphere in 1902 by sending instrumented balloons high above the clouds?",
    layerPrompt:
      "Which layer did Léon Teisserenc de Bort discover in 1902 with instrumented balloons?",
    detail:
      "His balloons showed that above about 11 km the air stops getting colder — the boundary now called the tropopause — revealing a new layer above.",
  },
  {
    id: "fabry",
    topic: "atmosphere",
    who: "Charles Fabry & Henri Buisson",
    year: 1913,
    layerId: "stratosphere",
    prompt:
      "Who discovered the ozone layer in 1913 by measuring the ultraviolet light in sunlight?",
    layerPrompt:
      "Fabry and Buisson discovered the ozone layer in 1913. Which atmospheric layer contains most of it?",
    detail:
      "These French physicists studied the Sun's ultraviolet spectrum and showed that a thin, high-altitude layer of ozone absorbs it.",
  },
  {
    id: "piccard",
    topic: "atmosphere",
    who: "Auguste Piccard",
    year: 1931,
    layerId: "stratosphere",
    prompt:
      "Who became the first person to fly into the stratosphere, reaching about 15.8 km in a balloon in 1931?",
    layerPrompt:
      "In 1931 Auguste Piccard became the first person to reach which layer in a high-altitude balloon?",
    detail:
      "With Paul Kipfer he rose to 15,781 m in a sealed, pressurised gondola.",
  },
  {
    id: "farman",
    topic: "atmosphere",
    who: "Farman, Gardiner & Shanklin",
    year: 1985,
    layerId: "stratosphere",
    prompt:
      "Which British Antarctic Survey team reported the Antarctic ozone hole in 1985?",
    layerPrompt:
      "The Antarctic ozone hole, reported in 1985, is a thinning of ozone in which layer?",
    detail:
      "Their ground measurements at Halley Station revealed a dramatic spring drop in Antarctic ozone, which led to the 1987 Montreal Protocol.",
  },
  {
    id: "appleton",
    topic: "atmosphere",
    who: "Edward Appleton",
    year: 1924,
    layerId: "thermosphere",
    prompt:
      "Who gave the first experimental proof of the ionosphere in 1924 (and won the 1947 Nobel Prize in Physics)?",
    layerPrompt:
      "Edward Appleton proved the existence of the ionosphere in 1924. Which layer contains most of it?",
    detail:
      "He bounced radio waves off the upper atmosphere and showed that electrically charged layers reflect them. The ionosphere lies mostly in the thermosphere.",
  },

  // ── interior ──
  {
    id: "wiechert",
    topic: "interior",
    who: "Emil Wiechert",
    year: 1896,
    prompt:
      "Who proposed in 1896 that Earth has a dense iron core surrounded by a rocky mantle?",
    detail:
      "Earth's average density is far higher than surface rock, so he suggested a heavy metallic core.",
  },
  {
    id: "oldham",
    topic: "interior",
    who: "Richard Dixon Oldham",
    year: 1906,
    prompt:
      "Who used earthquake waves in 1906 to give the first seismic evidence of Earth's core?",
    detail:
      "He noticed that P-waves arrived later than expected on the far side of Earth — they had been slowed by a distinct central core.",
  },
  {
    id: "mohorovicic",
    topic: "interior",
    who: "Andrija Mohorovičić",
    year: 1909,
    layerId: "crust",
    prompt:
      "Which Croatian seismologist discovered the boundary between the crust and the mantle (the 'Moho') in 1909?",
    layerPrompt:
      "The Mohorovičić discontinuity, found in 1909, marks the base of which layer?",
    detail:
      "Studying a 1909 earthquake near Zagreb, he saw seismic waves suddenly speed up at a certain depth — the boundary between crust and denser mantle.",
  },
  {
    id: "gutenberg",
    topic: "interior",
    who: "Beno Gutenberg",
    year: 1914,
    layerId: "outer-core",
    prompt:
      "Who accurately located the boundary of Earth's core, about 2,900 km down, in 1914?",
    layerPrompt:
      "Beno Gutenberg located the top of which layer, about 2,900 km down, in 1914?",
    detail:
      "He used the 'shadow zone' of seismic P-waves to pin the core–mantle boundary — now called the Gutenberg discontinuity — at about 2,900 km.",
  },
  {
    id: "lehmann",
    topic: "interior",
    who: "Inge Lehmann",
    year: 1936,
    layerId: "inner-core",
    prompt:
      "Which Danish seismologist discovered Earth's solid inner core in 1936?",
    layerPrompt:
      "Which layer did Inge Lehmann discover in 1936 by studying faint seismic waves reflecting inside the core?",
    detail:
      "She noticed weak P-waves that could only be explained by a solid inner core inside the liquid outer core.",
  },
];
