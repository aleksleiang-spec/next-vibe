import { translations as analyticsTranslations } from "next-vibe/unified-ui/analytics/i18n/pt";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  ...analyticsTranslations,
  get: {
    title: "Recebimentos",
    titleShort: "Recebimentos",
    description:
      "Veja os pagamentos recebidos, os reembolsos e o saldo após os reembolsos por dia ou mês. Consulte a receita recorrente no fim do período.",
    tags: {
      revenue: "receita",
      mrr: "MRR",
    },
    fields: {
      kind: {
        label: "Tipo",
        description:
          "Pacotes de créditos, novas assinaturas, renovações ou todos os tipos",
      },
      provider: {
        label: "Processador",
        description: "Apenas pagamentos feitos por este processador",
      },
      currency: {
        label: "Moeda",
        description: "Apenas pagamentos nesta moeda (USD, EUR, PLN)",
      },
      plan: {
        label: "Plano",
        description: "Apenas pagamentos e assinaturas deste plano",
      },
      includeInternal: {
        label: "Incluir contas de administradores",
        description: "Conte também os pagamentos de contas de administradores",
      },
    },
    response: {
      window: "Período",
      appliedFilters: "Filtros aplicados",
      kpis: "Indicadores",
      revenueByKind: "Receita por tipo",
      revenueByProcessor: "Receita por processador",
      subscriptionFlow: "Assinaturas iniciadas e encerradas",
      byPlan: "Por plano ou produto",
      byCurrency: "Por moeda",
      byProcessor: "Por processador",
      recentPayments: "Pagamentos recentes",
      fxRates: "Taxas de câmbio para USD",
    },
    errors: {
      validation: {
        title: "Filtros inválidos",
        description: "Confira o período e os filtros e tente novamente.",
      },
      unauthorized: {
        title: "Entre na sua conta",
        description: "Entre como administrador para consultar a receita.",
      },
      forbidden: {
        title: "Apenas administradores",
        description: "Apenas administradores podem consultar a receita.",
      },
      notFound: {
        title: "Nenhum resultado",
        description: "Nenhum pagamento corresponde à consulta.",
      },
      server: {
        title: "Falha no relatório",
        description:
          "Não foi possível gerar o relatório de receita. Tente novamente.",
      },
      unknown: {
        title: "Erro inesperado",
        description: "Ocorreu um erro ao carregar o relatório.",
      },
      network: {
        title: "Erro de conexão",
        description: "Não foi possível conectar ao servidor.",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Aplique ou descarte as alterações nos filtros primeiro.",
      },
      conflict: {
        title: "Conflito de dados",
        description:
          "Os dados mudaram durante o carregamento. Atualize o relatório.",
      },
    },
    success: {
      title: "Relatório pronto",
      description: "Receita carregada",
    },
  },
  widget: {
    answer: "O valor líquido recebido no período foi de {{amount}}.",
    loadingReport: "Carregando receita operacional…",
    operatingTitle: "Recebimentos",
    currencyBasis: "Valores aproximados em USD. Datas em UTC.",
    today: "Hoje",
    todayInProgress: "O dia de hoje ainda está em andamento.",
    collectionsTrend: "Recebimentos e reembolsos ao longo do tempo",
    collectionsTrendHint:
      "Os pagamentos seguem a data de registro da transação. Os reembolsos seguem a data de registro do reembolso.",
    showMetrics: "Mais indicadores",
    hideMetrics: "Menos indicadores",
    emptyHint: "Altere as datas ou remova um filtro para ampliar o relatório.",
    filterDisclosure: "Filtros",
    extra: {
      grossHint:
        "Assinaturas {{subs}} · pacotes {{packs}} · valores aproximados em USD",
      newSubsHint:
        "Assinaturas que começaram no período · {{count}} primeiros pagamentos",
      churn30Hint:
        "Encerradas no período · taxa de encerramento em 30 dias de {{rate}}",
      notLoaded:
        "Não foi possível carregar o relatório. Atualize para tentar novamente.",
      firstPayments: "Primeiros pagamentos de assinaturas",
      openAll: "Ver todos os pagamentos",
      churnChart: "Taxa de encerramento em 30 dias",
      churnNote:
        "Assinaturas encerradas nos 30 dias anteriores a cada ponto ÷ assinaturas ativas no início desses 30 dias",
      kindPack: "Pacote de créditos",
      kindNew: "Primeiro pagamento da assinatura",
      kindRenewal: "Renovação",
      paid: "Pago",
      subscriptionNote:
        "Os números de assinaturas desconsideram os filtros de tipo e moeda.",
      netHint:
        "Recebimentos brutos menos reembolsos no período, sem descontar contestações ou taxas do processador",
      mrrHint:
        "Assinaturas ativas no fim do período. Para planos anuais, divida o valor por 12.",
      mrrChart: "MRR ao longo do tempo",
      mrrNote: "Receita recorrente das assinaturas ativas em cada ponto.",
      churnRate: "{{rate}} das assinaturas ativas no início do período",
      seriesMrr: "MRR",
      seriesActive: "Assinaturas ativas",
      packUnknown: "Pacote de créditos sem quantidade registrada",
      filterIgnored: "Os filtros de tipo e moeda não se aplicam",
      processorAll: "Todos os processadores",
      currencyAll: "Todas as moedas",
    },
    group: {
      money: "Financeiro",
      customers: "Clientes e assinaturas",
      volume: "Volume de pagamentos",
    },
    kpi: {
      grossRevenueUsd: "Recebimentos brutos",
      netRevenueUsd: "Recebimentos líquidos",
      refundsUsd: "Reembolsos",
      mrrUsd: "MRR",
      payingCustomers: "Clientes pagantes",
      activeSubscriptions: "Assinaturas ativas",
      newSubscriptions: "Novas assinaturas",
      churnedSubscriptions: "Encerradas",
      renewals: "Renovações",
      packPurchases: "Compras de pacotes",
      disputes: "Contestações",
      failedPayments: "Falhas de pagamento",
    },
    hint: {
      grossRevenueUsd: "Valor recebido antes dos reembolsos",
      netRevenueUsd: "Recebimentos brutos menos reembolsos emitidos no período",
      refundsUsd: "Reembolsos concluídos com data no período selecionado",
      mrrUsd:
        "Assinaturas ativas no fim do período. Valor anual dividido por 12.",
      payingCustomers: "Contas com pelo menos um pagamento recebido",
      activeSubscriptions: "Ativas no fim do período",
      newSubscriptions: "Assinaturas iniciadas no período",
      churnedSubscriptions: "Assinaturas encerradas no período",
      renewals: "Pagamentos de renovação recebidos",
      packPurchases: "Pagamentos de pacotes de créditos recebidos",
      disputes: "Contestações abertas no período",
      failedPayments: "Pagamentos que falharam no período",
    },
    chart: {
      kind: "Receita por tipo",
      processor: "Receita por processador",
      flow: "Assinaturas novas e encerradas",
    },
    series: {
      pack: "Pacotes de créditos",
      newSubscription: "Novas assinaturas",
      renewal: "Renovações",
      new: "Novas",
      churned: "Encerradas",
    },
    breakdown: {
      byPlan: "Por plano ou produto",
      byCurrency: "Por moeda",
      byProcessor: "Por processador",
      recent: "Pagamentos recentes",
      recentHint:
        "Clique em um pagamento para abrir a transação no processador.",
      drillHint: "Clique em uma linha para filtrar o relatório.",
      plan: "Plano ou produto",
      currency: "Moeda",
      processor: "Processador",
      payment: "Pagamento",
    },
    column: {
      revenueUsd: "Receita",
      amount: "Valor na moeda original",
      payments: "Pagamentos",
      customers: "Clientes",
      failed: "Com falha",
      refundsUsd: "Reembolsado",
      usd: "USD",
    },
    label: {
      creditPack: "Pacote de créditos ({{credits}})",
      creditPackLarge: "Pacote de créditos (2.500)",
      pack: "Pacote de créditos",
      newSubscription: "Nova assinatura sem plano registrado",
      renewal: "Renovação sem plano registrado",
      rate: "1 {{currency}} = {{rate}} USD",
    },
    fxNote: "Totais aproximados em USD, com taxas fixas: {{rates}}.",
    subscriptionNote:
      "Os números de assinaturas consideram apenas os filtros de processador e plano.",
    filter: {
      kind: "Tipo",
      provider: "Processador",
      currency: "Moeda",
      plan: "Plano",
      internal: "Inclui administradores",
    },
    empty: "Nenhum recebimento ou reembolso neste período",
    includeInternal: "Incluir administradores",
  },
  enums: {
    kind: {
      all: "Todos",
      pack: "Pacotes",
      newSubscription: "Primeiros pagamentos",
      renewal: "Renovações",
    },
    paymentProvider: {
      stripe: "Stripe",
      nowpayments: "NOWPayments",
      whop: "Whop",
    },
    paymentStatus: {
      pending: "Pendente",
      processing: "Em processamento",
      succeeded: "Concluído",
      failed: "Com falha",
      canceled: "Cancelado",
      refunded: "Reembolsado",
      expired: "Expirado",
    },
    plan: {
      subscription: "Starter",
      plus: "Plus",
      pro: "Pro",
      ultra: "Ultra",
    },
  },
};
