import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} en {{count}} datos",
  intro:
    "La versión corta. Cada número se lee en directo de nuestro catálogo de modelos y nuestra lista de precios.",
  facts: {
    what: "{{appName}} es una plataforma de chat con IA sin censura: {{modelCount}} modelos de chat de {{labCount}} laboratorios en una sola cuenta ({{currentCount}} actuales: {{mainstream}} convencionales, {{open}} abiertos, {{uncensored}} sin censura), además de {{mediaCount}} modelos de imagen, vídeo, música y voz con los mismos créditos.",
    filter:
      "Tú eliges el nivel de filtro: el modelo por chat, incluso por mensaje. Los modelos sin censura se desbloquean tras confirmar una sola vez que eres mayor de 18 años, sin ninguna capa de negativas nuestra encima. Los modelos convencionales mantienen los filtros de su fabricante.",
    kinds:
      "Dos tipos de sin censura. {{refusalsRemoved}} modelos son modelos convencionales o abiertos sin negativas (abliterados o ajustados): mismo entrenamiento, simplemente responden. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
    kindsRefusalsOnly:
      "Aquí, sin censura significa modelos convencionales o abiertos sin negativas (abliterados o ajustados): mismo entrenamiento, simplemente responden.",
    free: "Gratis cada mes, sin tarjeta: {{guestCredits}} créditos sin cuenta, {{freeCredits}} con una cuenta gratuita, {{maxCredits}} con una cuenta gratuita y la suscripción al boletín confirmada.",
    plans:
      "Planes: {{planList}} al mes, desde {{subCredits}} créditos. 1 crédito = {{creditValue}}, y cada página de modelo muestra su precio por mensaje.",
    packs:
      "Los paquetes de créditos ({{packPrice}} por {{packCredits}} créditos) recargan una suscripción activa y no caducan nunca.",
    api: "API: endpoints compatibles con OpenAI y Anthropic para chat, imágenes, vídeo, voz y música en {{apiBaseUrl}}. Cualquier plan la desbloquea, desde {{apiSubPrice}} al mes. Los créditos gratis, no.",
    payment: "Pago: {{payment}}.",
    privacy:
      "Privacidad: cuentas, chats y archivos están en nuestros propios servidores en Alemania. Los chats de incógnito se quedan en tu navegador. Sin rastreadores de terceros ni píxeles publicitarios.",
    openSource:
      "Fundado en {{foundedYear}}. Código abierto: MIT para la app, GPL-3.0 para el núcleo del framework next-vibe. Autoalójalo con git clone, bun install y vibe dev. La configuración se hace en el navegador.",
  },
  payment: {
    stripe: "tarjeta con Stripe",
    whop: "tarjeta con Whop",
    nowpayments: "cripto con NOWPayments",
    nowpaymentsCards: "cripto y tarjeta con NOWPayments",
  },
};
