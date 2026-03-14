const sections = [
  {
    title: "Arquitetura",
    detail: "Espaco para domínios, governanca, roadmap e regras estruturais do ecossistema."
  },
  {
    title: "Produtos",
    detail: "Documentacao dedicada a QG, institucional, app, admin, go, docs e status."
  },
  {
    title: "Playbooks",
    detail: "Guias operacionais, onboarding, checklists e contratos de trabalho entre agentes."
  }
];

export default function App() {
  return (
    <div className="docs-shell">
      <aside className="docs-sidebar">
        <div>
          <p className="section-kicker">Docs StartyB</p>
          <h1>Base inicial de documentacao do ecossistema.</h1>
        </div>
        <nav>
          <a href="#arquitetura">Arquitetura</a>
          <a href="#produtos">Produtos</a>
          <a href="#playbooks">Playbooks</a>
        </nav>
      </aside>
      <main className="docs-main">
        <section className="docs-hero">
          <p className="section-kicker">Home simples da documentacao</p>
          <h2>Um ponto inicial para navegar conhecimento, contratos e referencias do ecossistema StartyB.</h2>
          <p>
            Esta base organiza a futura documentacao por arquitetura, produtos e operacao.
            O objetivo aqui e clareza, rastreabilidade e continuidade para times e agentes.
          </p>
        </section>
        <section className="docs-grid">
          {sections.map((section) => (
            <article key={section.title} id={section.title.toLowerCase()} className="docs-card">
              <p className="section-kicker">Area futura</p>
              <h3>{section.title}</h3>
              <p>{section.detail}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
