import { ProgressBar } from "../components/ProgressBar";
import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

export function StagesPage() {
  const { journeys, steps } = useAppState();

  const stageSummary = steps.map((step, index) => {
    const relatedJourneys = journeys.filter((journey) => journey.currentStepIndex === index);
    const completedJourneys = journeys.filter((journey) => journey.currentStepIndex > index);

    return {
      ...step,
      activeCount: relatedJourneys.length,
      completedCount: completedJourneys.length,
      journeys: relatedJourneys
    };
  });

  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Camada de progresso</p>
          <h2>Entender em qual fase cada jornada esta e o que vem depois.</h2>
          <p className="page-summary">
            A leitura por etapas organiza o trabalho operacional em uma matriz
            simples: fase atual, frentes nela posicionadas e capacidade de
            concluicao ja acumulada.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Etapas mapeadas</span>
          <strong>{steps.length}</strong>
          <p>Base inicial do fluxo operacional pronta para ganhar novas fases.</p>
        </div>
      </section>

      <section className="stage-matrix">
        {stageSummary.map((stage, index) => (
          <article key={stage.id} className="surface-card stage-matrix-card">
            <div className="section-header">
              <div>
                <p className="section-kicker">Etapa {String(index + 1).padStart(2, "0")}</p>
                <h3>{stage.title}</h3>
              </div>
              <StatusPill tone={stage.activeCount > 0 ? "default" : "muted"}>
                {stage.activeCount} ativa(s)
              </StatusPill>
            </div>

            <p className="card-summary">{stage.helper}</p>

            <div className="focus-meta-grid">
              <div className="focus-meta-item">
                <span>Jornadas na etapa</span>
                <strong>{stage.activeCount}</strong>
              </div>
              <div className="focus-meta-item">
                <span>Jornadas que ja passaram</span>
                <strong>{stage.completedCount}</strong>
              </div>
              <div className="focus-meta-item">
                <span>Peso no fluxo</span>
                <strong>{Math.round(((index + 1) / steps.length) * 100)}%</strong>
              </div>
            </div>

            <ProgressBar
              label="Cobertura da etapa dentro do fluxo"
              value={Math.round(((index + 1) / steps.length) * 100)}
            />

            <div className="mini-list">
              {stage.journeys.length > 0 ? (
                stage.journeys.map((journey) => (
                  <div key={journey.id} className="mini-list-item">
                    <strong>{journey.title}</strong>
                    <span>{journey.nextMilestone}</span>
                  </div>
                ))
              ) : (
                <div className="mini-list-item empty">
                  <strong>Nenhuma jornada nesta etapa</strong>
                  <span>O fluxo segue pronto para receber novas frentes.</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
