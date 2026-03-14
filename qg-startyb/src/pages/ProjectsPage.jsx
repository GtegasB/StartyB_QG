import { blockers, projectStats, projects } from "../data/qgSeed";

export function ProjectsPage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Camada de execucao</p>
          <h2>Projetos em andamento com visao clara de dono, risco e proximo marco.</h2>
          <p className="hero-summary">
            Esta tela concentra os projetos ativos que sustentam o ecossistema.
            O foco e enxergar ritmo, checkpoint, bloqueio e o que exige decisao
            executiva sem transformar o QG em ferramenta de execucao detalhada.
          </p>
        </div>
        <div className="hero-side-note">
          <span>Foco do modulo</span>
          <strong>Ritmo de entrega, risco e destravamento</strong>
        </div>
      </section>

      <section className="metrics-grid metrics-grid-compact">
        {projectStats.map((card) => (
          <article className="metric-card" key={card.label}>
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <p>{card.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid-two projects-grid">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Execucao consolidada</p>
              <h3>Projetos que pedem leitura do QG</h3>
            </div>
          </div>
          <div className="data-grid-table">
            <div className="table-row table-row-head projects-row">
              <span>Projeto</span>
              <span>Responsavel</span>
              <span>Status</span>
              <span>Risco</span>
              <span>Checkpoint</span>
            </div>
            {projects.map((project) => (
              <div className="table-row projects-row" key={project.name}>
                <strong>{project.name}</strong>
                <span>{project.owner}</span>
                <span>{project.status}</span>
                <span>{project.risk}</span>
                <span>{project.checkpoint}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Bloqueios e tensoes</p>
              <h3>O que esta segurando o ritmo agora</h3>
            </div>
          </div>
          <div className="stack-list">
            {blockers.map((blocker) => (
              <div className="alert-card" key={blocker.title}>
                <div>
                  <span className="alert-level">Atencao executiva</span>
                  <strong>{blocker.title}</strong>
                </div>
                <p>{blocker.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
