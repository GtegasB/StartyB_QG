export const mainNavigation = [
  { label: "Inicio", path: "/", description: "Painel operacional" },
  { label: "Jornadas", path: "/jornadas", description: "Fluxos ativos" },
  { label: "Estruturacao", path: "/estruturacao", description: "Primeiro fluxo" },
  { label: "Etapas", path: "/etapas", description: "Progresso por fase" },
  { label: "Registros", path: "/registros", description: "Envios e historico" },
  { label: "Acompanhamento", path: "/acompanhamento", description: "Status e bloqueios" }
];

export const routeMeta = {
  "/": {
    title: "App StartyB",
    eyebrow: "Camada pratica do ecossistema",
    summary:
      "Painel inicial para executar, registrar, acompanhar e retomar jornadas operacionais."
  },
  "/jornadas": {
    title: "Jornadas",
    eyebrow: "Fluxos em andamento",
    summary:
      "Visao dos fluxos ativos, status das jornadas e proximas acoes de execucao."
  },
  "/estruturacao": {
    title: "Estruturacao",
    eyebrow: "Fluxo principal inicial",
    summary:
      "Primeira jornada pratica do App V1 com etapas, registro e acompanhamento."
  },
  "/etapas": {
    title: "Etapas",
    eyebrow: "Camada de progresso",
    summary:
      "Leitura das fases de execucao, estado atual e proximo movimento de cada item."
  },
  "/registros": {
    title: "Registros",
    eyebrow: "Camada de envio",
    summary:
      "Entradas enviadas, rascunhos e historico recente de operacao."
  },
  "/acompanhamento": {
    title: "Acompanhamento",
    eyebrow: "Camada de status",
    summary:
      "Consolidado de pendencias, bloqueios e ritmo de execucao por jornada."
  }
};
