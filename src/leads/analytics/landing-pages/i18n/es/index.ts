import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analítica",
  },
  enums: {
    groupBy: {
      landingPage: "Página de entrada",
      signupPage: "Página de registro",
      firstModel: "Primer modelo",
    },
  },
  get: {
    title: "Páginas de entrada",
    titleShort: "Páginas de entrada",
    description:
      "Registros y primeras compras por primera página de entrada, página de registro o primer modelo en un periodo. Sin prefijo de idioma ni parámetros: /de-DE/story y /en-US/story cuentan como /story.",
    fields: {
      groupBy: {
        label: "Agrupar por",
        description:
          "Primera página de entrada, la página donde se registró o el modelo del primer mensaje de chat.",
      },
      limit: {
        label: "Filas",
        description:
          "Cuántas filas devolver, ordenadas por registros (30 por defecto).",
      },
    },
    response: {
      window: "Periodo",
      groupByUsed: "Agrupado por",
      limitUsed: "Filas",
      kpis: "Totales",
      rows: "Filas",
    },
    errors: {
      unauthorized: {
        title: "No autorizado",
        description: "Inicia sesión como admin.",
      },
      validation: {
        title: "Filtros no válidos",
        description: "Revisa el periodo, la agrupación y el número de filas.",
      },
      server: {
        title: "Informe fallido",
        description: "No se pudo calcular el informe de páginas de entrada.",
      },
      unknown: {
        title: "Error desconocido",
        description: "Algo salió mal.",
      },
      network: {
        title: "Error de red",
        description: "Servidor no disponible.",
      },
      forbidden: {
        title: "Prohibido",
        description: "Solo admins.",
      },
      notFound: {
        title: "No encontrado",
        description: "Sin datos para el informe.",
      },
      unsavedChanges: {
        title: "Cambios sin aplicar",
        description: "Aplica o descarta los cambios de filtro.",
      },
      conflict: {
        title: "Conflicto",
        description: "Los datos cambiaron. Recarga.",
      },
    },
    success: {
      title: "Informe listo",
      description: "Informe de páginas de entrada cargado.",
    },
  },
  widget: {
    loading: "Contando registros por página...",
    subtitle:
      "Qué página trajo las cuentas que se registran y pagan. Una fila por página en todos los idiomas.",
    dimension: {
      landingPage: "Página de entrada",
      signupPage: "Página de registro",
      firstModel: "Primer modelo",
    },
    none: {
      landingPage: "Sin página de entrada registrada",
      signupPage: "Sin página de registro registrada",
      firstModel: "Sin modelo registrado",
    },
    signups: "Registros",
    signupsHint: "Cuentas creadas en el periodo",
    paidSignups: "Registros que pagan",
    paidSignupsHint: "Registros del periodo que ya han pagado",
    firstPurchases: "Primeras compras",
    firstPurchasesHint:
      "Primer pago en el periodo, sin importar la fecha de registro",
    payRate: "Tasa de pago",
    coverage: "Atribuidos",
    coverageHint: "Registros con página registrada",
    coverageModelHint:
      "Registros con primer modelo registrado. Se registra desde el 05/12/2026.",
    tableTitle: "Top {{count}} por {{dimension}}",
    tableSubtitle:
      "Ordenado por registros. Tasa de pago = registros que pagan / registros de la misma fila.",
    empty: "Sin registros ni primeras compras en este periodo.",
  },
};
