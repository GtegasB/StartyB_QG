import { Link, NavLink } from "react-router-dom";
import { mainNavigation } from "../data/navigation";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand-lockup" to="/">
          <span className="brand-mark">SB</span>
          <span className="brand-copy">
            <strong>StartyB</strong>
            <small>Venture builder e tech factory</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Navegacao principal">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `site-nav-link${isActive ? " is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header-actions">
          <Link className="ghost-action" to="/contato">
            Contato
          </Link>
          <Link className="primary-action" to="/qg">
            Entrar no QG
          </Link>
        </div>
      </div>
    </header>
  );
}
