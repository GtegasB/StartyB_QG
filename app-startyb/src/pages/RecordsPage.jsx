import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

export function RecordsPage() {
  const { journeys, records } = useAppState();

  function getJourneyTitle(journeyId) {
    return journeys.find((journey) => journey.id === journeyId)?.title ?? "Sem jornada";
  }

  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Camada de registros</p>
          <h2>Centralizar o que foi salvo, enviado e atualizado pela operacao.</h2>
          <p className="page-summary">
            Os registros formam a trilha minima do app: cada atualizacao fica
            vinculada a uma jornada para preservar continuidade e leitura de
            historico.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Base atual</span>
          <strong>{records.length} registros</strong>
          <p>Rascunhos, conclusoes e alertas da operacao ja ficam materializados aqui.</p>
        </div>
      </section>

      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Historico recente</p>
            <h3>Entradas ligadas as jornadas do app</h3>
          </div>
        </div>

        <div className="records-table">
          <div className="records-table-head">
            <span>Registro</span>
            <span>Jornada</span>
            <span>Status</span>
            <span>Momento</span>
          </div>

          {records.map((record) => (
            <article key={record.id} className="records-row">
              <div>
                <strong>{record.title}</strong>
                <p>{record.note}</p>
              </div>
              <div>
                <strong>{getJourneyTitle(record.journeyId)}</strong>
              </div>
              <div>
                <StatusPill tone={record.status === "Bloqueado" ? "critical" : "muted"}>
                  {record.status}
                </StatusPill>
              </div>
              <div>
                <strong>{record.createdAt}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
