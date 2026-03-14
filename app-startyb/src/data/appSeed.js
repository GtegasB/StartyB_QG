export const structuringSteps = [
  {
    id: "objetivo",
    title: "Definir objetivo",
    helper: "Registrar o resultado esperado e a tese inicial da estruturacao."
  },
  {
    id: "escopo",
    title: "Montar escopo inicial",
    helper: "Explicitar frente, responsavel, dependencias e proximo marco."
  },
  {
    id: "registro",
    title: "Registrar andamento",
    helper: "Guardar contexto, bloqueios e devolutivas da execucao."
  },
  {
    id: "fechamento",
    title: "Preparar fechamento",
    helper: "Definir conclusao, continuidade ou escalonamento para o QG."
  }
];

export const initialJourneys = [
  {
    id: "journey-001",
    title: "Estruturacao de nova frente StartyB",
    owner: "Squad Core",
    status: "Em andamento",
    priority: "Alta",
    currentStepIndex: 1,
    progress: 50,
    nextMilestone: "Validar escopo e cronograma base",
    dueLabel: "Hoje, 16:30",
    blocker: "Aguardando validacao final de escopo no QG",
    context:
      "Fluxo inicial para abrir uma frente com base operacional, responsavel e marcos claros.",
    updatedAt: "Hoje, 09:10",
    route: "/estruturacao"
  },
  {
    id: "journey-002",
    title: "Revisao do playbook de onboarding",
    owner: "Ops Builder",
    status: "Aguardando envio",
    priority: "Media",
    currentStepIndex: 2,
    progress: 74,
    nextMilestone: "Enviar devolutiva consolidada",
    dueLabel: "Amanha, 11:00",
    blocker: "",
    context:
      "Ajuste operacional do playbook para reduzir atrito na passagem da etapa inicial.",
    updatedAt: "Hoje, 08:20",
    route: "/registros"
  },
  {
    id: "journey-003",
    title: "Atualizacao de marcos de execucao",
    owner: "PMO StartyB",
    status: "Bloqueado",
    priority: "Alta",
    currentStepIndex: 0,
    progress: 22,
    nextMilestone: "Receber orientacao de priorizacao",
    dueLabel: "Hoje, 18:00",
    blocker: "Dependencia de direcionamento do QG para continuar",
    context:
      "Leitura de marcos criticos para reorganizar a cadencia de uma jornada em atraso.",
    updatedAt: "Ontem, 18:40",
    route: "/acompanhamento"
  }
];

export const initialRecords = [
  {
    id: "record-001",
    journeyId: "journey-001",
    title: "Objetivo inicial alinhado",
    note: "Frente aberta com objetivo, responsavel e checkpoint inicial definidos.",
    status: "Concluido",
    createdAt: "Hoje, 09:10"
  },
  {
    id: "record-002",
    journeyId: "journey-002",
    title: "Rascunho de devolutiva salvo",
    note: "Ajustes do playbook foram registrados para envio na proxima janela.",
    status: "Rascunho",
    createdAt: "Hoje, 08:15"
  },
  {
    id: "record-003",
    journeyId: "journey-003",
    title: "Bloqueio sinalizado ao QG",
    note: "Dependencia executiva registrada para destravar proximo marco operacional.",
    status: "Bloqueado",
    createdAt: "Ontem, 18:40"
  }
];

export const initialStructuringForm = {
  journeyId: "journey-001",
  initiative: "Estruturacao de nova frente StartyB",
  owner: "Squad Core",
  nextMilestone: "Validar escopo e cronograma base",
  currentNote: "A frente ja tem objetivo e precisa consolidar o escopo operacional.",
  economicFocus: "Estruturacao e validacao operacional"
};
