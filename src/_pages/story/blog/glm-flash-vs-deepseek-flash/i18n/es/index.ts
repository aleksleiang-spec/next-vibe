import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash o DeepSeek V4.1 Flash sin censura",
    description:
      "Dos modelos Flash sin censura y baratos, cara a cara: precio en vivo por mensaje y por millón de tokens, contexto, imágenes, herramientas y cuál elegir.",
    category: "Comparativa",
    imageAlt:
      "GLM 5.3 Flash Uncensored y DeepSeek V4.1 Flash Uncensored comparados",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash sin censura, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash sin censura, DeepSeek Flash sin censura, GLM 5.3 abliterado, DeepSeek abliterado, LLM sin censura barato, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "7 min de lectura",
    title: "GLM 5.3 Flash o DeepSeek V4.1 Flash: ¿qué Flash sin censura?",
    subtitle:
      "Los dos caballos de batalla abliterados más baratos, con precios y especificaciones en vivo desde nuestro registro. Datos de los modelos base comprobados el {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} y {{deepseekName}} son los dos modelos sin censura que casi todo el mundo prueba primero: baratos, rápidos, con 1M de tokens de contexto y sin rechazos. Vienen de laboratorios distintos y cada uno brilla en cosas distintas.",
    p2: "Los dos son abliterados: modelos convencionales a los que se les ha extirpado de los pesos el comportamiento de rechazo, con el mismo conocimiento y la misma visión del mundo. Ninguno se ha entrenado con datos nuevos. Si buscas otra visión del mundo, esa es UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
  },
  answer: {
    title: "La respuesta corta",
    glm: "Elige {{glmName}} para chatear rápido, escribir de forma creativa y preguntar sobre imágenes. Nuestro registro lo etiqueta como rápido, código, creativo y visión.",
    deepseek:
      "Elige {{deepseekName}} para análisis, código más largo y rol. Nuestro registro lo etiqueta como código, análisis, creativo y rol.",
    price:
      "En precio, ahora mismo el más barato de los dos es {{cheaperName}}. Los precios de abajo se actualizan al cargar la página.",
  },
  table: {
    title: "Cara a cara",
    intro:
      "Contexto, herramientas y precios salen de nuestro registro de modelos al generar la página. Modelo base y método, de las fuentes del final.",
    colTopic: "",
    yes: "Sí",
    no: "No",
    unknown: "Sin datos",
    contextValue: "{{tokens}} tokens, unas {{pages}} páginas",
    tokensValue: "{{input}} entrada / {{output}} salida por 1M de tokens",
    footnote:
      "Por mensaje significa un mensaje de referencia en la ruta más barata que servimos. Las preguntas cortas cuestan menos; los documentos largos, más.",
    rows: {
      base: {
        label: "Modelo base",
        glm: "GLM 5.3 Flash de Z.ai",
        deepseek: "DeepSeek V4.1 Flash de DeepSeek",
      },
      method: {
        label: "Cómo se le quitó la censura",
        glm: "Abliterado. Venice llama abliterada a su versión; NanoGPT llama a la suya fine-tune.",
        deepseek: "Abliterado, servido por Venice y NanoGPT.",
      },
      params: {
        label: "Parámetros",
        glm: "320 mil M en total, 18 mil M activos (Z.ai)",
        deepseek: "No publicados para esta versión",
      },
      context: { label: "Contexto" },
      inputs: {
        label: "Entradas",
        glm: "Texto e imágenes en la ruta principal. Algunas rutas de respaldo solo aceptan texto.",
        deepseek:
          "Texto e imágenes en la ruta principal. Algunas rutas de respaldo solo aceptan texto.",
      },
      tools: { label: "Llamadas a herramientas" },
      message: { label: "Por mensaje" },
      tokens: { label: "Por millón de tokens" },
      strengths: { label: "Destaca en" },
    },
  },
  decide: {
    title: "Cómo decidir",
    intro: "Tres situaciones cubren casi cualquier elección entre los dos.",
    glm: {
      title: "Quédate con {{glmName}} si",
      one: "Chateas mucho y quieres que cada mensaje sea barato y rápido.",
      two: "Pegas capturas, fotos o escaneos y preguntas sobre ellos.",
      three:
        "Escribes ficción o textos de marketing y quieres un modelo que no se arrugue ante temas oscuros.",
    },
    deepseek: {
      title: "Quédate con {{deepseekName}} si",
      one: "Analizas material largo: logs, contratos, artículos científicos.",
      two: "Escribes o revisas código y quieres una segunda opinión sólida junto a GLM.",
      three:
        "Llevas partidas de rol o chats largos con personajes en los que el tono debe aguantar horas.",
    },
    both: {
      title: "Usa los dos si",
      one: "La respuesta importa. Envía el mismo prompt a cada uno y compara.",
      two: "Una respuesta te huele mal. Un segundo modelo pilla los errores dichos con aplomo.",
      three:
        "Estás creando una app. Prueba los dos con tus prompts reales antes de fijar un ID de modelo en el código.",
    },
    callout:
      "No hemos publicado pruebas de velocidad de estos dos. Aquí «rápido» es la etiqueta del registro, no una medición.",
  },
  example: {
    title: "El mismo prompt en los dos",
    intro:
      "La forma más rápida de elegir: un prompt, dos modelos, lee las dos respuestas. Es solo una entrada de ejemplo; no citamos respuestas de modelos.",
    inputLabel: "Prompt de ejemplo",
    prompt:
      "Revisa este plan para una pequeña tienda online: vendo cuchillos artesanales, envío a la UE y a EE. UU. y acepto pagos con tarjeta. Enumera los riesgos legales y de pago que se me escapan, del más grave al menos grave.",
    stepOne: "Abre {{glmName}} en el chat y pega el prompt.",
    stepTwo: "Abre {{deepseekName}} en un segundo chat y pega el mismo prompt.",
    stepThree:
      "Compara: cuál nombró riesgos concretos, cuál se quedó en generalidades y de cuál te fiarías.",
    chatLink: "Abrir {{model}} en el chat",
    apiTitle: "La misma prueba por API",
    apiIntro:
      "Un script, los dos ID de modelo. Cualquier compra activa las claves de API; el uso se cobra por token de los mismos créditos.",
    docsLink: "Documentación de la API: endpoints, claves y límites",
  },
  limits: {
    title: "A qué prestar atención",
    intro: "Baratos y sin censura, con algunas pegas.",
    routes:
      "Las rutas varían. Servimos cada modelo a través de varios proveedores; una ruta de respaldo puede no aceptar imágenes. La app de chat elige una ruta compatible con tu mensaje.",
    builds:
      "Mismo nombre, versiones distintas. Cada proveedor hace su propia versión sin censura, así que las respuestas pueden variar de uno a otro.",
    worldview:
      "Los dos conservan la visión del mundo de su modelo base. Para una mirada contraria sobre política o historia, pregunta a {{ownModel}}.",
    facts:
      "Sin censura no es lo mismo que correcto. Verifica los datos que importan, sobre todo las cifras.",
  },
  price: {
    title: "Precio y cómo empezar",
    intro:
      "Ahora mismo un mensaje cuesta unos {{glmPrice}} en {{glmName}} y unos {{deepseekPrice}} en {{deepseekName}}.",
    guest:
      "Sin cuenta: {{guestCredits}} créditos gratis al mes, suficientes para probar los dos.",
    free: "Cuenta gratuita: {{freeCredits}} créditos al mes, {{maxCredits}} con la newsletter.",
    plans:
      "Planes: {{planList}} al mes. Todos los planes incluyen los dos modelos.",
    consent:
      "Los modelos sin censura piden confirmar una sola vez que eres mayor de 18 antes del primer mensaje.",
    pricingLink: "Ver planes y precios de créditos",
    modelLink: "{{model}}: especificaciones y precio en vivo",
    compareLink: "{{a}} vs {{b}}: comparativa completa",
  },
  faq: {
    title: "Preguntas frecuentes",
    which: {
      q: "¿Cuál es mejor, GLM 5.3 Flash o DeepSeek V4.1 Flash sin censura?",
      a: "Ninguno gana en todo. {{glmName}} es la opción para chatear rápido y para imágenes; {{deepseekName}}, para análisis, código y rol. Pruébalos con tu propio prompt: son dos mensajes.",
    },
    cheaper: {
      q: "¿Cuál es más barato?",
      a: "Ahora mismo, {{cheaperName}}. Los dos cuestan alrededor de un céntimo o menos por mensaje; los precios en vivo están en la tabla de arriba.",
    },
    images: {
      q: "¿Los dos leen imágenes?",
      a: "Sí, en sus rutas principales. Algunas rutas de respaldo son solo de texto. La app de chat envía los mensajes con imágenes a una ruta que las acepta.",
    },
    code: {
      q: "¿Cuál es mejor para programar?",
      a: "Los dos están etiquetados para código en nuestro registro. {{deepseekName}} suma análisis, útil para revisiones y depuración; {{glmName}} es la opción más barata para fragmentos rápidos.",
    },
    api: {
      q: "¿Cuáles son los ID de modelo para la API?",
      a: "{{glmId}} y {{deepseekId}}. Funcionan con nuestra API compatible con OpenAI en cuanto hayas comprado cualquier cosa.",
    },
    free: {
      q: "¿Puedo probarlos gratis?",
      a: "Sí. {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con cuenta. Una sola confirmación de mayoría de edad abre los dos.",
    },
    glmLink: "GLM 5.3 sin censura: ¿Flash o completo?",
    deepseekLink: "DeepSeek sin censura online: las versiones abliteradas",
    quickstartLink: "Guía rápida de la API de DeepSeek sin censura",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Datos externos de esta página, consultados el {{checked}}. Precios, contexto y soporte de herramientas salen de nuestro propio registro.",
    zaiFlash:
      "Documentación de Z.ai para GLM-5.3-Flash: 320 mil millones de parámetros en total y 18 mil millones activos, 1M de contexto.",
    veniceGlm:
      "Página del modelo en Venice: GLM 5.3 Flash Uncensored descrito como variante abliterada, con entrada de texto e imágenes.",
    nanoGlm:
      "Página del modelo en NanoGPT: el mismo nombre de modelo, descrito como fine-tune sin censura.",
    deepseekDocs:
      "Documentación de la API de DeepSeek: deepseek-flash es la snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Lista de modelos de texto de Venice: el ID propio de Venice para DeepSeek V4.1 Flash Uncensored.",
    own: "Por nuestra parte: ID de modelo, rutas, precios y soporte de herramientas, leídos en vivo del registro de modelos al generar esta página.",
  },
  cta: {
    title: "Dos mensajes y lo tienes claro",
    subtitle:
      "Envía un prompt a cada uno. {{guestCredits}} créditos gratis al mes, sin necesidad de cuenta.",
    start: "Empezar con {{cheaperName}}",
    models: "Comparar todos los modelos",
  },
};
