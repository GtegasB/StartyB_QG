import { ventureLanes, ventures, ventureStats } from "../data/qgSeed";

export function VenturesPage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Camada de portfolio</p>
          <h2>Ventures em leitura executiva, com prioridade, estagio e proximo movimento.</h2>
          <p className="hero-summary">
            Esta pagina organiza o portfolio vivo da StartyB para leitura rapida
            de estagio, foco e checkpoint. O objetivo aqui nao e executar o
            detalhe da operacao, mas dar clareza de onde cada frente esta e o
            que pede acompanhamento mais proximo.
          </p>
        </div>
        <div className="hero-side-note">
          <span>Foco do modulo</span>
          <strong>Prioridade, estagio e checkpoint por venture</strong>
        </div>
      </section>

      <section className="metrics-grid metrics-grid-compact">
        {ventureStats.map((card) => (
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
              <p className="section-kicker">Portfolio ativo</p>
              <h3>Leitura consolidada das ventures</h3>
            </div>
          </div>
          <div className="data-grid-table data-grid-table-venture">
            <div className="table-row table-row-head ventures-row">
              <span>Venture</span>
              <span>Estagio</span>
              <span>Prioridade</span>
              <span>Responsavel</span>
              <span>Checkpoint</span>
            </div>
            {ventures.map((venture) => (
              <div className="table-row ventures-row" key={venture.name}>
                <strong>{venture.name}</strong>
                <span>{venture.stage}</span>
                <span>{venture.priority}</span>
                <span>{venture.owner}</span>
                <span>{venture.checkpoint}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Distribuicao por estagio</p>
              <h3>Onde o portfolio esta concentrado agora</h3>
            </div>
          </div>
          <div className="board-grid">
            {ventureLanes.map((lane) => (
              <div className="board-column" key={lane.title}>
                <span className="board-title">{lane.title}</span>
                <div className="board-stack">
                  {lane.items.map((item) => (
                    <div className="board-card" key={item}>
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
