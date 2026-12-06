import type { translations as enTranslations } from "../en";

/**
 * Shared analytics vocabulary.
 *
 * Endpoints that use `analyticsWindowFields` spread these translations at the
 * root of their own i18n (`...analyticsTranslations`) so the field labels and
 * enum values resolve in their scope as well.
 */
export const translations: typeof enTranslations = {
  analytics: {
    review: "Revisar",
    reviewItem: "Revisar {{item}}",
    range: {
      label: "Período",
      description: "Período do relatório",
      last7Days: "Últimos 7 dias",
      last30Days: "Últimos 30 dias",
      last90Days: "Últimos 90 dias",
      last6Months: "Últimos 6 meses",
      last12Months: "Últimos 12 meses",
      allTime: "Todo o período",
      custom: "Personalizado",
    },
    rangeShort: {
      last7Days: "7d",
      last30Days: "30d",
      last90Days: "90d",
      last6Months: "6m",
      last12Months: "12m",
      allTime: "Tudo",
      custom: "Personalizado",
    },
    from: {
      label: "De",
      description: "Data inicial, incluída no período personalizado",
    },
    to: {
      label: "Até",
      description: "Data final, incluída no período personalizado",
    },
    granularity: {
      label: "Agrupar por",
      description: "Intervalo de agrupamento dos dados nos gráficos",
      auto: "Automático",
      day: "Dia",
      week: "Semana",
      month: "Mês",
    },
    answer: {
      current: "O total de {{label}} no período foi {{count}}.",
      steady: "O total de {{label}} se manteve em {{count}}.",
      up: "O total de {{label}} subiu {{change}}, chegando a {{count}}.",
      down: "O total de {{label}} caiu {{change}}, chegando a {{count}}.",
    },
    chart: {
      viewData: "Ver dados do gráfico",
      dataUnavailable: "Indisponível",
      points: "{{value}} pp",
      vsValue: "em relação a {{value}}",
      comparedTo: "em relação a {{period}}",
      vsPrevious: "em relação ao período anterior",
      noPrevious: "sem dados anteriores",
      empty: "Sem dados neste período.",
      total: "Total",
      other: "Outros",
      share: "Participação",
      unknown: "Desconhecido",
      none: "(nenhum)",
      ofPrevious: "da etapa anterior",
      ofFirst: "da primeira etapa",
      dropOff: "abandono",
      open: "Abrir",
      openList: "Abrir lista",
      period: "Período",
      showing: "Mostrando {{count}} de {{total}}",
      showAll: "Mostrar tudo",
      showLess: "Mostrar menos",
      series: "Séries",
      value: "Valor",
      apply: "Aplicar",
      clearFilters: "Limpar filtros",
      restoreRange: "Voltar ao período anterior",
      filters: "Filtros",
      refresh: "Atualizar",
      byGranularity: "por {{granularity}}",
      groupedBy: {
        day: "por dia",
        week: "por semana",
        month: "por mês",
      },
    },
  },
};
