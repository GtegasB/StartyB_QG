import { Outlet, useLocation } from "react-router-dom";
import { routeMeta } from "../data/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell() {
  const location = useLocation();
  const meta = routeMeta[location.pathname] ?? routeMeta["/"];

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-frame">
        <Topbar eyebrow={meta.eyebrow} title={meta.title} summary={meta.summary} />
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
