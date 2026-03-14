import { CampaignFooter } from "./components/CampaignFooter";
import { CampaignHeader } from "./components/CampaignHeader";

const argumentsList = [
  {
    title: "Camada leve para captacao",
    detail: "O ambiente Go existe para publicacao rapida de paginas curtas, sem disputar espaco com o institucional."
  },
  {
    title: "Conversao com maturidade visual",
    detail: "A StartyB pode converter sem exagero promocional, mantendo clareza, respiro e identidade forte."
  },
  {
    title: "Direcionamento para o ecossistema oficial",
    detail: "Toda campanha deve saber para onde levar a jornada: institucional, QG, aplicacao ou fluxo especifico."
  }
];

export default function App() {
  return (
    <div className="campaign-shell">
      <CampaignHeader />
      <main className="campaign-main">
        <section className="hero-section">
          <div>
            <p className="section-kicker">Landing base do ecossistema</p>
            <h1>Modelo inicial para campanhas e paginas de conversao da StartyB.</h1>
            <p>
              Esta base foi criada para sustentar futuras landings em `go.startyb.com.br`
              com clareza, velocidade e coerencia visual com a marca.
            </p>
            <div className="hero-actions">
              <button className="primary-action" type="button">Quero aplicar</button>
              <a className="ghost-action" href="https://qg.startyb.com.br">Ir para o QG</a>
            </div>
          </div>
          <div className="campaign-note">
            <span>Uso recomendado</span>
            <strong>Campanhas, captacao, aplicacao e rotas curtas</strong>
          </div>
        </section>

        <section className="argument-grid">
          {argumentsList.map((item) => (
            <article key={item.title} className="campaign-card">
              <p className="section-kicker">Argumento</p>
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="cta-section">
          <div>
            <p className="section-kicker">Acao principal</p>
            <h2>Estrutura pronta para formulario, lead, aplicacao ou agendamento.</h2>
            <p>
              Nesta primeira versao, a area ja fica preparada para receber formularios,
              integrações e variações de campanha sem refazer o layout do zero.
            </p>
          </div>
          <form className="campaign-form">
            <input placeholder="Nome" />
            <input placeholder="E-mail" />
            <input placeholder="Contexto da aplicacao" />
            <button className="primary-action" type="button">Enviar interesse</button>
          </form>
        </section>
      </main>
      <CampaignFooter />
    </div>
  );
}
