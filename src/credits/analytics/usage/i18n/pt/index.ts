import { translations as analyticsTranslations } from "next-vibe/unified-ui/analytics/i18n/pt";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  ...analyticsTranslations,
  get: {
    title: "Uso de créditos",
    titleShort: "Uso",
    description:
      "Acompanhe o consumo de créditos ao longo do tempo por contas e visitantes, tipo de crédito, modelo, recurso e provedor. Veja custos, margens e quem mais consumiu.",
    tags: {
      usage: "uso de créditos",
      margin: "margem",
    },
    fields: {
      actor: {
        label: "Quem consumiu",
        description: "Contas, visitantes sem conta ou ambos",
      },
      creditKind: {
        label: "Créditos",
        description: "Cota grátis mensal, créditos de pacotes ou ambos",
      },
      model: {
        label: "Modelo",
        description: "Apenas consumo com este ID de modelo",
      },
      feature: {
        label: "Recurso",
        description:
          "Apenas consumo neste recurso (chat, geração de imagens etc.)",
      },
      provider: {
        label: "Provedor externo",
        description: "Apenas consumo atendido por este provedor externo",
      },
      includeInternal: {
        label: "Incluir contas de administradores",
        description: "Conte também o consumo das contas de administradores",
      },
    },
    response: {
      window: "Período",
      appliedFilters: "Filtros aplicados",
      kpis: "Indicadores",
      spendByActor: "Consumo por público",
      spendByKind: "Consumo por tipo de crédito",
      costVsSpend: "Valor do consumo e custo do provedor",
      byModel: "Por modelo",
      byFeature: "Por recurso",
      byProvider: "Por provedor externo",
      featureLabels: "Nomes dos recursos",
      topSpenders: "Quem mais consumiu",
    },
    errors: {
      validation: {
        title: "Filtros inválidos",
        description: "Confira o período e os filtros e tente de novo.",
      },
      unauthorized: {
        title: "É preciso entrar na conta",
        description: "Entre como administrador para ver o uso de créditos.",
      },
      forbidden: {
        title: "Apenas administradores",
        description: "Só administradores podem ver o uso de créditos.",
      },
      notFound: {
        title: "Nenhum resultado",
        description: "Nenhum dado de uso corresponde a esta consulta.",
      },
      server: {
        title: "Falha no relatório",
        description:
          "Não foi possível gerar o relatório de uso de créditos. Tente de novo.",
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
      description: "Uso de créditos carregado",
    },
  },
  widget: {
    extra: {
      nothingRecorded: "Nenhum registro",
      paidShareHint2:
        "Consumo de pacotes comprados e assinaturas entre os gastos de origem conhecida. Falta a origem de {{missing}} do consumo",
      costedPct: "% com custo registrado",
      paidShare: "Parcela paga",
      paidShareHint:
        "Consumo de pacotes comprados e assinaturas, no valor total de {{value}}",
      freeCostHint3:
        "Custo cobrado pelo provedor por {{credits}} créditos grátis, com registro para {{coverage}} do consumo",
      fundGrants: "Créditos concedidos",
      boughtPct: "% de créditos comprados",
      subPct: "% de assinaturas",
      grantsPct: "% de créditos concedidos",
      unknownPct: "% sem origem registrada",
      fundingChart: "Consumo por origem dos créditos",
      fundingNote:
        "Origem dos créditos usados em cada cobrança: cota grátis, bônus de cadastro ou newsletter, pacotes comprados, assinatura, créditos por indicação ou créditos concedidos pela administração. A origem fica registrada na cobrança. Só cobranças antigas podem não ter esse dado.",
      fundAllowance: "Cota grátis",
      fundPurchased: "Comprados",
      fundSubscription: "Assinatura",
      fundBonus: "Bônus concedidos",
      fundEarned: "Ganhos por indicação",
      fundUnknown: "Origem sem registro",
      fundFreeBonus: "Bônus de cadastro ou newsletter",
      fundFreeUnknown: "Grátis, modalidade sem registro",
      fundAdminGrant: "Concessão administrativa",
      change: "vs. período anterior",
      paidPct: "% pago",
      topModel: "principalmente {{model}}",
      spendersHint: "de {{count}} contas ou visitantes",
      accountTag: "conta",
      freeCostHint2:
        "Custo cobrado pelo provedor pelo uso da cota grátis, com registro para {{coverage}} do consumo",
      notLoaded:
        "Não foi possível carregar o relatório. Atualize para tentar de novo.",
      freeCost: "Custo do consumo grátis",
      freeCostHint:
        "Custo do provedor pelo uso da cota grátis, quando há registro",
      markup: "Lucro bruto (com custo registrado)",
      markupPct: "Margem",
      markupPctHint:
        "Valor de tabela que sobra após o custo do provedor ({{creditValue}}/crédito), sem representar receita recebida",
      kindNote2:
        "Os créditos de pacotes incluem compras, assinaturas e concessões administrativas. O registro de uso não distingue essas origens.",
      modelNotRecorded: "modelo sem registro",
      costedSpend: "Consumo com custo registrado",
      costChart: "Valor do consumo com custo registrado e custo do provedor",
      marginHint2: "Sobre {{value}} em consumo com custo registrado",
      marginHint:
        "Há custo registrado para {{value}} do valor do consumo. A margem equivale a esse valor menos o custo do provedor",
      guestPct: "% de visitantes",
      freePct: "% grátis",
      noCost: "sem dados de custo",
    },
    kpi: {
      creditsSpent: "Créditos consumidos",
      spendUsd: "Valor do consumo",
      guestShare: "Parcela de visitantes",
      freeShare: "Parcela grátis",
      upstreamCostUsd: "Custo do provedor",
      marginUsd: "Margem bruta",
      marginPct: "Margem",
      activeSpenders: "Contas e visitantes com consumo",
    },
    hint: {
      spendUsd:
        "Valor de tabela a {{creditValue}} por crédito, sem representar receita recebida",
      guestShare: "Consumo de visitantes sem conta",
      freeShare: "Consumo coberto pela cota grátis mensal",
      upstreamCostUsd: "Custo registrado em {{coverage}} do consumo",
      marginUsd:
        "Valor menos o custo do provedor nos registros que incluem esse custo",
      marginPct: "Sobre o valor do consumo com custo registrado",
      activeSpenders: "Contas e visitantes que consumiram créditos",
    },
    chart: {
      actor: "Consumo de contas e visitantes",
      kind: "Consumo da cota grátis e dos créditos de pacotes",
      kindNote:
        "Os créditos de pacotes incluem compras, assinaturas e concessões administrativas.",
      cost: "Valor do consumo e custo do provedor",
      costNote:
        "O custo do provedor só aparece quando foi registrado na cobrança.",
    },
    series: {
      users: "Contas",
      guests: "Visitantes",
      free: "Cota grátis",
      pack: "Créditos de pacotes",
      spendUsd: "Valor do consumo",
      upstreamCostUsd: "Custo do provedor",
    },
    breakdown: {
      model: "Modelo",
      feature: "Recurso",
      provider: "Provedor",
      spender: "Quem consumiu",
      byModel: "Por modelo",
      byFeature: "Por recurso",
      byProvider: "Por provedor externo",
      topSpenders: "Quem mais consumiu",
      topSpendersHint:
        "Clique em uma linha para abrir o registro da conta ou do visitante.",
      drillHint: "Clique em uma linha para filtrar o relatório.",
    },
    column: {
      credits: "Créditos",
      usd: "Valor",
      costUsd: "Custo",
      marginPct: "Margem",
      spenders: "Contas e visitantes",
      guestShare: "Visitantes",
      freeShare: "Grátis",
      transactions: "Cobranças",
    },
    label: {
      noModel: "Ferramentas e mídia",
      noFeature: "Sem registro",
      noProvider: "Sem registro",
      chat: "Chat",
      guest: "Visitante {{id}}",
      guestTag: "visitante",
      lastActivity: "último consumo em {{date}}",
    },
    filter: {
      actor: "Quem consumiu",
      creditKind: "Créditos",
      model: "Modelo",
      feature: "Recurso",
      provider: "Provedor",
      internal: "Administradores incluídos",
    },
    empty: "Nenhum consumo de créditos no período.",
    includeInternal: "Incluir administradores",
  },
  enums: {
    actor: {
      all: "Todos",
      users: "Contas",
      guests: "Visitantes",
    },
    creditKind: {
      all: "Todos os créditos",
      free: "Grátis",
      pack: "Todos os pacotes",
      purchased: "Comprados",
      subscription: "Assinatura",
      grants: "Créditos concedidos",
    },
  },
};
