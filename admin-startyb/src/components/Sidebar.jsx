import { NavLink } from "react-router-dom";
import { mainNavigation } from "../data/navigation";

export function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="brand-lockup admin-brand-lockup">
        <span className="brand-mark">SB</span>
        <div className="brand-copy">
          <strong>Admin StartyB</strong>
          <small>Controle, configuracao e bastidor</small>
        </div>
      </div>

      <div className="sidebar-label">Backoffice principal</div>

      <nav className="sidebar-nav" aria-label="Navegacao do admin">
        {mainNavigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " is-active" : ""}`
            }
          >
            <span className="sidebar-copy">
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </span>
            <span className="sidebar-badge">{item.label.slice(0, 1)}</span>
          </NavLink>
        ))}
      </nav>

      <a className="return-qg" href="https://qg.startyb.com.br">
        <span>
          <strong>Voltar para o QG</strong>
          <small>Retorno para contexto e comando</small>
        </span>
      </a>
    </aside>
  );
}
