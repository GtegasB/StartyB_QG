export const ventureStats = [
  {
    label: "Ventures ativas",
    value: "06",
    detail: "Portfolio vivo com frentes em estruturacao, operacao e decisao."
  },
  {
    label: "Alta prioridade",
    value: "02",
    detail: "Frentes pedindo acompanhamento executivo mais proximo."
  },
  {
    label: "Em decisao",
    value: "01",
    detail: "Uma venture em fase de definicao critica de proximo movimento."
  }
];

export const ventures = [
  {
    name: "StartyB Core",
    stage: "Operacao ativa",
    priority: "Alta",
    owner: "Produto e Governanca",
    checkpoint: "Consolidar base compartilhada do ecossistema"
  },
  {
    name: "Studio de Ventures",
    stage: "Estruturacao",
    priority: "Media",
    owner: "Estrutura e Expansao",
    checkpoint: "Fechar playbook de entrada e validacao"
  },
  {
    name: "Capital Layer",
    stage: "Decisao",
    priority: "Alta",
    owner: "Executivo",
    checkpoint: "Definir proxima leitura financeira"
  },
  {
    name: "Operacao de Agentes",
    stage: "Ritmo constante",
    priority: "Media",
    owner: "Operacao Digital",
    checkpoint: "Expandir biblioteca e governanca operacional"
  }
];

export const ventureLanes = [
  {
    title: "Em estruturacao",
    items: ["Studio de Ventures", "Memoria Estrutural"]
  },
  {
    title: "Em operacao",
    items: ["StartyB Core", "Operacao de Agentes"]
  },
  {
    title: "Em decisao",
    items: ["Capital Layer"]
  }
];

export const projectStats = [
  {
    label: "Projetos ativos",
    value: "08",
    detail: "Frentes em execucao acompanhadas pelo QG nesta janela."
  },
  {
    label: "Bloqueios",
    value: "03",
    detail: "Itens pedindo destravamento de prioridade, contexto ou recurso."
  },
  {
    label: "Marcos da semana",
    value: "05",
    detail: "Checkpoints de entrega e validacao previstos para o ciclo atual."
  }
];

export const projects = [
  {
    name: "QG V1",
    owner: "Front-end + Produto",
    status: "Em construcao",
    risk: "Controlado",
    checkpoint: "Fechar paginas centrais do V1"
  },
  {
    name: "Site StartyB V1",
    owner: "Brand + Front-end",
    status: "Base pronta",
    risk: "Baixo",
    checkpoint: "Refinar profundidade institucional"
  },
  {
    name: "App StartyB V1",
    owner: "Produto + Operacao",
    status: "Fluxo inicial pronto",
    risk: "Atencao",
    checkpoint: "Conectar mocks e ampliar jornadas"
  },
  {
    name: "Admin StartyB V1",
    owner: "Backoffice + Governanca",
    status: "Shell pronto",
    risk: "Atencao",
    checkpoint: "Adicionar logs e filtros reais"
  }
];

export const blockers = [
  {
    title: "Definicao de URL oficial do SagB",
    detail: "Item ainda sem destino final confirmado dentro do ecossistema."
  },
  {
    title: "Conexao com dados reais",
    detail: "Paginas estao operando com seed inicial, sem integracao de API nesta fase."
  },
  {
    title: "Prioridade de logs no admin",
    detail: "Modulo visual existe, mas ainda nao fecha rastreabilidade do backoffice."
  }
];

export const accessGroups = [
  {
    title: "Operacao",
    items: [
      {
        label: "App StartyB",
        href: "https://app.startyb.com.br",
        note: "Execucao pratica e jornadas operacionais"
      },
      {
        label: "Admin StartyB",
        href: "https://admin.startyb.com.br",
        note: "Retaguarda, permissao e configuracao"
      }
    ]
  },
  {
    title: "Infraestrutura",
    items: [
      {
        label: "Docs",
        href: "https://docs.startyb.com.br",
        note: "Documentacao, playbooks e base de conhecimento"
      },
      {
        label: "API",
        href: "https://api.startyb.com.br",
        note: "Servicos e integracoes do ecossistema"
      },
      {
        label: "Status",
        href: "https://status.startyb.com.br",
        note: "Disponibilidade e sinais operacionais"
      }
    ]
  },
  {
    title: "Marca e captacao",
    items: [
      {
        label: "Site StartyB",
        href: "https://startyb.com.br",
        note: "Casa institucional da marca"
      },
      {
        label: "Go StartyB",
        href: "https://go.startyb.com.br",
        note: "Campanhas, landings e conversao"
      },
      {
        label: "Voltar para SagB",
        href: "#",
        note: "Destino oficial ainda a confirmar"
      }
    ]
  }
];

export const dashboardMetrics = [
  {
    label: "Saude geral",
    value: "Estavel",
    detail: "Operacao sob controle, com poucos pontos de tensao critica."
  },
  {
    label: "Prioridades abertas",
    value: "04",
    detail: "Itens pedindo acompanhamento executivo na semana."
  },
  {
    label: "Ritmo de entrega",
    value: "76%",
    detail: "Cadencia consistente, ainda com espaco para destravamentos."
  },
  {
    label: "Marcos proximos",
    value: "07",
    detail: "Entregas e checkpoints que impactam o ecossistema no curto prazo."
  }
];

export const dashboardSignals = [
  {
    title: "Sprint ativa",
    detail: "Fechar paginas centrais do QG, consolidar base dos ambientes e preparar navegacao cruzada."
  },
  {
    title: "Risco dominante",
    detail: "Convergencia de contexto entre modulos do ecossistema sem criar duplicacao desnecessaria."
  },
  {
    title: "Melhor leitura atual",
    detail: "QG, site, app e admin ja tem bases reais para proxima camada de integracao."
  }
];

export const dashboardTimeline = [
  {
    week: "Agora",
    title: "Fechar V1 das telas centrais",
    detail: "Ventures, Projetos, Acessos e Dashboard como paginas reais do produto."
  },
  {
    week: "Proximo ciclo",
    title: "Integrar navegacao e dados-base",
    detail: "Amarrar acessos do ecossistema e ampliar estados reais das telas."
  },
  {
    week: "Depois",
    title: "Evoluir modulos enxutos",
    detail: "Decisoes, Reunioes e Documentos ganham profundidade sem poluir o QG."
  }
];

export const leanModules = {
  decisoes: {
    title: "Decisoes",
    description:
      "Registro executivo enxuto para o que foi definido, por quem e com qual impacto imediato.",
    items: [
      "prioridade ajustada no QG V1",
      "foco em navegacao entre ambientes",
      "definicao de proximo checkpoint de build"
    ]
  },
  reunioes: {
    title: "Reunioes",
    description:
      "Base leve para checkpoints, rituais e continuidade das conversas do ciclo atual.",
    items: [
      "checkpoint semanal de produto",
      "ritual de governanca digital",
      "alinhamento executivo de prioridades"
    ]
  },
  documentos: {
    title: "Documentos",
    description:
      "Entrada enxuta para artefatos oficiais, playbooks e documentos criticos do momento.",
    items: [
      "estrutura digital oficial",
      "blueprint do QG V1",
      "guia visual oficial StartyB"
    ]
  }
};
