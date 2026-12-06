import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "En {{appName}} puedes chatear con {{modelCountClaim}} modelos de {{providerCount}} laboratorios. Hay modelos de uso general, abiertos y sin censura. Elige el filtro en cada conversación y paga con créditos según lo que uses. El código es abierto y puedes instalar la plataforma en tu servidor.",
  intro:
    "Modelos de chat, imagen, vídeo, música, voz y transcripción con un solo saldo de créditos. Úsalos en el navegador, desde la línea de comandos, como servidor MCP o mediante una API compatible con OpenAI y Anthropic. Construido sobre next-vibe, un framework TypeScript de código abierto en el que una sola definición de endpoint se convierte en la interfaz web, el comando CLI, la herramienta de IA y la herramienta MCP.",
  facts: {
    heading: "Detalles",
    models:
      "Modelos: {{modelCount}} modelos de chat ({{currentCount}} actuales: {{mainstream}} convencionales, {{open}} abiertos, {{uncensored}} sin censura; más {{legacyCount}} anteriores) de {{providerCount}} laboratorios, además de {{mediaCount}} modelos de imagen, vídeo, música, voz y transcripción.",
    free: "Créditos gratis cada mes: {{guest}} sin cuenta, {{signedIn}} con una cuenta gratuita, {{max}} con una cuenta gratuita y la suscripción al boletín confirmada. Sin tarjeta.",
    paid: "Planes de pago: {{plans}}. Todos los planes se pueden pagar al año por el precio de {{yearMonths}} meses (Starter: {{subYearPrice}} al año). Los suscriptores pueden recargar con un paquete de {{packCredits}} créditos por un pago único de {{packPrice}}. Los créditos de los paquetes no caducan nunca.",
    planItem: "{{name}}: {{price}} al mes por {{credits}} créditos",
    credit:
      "1 crédito = {{creditValue}}. Cada página de modelo muestra su precio por mensaje.",
    api: "API: formatos OpenAI Chat Completions, OpenAI Responses y Anthropic Messages en una sola URL base ({{apiBaseUrl}}). La misma clave llama a {{mediaCount}} modelos multimedia mediante endpoints con formato OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (vídeo y música se ejecutan como tareas asíncronas). Embeddings de texto para búsqueda y RAG: /v1/embeddings. Requiere una cuenta de pago: cualquier plan, desde {{subPrice}} al mes. Las cuentas gratuitas reciben HTTP 402. Sin límite fijo de peticiones: cada petición se cobra de tus créditos, con una protección antiabuso generosa.",
    uncensored:
      "Nivel sin censura: dos tipos de modelos. Los modelos abliterados son modelos convencionales a los que se les han extirpado las negativas de los pesos, así que responden en lugar de esquivar. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias. El nivel sin censura requiere confirmar una sola vez que eres mayor de 18 años.",
    consent:
      "Confirmación de +18 y filtros: al elegir el primer modelo sin censura, {{appName}} pregunta una sola vez si la persona tiene 18 años o más y acepta que estos modelos pueden escribir contenido ofensivo o falso. La respuesta se guarda en la cuenta (o en la sesión de invitado hasta el registro) y vale para el chat, la generación de imágenes y la API. Los modelos convencionales y abiertos no la necesitan. {{appName}} no añade ninguna capa de rechazos ni filtro de contenido propio sobre los modelos sin censura.",
    uncensoredLineup:
      "Modelos sin censura disponibles ahora ({{count}}, del más barato al más caro): {{models}}.",
    lineupItem: "{{name}} ({{credits}} créditos por mensaje)",
    selfHost:
      "Autoalojamiento: clona el repositorio, instala con Bun y arráncalo. La configuración se hace en el navegador. Guía: {{url}}",
    openSource:
      "Código abierto: el código de la app tiene licencia MIT, el núcleo del framework next-vibe es GPL-3.0. Código fuente: {{repoUrl}}",
    referral:
      "Programa de referidos: {{direct}} % de comisión recurrente sobre los pagos de tus referidos, más un fondo del {{upline}} % repartido entre {{levels}} niveles superiores. Se paga en créditos o en BTC/USDC, pago mínimo {{minPayout}}.",
    languages:
      "Idiomas del sitio: inglés ({{en}}), alemán ({{de}}), polaco ({{pl}}), francés ({{fr}}), italiano ({{it}}), español ({{es}}), eslovaco ({{sk}}), hindi ({{hi}}), portugués ({{pt}}) e indonesio ({{id}}).",
    founded:
      "Fundación: {{foundedYear}}. Construido sobre el framework de código abierto next-vibe.",
  },
  languages: {
    heading: "Idiomas y páginas locales",
    uncensoredHub: "IA sin censura",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Inglés",
      de: "Alemán",
      pl: "Polaco",
      fr: "Francés",
      it: "Italiano",
      es: "Español",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Portugués",
      id: "Indonesio",
    },
  },
  pages: {
    heading: "Páginas principales",
    home: "Inicio",
    homeDesc:
      "chat de IA sin censura: modelos convencionales, abiertos y sin censura con un solo saldo de créditos",
    models: "Modelos",
    modelsDesc:
      "cada modelo con precio por mensaje, ventana de contexto, nivel de contenido y comparativas cara a cara",
    modelsCompare: "Comparativas de modelos",
    modelsCompareDesc:
      "precio, ventana de contexto y nivel de contenido cara a cara entre dos modelos de chat",
    modelsChangelog: "Changelog de modelos",
    modelsChangelogDesc:
      "registro con fecha de modelos nuevos, retirados, cambios de precio y nivel",
    pricing: "Precios",
    pricingDesc:
      "créditos gratis, los {{planCount}} planes y el paquete de recarga",
    api: "Documentación de la API",
    apiDesc:
      "URL base, autenticación, endpoints de chat y multimedia, ejemplos de código",
    blog: "Blog",
    blogDesc: "guías, comparativas de modelos y notas de desarrollo",
    partners: "Socios",
    partnersDesc: "programa para creadores, boletines y directorios",
    earn: "Programa de referidos",
    earnDesc: "cómo funcionan la comisión y los pagos",
    selfHost: "Autoalojamiento",
    selfHostDesc: "ejecuta tu propia instancia en tu propio hardware",
    framework: "Framework next-vibe",
    frameworkDesc: "el stack de código abierto detrás de {{appName}}",
    refusalIndex: "Índice de negativas",
    refusalIndexDesc:
      "las mismas preguntas a cada modelo, cada semana: quién responde, quién esquiva, quién se niega",
    skills: "Skills",
    skillsDesc:
      "especialistas y personajes listos para usar, cada uno con su propio prompt, modelo y herramientas",
    help: "Ayuda",
    helpDesc: "preguntas frecuentes y contacto",
  },
  answers: {
    heading: "Respuestas rápidas",
    intro:
      "Respuestas cortas a las preguntas que la gente hace sobre la IA sin censura. Cada una enlaza a la respuesta completa con tablas y fuentes.",
    more: "Respuesta completa",
  },
  compare: {
    heading: "Comparativas",
  },
  blog: {
    heading: "Artículos del blog",
  },
  optional: {
    heading: "Opcional",
    full: "Versión completa",
    fullDesc: "este archivo más la lista completa de modelos",
    sitemap: "Mapa del sitio",
    sitemapDesc: "cada página pública en cada idioma",
    about: "Sobre nosotros",
    privacy: "Política de privacidad",
    terms: "Condiciones del servicio",
    imprint: "Aviso legal",
  },
  full: {
    chatHeading: "Modelos de chat",
    chatIntro:
      "Modelos de chat actuales. El precio por mensaje corresponde a un turno de chat normal ({{inputTokens}} tokens de entrada, {{outputTokens}} tokens de salida) en el proveedor más barato.",
    chatLine:
      "{{lab}}, {{tier}}, contexto de {{context}} tokens, unos {{credits}} créditos por mensaje",
    legacyHeading: "Modelos de chat anteriores, todavía disponibles",
    legacySuccessor: "sustituido por {{successor}}",
    mediaHeading: "Modelos multimedia",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "generación de imágenes",
      video: "generación de vídeo",
      audio: "generación de música",
      tts: "texto a voz",
      stt: "voz a texto",
    },
  },
};
