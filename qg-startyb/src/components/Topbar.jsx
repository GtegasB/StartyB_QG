export function Topbar({ eyebrow, title, summary }) {
  return (
    <header className="topbar">
      <div className="topbar-copy">
        <p>{eyebrow}</p>
        <div>
          <h1>{title}</h1>
          <span>{summary}</span>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-field" aria-label="Busca do QG">
          <span>Buscar</span>
          <input type="search" placeholder="Ventures, projetos, decisoes..." />
        </label>

        <button className="primary-action" type="button">
          Registrar checkpoint
        </button>

        <div className="profile-chip" role="button" tabIndex={0}>
          <strong>CT</strong>
          <span>Cesar Tulio</span>
        </div>
      </div>
    </header>
  );
}
