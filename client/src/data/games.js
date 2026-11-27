export const games = [
  {
    id: "alpha-number",
    type: "quiz",
    title: "Alphabet Numbers",
    description: "A = 1, Z = 26. Both directions.",
    category: "MATHS",
    difficulty: "Easy",
    icon: "🔤",
    gradient: "from-violet-500 to-indigo-600",
    status: "Available",
  },
  {
    id: "squares-cubes",
    type: "quiz",
    title: "Squares & Cubes",
    description: "Instant recall of squares and cubes.",
    category: "MATHS",
    difficulty: "Medium",
    icon: "🧮",
    gradient: "from-amber-500 to-orange-600",
    status: "Available",
  },
  {
    id: "india-explorer",
    type: "explorer",
    title: "India Explorer",
    description: "Identify all 28 states and 8 Union Territories.",
    category: "GEOGRAPHY",
    difficulty: "Easy",
    icon: "🗺️",
    gradient: "from-cyan-500 to-blue-600",
    status: "Available",
  },
  {
    id: "earth-layers",
    type: "explorer",
    title: "Earth Layers Explorer",
    description: "Atmosphere, Earth's interior, and who discovered them.",
    category: "SCIENCE",
    difficulty: "Medium",
    icon: "🌍",
    gradient: "from-emerald-500 to-teal-600",
    status: "Available",
  },
  {
    id: "continents-explorer",
    type: "explorer",
    title: "Continents Explorer",
    description: "7 continents — map, rankings, peaks, rivers and deserts.",
    category: "GEOGRAPHY",
    difficulty: "Easy",
    icon: "🧭",
    gradient: "from-sky-500 to-indigo-600",
    status: "Available",
  },
  {
    id: "world-explorer",
    type: "explorer",
    title: "World Explorer",
    description: "Countries, capitals and locations around the world.",
    category: "GEOGRAPHY",
    difficulty: "Hard",
    icon: "🌐",
    gradient: "from-slate-500 to-slate-700",
    status: "Coming Soon",
  },
];

export const getGamePath = (game) =>
  game.type === "quiz" ? `/play/${game.id}` : `/games/${game.id}`;

export const availableGames = games.filter((g) => g.status === "Available");
export const upcomingGames = games.filter((g) => g.status !== "Available");
export const quizGames = games.filter((g) => g.type === "quiz");
