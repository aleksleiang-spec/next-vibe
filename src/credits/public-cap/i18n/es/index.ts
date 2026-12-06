import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    publicCap: "public-cap",
    admin: "admin",
  },
  get: {
    perDayUnit: "créditos/día",
    lead: "Visitante",
    ip: "Dirección IP",
    globalCap: "Límite diario alcanzado",
    leadCap: "Límite de visitante alcanzado",
    ipCap: "Límite de IP alcanzado",
    singleRequest: "Solicitud demasiado cara",
    taper: "Reducción: se ofreció un modelo más ligero",
    newcomerOnly: "Reservado para recién llegados",
    failClosed: "Bloqueado, falló la comprobación del límite",
    poolReserved: "Créditos reservados",
    threshold80: "80 % del límite usado",
    threshold100: "Límite agotado",
    other: "Otro",
    changeCap: "Cambiar límite",
    limits: "Límites",
    capHint: "Compartido por todos los visitantes sin plan de pago",
    usedOfCap: "{{used}} de {{cap}} usados",
    exceededHint:
      "Los visitantes gratuitos quedan bloqueados hasta el reinicio diario.",
    resetAt: "Último reinicio {{time}}",
    title: "Consigue el Cap Público de Libre Tier",
    titleShort: "Cap de Tier libre",
    description: "Ver el gasto de crédito global de hoy en día y la tapa",
    container: {
      title: "Público Free-Tier Daily Cap",
      description:
        "Límite de gasto diario mundial para usuarios no remunerados",
    },
    spendToday: {
      content: "Pasado hoy",
    },
    capAmount: {
      content: "Capitán diario",
    },
    remainingToday: {
      content: "Permanecer hoy",
    },
    percentUsed: {
      content: "Usado",
    },
    lastResetAt: {
      content: "Última reiniciación en",
    },
    capExceeded: {
      content: "Cap Exceed",
    },
    perLeadCap: { content: "Capa Per-Lead" },
    perIpCap: { content: "Per- IP Cap" },
    topSpenders: { content: "Top Free Spenders Today" },
    recentEvents: { content: "Eventos recientes de Cap" },
    noData: "Nada todavía hoy.",
    success: {
      title: "Estado de la capa",
      description:
        "Estado público de gorro de nivel libre recuperado con éxito",
    },
    errors: {
      validation: {
        title: "Error de validación",
        description: "Parámetros de solicitud no válidos",
      },
      network: {
        title: "Error de red",
        description: "La conexión de red falló",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Inicia sesión para continuar",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "Acceso de los administradores necesario",
      },
      notFound: {
        title: "No encontrado",
        description: "Configuración de capas no encontrada",
      },
      server: {
        title: "Error del servidor",
        description: "Fallado para recuperar el estado de la tapa",
      },
      unknown: {
        title: "Error desconocido",
        description: "Ocurrió un error inesperado",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Tienes cambios sin guardar",
      },
      conflict: {
        title: "Conflicto",
        description: "Conflicto de recursos",
      },
    },
  },
  post: {
    perDayUnit: "créditos al día",
    back: "Volver",
    decrease: "Reducir en 100",
    increase: "Aumentar en 100",
    title: "Actualización Público Cap de acceso libre",
    titleShort: "Actualizar Cap",
    description:
      "Actualizar la tapa global de gasto de crédito diario para usuarios no pagados",
    capAmount: {
      label: "Cap diario (créditos)",
      description:
        "Créditos máximos Los usuarios que no pagan pueden gastar colectivamente por día",
      placeholder: "por ejemplo 500",
    },
    perLeadCap: {
      label: "Per-Lead Daily Cap (créditos)",
      description:
        "Créditos máximo gratis que un huésped/palabra puede quemar por día",
      placeholder: "por ejemplo 20",
    },
    perIpCap: {
      label: "Per- IP Daily Cap (créditos)",
      description: "Máximas créditos gratis un IP puede quemar por día",
      placeholder: "por ejemplo 40",
    },
    message: {
      content: "Resultado",
    },
    success: {
      title: "Actualizado Cap",
      description: "Gorra diaria actualizada con éxito",
    },
    errors: {
      validation: {
        title: "Error de validación",
        description: "La cantidad de la tapa debe ser un número positivo",
      },
      network: {
        title: "Error de red",
        description: "La conexión de red falló",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Inicia sesión para continuar",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "Acceso de los administradores necesario",
      },
      notFound: {
        title: "No encontrado",
        description: "Configuración de capas no encontrada",
      },
      server: {
        title: "Error del servidor",
        description: "Failed to update cap",
      },
      unknown: {
        title: "Error desconocido",
        description: "Ocurrió un error inesperado",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Tienes cambios sin guardar",
      },
      conflict: {
        title: "Conflicto",
        description: "Conflicto de recursos",
      },
    },
  },
  repository: {
    capUpdated: "Juego de tapas diarias a créditos {{capAmount}}",
    capExceeded:
      "La cuota gratuita de hoy no alcanza para esta solicitud. Vuelve a intentarlo mañana o usa créditos de pago.",
    leadCapExceeded:
      "Has alcanzado el límite gratuito diario en este dispositivo o red. Tus créditos gratuitos siguen en tu cuenta y vuelven a funcionar mañana. Los créditos de pago funcionan al instante.",
    newcomersOnly:
      "Los créditos gratis de hoy casi se han agotado, así que lo que queda es para quienes llegan por primera vez. Tus créditos gratis vuelven tras el reinicio diario. Los de pago funcionan al instante.",
    reservedByRunningReply:
      "Tus créditos gratuitos aún cubren una respuesta en curso. Espera a que termine y vuelve a enviar.",
    heldByRunningReply:
      "Otra respuesta todavía está usando tus créditos. Espera a que termine y vuelve a enviar.",
    capUnavailable:
      "Los créditos gratuitos no están disponibles en este momento. Inténtalo de nuevo más tarde.",
    getCapFailed: "Failed to retrieve free-tier cap settings",
    updateCapFailed: "Failed to update free-tier cap",
    incrementFailed: "Failed to record free-tier spend",
  },
};
