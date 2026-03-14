import { masterRecords } from "../data/navigation";
import { ControlPage } from "./ControlPage";

export function MasterDataPage() {
  return (
    <ControlPage
      title="Cadastros Mestre"
      description="Base inicial para entidades estruturais e parametros que sustentam App, QG e controle administrativo."
      primaryTitle="Entidades do V1"
      primaryDescription="O primeiro recorte deve tornar visiveis os registros mais sensiveis para continuidade do ecossistema."
      primaryItems={[
        "frentes operacionais",
        "tipos de jornada",
        "dominios e ambientes",
        "vinculos estruturais"
      ]}
      secondaryTitle="Expansao futura"
      secondaryDescription="Depois do nucleo, a camada pode ganhar versao, historico e relacoes mais profundas entre entidades."
      secondaryItems={[
        "versionamento",
        "relacionamentos",
        "sincronizacao por API",
        "politicas de validacao"
      ]}
    >
      <section className="content-grid three-columns">
        {masterRecords.map((record) => (
          <article key={record.entity} className="surface-card compact-card">
            <p className="section-kicker">Cadastro-base</p>
            <h3>{record.entity}</h3>
            <p>{record.note}</p>
            <div className="coverage-chip">{record.status}</div>
          </article>
        ))}
      </section>
    </ControlPage>
  );
}
