import { users } from "../data/navigation";
import { ControlPage } from "./ControlPage";

export function UsersPage() {
  return (
    <ControlPage
      title="Usuarios"
      description="Base inicial de identidade e acesso do ecossistema, com tabela, status e leitura de papeis vinculados."
      primaryTitle="Controle essencial de usuarios"
      primaryDescription="O nucleo do V1 precisa mostrar quem acessa, com qual papel e em qual estado de conta."
      primaryItems={[
        "busca rapida por usuario",
        "status de acesso",
        "papel principal",
        "acoes de ativar e revisar"
      ]}
      secondaryTitle="Evolucao futura"
      secondaryDescription="A camada pode crescer depois com filtros mais profundos e trilha detalhada de alteracoes."
      secondaryItems={[
        "filtros por ambiente",
        "historico de alteracoes",
        "vinculos por frente",
        "exportacao"
      ]}
    >
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Tabela inicial</p>
            <h3>Usuarios cadastrados</h3>
          </div>
        </div>
        <div className="data-table">
          <div className="table-head">
            <span>Nome</span>
            <span>E-mail</span>
            <span>Papel</span>
            <span>Status</span>
          </div>
          {users.map((user) => (
            <div key={user.email} className="table-row">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span>{user.role}</span>
              <span>{user.status}</span>
            </div>
          ))}
        </div>
      </section>
    </ControlPage>
  );
}
