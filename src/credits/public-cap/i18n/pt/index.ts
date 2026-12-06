import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    publicCap: "public-cap",
    admin: "admin",
  },
  get: {
    perDayUnit: "créditos/dia",
    lead: "Visitante",
    ip: "Endereço IP",
    globalCap: "Limite diário atingido",
    leadCap: "Limite por visitante atingido",
    ipCap: "Limite por IP atingido",
    singleRequest: "Solicitação cara demais",
    taper: "Redução: modelo mais leve sugerido",
    newcomerOnly: "Reservado para novatos",
    failClosed: "Bloqueado, falha na checagem do limite",
    poolReserved: "Créditos reservados",
    threshold80: "80% do limite usado",
    threshold100: "Limite totalmente usado",
    other: "Outro",
    changeCap: "Alterar limite",
    limits: "Limites",
    capHint: "Compartilhado por todos os visitantes sem plano pago",
    usedOfCap: "{{used}} de {{cap}} usados",
    exceededHint:
      "Visitantes gratuitos ficam bloqueados até o reinício diário.",
    resetAt: "Último reinício {{time}}",
    title: "Limite do plano gratuito",
    titleShort: "Limite gratuito",
    description:
      "Veja o gasto e o limite diário global de créditos gratuitos de hoje",
    container: {
      title: "Limite diário gratuito",
      description:
        "Limite diário global de gastos para usuários sem plano pago",
    },
    spendToday: {
      content: "Gasto hoje",
    },
    capAmount: {
      content: "Limite diário",
    },
    remainingToday: {
      content: "Restante hoje",
    },
    percentUsed: {
      content: "Usado",
    },
    lastResetAt: {
      content: "Último reinício",
    },
    capExceeded: {
      content: "Limite excedido",
    },
    perLeadCap: { content: "Por visitante" },
    perIpCap: { content: "Por endereço IP" },
    topSpenders: { content: "Maiores gastos gratuitos de hoje" },
    recentEvents: { content: "Eventos recentes do limite" },
    noData: "Nada ainda hoje.",
    success: {
      title: "Status do limite carregado",
      description: "Status do limite público gratuito obtido com sucesso",
    },
    errors: {
      validation: {
        title: "Verifique o formulário",
        description: "Parâmetros de solicitação inválidos",
      },
      network: {
        title: "Erro de rede",
        description: "Falha na conexão de rede",
      },
      unauthorized: {
        title: "Não autorizado",
        description: "Autenticação necessária",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Acesso de administrador necessário",
      },
      notFound: {
        title: "Não encontrado",
        description: "Configuração de limite não encontrada",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao obter o status do limite",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações não salvas",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito de recursos",
      },
    },
  },
  post: {
    perDayUnit: "créditos por dia",
    back: "Voltar",
    decrease: "Diminuir em 100",
    increase: "Aumentar em 100",
    title: "Atualizar limite gratuito",
    titleShort: "Atualizar limite",
    description:
      "Atualize o limite diário global de gastos de créditos para usuários sem plano pago",
    capAmount: {
      label: "Limite diário (créditos)",
      description:
        "Máximo de créditos que usuários sem plano pago podem gastar juntos por dia",
      placeholder: "ex.: 500",
    },
    perLeadCap: {
      label: "Por visitante por dia (créditos)",
      description:
        "Máximo de créditos gratuitos que um visitante/lead pode gastar por dia",
      placeholder: "ex.: 20",
    },
    perIpCap: {
      label: "Por endereço IP por dia (créditos)",
      description: "Máximo de créditos gratuitos que um IP pode gastar por dia",
      placeholder: "ex.: 40",
    },
    message: {
      content: "Resultado",
    },
    success: {
      title: "Limite atualizado",
      description: "Limite diário atualizado com sucesso",
    },
    errors: {
      validation: {
        title: "Verifique o formulário",
        description: "O valor do limite precisa ser um número positivo",
      },
      network: {
        title: "Erro de rede",
        description: "Falha na conexão de rede",
      },
      unauthorized: {
        title: "Não autorizado",
        description: "Autenticação necessária",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Acesso de administrador necessário",
      },
      notFound: {
        title: "Não encontrado",
        description: "Configuração de limite não encontrada",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao atualizar o limite",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações não salvas",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito de recursos",
      },
    },
  },
  repository: {
    capUpdated: "Limite diário definido para {{capAmount}} créditos",
    capExceeded:
      "A cota gratuita de hoje não cobre esta solicitação. Tente de novo amanhã ou use créditos pagos.",
    leadCapExceeded:
      "Limite diário gratuito atingido neste dispositivo ou rede. Seus créditos gratuitos continuam na conta e voltam a funcionar amanhã. Créditos pagos funcionam na hora.",
    newcomersOnly:
      "Os créditos grátis de hoje estão quase no fim, então o que sobrou fica para quem chega pela primeira vez. Seus créditos grátis voltam depois do reset diário. Os pagos funcionam na hora.",
    reservedByRunningReply:
      "Seus créditos gratuitos ainda cobrem uma resposta em andamento. Espere ela terminar e envie de novo.",
    heldByRunningReply:
      "Outra resposta ainda está usando seus créditos. Espere ela terminar e envie de novo.",
    capUnavailable:
      "Os créditos gratuitos estão temporariamente indisponíveis. Tente mais tarde.",
    getCapFailed: "Falha ao carregar a configuração do limite gratuito",
    updateCapFailed: "Falha ao atualizar o limite gratuito",
    incrementFailed: "Falha ao registrar o gasto do plano gratuito",
  },
};
