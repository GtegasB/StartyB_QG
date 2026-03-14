export function ControlPage({
  title,
  description,
  primaryTitle,
  primaryDescription,
  primaryItems,
  secondaryTitle,
  secondaryDescription,
  secondaryItems,
  children
}) {
  return (
    <div className="page-stack">
      <section className="hero-card compact-hero">
        <div>
          <p className="section-kicker">Modulo de controle</p>
          <h2>{title}</h2>
          <p className="page-summary">{description}</p>
        </div>
        <div className="note-panel admin-note">
          <span>Leitura de bastidor</span>
          <strong>Controle claro, sem ruído operacional.</strong>
        </div>
      </section>

      {children}

      <section className="content-grid two-columns">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Estrutura base</p>
              <h3>{primaryTitle}</h3>
            </div>
          </div>
          <p>{primaryDescription}</p>
          <ul className="plain-list">
            {primaryItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Expansao controlada</p>
              <h3>{secondaryTitle}</h3>
            </div>
          </div>
          <p>{secondaryDescription}</p>
          <ul className="plain-list">
            {secondaryItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
