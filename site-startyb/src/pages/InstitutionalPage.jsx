export function InstitutionalPage({
  kicker,
  title,
  description,
  highlights,
  strategicNote
}) {
  return (
    <div className="page-stack">
      <section className="content-card content-card-hero">
        <div>
          <p className="section-kicker">{kicker}</p>
          <h2>{title}</h2>
          <p className="page-summary">{description}</p>
        </div>
        <div className="note-panel">
          <span>Leitura institucional</span>
          <strong>{strategicNote}</strong>
        </div>
      </section>

      <section className="content-grid">
        {highlights.map((block) => (
          <article key={block.title} className="content-card">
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
