export function Topbar({ eyebrow, title, summary }) {
  return (
    <header className="admin-topbar">
      <div className="topbar-copy">
        <p>{eyebrow}</p>
        <div>
          <h1>{title}</h1>
          <span>{summary}</span>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-field" aria-label="Busca administrativa">
          <span>Busca rapida</span>
          <input type="search" placeholder="Usuarios, papeis, parametros..." />
        </label>

        <button className="primary-action" type="button">
          Nova politica
        </button>

        <div className="profile-chip">
          <strong>CT</strong>
          <span>Cesar Tulio</span>
        </div>
      </div>
    </header>
  );
}
