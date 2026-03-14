import { permissionRows } from "../data/navigation";
import { ControlPage } from "./ControlPage";

export function PermissionsPage() {
  return (
    <ControlPage
      title="Permissoes"
      description="Primeira matriz administrativa para visualizar estados de acesso por modulo e ambiente."
      primaryTitle="Matriz minima do V1"
      primaryDescription="O objetivo e distinguir leitura, edicao, restricao e criticidade com clareza."
      primaryItems={[
        "modulo",
        "tipo de acao",
        "estado de permissao",
        "alerta de criticidade"
      ]}
      secondaryTitle="Escala futura"
      secondaryDescription="A evolucao pode aprofundar regra por contexto, perfil e trilha de aprovacao."
      secondaryItems={[
        "regra por perfil",
        "aprovar alteracao",
        "log de mudanca",
        "comparacao de matriz"
      ]}
    >
      <section className="surface-card">
        <div className="section-header">
          <div>
            <p className="section-kicker">Matriz de permissao</p>
            <h3>Estados iniciais de acesso</h3>
          </div>
        </div>
        <div className="data-table">
          <div className="table-head">
            <span>Modulo</span>
            <span>Acao</span>
            <span>Estado</span>
          </div>
          {permissionRows.map((row) => (
            <div key={row.module} className="table-row three-columns-row">
              <strong>{row.module}</strong>
              <span>{row.action}</span>
              <span>{row.state}</span>
            </div>
          ))}
        </div>
      </section>
    </ControlPage>
  );
}
