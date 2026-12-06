import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Inicio" },
  meta: {
    defaultTitle: "Chat de IA sin censura | unbottled.ai",
    category: "AI Chat Platform",
    description:
      "Chat de IA sin censura con {{modelCount}} modelos convencionales, abiertos y abliterados en unbottled.ai. Tú eliges el filtro por chat. Créditos gratis al inicio.",
    imageAlt: "unbottled.ai: Plataforma de Chat de AI sin censura",
    keywords:
      "AI sin censura, AI chat, GPT-4, Claude, Gemini, AI modelos, sin filtros, conversaciones AI honestas, AI",
  },
  structuredData: {
    app: {
      description:
        "AI chat con modelos {{modelCount}} de laboratorios {{providerCount}}: estándar, abierto y sin censura. Elige el nivel de filtro por chat. Paga por uso con créditos. Fuente abierta y auto-hostable.",
      freeOffer:
        "{{guest}} créditos gratis por mes sin cuenta, {{signedIn}} con una cuenta gratuita, {{max}} con una cuenta gratuita y el boletín informativo. No se necesita tarjeta.",
      yearlyName: "{{plan}} anual",
      yearlyDescription:
        "Créditos {{subCredits}} por mes, facturado anualmente",
      features: {
        models:
          "Modelos de IA convencionales, abliterados y sin censura en una sola cuenta",
        filter:
          "Nivel de filtro elegido por el usuario en cada chat; modelos sin censura tras confirmar una vez la mayoría de edad",
        media:
          "Modelos de imagen, vídeo, música, voz y transcripción con los mismos créditos",
        api: "API compatible con OpenAI y Anthropic",
        openSource:
          "Código abierto (MIT para la app, GPL-3.0 para el núcleo del framework) y autoalojable",
        privacy:
          "Datos en nuestros propios servidores en Alemania; los chats de incógnito se quedan en el navegador",
      },
    },
    pricing: {
      name: "Planes y créditos {{appName}}",
      description:
        "Créditos gratis cada mes, {{planCount}} planes mensuales y paquetes para recargar. Un solo saldo para {{modelCount}} modelos de chat y para los modelos de imágenes, video, música y voz.",
    },
    organization: {
      types: {
        organization: "Organización",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "Servicio al Cliente",
      },
    },
  },
  constants: {
    languages: {
      it: "Italiano",
      es: "Español",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Portugués",
      id: "Indonesio",
      en: "Inglés",
      de: "Alemán",
      pl: "Polaco",
      fr: "Francés",
    },
  },
};
