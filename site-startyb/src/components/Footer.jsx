import { Link } from "react-router-dom";
import { footerLinks } from "../data/navigation";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="footer-brand-column">
          <div className="brand-lockup footer-brand-lockup">
            <span className="brand-mark">SB</span>
            <span className="brand-copy">
              <strong>StartyB</strong>
              <small>Estrutura, validacao e aceleracao de negocios.</small>
            </span>
          </div>
          <p>
            A StartyB e uma venture builder e tech factory. O site institucional
            apresenta a marca, a visao e a logica do ecossistema com clareza e
            autoridade.
          </p>
        </div>

        <div>
          <p className="footer-title">Links principais</p>
          <div className="footer-links">
            {footerLinks.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-title">Acesso estrategico</p>
          <div className="footer-links">
            <Link to="/qg">QG StartyB</Link>
            <a href="https://qg.startyb.com.br">qg.startyb.com.br</a>
            <a href="https://startyb.com.br">startyb.com.br</a>
          </div>
        </div>

        <div>
          <p className="footer-title">Informacao institucional</p>
          <div className="footer-links footer-meta">
            <span>CEO: Cesar Tulio</span>
            <span>Base oficial do ecossistema digital StartyB</span>
            <span>Institucional, QG, App, Admin e Go com papeis separados</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
