import { configurationCards } from "../data/navigation";
import { ControlPage } from "./ControlPage";

export function SettingsPage() {
  return (
    <ControlPage
      title="Configuracoes Gerais"
      description="Camada inicial para politicas administrativas, parametros operacionais e regras globais do ambiente."
      primaryTitle="Parametros criticos do V1"
      primaryDescription="O objetivo e destacar o que governa o comportamento do ecossistema em nivel administrativo."
      primaryItems={[
        "politicas de acesso",
        "parametros operacionais",
        "regras sensiveis",
        "alertas internos"
      ]}
      secondaryTitle="Fase seguinte"
      secondaryDescription="Depois do primeiro corte, a camada pode aprofundar historico, aprovacao e vinculacao por dominio."
      secondaryItems={[
        "historico de alteracao",
        "dupla aprovacao",
        "escopo por ambiente",
        "automatizacao de alerta"
      ]}
    >
      <section className="content-grid three-columns">
        {configurationCards.map((item) => (
          <article key={item.title} className="surface-card compact-card">
            <p className="section-kicker">Configuracao</p>
            <h3>{item.title}</h3>
            <div className="metric-inline">{item.value}</div>
            <p>{item.detail}</p>
          </article>
        ))}
      </section>
    </ControlPage>
  );
}
