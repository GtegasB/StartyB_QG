import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { HomePage } from "./pages/HomePage";
import { JourneysPage } from "./pages/JourneysPage";
import { RecordsPage } from "./pages/RecordsPage";
import { StagesPage } from "./pages/StagesPage";
import { StructuringFlowPage } from "./pages/StructuringFlowPage";
import { TrackingPage } from "./pages/TrackingPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="/jornadas" element={<JourneysPage />} />
        <Route path="/estruturacao" element={<StructuringFlowPage />} />
        <Route path="/etapas" element={<StagesPage />} />
        <Route path="/registros" element={<RecordsPage />} />
        <Route path="/acompanhamento" element={<TrackingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
