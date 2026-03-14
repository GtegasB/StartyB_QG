import { dashboardMetrics, dashboardSignals, dashboardTimeline, ventures } from "../data/qgSeed";

export function DashboardPage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Dashboard executivo</p>
          <h2>Leitura sintetica do ecossistema com foco no que importa agora.</h2>
          <p className="hero-summary">
            Este dashboard consolida sinais de saude, prioridades, marcos e
            tensoes do ecossistema. A ideia aqui e reduzir friccao de leitura e
            aumentar a capacidade de decidir rapido, sem afundar em detalhes que
            pertencem aos ambientes especializados.
          </p>
        </div>
        <div className="hero-side-note">
          <span>Funcao do modulo</span>
          <strong>Painel de comando com ritmo, alerta e continuidade</strong>
        </div>
      </section>

      <section className="metrics-grid">
        {dashboardMetrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <p>{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid-two dashboard-grid">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Sinais executivos</p>
              <h3>O que pede leitura agora</h3>
            </div>
          </div>
          <div className="stack-list">
            {dashboardSignals.map((signal) => (
              <div className="stack-item" key={signal.title}>
                <div>
                  <strong>{signal.title}</strong>
                  <p>{signal.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Pulso do portfolio</p>
              <h3>Ventures em maior evidência</h3>
            </div>
          </div>
          <div className="stack-list">
            {ventures.slice(0, 3).map((venture) => (
              <div className="stack-item" key={venture.name}>
                <div>
                  <strong>{venture.name}</strong>
                  <p>{venture.checkpoint}</p>
                </div>
                <span className="state-pill">{venture.priority}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="surface-card">
        <div className="card-head">
          <div>
            <p className="section-kicker">Linha de continuidade</p>
            <h3>Marcos do ciclo atual e da proxima fase</h3>
          </div>
        </div>
        <div className="timeline-list">
          {dashboardTimeline.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span>{item.week}</span>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
