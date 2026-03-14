export const primaryNavigation = [
  { label: "QG", path: "/", description: "Central de comando" },
  { label: "Ventures", path: "/ventures", description: "Portifolio ativo" },
  { label: "Projetos", path: "/projetos", description: "Execucao em curso" },
  {
    label: "Estruturacao",
    path: "/estruturacao",
    description: "Frentes em montagem"
  },
  { label: "Decisoes", path: "/decisoes", description: "Direcionamentos" },
  { label: "Reunioes", path: "/reunioes", description: "Rituais e pauta" },
  { label: "Agentes", path: "/agentes", description: "Capacidade ativa" },
  { label: "Capital", path: "/capital", description: "Foco financeiro" },
  { label: "Documentos", path: "/documentos", description: "Base oficial" },
  { label: "Memoria", path: "/memoria", description: "Historico e contexto" },
  { label: "Acessos", path: "/acessos", description: "Entradas do ecossistema" },
  { label: "Dashboard", path: "/dashboard", description: "Leitura executiva" }
];

export const externalNavigation = {
  label: "Voltar para SagB",
  href: "#",
  description: "Destino oficial a confirmar"
};

export const routeMeta = {
  "/": {
    title: "QG StartyB",
    eyebrow: "Hub oficial da operacao",
    summary:
      "Leitura executiva, prioridade semanal e distribuicao de acesso para o ecossistema."
  },
  "/ventures": {
    title: "Ventures",
    eyebrow: "Camada de portfolio",
    summary:
      "Acompanhamento das ventures ativas, estagio atual, prioridade e proximo movimento."
  },
  "/projetos": {
    title: "Projetos",
    eyebrow: "Camada de execucao",
    summary:
      "Visao consolidada de projetos em andamento, responsaveis, riscos e marcos."
  },
  "/estruturacao": {
    title: "Estruturacao",
    eyebrow: "Camada de desenho",
    summary:
      "Organizacao das frentes em fase de modelagem, definicao e validacao inicial."
  },
  "/decisoes": {
    title: "Decisoes",
    eyebrow: "Camada de direcionamento",
    summary:
      "Registro das decisoes executivas que orientam ritmo, foco e priorizacao da StartyB."
  },
  "/reunioes": {
    title: "Reunioes",
    eyebrow: "Camada de ritual",
    summary:
      "Espaco para rituais, checkpoints e alinhamentos recorrentes da operacao."
  },
  "/agentes": {
    title: "Agentes",
    eyebrow: "Camada de capacidade",
    summary:
      "Visao da forca ativa de agentes, especialidades e disponibilidade operacional."
  },
  "/capital": {
    title: "Capital",
    eyebrow: "Camada financeira",
    summary:
      "Leitura inicial de capital, alocacao e pontos de atencao financeira."
  },
  "/documentos": {
    title: "Documentos",
    eyebrow: "Camada de referencia",
    summary:
      "Entrada organizada para documentacao, playbooks e base oficial do ecossistema."
  },
  "/memoria": {
    title: "Memoria",
    eyebrow: "Camada de continuidade",
    summary:
      "Registro de contexto, historico e pistas de continuidade para a operacao."
  },
  "/acessos": {
    title: "Acessos",
    eyebrow: "Camada de distribuicao",
    summary:
      "Ponto de entrada governado para App, Admin, Docs, API, Status, Go e institucional."
  },
  "/dashboard": {
    title: "Dashboard",
    eyebrow: "Camada executiva",
    summary:
      "Leitura sintetica de indicadores, alertas e proximos checkpoints estrategicos."
  }
};
