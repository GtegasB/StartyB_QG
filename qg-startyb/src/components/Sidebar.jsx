import { NavLink } from "react-router-dom";
import { externalNavigation, primaryNavigation } from "../data/navigation";

function SidebarLink({ item }) {
  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `sidebar-link${isActive ? " is-active" : ""}`
      }
    >
      <span className="sidebar-link-copy">
        <strong>{item.label}</strong>
        <small>{item.description}</small>
      </span>
      <span className="sidebar-link-mark" aria-hidden="true">
        {item.label.slice(0, 1)}
      </span>
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">SB</div>
        <div>
          <p>StartyB</p>
          <span>QG V1</span>
        </div>
      </div>

      <div className="sidebar-section-label">Navegacao principal</div>

      <nav className="sidebar-nav" aria-label="Navegacao do QG">
        {primaryNavigation.map((item) => (
          <SidebarLink key={item.path} item={item} />
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-section-label">Ecossistema maior</div>
        <a className="sidebar-external" href={externalNavigation.href}>
          <span>
            <strong>{externalNavigation.label}</strong>
            <small>{externalNavigation.description}</small>
          </span>
          <span className="sidebar-link-mark" aria-hidden="true">
            S
          </span>
        </a>
      </div>
    </aside>
  );
}
