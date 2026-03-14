import { Link } from "react-router-dom";

const ecosystemCards = [
  {
    title: "Site institucional",
    detail: "Casa oficial da marca, da visao e da autoridade institucional da StartyB."
  },
  {
    title: "QG StartyB",
    detail: "Hub oficial do ecossistema, ponto de comando, contexto e distribuicao de acessos."
  },
  {
    title: "App e Admin",
    detail: "Camadas de operacao pratica e retaguarda, cada uma com papel proprio."
  }
];

const valueBlocks = [
  {
    title: "Venture builder com metodo",
    detail:
      "A StartyB nao opera por improviso. Ela estrutura, valida, organiza e acelera negocios com clareza de arquitetura e ritmo de execucao."
  },
  {
    title: "Tech factory com base de sistema",
    detail:
      "A camada digital nasce com governanca, separacao de ambientes e visao de escala desde o principio."
  },
  {
    title: "Ecossistema pensado para continuidade",
    detail:
      "Institucional, QG, App, Admin, Docs, API e Go trabalham em conjunto, sem sobreposicao confusa."
  }
];

const strategicSteps = [
  "Entender o que a StartyB constrói e como atua.",
  "Mapear o ecossistema digital e os papéis de cada ambiente.",
  "Entrar no QG quando a jornada exigir comando, contexto ou operação estruturada."
];

export function HomePage() {
  return (
    <div className="page-stack home-stack">
      <section className="hero-banner">
        <div className="hero-copy">
          <p className="section-kicker">Venture builder e tech factory</p>
          <h2>
            A StartyB estrutura, valida e acelera negocios com visao estrategica
            e arquitetura digital madura.
          </h2>
          <p>
            O institucional existe para apresentar a StartyB com clareza,
            autoridade e direcao. Aqui, a marca mostra tese, metodo, lideranca e
            como o ecossistema se organiza sem confundir institucional, QG,
            App, Admin ou Go.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" to="/qg">
              Conhecer o QG
            </Link>
            <Link className="ghost-action" to="/sobre">
              Entender a StartyB
            </Link>
          </div>
        </div>

        <aside className="hero-panel institutional-panel">
          <span>Leitura institucional</span>
          <strong>Marca forte, sem agressividade promocional</strong>
          <p>
            O site institucional posiciona a StartyB como estrutura empresarial,
            com narrativa limpa, blocos amplos e maturidade visual.
          </p>
        </aside>
      </section>

      <section className="content-card intro-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">O que e a StartyB</p>
            <h3>Uma base para estruturar negocios com clareza, sistema e execucao</h3>
          </div>
        </div>
        <p className="page-summary">
          A StartyB atua como venture builder e tech factory. Isso significa
          combinar estrategia, desenho de estrutura, produto, operacao e base
          digital para transformar ideias e frentes de negocio em sistemas mais
          consistentes, governaveis e escalaveis.
        </p>
      </section>

      <section className="content-grid content-grid-three">
        {valueBlocks.map((block) => (
          <article key={block.title} className="content-card">
            <p className="section-kicker">Posicionamento</p>
            <h3>{block.title}</h3>
            <p>{block.detail}</p>
          </article>
        ))}
      </section>

      <section className="content-card ecosystem-band">
        <div className="section-header">
          <div>
            <p className="section-kicker">Ecossistema StartyB</p>
            <h3>Cada ambiente existe com funcao clara dentro da arquitetura</h3>
          </div>
          <Link className="inline-link" to="/ecossistema">
            Ver mapa oficial
          </Link>
        </div>
        <div className="content-grid content-grid-three">
          {ecosystemCards.map((card) => (
            <article key={card.title} className="mini-card">
              <strong>{card.title}</strong>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-grid content-grid-split">
        <article className="content-card qg-card">
          <p className="section-kicker">Sobre o QG</p>
          <h3>O QG e o hub oficial do ecossistema StartyB</h3>
          <p>
            O site institucional apresenta a visao. O QG concentra comando,
            contexto e distribuicao de acesso para o restante do ecossistema.
            Toda navegacao importante deve poder apontar para ele quando a
            jornada exigir operacao, decisao ou governanca.
          </p>
          <Link className="primary-action small-action" to="/qg">
            Ir para a entrada do QG
          </Link>
        </article>

        <article className="content-card leadership-card">
          <p className="section-kicker">Lideranca</p>
          <h3>Cesar Tulio lidera a StartyB como CEO</h3>
          <p>
            A presenca institucional da lideranca reforca direcao, contexto e
            consistencia estrategica. O papel aqui nao e celebracao vazia, mas
            sinal claro de quem sustenta a visao e a coordenacao da empresa.
          </p>
          <Link className="inline-link" to="/lideranca">
            Abrir pagina de lideranca
          </Link>
        </article>
      </section>

      <section className="content-card cta-band">
        <div>
          <p className="section-kicker">CTA estrategico</p>
          <h3>Comece pelo institucional. Avance pelo QG.</h3>
          <p>
            O caminho institucional da StartyB e simples: entender a empresa,
            visualizar o ecossistema e acessar o QG quando a relacao precisar de
            profundidade operacional.
          </p>
        </div>
        <ul className="plain-list">
          {strategicSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      <section className="contact-panel">
        <div>
          <p className="section-kicker">Contato e entrada estrategica</p>
          <h3>Quer se conectar com a StartyB de forma institucional?</h3>
          <p>
            Use esta entrada para contato, alinhamento de contexto e direcionamento
            da jornada certa dentro do ecossistema.
          </p>
        </div>
        <div className="contact-actions">
          <Link className="primary-action" to="/contato">
            Abrir contato
          </Link>
          <a className="ghost-action" href="https://qg.startyb.com.br">
            Acessar QG
          </a>
        </div>
      </section>
    </div>
  );
}
