import { Link } from "react-router-dom";

const executiveCards = [
  {
    label: "Ventures ativas",
    value: "06",
    detail: "2 em aceleracao, 3 em estruturacao e 1 em decisao de capital."
  },
  {
    label: "Projetos criticos",
    value: "04",
    detail: "Foco em entrega, destravamento tecnico e sequencia de marcos."
  },
  {
    label: "Alertas estrategicos",
    value: "03",
    detail: "Dependencias de equipe, alinhamento de prioridade e risco de prazo."
  },
  {
    label: "Sprint ativa",
    value: "72%",
    detail: "Ritmo da semana com boa tracao, mas pedindo decisao em 2 frentes."
  }
];

const ventures = [
  {
    name: "StartyB Core",
    stage: "Operacao ativa",
    note: "Padronizacao do ecossistema e consolidacao do QG como entrada principal."
  },
  {
    name: "Studio de Ventures",
    stage: "Estruturacao",
    note: "Definicao de playbook, pipeline e mecanismos de acompanhamento."
  },
  {
    name: "Capital Layer",
    stage: "Decisao",
    note: "Mapeamento de leitura financeira inicial para futuras rodadas e governanca."
  }
];

const projects = [
  {
    name: "QG V1",
    owner: "Produto + Front-end",
    status: "Em construcao",
    checkpoint: "Shell e Home inicial"
  },
  {
    name: "Arquitetura StartyB",
    owner: "Governanca digital",
    status: "Consolidada",
    checkpoint: "Base pronta para continuidade"
  },
  {
    name: "Biblioteca de prompts",
    owner: "Operacao de agentes",
    status: "Pronta para uso",
    checkpoint: "Prompts V1 estruturados"
  }
];

const alerts = [
  {
    title: "Definir destino oficial do SagB",
    level: "Atencao",
    detail: "O item Voltar para SagB ja existe no shell, mas ainda precisa da URL oficial."
  },
  {
    title: "Conectar dados reais por API",
    level: "Prioridade",
    detail: "A Home ja esta pronta visualmente, mas ainda opera com dados-base de demonstracao."
  },
  {
    title: "Refinar modulo de Acessos",
    level: "Em fila",
    detail: "Proxima etapa deve consolidar rotas externas do ecossistema dentro do QG."
  }
];

const quickLinks = [
  { label: "App StartyB", hint: "Camada operacional", path: "/acessos" },
  { label: "Admin StartyB", hint: "Backoffice e governanca", path: "/acessos" },
  { label: "Docs", hint: "Base oficial e playbooks", path: "/documentos" },
  { label: "Dashboard", hint: "Leitura executiva", path: "/dashboard" }
];

const milestones = [
  {
    week: "Semana atual",
    title: "Fechar shell do QG",
    detail: "Sidebar, topbar e Home inicial entregues com identidade visual oficial."
  },
  {
    week: "Proxima entrega",
    title: "Conectar modulos nucleares",
    detail: "Ventures, Projetos, Acessos e Dashboard passam de placeholder para leitura guiada."
  },
  {
    week: "Fase seguinte",
    title: "Integracao com servicos",
    detail: "Consumir dados reais e consolidar navegacao do ecossistema a partir do QG."
  }
];

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="section-kicker">Central de comando da StartyB</p>
          <h2>
            O QG concentra leitura executiva, organiza a operacao e distribui o
            acesso ao restante do ecossistema.
          </h2>
          <p className="hero-summary">
            Esta base V1 foi desenhada para dar clareza, ritmo e governanca ao
            ecossistema StartyB. O foco agora e entregar leitura estrategica,
            status das frentes e entradas confiaveis para App, Admin e demais
            ambientes.
          </p>
        </div>

        <div className="hero-side-note">
          <span>Resumo do QG</span>
          <strong>Hub oficial do ecossistema StartyB</strong>
          <p>
            Cesar Tulio lidera a StartyB como CEO, enquanto o QG organiza a
            camada de comando e continuidade da operacao.
          </p>
        </div>
      </section>

      <section className="metrics-grid">
        {executiveCards.map((card) => (
          <article className="metric-card" key={card.label}>
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <p>{card.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid-two">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Ventures em andamento</p>
              <h3>Frentes prioritarias da StartyB</h3>
            </div>
            <Link className="inline-link" to="/ventures">
              Abrir modulo
            </Link>
          </div>

          <div className="stack-list">
            {ventures.map((venture) => (
              <div className="stack-item" key={venture.name}>
                <div>
                  <strong>{venture.name}</strong>
                  <p>{venture.note}</p>
                </div>
                <span className="state-pill">{venture.stage}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Projetos em execucao</p>
              <h3>Leitura de ritmo e checkpoint</h3>
            </div>
            <Link className="inline-link" to="/projetos">
              Abrir modulo
            </Link>
          </div>

          <div className="table-list">
            {projects.map((project) => (
              <div className="table-row" key={project.name}>
                <strong>{project.name}</strong>
                <span>{project.owner}</span>
                <span>{project.status}</span>
                <span>{project.checkpoint}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid-two">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Alertas estrategicos</p>
              <h3>O que pede acao imediata</h3>
            </div>
          </div>

          <div className="stack-list">
            {alerts.map((alert) => (
              <div className="alert-card" key={alert.title}>
                <div>
                  <span className="alert-level">{alert.level}</span>
                  <strong>{alert.title}</strong>
                </div>
                <p>{alert.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Atalhos rapidos</p>
              <h3>Entradas importantes do ecossistema</h3>
            </div>
            <Link className="inline-link" to="/acessos">
              Ver acessos
            </Link>
          </div>

          <div className="quick-links-grid">
            {quickLinks.map((link) => (
              <Link className="quick-link-card" key={link.label} to={link.path}>
                <strong>{link.label}</strong>
                <span>{link.hint}</span>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <section className="grid-two">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Status geral</p>
              <h3>Leitura executiva da semana</h3>
            </div>
          </div>

          <div className="status-panel">
            <div>
              <span>Comando</span>
              <strong>Clareza alta</strong>
            </div>
            <div>
              <span>Operacao</span>
              <strong>Ritmo consistente</strong>
            </div>
            <div>
              <span>Governanca</span>
              <strong>Base consolidada</strong>
            </div>
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Proximos marcos</p>
              <h3>Sequencia de continuidade</h3>
            </div>
          </div>

          <div className="timeline-list">
            {milestones.map((item) => (
              <div className="timeline-item" key={item.title}>
                <span>{item.week}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
