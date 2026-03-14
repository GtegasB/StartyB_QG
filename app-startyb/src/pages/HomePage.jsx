import { Link } from "react-router-dom";
import { MetricCard } from "../components/MetricCard";
import { ProgressBar } from "../components/ProgressBar";
import { StatusPill } from "../components/StatusPill";
import { useAppState } from "../context/AppState";

const quickActions = [
  {
    label: "Iniciar estruturacao",
    path: "/estruturacao",
    description: "Abrir o fluxo principal e registrar a base da jornada."
  },
  {
    label: "Ver jornadas",
    path: "/jornadas",
    description: "Retomar frentes ativas e decidir o proximo movimento."
  },
  {
    label: "Registrar andamento",
    path: "/registros",
    description: "Ler rascunhos, atualizacoes e envios recentes."
  },
  {
    label: "Abrir acompanhamento",
    path: "/acompanhamento",
    description: "Atacar bloqueios e ritmos que exigem atencao."
  }
];

export function HomePage() {
  const { dashboard, metrics, steps, activeStep } = useAppState();

  const stageCards = steps.map((step, index) => {
    let status = "Nao iniciado";
    let tone = "idle";

    if (index < activeStep) {
      status = "Concluido";
      tone = "done";
    } else if (index === activeStep) {
      status = "Em andamento";
      tone = "active";
    }

    return {
      id: step.id,
      title: step.title,
      status,
      tone
    };
  });

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="section-kicker">Camada operacional do ecossistema</p>
          <h2>Executar, registrar e acompanhar jornadas com clareza pratica.</h2>
          <p className="page-summary">
            O App StartyB nasce como ambiente de uso real para tocar frentes,
            atualizar etapas e manter continuidade operacional sem virar QG,
            institucional ou retaguarda administrativa.
          </p>
        </div>

        <div className="note-panel accent-note">
          <span>Conexao com o ecossistema</span>
          <strong>O QG orienta. O App operacionaliza.</strong>
          <p>
            Quando uma jornada exigir contexto mais amplo, decisao executiva ou
            articulacao do ecossistema, a ponte com o QG ja fica visivel.
          </p>
          <a className="inline-link" href="https://qg.startyb.com.br">
            Abrir qg.startyb.com.br
          </a>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard
          label="Jornadas ativas"
          value={String(metrics.activeJourneys).padStart(2, "0")}
          detail="Fluxos em execucao ou aguardando fechamento operacional."
        />
        <MetricCard
          label="Etapas concluidas"
          value={String(metrics.completedStages).padStart(2, "0")}
          detail="Registros concluídos ja materializados no fluxo atual."
        />
        <MetricCard
          label="Itens criticos"
          value={String(metrics.criticalItems).padStart(2, "0")}
          detail="Jornadas com alta prioridade ou status de bloqueio."
        />
        <MetricCard
          label="Registros hoje"
          value={String(metrics.recordsToday).padStart(2, "0")}
          detail="Movimentos recentes ja capturados dentro do app."
        />
      </section>

      <section className="content-grid dashboard-grid">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Resumo do ambiente</p>
              <h3>O que esta puxando a operacao agora</h3>
            </div>
            <StatusPill tone="critical">
              {dashboard.currentJourney?.priority ?? "Sem prioridade"}
            </StatusPill>
          </div>

          <div className="journey-focus-card">
            <div className="journey-focus-head">
              <div>
                <strong>{dashboard.currentJourney?.title}</strong>
                <p>{dashboard.currentJourney?.context}</p>
              </div>
              <StatusPill tone="default">
                {dashboard.currentJourney?.status ?? "Sem status"}
              </StatusPill>
            </div>

            <div className="focus-meta-grid">
              <div className="focus-meta-item">
                <span>Responsavel</span>
                <strong>{dashboard.currentJourney?.owner ?? "A definir"}</strong>
              </div>
              <div className="focus-meta-item">
                <span>Proximo marco</span>
                <strong>
                  {dashboard.currentJourney?.nextMilestone ?? "Ainda nao definido"}
                </strong>
              </div>
              <div className="focus-meta-item">
                <span>Janela</span>
                <strong>{dashboard.currentJourney?.dueLabel ?? "Sem prazo"}</strong>
              </div>
            </div>

            <ProgressBar
              label="Progresso geral da jornada principal"
              value={dashboard.currentJourney?.progress ?? 0}
            />

            <div className="surface-actions">
              <Link className="primary-action action-link" to="/estruturacao">
                Continuar estruturacao
              </Link>
              <Link className="ghost-button action-link" to="/jornadas">
                Abrir painel de jornadas
              </Link>
            </div>
          </div>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Acoes principais</p>
              <h3>Atalhos para a rotina pratica</h3>
            </div>
          </div>
          <div className="action-grid">
            {quickActions.map((action) => (
              <Link key={action.label} className="action-card" to={action.path}>
                <strong>{action.label}</strong>
                <p>{action.description}</p>
                <span>Entrar</span>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section className="content-grid two-columns">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Itens em andamento</p>
              <h3>Leitura rapida das frentes abertas</h3>
            </div>
            <Link className="inline-link" to="/acompanhamento">
              Abrir acompanhamento
            </Link>
          </div>

          <div className="stack-list">
            {dashboard.activeItems.map((item) => (
              <div key={item.id} className="stack-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.nextMilestone}</p>
                </div>
                <div className="stack-meta">
                  <StatusPill tone={item.status === "Bloqueado" ? "critical" : "default"}>
                    {item.status}
                  </StatusPill>
                  <small>{item.updatedAt}</small>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Registros recentes</p>
              <h3>Ultimos movimentos da operacao</h3>
            </div>
            <Link className="inline-link" to="/registros">
              Ver todos os registros
            </Link>
          </div>

          <div className="stack-list">
            {dashboard.recentRecords.map((record) => (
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
        </article>
      </section>

      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Fluxo principal inicial</p>
            <h3>Primeiras etapas da estruturacao</h3>
          </div>
          <Link className="inline-link" to="/estruturacao">
            Abrir fluxo completo
          </Link>
        </div>

        <div className="stage-grid">
          {stageCards.map((stage) => (
            <article key={stage.id} className={`stage-card tone-${stage.tone}`}>
              <span>{stage.title}</span>
              <strong>{stage.status}</strong>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
