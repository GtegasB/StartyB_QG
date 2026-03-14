import { leanModules } from "../data/qgSeed";

export function LeanModulePage({ moduleKey }) {
  const content = leanModules[moduleKey];

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Camada enxuta do V1</p>
          <h2>{content.title}</h2>
          <p className="hero-summary">{content.description}</p>
        </div>
        <div className="hero-side-note">
          <span>Escopo desta fase</span>
          <strong>Base inicial util, sem inflar o produto</strong>
        </div>
      </section>

      <section className="surface-card">
        <div className="card-head">
          <div>
            <p className="section-kicker">Primeiro estado util</p>
            <h3>Entradas principais do modulo</h3>
          </div>
        </div>
        <ul className="plain-list">
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
