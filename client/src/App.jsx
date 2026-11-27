import { lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ThemeProvider } from "./contexts/ThemeProvider";

import MainLayout from "./components/common/MainLayout";
import Home from "./pages/Home";

// Everything except Home is loaded on demand, so the first visit only downloads
// the shell and the home page (the maps, 3D diagram and question banks come later).
const GameSetup = lazy(() => import("@/pages/GameSetup"));
const Quiz = lazy(() => import("@/pages/Quiz"));
const Result = lazy(() => import("@/pages/Result"));
const Stats = lazy(() => import("@/pages/Stats"));
const Profile = lazy(() => import("@/pages/Profile"));
const Games = lazy(() => import("@/pages/Games"));
const IndiaExplorer = lazy(() => import("@/pages/games/IndiaExplorer"));
const LayersExplorer = lazy(() => import("@/pages/games/LayersExplorer"));
const ContinentsExplorer = lazy(() => import("@/pages/games/ContinentsExplorer"));
const MedievalExplorer = lazy(() => import("@/pages/games/MedievalExplorer"));
const AncientExplorer = lazy(() => import("@/pages/games/AncientExplorer"));
const ModernExplorer = lazy(() => import("@/pages/games/ModernExplorer"));
const PolityExplorer = lazy(() => import("@/pages/games/PolityExplorer"));
const StaticGkExplorer = lazy(() => import("@/pages/games/StaticGkExplorer"));

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />

            <Route path="play/:gameId" element={<GameSetup />} />
            <Route path="play/:gameId/quiz" element={<Quiz />} />
            <Route path="play/:gameId/result" element={<Result />} />

            <Route path="stats" element={<Stats />} />
            <Route path="profile" element={<Profile />} />

            <Route path="games" element={<Games />} />
            <Route path="games/india-explorer" element={<IndiaExplorer />} />
            <Route path="games/earth-layers" element={<LayersExplorer />} />
            <Route path="games/continents-explorer" element={<ContinentsExplorer />} />
            <Route path="games/medieval-history" element={<MedievalExplorer />} />
            <Route path="games/ancient-history" element={<AncientExplorer />} />
            <Route path="games/modern-history" element={<ModernExplorer />} />
            <Route path="games/indian-polity" element={<PolityExplorer />} />
            <Route path="games/static-gk" element={<StaticGkExplorer />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
