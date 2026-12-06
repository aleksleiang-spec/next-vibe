import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas a uncensored.ai (2026): modelos, precio y API",
    description:
      "Alternativas a uncensored.ai: {{appName}} (con UncensoredLM), Venice, NanoGPT, FreedomGPT, Gab AI y LM Studio en modelos, API, medios y privacidad.",
    category: "Comparativa",
    imageAlt: "Comparativa de alternativas a uncensored.ai lado a lado",
    keywords:
      "alternativas a uncensored.ai, alternativa a uncensored.ai, alternativa UncensoredLM, chat IA sin censura, API IA sin censura, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "8 min de lectura",
    title: "Alternativas a uncensored.ai con más modelos y medios",
    subtitle:
      "{{count}} alternativas y {{appName}}, comparadas según lo que indican sus propias páginas de precios, API y privacidad.",
  },
  intro: {
    lead: "uncensored.ai ofrece un solo modelo sin rodeos (UncensoredLM) con contexto de 32K y una tarifa plana Pro. Si también necesitas modelos abliterados de razonamiento, generación de imagen o vídeo, o una API multimodelo estándar, una app de un único modelo se queda corta enseguida.",
    p2: "Aquí tienes las alternativas reales revisadas en sus propias páginas. Datos de competidores a {{date}}, uncensored.ai comprobado de nuevo el {{uaiDate}}. Transparencia total: servimos UncensoredLM mediante la API de uncensored.ai dentro de {{appName}}, junto a {{veniceModels}} modelos de Venice y modelos punteros convencionales, así que también indicamos dónde gana uncensored.ai.",
  },
  uai: {
    title: "Qué te ofrece uncensored.ai",
    intro:
      "Datos de las páginas y paquetes propios de uncensored.ai, verificados el {{uaiDate}}.",
    model:
      "Modelo: un único modelo (uncensored-lm) con ventana de contexto de 32.768 tokens. Sin selector para modelos abliterados ni convencionales.",
    price:
      "Precio: plan gratuito con límite diario de respuestas (3 al día por defecto). Pro cuesta {{proPrice}} al mes o {{annualPrice}} al año, anunciado con precio bloqueado de por vida.",
    api: "API: cuerpo de solicitud estilo OpenAI en un endpoint Supabase a {{apiPrice}} por petición (1 $ = 20 créditos, recarga mínima de 5 $), facturada aparte de Pro.",
    media:
      "Medios: modo de voz y análisis de imágenes o documentos dentro de la app. No publica generación de imágenes ni vídeo.",
    privacy:
      "Privacidad: afirma que los datos nunca se venden ni ceden y que las peticiones de IA solo envían el texto sin nombre ni correo. Los plazos completos de retención no eran accesibles el {{uaiDate}} porque las páginas legales requieren renderizado en cliente.",
    why: "Por qué la gente busca alternativa: necesita ventanas de contexto mayores, mejores modelos para código o análisis, generación de imagen y vídeo, o una sola API estándar OpenAI y Anthropic.",
  },
  criteria: {
    title: "Qué comparar antes de cambiar",
    intro: "Cinco comprobaciones concretas deciden la mejor opción.",
    models:
      "Modelos: ¿un modelo propio o pesos abliterados y modelos líderes convencionales en el mismo chat?",
    context:
      "Contexto: 32K tokens bastan para charlas cortas, pero novelas, código y roleplay largo piden entre 128K y 1M.",
    api: "API: tarifa fija por petición frente a cobro por token, y compatibilidad directa con SDK de OpenAI y Anthropic.",
    media:
      "Medios: si además necesitas generación de imágenes sin censura, clips de vídeo, voz o transcripción de audio.",
    privacy:
      "Privacidad: historial incógnito local en el navegador, política clara de retención o ejecución local en tu GPU.",
  },
  table: {
    title: "Todas las opciones, cara a cara",
  },
  us: {
    title: "{{appName}}: UncensoredLM y {{modelCount}} modelos en un chat",
    intro:
      "Conserva UncensoredLM y suma modelos abliterados, modelos líderes convencionales y herramientas multimedia bajo un mismo saldo.",
    models:
      "Modelos: {{uncensored}} modelos sin censura junto a {{mainstream}} convencionales y {{open}} abiertos. {{ownModel}} está entrenado con libros y documentos prohibidos en el internet convencional, lo que da lugar a un modelo con posturas políticas contrarias.",
    switch:
      "Cambia de modelo a mitad de conversación: pregunta a {{ownModel}} y contrasta código o datos con Claude, GPT, Gemini o un modelo abliterado de 1M de contexto.",
    media:
      "Medios integrados: generación de imágenes sin censura, vídeo, voz, música y transcripción de audio desde el mismo saldo de créditos.",
    price:
      "Precio: {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con cuenta gratuita y {{maxCredits}} con boletín. Planes desde {{subPrice}} al mes.",
    api: "API: OpenAI Chat Completions, Responses y Anthropic Messages con una clave, desbloqueada con cualquier plan desde {{apiSubPrice}} al mes.",
    weak: "Dónde gana uncensored.ai: si chateas intensivamente cada día solo con UncensoredLM, su tarifa plana Pro de {{proPrice}} y su app móvil con voz pueden salir más baratas que pagar por mensaje.",
    versusLink: "{{appName}} vs uncensored.ai: comparativa detallada",
    ownLink: "Ver especificaciones y precio en vivo de {{ownModel}}",
    hubLink: "IA sin censura: todos los modelos con contexto y precio",
  },
  list: {
    title: "Las {{count}} alternativas, una por una",
    intro:
      "Verificadas en las páginas oficiales de cada servicio el {{date}}. Modelos, reglas de filtro, privacidad y precios vigentes.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    privacy: "Privacidad:",
    price: "Precio:",
    priceValue: "Plan gratis: {{free}}. De pago: {{plans}}.",
    pro: "Lo mejor:",
    con: "El punto débil:",
    forWho: "Elígela si:",
    versusLink: "{{appName}} vs {{name}}: comparativa completa",
    visit: "Visitar {{name}}",
  },
  privacy: {
    title: "Privacidad: promesas en la nube frente a control local",
    intro:
      "Comprueba dónde se guarda tu historial y qué servidor procesa cada prompt.",
    uai: "uncensored.ai separa los datos de cuenta de las peticiones al modelo y cifra mensajes entre usuarios, pero su API exige cuenta y créditos.",
    us: "En {{appName}}, los chats incógnito se guardan en el almacenamiento local de tu navegador sin registro. Al borrar los datos del navegador desaparecen.",
    transit:
      "Cualquier servicio alojado envía tu prompt al servidor que ejecuta el modelo. Solo un entorno local como LM Studio u Ollama mantiene todo en tu equipo.",
    callout:
      "El historial local en navegador evita guardar conversaciones en bases de datos externas, pero el servidor de inferencia siempre lee el prompt para responder.",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es la mejor alternativa a uncensored.ai?",
      a: "Si quieres mantener UncensoredLM y añadir modelos abliterados, IA convencional, imagen, vídeo y API OpenAI/Anthropic en un solo sitio, {{appName}} es el paso más directo. Para privacidad en navegador con modelos propios destaca Venice; para pago por uso con cripto, NanoGPT; para control offline total, LM Studio.",
    },
    sameModel: {
      q: "¿Puedo seguir usando UncensoredLM en otra plataforma?",
      a: "Sí. {{appName}} integra {{ownModel}} directamente junto a {{uncensored}} modelos sin censura y {{mainstream}} convencionales, para cambiar de modelo dentro del mismo hilo sin pagar dos suscripciones.",
    },
    free: {
      q: "¿Qué alternativa a uncensored.ai ofrece mejor plan gratuito?",
      a: "uncensored.ai limita por defecto a 3 respuestas gratis al día. {{appName}} ofrece {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con cuenta y {{maxCredits}} con boletín. LM Studio es totalmente gratis en tu propia GPU.",
    },
    api: {
      q: "¿Qué alternativa tiene mejor API sin censura?",
      a: "uncensored.ai cobra {{apiPrice}} por petición para un solo modelo de 32K en un endpoint propio. {{appName}}, Venice, NanoGPT y OpenRouter ofrecen APIs estándar compatibles con OpenAI para decenas de modelos, y {{appName}} suma el formato Anthropic Messages.",
    },
    media: {
      q: "¿Las alternativas a uncensored.ai generan imágenes o vídeo?",
      a: "Sí. {{appName}}, Venice y NanoGPT incluyen generación de imagen, vídeo y audio junto al chat sin censura, mientras uncensored.ai se centra en chat de texto y modo de voz.",
    },
    private: {
      q: "¿Puedo probar una alternativa sin crear cuenta?",
      a: "Sí. En {{appName}} puedes abrir un chat incógnito al instante con {{guestCredits}} créditos gratis e historial local en tu navegador. LM Studio y Ollama funcionan en local sin registro.",
    },
    kindsLink: "Abliterados, ajustados o con datos propios: los tres tipos",
    apiLink: "API de IA sin censura: compatible con OpenAI y Anthropic",
  },
  cta: {
    title: "Quédate con UncensoredLM. Suma Claude, GPT y modelos abliterados.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes sin registro. Prueba {{ownModel}}, modelos abliterados e IA puntera en una sola pestaña.",
    start: "Iniciar chat incógnito",
    models: "Ver todos los modelos sin censura",
  },
};
