import { useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppState";

export function Topbar({ eyebrow, title, summary }) {
  const navigate = useNavigate();
  const { metrics } = useAppState();

  return (
    <header className="app-topbar">
      <div className="topbar-copy">
        <p>{eyebrow}</p>
        <div>
          <h1>{title}</h1>
          <span>{summary}</span>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-field" aria-label="Busca de jornadas">
          <span>Buscar</span>
          <input type="search" placeholder="Jornadas, etapas, registros..." />
        </label>

        <div className="topbar-signal-card">
          <small>Ambiente</small>
          <strong>{String(metrics.activeJourneys).padStart(2, "0")} jornadas em curso</strong>
          <span>{String(metrics.recordsToday).padStart(2, "0")} registros hoje</span>
        </div>

        <button
          className="primary-action"
          type="button"
          onClick={() => navigate("/estruturacao")}
        >
          Nova estruturacao
        </button>

        <div className="profile-chip">
          <strong>CT</strong>
          <span>Cesar Túlio</span>
        </div>
      </div>
    </header>
  );
}
