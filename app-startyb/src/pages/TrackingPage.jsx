import { ProgressBar } from "../components/ProgressBar";
import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

export function TrackingPage() {
  const { journeys } = useAppState();

  const blockedJourneys = journeys.filter((journey) => journey.blocker);
  const attentionJourneys = journeys.filter(
    (journey) => journey.priority === "Alta" || journey.status === "Bloqueado"
  );

  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Camada de acompanhamento</p>
          <h2>Enxergar risco, bloqueio e ritmo sem perder a operacionalidade.</h2>
          <p className="page-summary">
            Esta visao resume o que exige retomada rapida, o que esta travando
            execucao e quais jornadas precisam de ponte clara com o QG.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Itens com atencao</span>
          <strong>{attentionJourneys.length}</strong>
          <p>Frentes com alta prioridade, bloqueio ou dependencia de contexto.</p>
        </div>
      </section>

      <section className="content-grid two-columns">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Bloqueios ativos</p>
              <h3>O que esta pedindo destravamento</h3>
            </div>
            <a className="inline-link" href="https://qg.startyb.com.br">
              Abrir QG
            </a>
          </div>

          <div className="stack-list">
            {blockedJourneys.length > 0 ? (
              blockedJourneys.map((journey) => (
                <div key={journey.id} className="stack-item">
                  <div>
                    <strong>{journey.title}</strong>
                    <p>{journey.blocker}</p>
                  </div>
                  <div className="stack-meta">
                    <StatusPill tone="critical">Bloqueado</StatusPill>
                    <small>{journey.updatedAt}</small>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state-inline">
                <strong>Sem bloqueios ativos</strong>
                <p>A base atual ja mostra a operacao sem travas criticas abertas.</p>
              </div>
            )}
          </div>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Ritmo da execucao</p>
              <h3>Leitura de progresso por jornada</h3>
            </div>
          </div>

          <div className="tracking-stack">
            {journeys.map((journey) => (
              <div key={journey.id} className="tracking-item">
                <div className="journey-focus-head">
                  <div>
                    <strong>{journey.title}</strong>
                    <p>{journey.nextMilestone}</p>
                  </div>
                  <StatusPill tone={journey.priority === "Alta" ? "critical" : "muted"}>
                    {journey.priority}
                  </StatusPill>
                </div>
                <ProgressBar label="Avanco da jornada" value={journey.progress} />
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Radar operacional</p>
            <h3>Frentes que pedem atencao mais proxima</h3>
          </div>
        </div>

        <div className="tracking-grid">
          {attentionJourneys.map((journey) => (
            <article key={journey.id} className="tracking-card">
              <StatusPill tone={journey.status === "Bloqueado" ? "critical" : "default"}>
                {journey.status}
              </StatusPill>
              <strong>{journey.title}</strong>
              <p>{journey.context}</p>
              <div className="tracking-card-meta">
                <span>Responsavel</span>
                <strong>{journey.owner}</strong>
              </div>
              <div className="tracking-card-meta">
                <span>Proximo marco</span>
                <strong>{journey.nextMilestone}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
