export const mainNavigation = [
  { label: "Inicio", path: "/", description: "Visao administrativa" },
  { label: "Usuarios", path: "/usuarios", description: "Identidade e acesso" },
  { label: "Perfis e Papeis", path: "/perfis", description: "Hierarquia operacional" },
  { label: "Permissoes", path: "/permissoes", description: "Matriz de controle" },
  { label: "Cadastros", path: "/cadastros", description: "Dados mestre" },
  { label: "Configuracoes", path: "/configuracoes", description: "Parametros gerais" }
];

export const routeMeta = {
  "/": {
    title: "Admin StartyB",
    eyebrow: "Retaguarda e governanca operacional",
    summary:
      "Camada administrativa para usuarios, papeis, permissoes, cadastros e configuracoes do ecossistema."
  },
  "/usuarios": {
    title: "Usuarios",
    eyebrow: "Identidade e acesso",
    summary:
      "Gestao inicial de usuarios, status de acesso e vinculos operacionais."
  },
  "/perfis": {
    title: "Perfis e Papeis",
    eyebrow: "Governanca de papeis",
    summary:
      "Definicao de papeis, responsabilidades e cobertura de acesso por perfil."
  },
  "/permissoes": {
    title: "Permissoes",
    eyebrow: "Matriz administrativa",
    summary:
      "Controle de permissoes por ambiente, modulo e tipo de acao."
  },
  "/cadastros": {
    title: "Cadastros Mestre",
    eyebrow: "Base estrutural",
    summary:
      "Gestao de entidades-base e parametros estruturais que sustentam o ecossistema."
  },
  "/configuracoes": {
    title: "Configuracoes Gerais",
    eyebrow: "Politicas e parametros",
    summary:
      "Ajustes criticos, politicas administrativas e configuracoes globais do ambiente."
  }
};

export const users = [
  {
    name: "Cesar Tulio",
    email: "cesar@startyb.com.br",
    role: "CEO / Administrador",
    status: "Ativo"
  },
  {
    name: "Operacao StartyB",
    email: "operacao@startyb.com.br",
    role: "Operacao",
    status: "Ativo"
  },
  {
    name: "Governanca Digital",
    email: "governanca@startyb.com.br",
    role: "Compliance",
    status: "Pendente"
  }
];

export const roleCards = [
  {
    title: "Administrador Global",
    description: "Acesso total a configuracoes, permissoes e cadastros criticos.",
    coverage: "Admin, QG e integridade do ecossistema"
  },
  {
    title: "Operacao Administrativa",
    description: "Atualiza usuarios, parametros operacionais e cadastros mestre.",
    coverage: "Backoffice e governanca de rotina"
  },
  {
    title: "Compliance e Seguranca",
    description: "Monitora trilhas, ajustes sensiveis e consistencia de acesso.",
    coverage: "Permissoes, logs e risco operacional"
  }
];

export const permissionRows = [
  {
    module: "QG / Acessos",
    action: "Leitura e distribuicao",
    state: "Permitido"
  },
  {
    module: "App / Jornadas",
    action: "Configurar vinculos",
    state: "Restrito"
  },
  {
    module: "Admin / Permissoes",
    action: "Editar matriz",
    state: "Critico"
  }
];

export const masterRecords = [
  {
    entity: "Frentes operacionais",
    status: "Sincronizado",
    note: "Base usada por App, QG e relatorios internos."
  },
  {
    entity: "Tipos de jornada",
    status: "Em revisao",
    note: "Ajuste de nomenclatura para o App V1."
  },
  {
    entity: "Dominios e ambientes",
    status: "Estavel",
    note: "Arquitetura oficial mantida conforme documentacao."
  }
];

export const configurationCards = [
  {
    title: "Politica de acesso",
    value: "Revisao semanal",
    detail: "Usuarios sensiveis passam por checkpoint recorrente."
  },
  {
    title: "Parametros operacionais",
    value: "12 ativos",
    detail: "Parametros centrais do ecossistema carregados no ambiente."
  },
  {
    title: "Alertas internos",
    value: "03",
    detail: "Pendencias de permissao e configuracao aguardando acao."
  }
];
