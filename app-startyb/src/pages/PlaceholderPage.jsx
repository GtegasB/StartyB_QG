export function PlaceholderPage({
  title,
  description,
  highlights,
  nextAction
}) {
  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Modulo operacional</p>
          <h2>{title}</h2>
          <p className="page-summary">{description}</p>
        </div>
        <div className="note-panel">
          <span>Proxima acao</span>
          <strong>{nextAction}</strong>
        </div>
      </section>

      <section className="content-grid two-columns">
        {highlights.map((block) => (
          <article key={block.title} className="surface-card">
            <p className="section-kicker">Bloco base</p>
            <h3>{block.title}</h3>
            <p>{block.description}</p>
            <ul className="plain-list">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}
