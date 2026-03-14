const services = [
  { name: "QG StartyB", status: "Operacional", note: "Hub oficial do ecossistema" },
  { name: "App StartyB", status: "Operacional", note: "Fluxos práticos e jornadas" },
  { name: "Admin StartyB", status: "Observacao", note: "Backoffice com logs ainda em evolucao" },
  { name: "Site StartyB", status: "Operacional", note: "Institucional e narrativa da marca" }
];

const incidents = [
  { title: "Nenhum incidente aberto", detail: "A estrutura inicial ja esta pronta para historico futuro." },
  { title: "Janela de manutencao futura", detail: "Espaco reservado para registrar manutencoes programadas." }
];

export default function App() {
  return (
    <div className="status-shell">
      <main className="status-main">
        <section className="status-hero">
          <p className="section-kicker">Painel inicial de status</p>
          <h1>Visao simples da saude operacional do ecossistema StartyB.</h1>
          <p>
            Esta base inicial organiza servicos, incidentes e historico para amadurecer
            o ecossistema como produto serio e observavel.
          </p>
        </section>

        <section className="status-grid">
          {services.map((service) => (
            <article key={service.name} className="status-card">
              <p className="section-kicker">Servico</p>
              <h2>{service.name}</h2>
              <strong>{service.status}</strong>
              <p>{service.note}</p>
            </article>
          ))}
        </section>

        <section className="incident-section">
          <div>
            <p className="section-kicker">Incidentes e historico</p>
            <h2>Base pronta para registrar manutencoes, incidentes e recuperacao.</h2>
          </div>
          <div className="incident-list">
            {incidents.map((incident) => (
              <article key={incident.title} className="status-card">
                <h3>{incident.title}</h3>
                <p>{incident.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
