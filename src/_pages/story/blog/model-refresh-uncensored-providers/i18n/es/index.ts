import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Nuevos modelos IA sin censura y proveedores | {{appName}}",
    description:
      "Claude 5.5, GPT-6, Gemini 4, Grok y nuevos modelos sin censura vía NanoGPT y Venice, más generación de imágenes sin censura en {{appName}}. Prueba gratis.",
    category: "Nuevos modelos",
    imageAlt:
      "Ajustes al catálogo de modelos de {{appName}} en noviembre de 2026",
    keywords:
      "{{appName}}, Claude Opus 5.5, GPT-6, Gemini 4 Argon, Grok 4.7, IA sin censura, Venice, NanoGPT, Lustify, Chroma",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Nuevos modelos",
    readTime: "5 min de lectura",
    title: "Ya llegaron los modelos nuevos. La oferta sin censura crece.",
    subtitle:
      "Todas las familias principales pasan a una nueva generación. Se suma un segundo proveedor sin censura. Y por primera vez puedes generar imágenes sin censura.",
  },
  intro: {
    lead: "En resumen: el catálogo vuelve a estar al día. Hay {{modelCount}} modelos disponibles ahora mismo, {{uncensoredCount}} de ellos sin censura.",
    p2: "No tienes que hacer nada. ¿Tenías fijado un modelo más antiguo? Tus chats pasan solos a su sucesor.",
  },
  filter: {
    title: "Qué significa «sin censura» aquí",
    intro: "Tres niveles. Tú eliges.",
    p1: "Cada modelo tiene un nivel de contenido. Los modelos convencionales mantienen los filtros de su proveedor. Los abiertos son más permisivos. Los modelos sin censura responden sin sermones. Los hay de dos tipos. La mayoría son modelos existentes a los que se les quitaron las negativas: mismo entrenamiento, misma visión del mundo, solo que dejan de esquivar. UncensoredLM es el otro tipo: entrenado con libros y documentos prohibidos en el internet convencional, con su propia visión del mundo.",
    p2: "Nadie elige el nivel por ti. Usa un modelo convencional para trabajar y uno sin censura para la pregunta que nadie más te responde: mismo chat, misma cuenta.",
    mainstream: "Convencional",
    open: "Abierto",
    uncensored: "Sin censura",
    mainstreamBody:
      "Los filtros del proveedor siguen activos. La opción segura para trabajar.",
    openBody: "Menos negativas, aunque con algunos límites.",
    uncensoredBody: "Sin sermones ni negativas de teatro. Tú decides.",
    countLabel: "{{count}} disponibles",
  },
  lineup: {
    title: "La nueva gama",
    intro:
      "Agrupados por familia. Los modelos antiguos de estas familias ahora apuntan a las versiones nuevas.",
    claude: "Claude",
    claudeNote:
      "La nueva generación de Anthropic, del razonamiento profundo a las respuestas rápidas.",
    gpt: "GPT",
    gptNote: "La familia GPT-6 de OpenAI. Cada nivel tiene una variante Pro.",
    gemini: "Gemini",
    geminiNote:
      "El modelo insignia de Google y uno rápido y barato para el día a día.",
    grok: "Grok",
    grokNote: "Lo último de xAI: clasificado como abierto, no convencional.",
    openModels: "Modelos abiertos",
    openModelsNote:
      "Kimi, DeepSeek, GLM y MiniMax: potentes y con menos filtros.",
  },
  uncensored: {
    title: "Lo sin censura, mejorado de verdad",
    intro: "Más modelos, dos proveedores e imágenes.",
    veniceTitle: "Venice: la columna vertebral, ampliada",
    veniceBody:
      "Venice ejecuta la mayor parte de nuestro catálogo sin censura. Su modelo insignia pasó a ser {{veniceModel}}, y se sumó toda una gama:",
    nanoTitle: "NanoGPT: una segunda vía",
    nanoBody:
      "El nuevo proveedor sirve {{glm}} y {{glmFlash}} con un contexto de 1M de tokens, ofrece una segunda vía a {{deepseek}} junto a Venice y trae su propio {{mimoAbliterated}}. Si un proveedor falla, el otro toma el relevo.",
    imagesTitle: "Primeros modelos de imagen sin censura",
    imagesBody:
      "{{lustify}} y {{chroma}}, a través de Venice. Un crédito por imagen. Todos los modelos de imagen anteriores eran convencionales o abiertos.",
    warning:
      "{{model}} es el modelo con menos restricciones que hemos ofrecido nunca. Está en el nivel de contenido sin censura: solo lo tienes si lo eliges.",
  },
  underTheHood: {
    title: "Por dentro",
    intro: "Para quien quiere saber cómo funciona el cambio.",
    successorsTitle: "Los modelos antiguos pasan a su sucesor",
    successorsBody:
      "Los ids de modelo antiguos quedan marcados como legacy: ocultos en el selector, pero siguen funcionando. Los modelos fijados y las skills guardadas siguen un mapa de sucesores hasta el modelo actual, pero solo si ese sucesor está realmente disponible para ti. Si no lo está, tu elección original se mantiene. Nada de cambios silenciosos a un modelo que no tiene nada que ver.",
    pricesTitle: "Precios siempre al día",
    pricesBody:
      "Ahora consultamos los precios, las ventanas de contexto y las modalidades de Venice y NanoGPT sin claves. El antiguo modelo de Venice se desactivó por falta de precios. Si vuelve a faltar ese dato, se verá.",
    toolsTitle: "Llamadas a herramientas, sin trampas",
    toolsBody:
      "Los modelos de NanoGPT reciben llamadas a herramientas nativas. Venice Uncensored ignoró las herramientas nativas en nuestras pruebas, así que mantiene una vía de herramientas basada en prompts que sí funciona.",
  },
  cta: {
    title: "Elige un modelo. Ajusta tu filtro.",
    subtitle:
      "Todos los modelos de arriba están disponibles en el chat. Compáralos lado a lado o empieza a hablar sin más.",
    chat: "Empieza un chat",
    models: "Ver todos los modelos",
  },
};
