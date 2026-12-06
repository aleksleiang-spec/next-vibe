import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Crea apps de IA open source con next-vibe | {{appName}}",
    category: "Desarrolladores",
    description:
      "next-vibe convierte cada endpoint en formulario web, comando CLI, herramienta MCP, pantalla nativa y skill de IA. Automatiza tu trabajo diario.",
    imageAlt: "next-vibe, plataforma para desarrolladores: {{appName}}",
    keywords:
      "next-vibe, automatización con IA, plataforma para desarrolladores, automatización de negocios, integración ERP, automatización de producción, {{appName}}",
    ogTitle: "Desarrolla con next-vibe: {{appName}}",
    ogDescription:
      "Una base de código. Todas las superficies. Automatiza líneas de producción, ERP y flujos de escritorio: todo lo que una persona hace en un ordenador.",
    twitterTitle: "Desarrolla con next-vibe: {{appName}}",
    twitterDescription:
      "Una base de código. Todas las superficies. Automatiza líneas de producción, ERP y flujos de escritorio: todo lo que una persona hace en un ordenador.",
  },

  hero: {
    eyebrow: "Carreras",
    title: "Sin bolsa de empleo. El trabajo está abierto.",
    subtitle:
      "Aquí no hay vacantes. El trabajo está abierto: lleva next-vibe a tus clientes, automatiza tareas reales y gana dinero con las habilidades que publiques. Todo lo que necesitas está en GitHub.",
    ctaPrimary: "Empieza a desarrollar",
    ctaSecondary: "Lee la documentación",
  },

  audience: {
    title: "Quién desarrolla con next-vibe",
    items: {
      freelancers: {
        title: "Profesionales independientes y agencias",
        description:
          "Entrega a tus clientes herramientas con IA sin montar backends, CLIs e interfaces por separado. Una base de código, todas las superficies.",
      },
      businessDevs: {
        title: "Desarrolladores empresariales",
        description:
          "Conecta tu ERP, tu CRM o cualquier sistema interno a flujos de trabajo con IA. Entran datos, salen decisiones. Sin código pegamento.",
      },
      industrialDevs: {
        title: "Industria y sistemas embebidos",
        description:
          "Automatiza la configuración de dispositivos en líneas de producción. Lanza habilidades de IA cuando salta un sensor. Mide con Vibe Sense, actúa con Autopilot.",
      },
      enterpriseDevs: {
        title: "Equipos de empresa",
        description:
          "Cambia un montón de herramientas sueltas por una sola plataforma. Interfaz web, CLI, MCP, app nativa: el mismo endpoint, cero duplicación.",
      },
    },
  },

  useCases: {
    title: "Lo que puedes construir",
    items: {
      erpIntegration: {
        title: "Integración con ERP y sistemas de empresa",
        description:
          "Pasa datos de producción a una habilidad de IA que clasifica defectos, actualiza el inventario o lanza flujos de reposición. Tu endpoint hace de puente.",
      },
      desktopAutomation: {
        title: "Automatización completa de escritorio",
        description:
          "next-vibe puede controlar todo el escritorio, navegador incluido. Rellenar formularios, scraping, navegación, operaciones con archivos: lo programas una vez y funciona en cualquier sitio.",
      },
      productionLine: {
        title: "Automatización de la línea de producción",
        description:
          "Configura dispositivos a distancia mediante un endpoint. Lanza controles de calidad con Vibe Sense. Cuando una medición supera un umbral, responde una habilidad de IA.",
      },
      autopilotScheduling: {
        title: "Acciones de IA programadas",
        description:
          "Autopilot ejecuta tus habilidades según un calendario. Consulta una fuente de datos cada hora, resume los logs de la noche, envía alertas cuando aparecen anomalías.",
      },
      vibeSenseMonitoring: {
        title: "Pipelines medir → decidir → actuar",
        description:
          "Vibe Sense mide cualquier cosa: producción de una máquina, estado de una API, longitud de una cola. Pasa la lectura a una habilidad. La habilidad decide. Un endpoint actúa.",
      },
      skillEconomy: {
        title: "Vende lo que construyes",
        description:
          "Empaqueta tu automatización como habilidad. Comparte el enlace. Gana el 10% de cada pago de cada usuario que se registre con él: recurrente, mientras siga pagando.",
      },
    },
  },

  architecture: {
    title: "Una definición. Cada superficie.",
    subtitle:
      "Escribe un archivo definition.ts por función. El framework genera todo lo demás.",
    surfaces: {
      web: "Formulario web",
      cli: "Comando CLI",
      mcp: "Herramienta MCP",
      native: "Pantalla nativa",
      cron: "Cron job",
      ai: "Habilidad que la IA puede llamar",
    },
    description:
      "La plataforma se detecta en tiempo de ejecución. El mismo endpoint que muestra una interfaz web a una persona se convierte en una herramienta que un agente de IA puede llamar. Sin código extra.",
  },

  referral: {
    title: "Constrúyelo. Compártelo. Gana con ello.",
    description:
      "Cada habilidad que compartes lleva tu enlace de referido. Un 10% de cada pago de los usuarios que traes. Más un 5% cuando el enlace de otra persona trae a alguien a tu habilidad. Recurrente, mientras sigan pagando.",
    cta: "Cómo funciona la economía de habilidades",
  },

  cta: {
    title: "Empieza con un endpoint.",
    subtitle:
      "Añade next-vibe a un proyecto existente en minutos. O parte de la plantilla base y despliega hoy mismo una herramienta completa para todas las superficies.",
    primary: "Empieza ya",
    secondary: "Lee las entradas del blog",
  },

  // kept for type compatibility
  post: {
    title: "Desarrolla con next-vibe",
    description: "Endpoint de la plataforma para desarrolladores",
    form: {
      title: "Configuración",
      description: "Configura los parámetros",
    },
    response: {
      title: "Respuesta",
      description: "Datos de respuesta",
    },
    errors: {
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Inicia sesión para continuar",
      },
      validation: {
        title: "Error de validación",
        description: "Parámetros de solicitud no válidos",
      },
      server: {
        title: "Error del servidor",
        description: "Ocurrió un error interno del servidor",
      },
      unknown: {
        title: "Error desconocido",
        description: "Ocurrió un error desconocido",
      },
      network: {
        title: "Error de red",
        description: "Ocurrió un error de red",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "No tienes acceso",
      },
      notFound: {
        title: "No encontrado",
        description: "No se encontró el recurso",
      },
      conflict: {
        title: "Conflicto",
        description: "Hay un conflicto entre los datos",
      },
    },
    success: {
      title: "Operación completada",
      description: "La operación se completó correctamente",
    },
  },
};
