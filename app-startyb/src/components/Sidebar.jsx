import { NavLink } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { mainNavigation } from "../data/navigation";

export function Sidebar() {
  const { metrics } = useAppState();

  return (
    <aside className="app-sidebar">
      <div className="brand-lockup app-brand-lockup">
        <span className="brand-mark">SB</span>
        <div className="brand-copy">
          <strong>App StartyB</strong>
          <small>Execucao pratica e operacional</small>
        </div>
      </div>

      <div className="sidebar-label">Navegacao operacional</div>

      <nav className="sidebar-nav" aria-label="Navegacao do app">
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

      <div className="sidebar-status-card">
        <span className="sidebar-label">Base operacional</span>
        <strong>{String(metrics.activeJourneys).padStart(2, "0")} jornadas ativas</strong>
        <small>{String(metrics.criticalItems).padStart(2, "0")} itens exigem atencao imediata</small>
      </div>

      <a className="return-qg" href="https://qg.startyb.com.br">
        <span>
          <strong>Voltar para o QG</strong>
          <small>Retorno para comando e contexto</small>
        </span>
      </a>
    </aside>
  );
}
