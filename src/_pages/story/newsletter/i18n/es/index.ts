import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  emailPlaceholder: "Escribe tu correo",
  page: {
    eyebrow: "La newsletter de {{appName}}",
    title: "Un correo al mes. Solo lo que ha cambiado.",
    description:
      "Un correo al mes de {{appName}}: nuevos modelos de IA sin censura y convencionales, mejoras de la plataforma y prompts que funcionan.",
    subtitle: "Modelos nuevos, funciones nuevas, prompts que funcionan.",
    heroDescription:
      "Modelos nuevos el mismo día que llegan, funciones que vale la pena conocer, configuraciones que dan resultados de verdad. Una vez al mes. Te das de baja con un clic.",
    invalidEmail: {
      title: "Correo no válido",
      description:
        "Esa dirección no parece correcta. Revísala y vuelve a intentarlo.",
    },
    emailProvided: {
      title: "Gestiona tu suscripción",
      description:
        "Cambia los ajustes de tu newsletter o date de baja cuando quieras.",
    },
    unsubscribeText: "¿Quieres salir?",
    unsubscribeLink: "Date de baja aquí",
    privacyNote: "Sin spam. Nunca compartimos tu dirección.",
    cta: {
      title: "Consigue el próximo número.",
      description: "Un correo al mes. Cero relleno.",
      subscribeButton: "Suscribirme",
    },
    benefits: {
      title: "Lo que llega a tu bandeja de entrada",
      subtitle: "Cuatro cosas. Nada más.",
      benefit1: {
        title: "Modelos nuevos, antes que nadie",
        description:
          "Cada modelo que añadimos: en qué destaca, cuánto cuesta y cuándo elegirlo.",
      },
      benefit2: {
        title: "Funciones recién lanzadas",
        description: "Qué ha cambiado, por qué importa y cómo usarlo hoy.",
      },
      benefit3: {
        title: "Prompts que funcionan",
        description:
          "Configuraciones y habilidades reales que dan resultados: cópialas, ajústalas, úsalas.",
      },
      benefit4: {
        title: "Ofertas solo para suscriptores",
        description: "Descuentos y acceso anticipado antes que nadie.",
      },
    },
    frequency: {
      title: "Mensual. Y punto.",
      description:
        "Un correo al mes. Date de baja cuando quieras: un clic, sin preguntas.",
    },
  },
  subscription: {
    unsubscribe: {
      title: "Cancelar suscripción",
      confirmButton: "Confirmar cancelación",
      success: "Cancelaste tu suscripción",
      error: "No pudimos cancelar tu suscripción",
    },
  },
  unsubscribe: {
    page: {
      title: "Darse de baja de la newsletter",
      description: "Nos da pena que te vayas",
      subtitle: "Gestiona tu suscripción a la newsletter",
      emailProvided: {
        title: "Confirmar cancelación",
        description: "¿Seguro que quieres darte de baja de nuestra newsletter?",
      },
      unsubscribeButton: "Cancelar suscripción",
      subscribeText: "¿Cambiaste de opinión?",
      subscribeLink: "Volver a suscribirme",
      info: {
        title: "Lo que sucede después",
        description: "Esto es lo que debes saber al darte de baja:",
        immediate: {
          title: "Efecto inmediato",
          description: "Dejarás de recibir la newsletter de inmediato.",
        },
        resubscribe: {
          title: "Volver es fácil",
          description: "Si cambias de opinión, puedes volver a suscribirte.",
        },
      },
      alternatives: {
        title: "Antes de que te vayas",
        description: "Piensa en estas alternativas:",
        subscribe: "Mejor ajusta la frecuencia de los correos",
        contact: "Cuéntanos qué podemos mejorar",
      },
    },
  },
};
