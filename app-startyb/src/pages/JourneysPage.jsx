import { Link, useNavigate } from "react-router-dom";
import { ProgressBar } from "../components/ProgressBar";
import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

export function JourneysPage() {
  const navigate = useNavigate();
  const { journeys, selectJourney, structuringForm } = useAppState();

  const selectedJourney =
    journeys.find((item) => item.id === structuringForm.journeyId) ?? journeys[0];

  function openJourney(journeyId, route) {
    selectJourney(journeyId);
    navigate(route);
  }

  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Painel de jornadas</p>
          <h2>Retomar cada frente a partir do que realmente esta em andamento.</h2>
          <p className="page-summary">
            Esta camada organiza as jornadas operacionais da StartyB por status,
            prioridade, marco seguinte e ponto de retomada. O foco aqui e dar
            clareza para acao imediata.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Jornada em foco</span>
          <strong>{selectedJourney?.title}</strong>
          <p>{selectedJourney?.nextMilestone}</p>
          <ProgressBar
            label="Andamento da jornada em foco"
            value={selectedJourney?.progress ?? 0}
          />
        </div>
      </section>

      <section className="journey-board">
        {journeys.map((journey) => (
          <article key={journey.id} className="surface-card journey-board-card">
            <div className="journey-focus-head">
              <div>
                <strong>{journey.title}</strong>
                <p>{journey.context}</p>
              </div>
              <StatusPill tone={journey.status === "Bloqueado" ? "critical" : "default"}>
                {journey.status}
              </StatusPill>
            </div>

            <div className="journey-chip-row">
              <StatusPill tone="muted">Prioridade {journey.priority}</StatusPill>
              <StatusPill tone="muted">Responsavel {journey.owner}</StatusPill>
              <StatusPill tone="muted">Atualizado {journey.updatedAt}</StatusPill>
            </div>

            <div className="focus-meta-grid">
              <div className="focus-meta-item">
                <span>Proximo marco</span>
                <strong>{journey.nextMilestone}</strong>
              </div>
              <div className="focus-meta-item">
                <span>Janela</span>
                <strong>{journey.dueLabel}</strong>
              </div>
              <div className="focus-meta-item">
                <span>Bloqueio</span>
                <strong>{journey.blocker || "Sem bloqueio ativo"}</strong>
              </div>
            </div>

            <ProgressBar label="Progresso" value={journey.progress} />

            <div className="surface-actions">
              <button
                type="button"
                className="primary-action"
                onClick={() => openJourney(journey.id, journey.route)}
              >
                Abrir jornada
              </button>
              <Link className="ghost-button action-link" to="/acompanhamento">
                Ver risco e ritmo
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
