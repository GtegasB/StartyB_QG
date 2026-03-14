import { Link } from "react-router-dom";
import { ProgressBar } from "../components/ProgressBar";
import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

export function StructuringFlowPage() {
  const {
    activeStep,
    advanceStructuring,
    journeys,
    records,
    saveDraft,
    selectJourney,
    setActiveStep,
    steps,
    structuringForm,
    updateStructuringField
  } = useAppState();

  const currentStep = steps[activeStep];
  const currentJourney =
    journeys.find((item) => item.id === structuringForm.journeyId) ?? journeys[0];
  const journeyRecords = records.filter(
    (record) => record.journeyId === currentJourney?.id
  );

  function handleFieldChange(event) {
    updateStructuringField(event.target.name, event.target.value);
  }

  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Fluxo principal inicial</p>
          <h2>Iniciar uma estruturacao com continuidade operacional real.</h2>
          <p className="page-summary">
            Este fluxo materializa a jornada base do App V1: abrir uma frente,
            registrar contexto, organizar etapas e manter o acompanhamento vivo
            sem sair do ambiente operacional.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Jornada selecionada</span>
          <strong>{currentJourney?.title ?? "Sem jornada ativa"}</strong>
          <p>{currentStep?.helper}</p>
          <ProgressBar
            label="Progresso da estruturacao"
            value={currentJourney?.progress ?? 0}
          />
        </div>
      </section>

      <section className="content-grid two-columns">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Jornadas base</p>
              <h3>Escolha o que voce quer estruturar</h3>
            </div>
            <Link className="inline-link" to="/jornadas">
              Ver painel completo
            </Link>
          </div>

          <div className="journey-list">
            {journeys.map((journey) => (
              <button
                key={journey.id}
                type="button"
                className={`journey-list-item${
                  journey.id === currentJourney?.id ? " is-selected" : ""
                }`}
                onClick={() => selectJourney(journey.id)}
              >
                <div>
                  <strong>{journey.title}</strong>
                  <p>{journey.nextMilestone}</p>
                </div>
                <div className="journey-list-meta">
                  <StatusPill tone={journey.status === "Bloqueado" ? "critical" : "default"}>
                    {journey.status}
                  </StatusPill>
                  <small>{journey.progress}%</small>
                </div>
              </button>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Etapas</p>
              <h3>Sequencia do fluxo</h3>
            </div>
          </div>

          <div className="step-list">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                className={`step-card${index === activeStep ? " is-active" : ""}`}
                onClick={() => setActiveStep(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{step.title}</strong>
                  <small>{step.helper}</small>
                </div>
              </button>
            ))}
          </div>
        </article>
      </section>

      <section className="content-grid flow-layout">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Registro operacional</p>
              <h3>Formulario inicial da estruturacao</h3>
            </div>
            <StatusPill tone="muted">{currentStep?.title}</StatusPill>
          </div>

          <form className="app-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              <span>Nome da frente</span>
              <input
                name="initiative"
                value={structuringForm.initiative}
                onChange={handleFieldChange}
                placeholder="Ex.: Estruturacao de nova frente"
              />
            </label>

            <label>
              <span>Responsavel inicial</span>
              <input
                name="owner"
                value={structuringForm.owner}
                onChange={handleFieldChange}
                placeholder="Nome da pessoa ou squad"
              />
            </label>

            <label>
              <span>Foco operacional</span>
              <input
                name="economicFocus"
                value={structuringForm.economicFocus ?? ""}
                onChange={handleFieldChange}
                placeholder="Ex.: Estruturacao e validacao operacional"
              />
            </label>

            <label>
              <span>Proximo marco</span>
              <input
                name="nextMilestone"
                value={structuringForm.nextMilestone}
                onChange={handleFieldChange}
                placeholder="Ex.: Definir escopo e checkpoint"
              />
            </label>

            <label>
              <span>Observacao operacional</span>
              <textarea
                name="currentNote"
                value={structuringForm.currentNote}
                onChange={handleFieldChange}
                placeholder="Registrar andamento, bloqueio ou contexto rapido"
                rows="6"
              />
            </label>

            <div className="form-actions">
              <button type="button" className="ghost-button" onClick={saveDraft}>
                Salvar rascunho
              </button>
              <button type="button" className="primary-action" onClick={advanceStructuring}>
                Avancar etapa
              </button>
            </div>
          </form>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Acompanhamento</p>
              <h3>Estado atual da jornada selecionada</h3>
            </div>
          </div>

          <div className="status-grid">
            <div className="status-box">
              <span>Etapa atual</span>
              <strong>{currentStep?.title}</strong>
            </div>
            <div className="status-box">
              <span>Responsavel</span>
              <strong>{currentJourney?.owner ?? "A definir"}</strong>
            </div>
            <div className="status-box">
              <span>Proximo marco</span>
              <strong>{currentJourney?.nextMilestone ?? "Ainda nao registrado"}</strong>
            </div>
          </div>

          <div className="context-block">
            <span>Contexto atual</span>
            <p>{currentJourney?.context}</p>
          </div>

          <div className="surface-actions">
            <Link className="ghost-button action-link" to="/registros">
              Abrir registros da jornada
            </Link>
            <Link className="ghost-button action-link" to="/acompanhamento">
              Ver bloqueios e ritmo
            </Link>
          </div>
        </article>
      </section>

      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Historico operacional</p>
            <h3>Registros vinculados a esta estruturacao</h3>
          </div>
          <Link className="inline-link" to="/registros">
            Ir para Registros
          </Link>
        </div>

        <div className="stack-list">
          {journeyRecords.map((record) => (
            <div key={record.id} className="stack-item record-item">
              <div>
                <strong>{record.title}</strong>
                <p>{record.note}</p>
              </div>
              <div className="stack-meta">
                <StatusPill tone={record.status === "Bloqueado" ? "critical" : "muted"}>
                  {record.status}
                </StatusPill>
                <small>{record.createdAt}</small>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
