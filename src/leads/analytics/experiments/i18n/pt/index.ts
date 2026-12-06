import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "análises",
    experiments: "experimentos",
  },
  enums: {
    experiment: {
      all: "Todos os experimentos",
      modelStarterV1: "Sugestões de prompts para modelos (v1)",
      pricingGuestSignupV1: "Card de preços para visitantes (v1)",
      lowCreditPackNudgeV1: "Aviso de pacote com saldo baixo (v1)",
      guestCreditWallV1: "Ajuda no limite de créditos para visitantes (v1)",
    },
    gateStatus: {
      underpowered: "Poder estatístico insuficiente",
      instrumentationAlert: "Alerta na coleta de dados",
      winner: "Variante vencedora",
      retire: "Encerrar",
      keepRunning: "Manter em andamento",
    },
  },
  get: {
    title: "Experimentos de crescimento",
    titleShort: "Experimentos",
    description:
      "Resultados diários e acumulados dos experimentos em andamento, com visualizações de pessoas, cliques em CTAs, resultados após a janela de observação, checagem da proporção das amostras e intervalos de confiança de 95% para o ganho.",
    fields: {
      experiment: {
        label: "Experimento",
        description: "Filtre por um piloto ou veja os dois juntos.",
      },
      startedAt: {
        label: "Início (UTC)",
        description:
          "Data e hora de início em ISO-8601 (UTC). Por padrão, usa a publicação de 2026-11-28 às 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Início (UTC)",
      queriedAt: "Horário da consulta (UTC)",
      experiments: "Resumos dos experimentos",
      daily: "Resumo diário (UTC)",
    },
    errors: {
      unauthorized: {
        title: "Acesso não autorizado",
        description:
          "Entre como administrador para ver as métricas dos experimentos.",
      },
      validation: {
        title: "Parâmetros inválidos",
        description:
          "Informe um filtro de experimento válido e o horário de início em ISO-8601.",
      },
      server: {
        title: "Falha no relatório",
        description:
          "Não foi possível gerar o relatório de experimentos de crescimento.",
      },
      unknown: {
        title: "Erro desconhecido",
        description:
          "Erro inesperado ao carregar os resultados dos experimentos.",
      },
      network: {
        title: "Erro de rede",
        description: "Não foi possível acessar o servidor.",
      },
      forbidden: {
        title: "Acesso negado",
        description: "É preciso ter acesso de administrador.",
      },
      notFound: {
        title: "Não encontrado",
        description: "Nenhum dado de experimento corresponde à consulta.",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Aplique ou descarte as alterações nos filtros.",
      },
      conflict: {
        title: "Conflito",
        description: "Os dados dos experimentos mudaram. Atualize o relatório.",
      },
    },
    success: {
      title: "Experimentos carregados",
      description: "Métricas dos experimentos de crescimento calculadas.",
    },
  },
  widget: {
    loading: "Carregando métricas dos experimentos…",
    empty: "Nenhuma visualização registrada desde {{startedAt}}.",
    summaryTitle: "Resumo por grupo",
    dailyTitle: "Resultados por dia (UTC)",
    colExperiment: "Experimento",
    colArm: "Grupo",
    colDay: "Dia (UTC)",
    colRaw: "Bruto",
    colHuman: "Pessoas",
    colCrossovers: "Trocas de grupo",
    colClicks: "Cliques no CTA",
    colMature24h: "Com 24 h completas",
    colModelUse24h: "Uso do modelo em 24 h",
    colChat24h: "Primeira conversa em 24 h",
    colMature7d: "Com 7 dias completos",
    colSignups7d: "Contas criadas (7 dias / obs.)",
    colPaidObs: "Pagantes (obs.)",
    colPackBuyers: "Compradores de pacotes (7d / obs.)",
    colPackNetUsd: "Pacotes líquido USD",
    colPackRefunds: "Reembolsos de pacotes",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Ganho de {{lift}} (IC de 95%: {{low}} a {{high}})",
    noLiftYet: "Ainda faltam dados com a janela completa para estimar o ganho",
  },
};
