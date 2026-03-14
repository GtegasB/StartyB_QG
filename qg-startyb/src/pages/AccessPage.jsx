import { accessGroups } from "../data/qgSeed";

export function AccessPage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Hub de distribuicao</p>
          <h2>Acessos governados para todo o ecossistema StartyB a partir do QG.</h2>
          <p className="hero-summary">
            Esta pagina e a camada oficial de distribuicao para App, Admin,
            Docs, API, Status, Go e institucional. Aqui o QG se afirma como hub
            do ecossistema, organizando caminhos sem misturar papeis entre os
            ambientes.
          </p>
        </div>
        <div className="hero-side-note">
          <span>Regra central</span>
          <strong>Toda navegacao importante deve passar ou voltar pelo QG</strong>
        </div>
      </section>

      <section className="access-grid">
        {accessGroups.map((group) => (
          <article className="surface-card" key={group.title}>
            <div className="card-head">
              <div>
                <p className="section-kicker">Grupo de acesso</p>
                <h3>{group.title}</h3>
              </div>
            </div>
            <div className="quick-links-grid access-links-grid">
              {group.items.map((item) => (
                <a className="quick-link-card" href={item.href} key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.note}</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
