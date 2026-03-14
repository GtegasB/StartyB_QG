import { Link } from "react-router-dom";
import {
  configurationCards,
  permissionRows,
  users
} from "../data/navigation";

const overviewCards = [
  {
    label: "Usuarios ativos",
    value: "24",
    detail: "3 perfis administrativos com acesso sensivel revisado."
  },
  {
    label: "Papeis mapeados",
    value: "08",
    detail: "Cobertura inicial para QG, App, Admin e operacao interna."
  },
  {
    label: "Permissoes criticas",
    value: "05",
    detail: "Regras que exigem dupla atencao por impacto no ecossistema."
  },
  {
    label: "Alertas internos",
    value: "03",
    detail: "Pendencias de configuracao e acesso aguardando acao."
  }
];

const internalAlerts = [
  {
    title: "Revisar papel de Operacao Administrativa",
    detail: "Permissao de edicao em cadastros mestre precisa de revisao final.",
    level: "Atencao"
  },
  {
    title: "Confirmar parametros do App V1",
    detail: "Tipos de jornada ainda estao em revisao na base mestre.",
    level: "Pendente"
  },
  {
    title: "Integrar trilha de auditoria",
    detail: "O modulo visual esta pronto, mas ainda precisa consumir eventos reais.",
    level: "Em fila"
  }
];

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="section-kicker">Tela inicial administrativa</p>
          <h2>
            O Admin StartyB sustenta usuarios, regras, parametros e governanca
            do ecossistema com clareza de bastidor.
          </h2>
          <p className="page-summary">
            Esta primeira base organiza o backoffice da StartyB em torno de
            identidade, papeis, permissoes, cadastros e configuracoes. O foco e
            entregar estrutura segura e legivel para evolucao posterior.
          </p>
        </div>

        <div className="note-panel admin-note accent-note">
          <span>Relacao com o ecossistema</span>
          <strong>O Admin governa bastidores. O QG continua comandando.</strong>
          <p>
            O retorno ao QG permanece visivel porque o admin sustenta o
            funcionamento do ecossistema sem assumir papel de hub.
          </p>
          <a className="inline-link" href="https://qg.startyb.com.br">
            Voltar para o QG
          </a>
        </div>
      </section>

      <section className="metrics-grid">
        {overviewCards.map((card) => (
          <article key={card.label} className="metric-card">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <p>{card.detail}</p>
          </article>
        ))}
      </section>

      <section className="content-grid two-columns">
        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Acoes principais</p>
              <h3>Entradas administrativas do V1</h3>
            </div>
          </div>
          <div className="action-grid">
            <Link className="action-card" to="/usuarios">
              <strong>Gerenciar usuarios</strong>
              <span>Identidade e acesso</span>
            </Link>
            <Link className="action-card" to="/perfis">
              <strong>Revisar papeis</strong>
              <span>Papeis e cobertura</span>
            </Link>
            <Link className="action-card" to="/permissoes">
              <strong>Ajustar permissoes</strong>
              <span>Matriz por ambiente</span>
            </Link>
            <Link className="action-card" to="/configuracoes">
              <strong>Atualizar parametros</strong>
              <span>Politicas e regras</span>
            </Link>
          </div>
        </article>

        <article className="surface-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Alertas internos</p>
              <h3>Pontos de atencao imediata</h3>
            </div>
          </div>
          <div className="stack-list">
            {internalAlerts.map((alert) => (
              <div key={alert.title} className="stack-item record-item">
                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.detail}</p>
                </div>
                <span className="state-pill">{alert.level}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="content-grid three-columns">
        <article className="surface-card compact-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Usuarios</p>
              <h3>Visao rapida</h3>
            </div>
          </div>
          <div className="stack-list compact-list">
            {users.slice(0, 3).map((user) => (
              <div key={user.email} className="stack-item compact-item">
                <div>
                  <strong>{user.name}</strong>
                  <p>{user.role}</p>
                </div>
                <span className="state-pill">{user.status}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card compact-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Permissoes</p>
              <h3>Matriz inicial</h3>
            </div>
          </div>
          <div className="mini-table">
            {permissionRows.map((row) => (
              <div key={row.module} className="mini-row">
                <strong>{row.module}</strong>
                <span>{row.state}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card compact-card">
          <div className="section-header">
            <div>
              <p className="section-kicker">Configuracoes</p>
              <h3>Painel resumido</h3>
            </div>
          </div>
          <div className="stack-list compact-list">
            {configurationCards.map((item) => (
              <div key={item.title} className="stack-item compact-item">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <span className="state-pill">{item.value}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
