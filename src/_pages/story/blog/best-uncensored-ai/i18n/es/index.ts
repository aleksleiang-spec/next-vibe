import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "La mejor IA sin censura 2026: para chat e imágenes",
    description:
      "La mejor IA sin censura para cada tarea: chat, código, roleplay, imágenes y vídeo. Sacada de un catálogo en vivo con precios reales. Gratis, sin cuenta.",
    category: "IA sin censura",
    imageAlt: "Los mejores modelos de IA sin censura, uno por tarea",
    keywords:
      "mejor IA sin censura, mejor IA sin censura 2026, mejores IA sin censura, mejor chat de IA sin censura, mejor generador de imágenes sin censura, mejor modelo de IA sin censura, herramientas de IA sin censura, mejor IA NSFW, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "IA sin censura",
    readTime: "7 min de lectura",
    title: "La mejor IA sin censura, según lo que quieras crear",
    subtitle:
      "Chat, código, historias, imágenes, vídeo: una elección para cada cosa, con precios en directo. Todo en una cuenta, con {{guestCredits}} créditos gratis al mes.",
  },
  intro: {
    lead: "La mejor IA sin censura depende de lo que quieras crear: {{reasoningModel}} para preguntas difíciles, {{everydayModel}} para el chat diario, {{fictionModel}} para roleplay e historias, {{imageModel}} para imágenes. Todos funcionan en {{appName}} con una sola cuenta, y empiezas con {{guestCredits}} créditos gratis al mes sin registrarte.",
    p2: "Detrás de estas elecciones hay dos tipos de modelos sin censura. Los modelos abliterados son modelos convencionales ligeramente modificados para que no esquiven preguntas. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
  },
  quick: {
    title: "La mejor IA sin censura por tarea",
    colJob: "Tarea",
    colPick: "Elección",
    colPrice: "Precio",
    colOpen: "Abrir",
    open: "Usar {{model}}",
    perMessage: "{{price}} / mensaje",
    perImage: "{{price}} / imagen",
    perClip: "{{price}} / clip de {{seconds}} s",
    jobs: {
      reasoning: "Preguntas difíciles, análisis",
      everyday: "Chat diario",
      coding: "Código y seguridad",
      fiction: "Roleplay y ficción oscura",
      viewpoint: "Opiniones políticas contrarias",
      image: "Imágenes a partir de texto",
      edit: "Editar tus fotos",
      video: "Vídeo",
    },
  },
  method: {
    title: "Cómo elegimos",
    intro: "Tres comprobaciones. Ninguna puntuación de benchmark inventada.",
    tier: "¿Responde? Las elecciones de chat e imagen salen de nuestro nivel sin censura: modelos que aceptan la petición en lugar de rechazarla.",
    base: "¿Es fuerte la base? Un modelo insignia abliterado conserva la inteligencia de su laboratorio. Un ajuste fino pequeño sacrifica parte de ella a cambio de estilo.",
    price:
      "¿Cuánto cuesta? Los precios salen en directo de nuestro catálogo: por mensaje en el chat, por imagen o por clip en multimedia, margen incluido.",
    callout:
      "¿Quieres pruebas de que un modelo responde? El índice de negativas hace las mismas preguntas a todos los modelos y cuenta quién se niega.",
    refusalLink: "El índice de negativas: qué IA responde a qué",
  },
  chat: {
    title: "La mejor IA sin censura para chatear",
    intro:
      "Las elecciones de texto, lado a lado. Cambia entre ellas en el mismo chat; el historial se mantiene.",
    colModel: "Modelo",
    colStrengths: "Destaca en",
    colContext: "Contexto",
    colPrice: "Por mensaje",
    colChat: "Pruébalo",
    chatLink: "Chatea con {{model}}",
    viewpoint:
      "Para política e historia, hazles la misma pregunta a {{viewpointModel}} y a {{reasoningModel}}. Se entrenaron con fuentes distintas, y lo útil está en la diferencia entre sus respuestas.",
    llmLink: "Ranking completo: el mejor LLM sin censura para cada tarea",
    kindsLink: "Abliterado o sin censura: qué significa cada etiqueta",
  },
  images: {
    title: "La mejor IA sin censura para imágenes y vídeo",
    intro:
      "{{uncensoredImageCount}} modelos de imagen en el nivel sin censura, con precio por imagen. Unos crean a partir de un prompt; otros editan la foto que subes.",
    colModel: "Modelo",
    colDoes: "Qué hace",
    colPrice: "Por imagen",
    colOpen: "Abrir",
    creates: "Crea imágenes a partir de texto",
    edits: "Edita una imagen que subes",
    videoUncensored:
      "Vídeo: {{videoModel}} está en el nivel sin censura, a {{videoPrice}} por clip de {{videoSeconds}} segundos.",
    videoOpen:
      "Vídeo: aquí todavía no hay ningún modelo de vídeo en el nivel sin censura. Lo menos filtrado es el nivel abierto; {{videoModel}} cuesta {{videoPrice}} por clip de {{videoSeconds}} segundos. Nosotros no añadimos filtros, pero la moderación de su proveedor puede rechazar prompts explícitos.",
    generatorLink:
      "Generador de imágenes con IA sin censura: modelos y precios",
    lustifyLink: "Guía de Lustify v8: prompts, límites y coste",
    videoLink: "Generadores de vídeo con IA, comparados",
  },
  platform: {
    title: "La mejor plataforma de IA sin censura: ¿una app o varias?",
    intro:
      "Elegir el modelo es la mitad de la decisión. La otra mitad es dónde se ejecuta.",
    one: "Una app con elección de modelo: {{appName}} reúne {{modelCount}} modelos, {{uncensored}} de ellos sin censura, en un solo chat y con un solo saldo de créditos. Cambias de modelo, no de cuenta.",
    single:
      "Servicios de un solo modelo: un modelo propio, a menudo barato. Si se niega o se equivoca, no hay segunda opinión en la misma ventana.",
    local:
      "Apps locales: privacidad total y sin precio por mensaje, pero en una GPU doméstica solo caben modelos pequeños.",
    compareLink: "Plataformas de IA sin censura, comparadas",
    alternativesLink: "Alternativas de IA sin censura, servicio por servicio",
    restrictionsLink: "IA sin restricciones: qué desaparece de verdad",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es la mejor IA sin censura en general?",
      a: "Para preguntas difíciles, {{reasoningModel}}: un modelo insignia al que se le han quitado los rechazos. Para el chat diario barato, {{everydayModel}}. Para imágenes, {{imageModel}}. En {{appName}} todos comparten una cuenta y un saldo.",
    },
    free: {
      q: "¿Cuál es la mejor IA sin censura gratis?",
      a: "{{appName}} da {{guestCredits}} créditos gratis al mes sin cuenta y {{freeCredits}} con una cuenta gratuita, para todos los modelos, también los sin censura. Los modelos sin censura piden una confirmación 18+ una sola vez.",
    },
    images: {
      q: "¿Cuál es el mejor generador de imágenes con IA sin censura?",
      a: "{{imageModel}} para crear imágenes a partir de un prompt, a {{imagePrice}} por imagen. Para cambiar una foto que ya tienes, usa un modelo de edición como {{editModel}}.",
    },
    video: {
      q: "¿Existe un generador de vídeo con IA sin censura?",
      a: "Sí: {{videoModel}} está en el nivel sin censura y cuesta {{videoPrice}} por clip de {{videoSeconds}} segundos.",
      aOpen:
        "Todavía no en nuestro nivel sin censura. {{videoModel}}, en el nivel abierto, cuesta {{videoPrice}} por clip de {{videoSeconds}} segundos. Nosotros no añadimos filtros, pero la moderación de su proveedor puede rechazar prompts explícitos, y un trabajo rechazado no cuesta nada.",
    },
    api: {
      q: "¿Puedo usar estos modelos por API?",
      a: "Sí. Cualquier compra desbloquea claves API, y los modelos de texto responden a través de endpoints compatibles con OpenAI y Anthropic.",
    },
    private: {
      q: "¿Quién ve lo que pregunto?",
      a: "Los chats de incógnito se guardan en tu navegador, no en una cuenta. El proveedor del modelo sigue procesando el prompt para responder, como con cualquier IA en la nube.",
    },
    hubLink: "Chat de IA sin censura: modelos, precios y cómo empezar",
    freeLink: "IA sin censura gratis: todos los planes gratis, comprobados",
    apiLink: "API de LLM sin censura: IDs de modelos y código",
  },
  cta: {
    title: "Pon a prueba estas elecciones",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Una confirmación 18+ y tienes todos los modelos sin censura.",
    start: "Empezar un chat sin censura",
    image: "Crear una imagen",
  },
};
