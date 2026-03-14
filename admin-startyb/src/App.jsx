import { Navigate, Route, Routes } from "react-router-dom";
import { AdminShell } from "./components/AdminShell";
import { HomePage } from "./pages/HomePage";
import { MasterDataPage } from "./pages/MasterDataPage";
import { PermissionsPage } from "./pages/PermissionsPage";
import { RolesPage } from "./pages/RolesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UsersPage } from "./pages/UsersPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AdminShell />}>
        <Route index element={<HomePage />} />
        <Route path="/usuarios" element={<UsersPage />} />
        <Route path="/perfis" element={<RolesPage />} />
        <Route path="/permissoes" element={<PermissionsPage />} />
        <Route path="/cadastros" element={<MasterDataPage />} />
        <Route path="/configuracoes" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
