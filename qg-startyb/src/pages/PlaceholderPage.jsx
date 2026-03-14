export function PlaceholderPage({
  title,
  description,
  focus,
  primaryBlock,
  secondaryBlock
}) {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="section-kicker">Modulo em estruturacao</p>
          <h2>{title}</h2>
          <p className="hero-summary">{description}</p>
        </div>
        <div className="hero-side-note">
          <span>Foco imediato</span>
          <strong>{focus}</strong>
        </div>
      </section>

      <section className="grid-two">
        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Primeiro bloco</p>
              <h3>{primaryBlock.title}</h3>
            </div>
          </div>
          <p>{primaryBlock.description}</p>
          <ul className="plain-list">
            {primaryBlock.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="surface-card">
          <div className="card-head">
            <div>
              <p className="section-kicker">Segundo bloco</p>
              <h3>{secondaryBlock.title}</h3>
            </div>
          </div>
          <p>{secondaryBlock.description}</p>
          <ul className="plain-list">
            {secondaryBlock.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
