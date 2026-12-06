import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA sin censura y código abierto: sobre {{appName}}",
    category: "Acerca de",
    description:
      "IA sin censura hecha en abierto: conoce al equipo de {{appName}}, cómo funcionan los filtros que eliges, el código en GitHub y nuestra privacidad.",
    imageAlt: "Acerca de {{appName}}",
    keywords: "sobre {{appName}}, IA sin censura, misión de IA, valores de IA",
    ogTitle: "IA sin censura y código abierto: sobre {{appName}}",
    ogDescription:
      "Conoce al equipo de {{appName}}: chat de IA sin censura de código abierto donde tú decides el filtro.",
    twitterTitle: "IA sin censura y código abierto: sobre {{appName}}",
    twitterDescription:
      "Chat de IA sin censura de código abierto donde tú eliges el filtro. Conoce a {{appName}}.",
  },
  hero: {
    eyebrow: "Acerca de {{appName}}",
    title: "Una IA que te responde a ti.",
    subtitle:
      "{{modelCount}} modelos, {{skillCount}} habilidades y unas {{toolCount}} herramientas. SSH, correo, automatización del navegador y tareas programadas. Pruébalo gratis en {{appName}} o ejecútalo en tu equipo.",
    ctaPrimary: "Iniciar chat",
    ctaSecondary: "Lee la bitácora",
  },
  stats: {
    models: "Modelos de IA",
    skills: "habilidades",
    tools: "herramientas",
    founded: "Fundación",
  },
  backToHome: "Volver al inicio",
  title: "Acerca de {{appName}}",
  subtitle: "Pioneros en conversaciones de IA sin censura",
  description:
    "Desde {{foundedYear}}, {{appName}} reúne modelos de IA comerciales, abiertos y sin censura, sin un equipo de políticas que decida qué puedes preguntar. Tú eliges el modelo. Tú pones el filtro.",
  values: {
    title: "Nuestros principios",
    description: "Cuatro reglas para cada función de {{appName}}.",
    excellence: {
      title: "Tú eliges el filtro",
      description:
        "Modelos convencionales, abiertos o sin censura. Elige el nivel de filtrado en cada conversación.",
    },
    innovation: {
      title: "Código abierto, de principio a fin",
      description:
        "{{appName}} funciona con next-vibe, de código abierto en GitHub. Lee el código, haz un fork y ejecútalo en tu propio hardware.",
    },
    integrity: {
      title: "Privado por defecto",
      description:
        "El modo incógnito mantiene las conversaciones en tu dispositivo. Guardamos temporalmente los archivos generados por razones técnicas. Tus datos siguen siendo tuyos.",
    },
    collaboration: {
      title: "Desarrollamos en público",
      description:
        "En el blog publicamos la hoja de ruta, las decisiones de arquitectura y los caminos sin salida. Tus sugerencias nos ayudan a decidir qué añadir.",
    },
  },
  mission: {
    title: "Tu IA. Tus reglas.",
    subtitle: "Por qué existimos",
    description:
      "Los grandes proveedores de IA filtran las preguntas y no muestran sus reglas. Creemos que los adultos pueden decidir por sí mismos. Por eso {{appName}} reúne modelos y niveles de filtrado y te deja elegir.",
    vision: {
      title: "La visión",
      description:
        "Un lugar para los mejores modelos de IA, convencionales, abiertos y sin censura. Tú decides los límites.",
    },
    approach: {
      title: "El enfoque",
      description:
        "Incorporamos rápido los mejores modelos y les damos herramientas de búsqueda, memoria y automatización. La privacidad viene de serie.",
    },
    commitment: {
      title: "El compromiso",
      description:
        "Precios transparentes, sin trucos. Puedes dejar la plataforma en cualquier momento y alojar el mismo código en tu equipo.",
    },
  },
  contact: {
    title: "¿Preguntas? Habla con nosotros.",
    description:
      "Sugerencias, colaboraciones, prensa o fallos. Una persona lee cada mensaje.",
    cta: "Contacta con nosotros",
    selfHost: "Instálalo en tu equipo.",
  },
  post: {
    title: "Sobre nosotros",
    description: "Endpoint de Sobre nosotros",
    form: {
      title: "Configuración de Sobre nosotros",
      description: "Configura los parámetros de Sobre nosotros",
    },
    response: {
      title: "Respuesta",
      description: "Datos de respuesta de Sobre nosotros",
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
