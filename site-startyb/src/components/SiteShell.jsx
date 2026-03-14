import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { routeMeta } from "../data/navigation";

export function SiteShell() {
  const location = useLocation();
  const meta = routeMeta[location.pathname] ?? routeMeta["/"];

  return (
    <div className="site-shell">
      <Header />
      <main className="site-main">
        <section className="page-intro">
          <p className="section-kicker">Casa oficial da marca</p>
          <h1>{meta.title}</h1>
          <p>{meta.summary}</p>
        </section>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
