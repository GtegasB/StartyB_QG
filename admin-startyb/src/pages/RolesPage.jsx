import { roleCards } from "../data/navigation";
import { ControlPage } from "./ControlPage";

export function RolesPage() {
  return (
    <ControlPage
      title="Perfis e Papeis"
      description="Camada inicial para organizar papeis, responsabilidades e cobertura de acesso do ecossistema."
      primaryTitle="Papeis essenciais do V1"
      primaryDescription="O Admin precisa tornar explicito quem pode fazer o que e em qual nivel de impacto."
      primaryItems={[
        "papel",
        "descricao operacional",
        "escopo de acesso",
        "criticidade"
      ]}
      secondaryTitle="Expansao controlada"
      secondaryDescription="Depois do nucleo, a camada pode ganhar heranca de papeis e validacoes mais sofisticadas."
      secondaryItems={[
        "heranca de acesso",
        "versionamento de papel",
        "workflow de aprovacao",
        "vinculos dinamicos"
      ]}
    >
      <section className="content-grid three-columns">
        {roleCards.map((role) => (
          <article key={role.title} className="surface-card compact-card">
            <p className="section-kicker">Papel-base</p>
            <h3>{role.title}</h3>
            <p>{role.description}</p>
            <div className="coverage-chip">{role.coverage}</div>
          </article>
        ))}
      </section>
    </ControlPage>
  );
}
