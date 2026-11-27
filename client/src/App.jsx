import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ThemeProvider } from "./contexts/ThemeProvider";

import MainLayout from "./components/common/MainLayout";

import Home from "./pages/Home";
import GameSetup from "@/pages/GameSetup";
import Quiz from "@/pages/Quiz";
import Result from "@/pages/Result";
import Stats from "@/pages/Stats";
import Profile from "@/pages/Profile";
import Games from "./pages/Games";
import IndiaExplorer from "./pages/games/IndiaExplorer";
import LayersExplorer from "./pages/games/LayersExplorer";
import ContinentsExplorer from "./pages/games/ContinentsExplorer";
import MedievalExplorer from "./pages/games/MedievalExplorer";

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
            <Route
              path="/games/continents-explorer"
              element={<ContinentsExplorer />}
            />
            <Route
              path="games/medieval-history"
              element={<MedievalExplorer />}
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
