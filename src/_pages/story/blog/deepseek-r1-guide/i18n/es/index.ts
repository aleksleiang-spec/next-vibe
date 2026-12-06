import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 en 2026: ¿aún merece la pena? Su relevo",
    description:
      "DeepSeek R1 sigue online, pero ya no es lo mejor de DeepSeek. Qué es R1, qué cambiaron V4 Pro y V4.1 Flash y qué versiones sin censura usar en su lugar.",
    category: "Guía de modelos",
    imageAlt: "DeepSeek R1 junto a los modelos DeepSeek V4 actuales",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 sin censura, alternativa a DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek sin restricciones, DeepSeek abliterado, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelos",
    readTime: "6 min de lectura",
    title: "DeepSeek R1 en 2026: ¿sigue valiendo la pena o toca cambiar?",
    subtitle:
      "Qué es R1, qué lugar ocupa hoy en nuestro catálogo y qué modelo DeepSeek abrir en su lugar. Especificaciones y precios en vivo de los cinco.",
  },
  intro: {
    lead: "DeepSeek R1 popularizó los modelos de razonamiento abiertos a principios de 2025. Sigue funcionando en {{appName}}, pero lo marcamos como heredado: los modelos DeepSeek más nuevos hacen lo mismo con más contexto y a menor precio.",
    p2: "Si buscabas DeepSeek sin censura: R1 no lo es. Está en nuestro nivel Abierto, con menos restricciones que ChatGPT pero con los rechazos entrenados intactos. Las versiones sin censura de abajo los tienen eliminados.",
  },
  answer: {
    title: "La respuesta corta",
    status:
      "{{r1Name}} sigue funcionando: unos {{r1Price}} por mensaje, {{r1Context}} tokens de contexto, solo texto. Lo marcamos como heredado.",
    instead:
      "Para el razonamiento difícil, usa {{proName}}. Para el trabajo diario barato, {{flashName}}, por unos {{flashPrice}} el mensaje.",
    uncensored:
      "Para DeepSeek sin rechazos, usa {{uncensoredName}}, por unos {{uncensoredPrice}} el mensaje, tras confirmar una sola vez que eres mayor de 18.",
  },
  what: {
    title: "Qué es R1",
    intro: "Según las fichas de modelo de la propia DeepSeek.",
    release:
      "DeepSeek lo lanzó en enero de 2025 como modelo de razonamiento de pesos abiertos con licencia MIT.",
    size: "Un modelo mixture-of-experts: 671 mil millones de parámetros en total, unos 37 mil millones activos por token.",
    update:
      "Actualizado en mayo de 2025 como R1-0528, la versión a la que enrutamos hoy.",
    thinking:
      "Escribe su razonamiento antes de responder. Eso ayuda en matemáticas y lógica, y cuesta tokens de salida extra en cada respuesta.",
  },
  models: {
    title: "R1 y la gama DeepSeek actual",
    intro:
      "Nivel, parámetros, contexto, entrada de imágenes y precio por mensaje, leídos en vivo de nuestro registro al cargar la página.",
    colModel: "Modelo",
    colTier: "Nivel",
    colParams: "Parámetros",
    colContext: "Contexto",
    colImages: "Lee imágenes",
    colPrice: "Por mensaje",
    legacy: "Heredado: sigue online, sustituido por modelos más nuevos",
    reasoning: "Etiquetado para razonamiento",
    paramsValue: "{{count}} mil M",
    unknown: "No publicado",
    yes: "Sí",
    no: "No",
    footnote:
      "Cada nombre enlaza a su ficha completa. Por mensaje significa un mensaje de referencia en la ruta más barata que servimos.",
  },
  switch: {
    title: "A qué cambiar",
    intro: "Elige según para qué usabas R1.",
    reasoning: {
      title: "Razonamiento difícil, matemáticas, código largo: {{proName}}",
      body: "1,6 billones de parámetros y {{proContext}} tokens de contexto, pensado para analizar bases de código completas y tareas en varios pasos. Unos {{proPrice}} por mensaje.",
    },
    cheap: {
      title: "Preguntas diarias y código rápido: {{flashName}}",
      body: "Etiquetado como rápido, lee imágenes, unos {{flashPrice}} por mensaje: más barato que R1 para la mayoría de los chats.",
    },
    uncensored: {
      title: "Sin rechazos: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash sin los rechazos. El mismo conocimiento, sin sermones. {{csfName}} es una segunda versión abliterada etiquetada para razonamiento.",
    },
    keep: {
      title: "Cuándo R1 todavía tiene sentido",
      body: "Tienes prompts afinados para R1 y quieres exactamente el mismo comportamiento, o estás comparando resultados antiguos. Si no, pasa página.",
    },
    callout:
      "No hemos hecho benchmarks propios entre R1 y V4. La recomendación se basa en las etiquetas del registro, el contexto y el precio, no en un ranking.",
  },
  censorship: {
    title: "¿DeepSeek R1 tiene censura?",
    intro: "Sí, en dos capas, y solo una depende de dónde lo ejecutes.",
    app: "La app de DeepSeek añade una capa de moderación en temas sensibles en China. Otros proveedores, nosotros incluidos, no usan esa capa.",
    model:
      "El propio modelo se entrenó para rechazar o esquivar algunas peticiones. Por eso clasificamos {{r1Name}} como Abierto, no como Sin censura.",
    abliterated:
      "Las versiones abliteradas como {{uncensoredName}} eliminan de los pesos los rechazos entrenados. Nada más cambia.",
    worldview:
      "La abliteración conserva la visión del mundo del modelo base. Para posturas políticas contrarias, pregunta a {{ownModel}}, entrenado con libros y documentos prohibidos en el internet convencional.",
    deepLink: "DeepSeek sin censura online: las dos capas explicadas",
  },
  price: {
    title: "Cuánto cuesta",
    intro:
      "Todos los modelos DeepSeek se pagan con los mismos créditos que el resto. {{r1Name}} cuesta unos {{r1Price}} por mensaje.",
    guest:
      "Sin cuenta: {{guestCredits}} créditos gratis al mes, suficientes para comparar R1 con sus sucesores.",
    free: "Cuenta gratuita: {{freeCredits}} créditos al mes, {{maxCredits}} con la newsletter.",
    plans:
      "Planes: {{planList}} al mes. Todos los planes incluyen todos los modelos DeepSeek.",
    consent:
      "Las versiones sin censura piden confirmar una sola vez que eres mayor de 18 antes del primer mensaje.",
    pricingLink: "Ver planes y precios de créditos",
    modelLink: "{{model}}: especificaciones y precio en vivo",
  },
  faq: {
    title: "Preguntas frecuentes",
    still: {
      q: "¿Todavía puedo usar DeepSeek R1?",
      a: "Sí. {{r1Name}} funciona en {{appName}} por unos {{r1Price}} el mensaje. Lo marcamos como heredado porque lo han sustituido modelos DeepSeek más nuevos.",
    },
    replaced: {
      q: "¿Qué sustituyó a DeepSeek R1?",
      a: "Nuestro catálogo señala a {{successor}} como sucesor para el trabajo diario. Para el razonamiento más difícil, {{proName}}. Los dos tienen mucho más contexto que R1.",
    },
    uncensored: {
      q: "¿Existe un DeepSeek R1 sin censura?",
      a: "En su lugar servimos versiones sin censura del más reciente DeepSeek V4.1 Flash: {{uncensoredName}} y {{csfName}}. Son abliteradas, así que los rechazos entrenados han desaparecido.",
    },
    free: {
      q: "¿Puedo usar DeepSeek gratis?",
      a: "Sí. {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con una cuenta gratuita. Da para muchos mensajes en {{flashName}}.",
    },
    local: {
      q: "¿Puedo ejecutar R1 en mi ordenador?",
      a: "El modelo completo tiene 671 mil millones de parámetros y necesita hardware de servidor. Las versiones destiladas pequeñas funcionan en local, pero son modelos distintos y más flojos. Nuestra guía de GGUF explica cómo elegir el tamaño de la descarga.",
    },
    api: {
      q: "¿Puedo llamar a estos modelos por API?",
      a: "Sí. Cualquier compra activa las claves de API, y todos los modelos de esta página funcionan con nuestro endpoint compatible con OpenAI.",
    },
    apiLink: "Guía rápida de la API de DeepSeek sin censura",
    flashLink: "GLM 5.3 Flash o DeepSeek V4.1 Flash, sin censura",
    ggufLink: "Modelos GGUF abliterados: cómo elegir la cuantización",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Datos de lanzamiento consultados el {{checked}}. Niveles, especificaciones y precios salen de nuestro registro al generar esta página.",
    r1Card:
      "Ficha de DeepSeek-R1: lanzamiento en enero de 2025, licencia MIT, 671 mil millones de parámetros en total y 37 mil millones activos.",
    r10528Card: "Ficha de DeepSeek-R1-0528: la actualización de mayo de 2025.",
    deepseekDocs:
      "Documentación de la API de DeepSeek: los modelos que DeepSeek sirve hoy con sus propios nombres.",
    registry:
      "Nuestro registro de modelos (código abierto): la ruta de R1, su marca de heredado y los modelos DeepSeek actuales.",
  },
  cta: {
    title: "Prueba DeepSeek sin rechazos",
    subtitle:
      "{{uncensoredName}} junto a R1, en el mismo chat. {{guestCredits}} créditos gratis al mes, sin necesidad de cuenta.",
    start: "Chatear con DeepSeek sin censura",
    models: "Comparar todos los modelos",
  },
};
