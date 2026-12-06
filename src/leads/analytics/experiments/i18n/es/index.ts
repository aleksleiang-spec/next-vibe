import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Todos los experimentos",
      modelStarterV1: "Prompts iniciales de modelo (v1)",
      pricingGuestSignupV1: "Tarjeta de invitado en precios (v1)",
      lowCreditPackNudgeV1: "Aviso de paquete con saldo bajo (v1)",
      guestCreditWallV1: "Ayuda en el límite de créditos para invitados (v1)",
    },
    gateStatus: {
      underpowered: "Muestra insuficiente",
      instrumentationAlert: "Alerta de medición",
      winner: "Ganador",
      retire: "Retirar",
      keepRunning: "Seguir midiendo",
    },
  },
  get: {
    title: "Experimentos de crecimiento",
    titleShort: "Experimentos",
    description:
      "Lectura diaria y acumulada de los experimentos activos: exposiciones humanas, clics en CTA, resultados maduros, control SRM e intervalos al 95%.",
    fields: {
      experiment: {
        label: "Experimento",
        description: "Filtra un piloto o consulta ambos juntos.",
      },
      startedAt: {
        label: "Inicio (UTC)",
        description:
          "Marca ISO-8601 en UTC. Por defecto el despliegue del 2026-11-28 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Inicio (UTC)",
      queriedAt: "Consultado (UTC)",
      experiments: "Resumen por experimento",
      daily: "Desglose diario UTC",
    },
    errors: {
      unauthorized: {
        title: "Sin autorización",
        description: "Inicia sesión como administrador para ver los datos.",
      },
      validation: {
        title: "Parámetros no válidos",
        description:
          "Indica un filtro de experimento y una fecha ISO-8601 válidos.",
      },
      server: {
        title: "Error en el informe",
        description: "No se pudo calcular el informe de experimentos.",
      },
      unknown: {
        title: "Error desconocido",
        description: "Error inesperado al cargar los resultados.",
      },
      network: {
        title: "Error de red",
        description: "No se pudo conectar con el servidor.",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "Se requiere acceso de administrador.",
      },
      notFound: {
        title: "Sin datos",
        description: "No se encontraron datos para esta consulta.",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Aplica o descarta los filtros.",
      },
      conflict: {
        title: "Conflicto",
        description: "Los datos cambiaron. Actualiza el informe.",
      },
    },
    success: {
      title: "Experimentos cargados",
      description: "Métricas de experimentos calculadas.",
    },
  },
  widget: {
    loading: "Cargando métricas de experimentos...",
    empty: "Sin exposiciones registradas desde {{startedAt}}.",
    summaryTitle: "Resumen por variante",
    dailyTitle: "Desglose diario (UTC)",
    colExperiment: "Experimento",
    colArm: "Variante",
    colDay: "Día UTC",
    colRaw: "Bruto",
    colHuman: "Humanos",
    colCrossovers: "Cruces",
    colClicks: "Clics CTA",
    colMature24h: "Maduros 24h",
    colModelUse24h: "Uso modelo 24h",
    colChat24h: "Primer chat 24h",
    colMature7d: "Maduros 7d",
    colSignups7d: "Registros (7d / obs.)",
    colPaidObs: "Pagos (obs.)",
    colPackBuyers: "Compradores de paquetes (7d / obs.)",
    colPackNetUsd: "Paquetes neto USD",
    colPackRefunds: "Reembolsos de paquetes",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Efecto {{lift}} (IC 95% {{low}} a {{high}})",
    noLiftYet: "Aún sin efecto maduro",
  },
};
