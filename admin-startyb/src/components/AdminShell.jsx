import { Outlet, useLocation } from "react-router-dom";
import { routeMeta } from "../data/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AdminShell() {
  const location = useLocation();
  const meta = routeMeta[location.pathname] ?? routeMeta["/"];

  return (
    <div className="admin-shell">
      <Sidebar />
      <div className="admin-frame">
        <Topbar eyebrow={meta.eyebrow} title={meta.title} summary={meta.summary} />
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
