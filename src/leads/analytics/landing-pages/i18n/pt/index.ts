import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "análise",
  },
  enums: {
    groupBy: {
      landingPage: "Página de entrada",
      signupPage: "Página de cadastro",
      firstModel: "Primeiro modelo",
    },
  },
  get: {
    title: "Páginas de entrada",
    titleShort: "Páginas de entrada",
    description:
      "Cadastros e primeiras compras por primeira página de entrada, página de cadastro ou primeiro modelo em um período. Sem prefixo de idioma nem parâmetros: /de-DE/story e /en-US/story contam como /story.",
    fields: {
      groupBy: {
        label: "Agrupar por",
        description:
          "Primeira página de entrada, a página onde o cadastro aconteceu ou o modelo da primeira mensagem no chat.",
      },
      limit: {
        label: "Linhas",
        description:
          "Quantas linhas retornar, ordenadas por cadastros (padrão 30).",
      },
    },
    response: {
      window: "Período",
      groupByUsed: "Agrupado por",
      limitUsed: "Linhas",
      kpis: "Totais",
      rows: "Linhas",
    },
    errors: {
      unauthorized: {
        title: "Não autorizado",
        description: "Entre como admin.",
      },
      validation: {
        title: "Filtros inválidos",
        description: "Confira o período, o agrupamento e o número de linhas.",
      },
      server: {
        title: "Relatório falhou",
        description:
          "Não foi possível calcular o relatório de páginas de entrada.",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Algo deu errado.",
      },
      network: {
        title: "Erro de rede",
        description: "Servidor indisponível.",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Somente admins.",
      },
      notFound: {
        title: "Não encontrado",
        description: "Sem dados para o relatório.",
      },
      unsavedChanges: {
        title: "Alterações não aplicadas",
        description: "Aplique ou descarte as alterações de filtro.",
      },
      conflict: {
        title: "Conflito",
        description: "Os dados mudaram. Recarregue.",
      },
    },
    success: {
      title: "Relatório pronto",
      description: "Relatório de páginas de entrada carregado.",
    },
  },
  widget: {
    loading: "Contando cadastros por página...",
    subtitle:
      "Qual página trouxe as contas que se cadastram e pagam. Uma linha por página, somando todos os idiomas.",
    dimension: {
      landingPage: "Página de entrada",
      signupPage: "Página de cadastro",
      firstModel: "Primeiro modelo",
    },
    none: {
      landingPage: "Nenhuma página de entrada registrada",
      signupPage: "Nenhuma página de cadastro registrada",
      firstModel: "Nenhum modelo registrado",
    },
    signups: "Cadastros",
    signupsHint: "Contas criadas no período",
    paidSignups: "Cadastros pagantes",
    paidSignupsHint: "Cadastros do período que já pagaram",
    firstPurchases: "Primeiras compras",
    firstPurchasesHint:
      "Primeiro pagamento no período, qualquer que seja a data de cadastro",
    payRate: "Taxa de pagamento",
    coverage: "Atribuídos",
    coverageHint: "Cadastros com página registrada",
    coverageModelHint:
      "Cadastros com primeiro modelo registrado. Registrado desde 05/12/2026.",
    tableTitle: "Top {{count}} por {{dimension}}",
    tableSubtitle:
      "Ordenado por cadastros. Taxa de pagamento = cadastros pagantes / cadastros da mesma linha.",
    empty: "Nenhum cadastro ou primeira compra neste período.",
  },
};
