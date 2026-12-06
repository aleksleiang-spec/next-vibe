import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Confiabilidade",
  },

  get: {
    title: "Confiabilidade da API",
    titleShort: "Confiabilidade da API",
    description:
      "Taxa de sucesso, latência e tipos de falha das requisições /v1, por modelo e por chave de API.",
    hours: "Período (horas)",
    since: "Desde",
    empty: "Nenhuma requisição /v1 neste período.",
    successRateHint:
      "A taxa de sucesso não conta erros do cliente (requisição inválida, chave ausente, sem créditos).",
    totals: {
      requests: "Requisições",
      ok: "Bem-sucedidas",
      successRate: "Taxa de sucesso",
      p50Ms: "p50 total",
      p95Ms: "p95 total",
      ttftP50Ms: "p50 primeiro token",
      ttftP95Ms: "p95 primeiro token",
      latency: "p50 / p95 total",
      firstToken: "p50 / p95 primeiro token",
      credits: "Créditos cobrados",
    },
    sections: {
      models: "Por modelo",
      keys: "Por chave de API",
      errors: "Falhas por tipo",
    },
    columns: {
      model: "Modelo",
      provider: "Provedor",
      key: "Chave de API",
      user: "Conta",
      requests: "Requisições",
      successRate: "Sucesso",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 primeiro token",
      ttftP95Ms: "p95 primeiro token",
      retries: "Novas tentativas",
      topErrorClass: "Falha mais comum",
      status: "Status",
      errorClass: "Tipo",
      errorCode: "Código",
      count: "Quantidade",
      credits: "Créditos",
    },
    success: {
      title: "Relatório carregado",
      description: "Resultados de /v1 no período escolhido.",
    },
  },

  cleanup: {
    title: "Apagar resultados antigos de /v1",
    titleShort: "Limpeza de resultados",
    description:
      "Apaga as linhas de resultados de requisições /v1 mais antigas que o período de retenção.",
    taskName: "Limpeza de resultados /v1",
    taskDescription:
      "Diariamente: apaga as linhas de resultados /v1 que passaram do período de retenção.",
    deleted: "Linhas apagadas",
    retentionDays: "Retenção (dias)",
    success: {
      title: "Limpeza concluída",
      description: "As linhas de resultados antigas foram apagadas.",
    },
  },

  capAlert: {
    title: "Alerta de limite diário do provedor",
    titleShort: "Alerta de limite",
    description:
      "Avisa o time de ops por e-mail quando uma chave de provedor chega a 80% ou 100% do limite de gasto diário. Um e-mail por provedor, faixa e dia UTC.",
    taskName: "Alerta de limite diário do provedor",
    taskDescription:
      "A cada 15 minutos: compara o gasto de hoje no ledger de cada provedor com o limite diário da chave dele.",
    alertsSent: "Alertas enviados",
    providersChecked: "Provedores verificados",
    success: {
      title: "Limites verificados",
      description:
        "O gasto dos provedores foi comparado com os limites diários.",
    },
  },

  errors: {
    validation: {
      title: "Dados inválidos",
      description: "Confira os valores e tente de novo.",
    },
    network: {
      title: "Erro de rede",
      description: "A requisição não chegou ao servidor.",
    },
    unauthorized: {
      title: "Login necessário",
      description: "Entre como admin para continuar.",
    },
    forbidden: {
      title: "Sem acesso",
      description: "Só para admins.",
    },
    notFound: {
      title: "Não encontrado",
      description: "Nada encontrado.",
    },
    server: {
      title: "Erro no servidor",
      description:
        "Não foi possível carregar nem alterar os dados de resultados.",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Aconteceu algo inesperado.",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações primeiro.",
    },
    conflict: {
      title: "Conflito",
      description: "Os dados mudaram nesse meio-tempo.",
    },
  },
};
