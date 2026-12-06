import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0: entradas, coste y límites | {{appName}}",
    description:
      "Wan 3.0 en {{appName}}: del storyboard al clip, entradas compatibles, coste por segundo y por clip, y por qué las reglas dependen del proveedor.",
    category: "Guía de modelo",
    imageAlt: "{{appName}}: guía del modelo de vídeo Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 sin censura, Wan 3 uncensored, Wan vídeo, Alibaba Wan 3.0, Wan 3.0 imagen a vídeo, Wan 3.0 precio, Wan 3.0 duración, Wan 3.0 primer y último fotograma, storyboard a vídeo con IA, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelo",
    readTime: "8 min de lectura",
    title: "Wan 3.0: del storyboard al vídeo",
    subtitle:
      "El modelo de vídeo de Alibaba con un solo saldo: qué acepta como entrada, cuánto cuesta un clip y por qué lo del filtro depende de quién lo ejecuta.",
  },
  intro: {
    lead: "Wan 3.0 es el modelo de vídeo de Alibaba. En {{appName}} funciona a través de {{provider}} en nuestro nivel abierto: entra texto o una imagen inicial, salen de {{minSeconds}} a {{maxSeconds}} segundos, {{resolutions}}, con sonido propio. Desde {{lowRate}} créditos por segundo.",
    p2: "Respuesta directa a la búsqueda que trae aquí a casi todo el mundo: Wan 3.0 no es sin censura en {{appName}}. El mismo modelo lo sirven proveedores distintos con reglas distintas. Abajo: esas reglas, un storyboard inofensivo convertido en clips paso a paso, cada entrada, costes reales y límites.",
    unavailable:
      "Wan 3.0 no está disponible ahora mismo en esta instancia. Los datos sobre las reglas de los proveedores siguen valiendo; los precios solo aparecen para modelos disponibles.",
  },
  policy: {
    title: "¿Wan 3.0 es sin censura? Depende del proveedor",
    intro:
      "Los pesos de un modelo son una cosa. Las reglas del servicio que los ejecuta, otra. Comprobado el 3 de diciembre de 2026:",
    ours: "En {{appName}}: Wan 3.0 funciona a través de {{provider}} y está en nuestro nivel abierto. No añadimos filtro propio, pero se aplica la moderación del proveedor. Un trabajo rechazado no te cuesta nada.",
    openrouter:
      "OpenRouter: sus condiciones exigen cumplir los términos del modelo y del proveedor que uses, y le permiten revisar las entradas. Para Wan 3.0, OpenRouter indica Alibaba como proveedor.",
    venice:
      "Venice.ai: su lista pública de modelos marca sus propias variantes de Wan 3.0 como sin censura. {{appName}} no enruta hoy Wan 3.0 por Venice, así que esa marca no se aplica aquí.",
    takeaway:
      "«Wan 3.0 sin censura» es, por tanto, una propiedad del servicio, no del nombre del modelo. Comprueba quién ejecuta de verdad tu trabajo.",
    uncensoredHere:
      "¿Necesitas hoy resultados sin censura en {{appName}}? Usa los modelos de imagen sin censura (Lustify v8, Chroma) y los modelos de chat sin censura. No ofrecemos vídeo explícito.",
    lustifyLink: "Guía de Lustify v8: imágenes fotorrealistas sin censura",
  },
  inputs: {
    title: "Entradas y ajustes, uno por uno",
    intro:
      "Lo que el generador de vídeo envía a Wan 3.0 en esta ruta. En el chat, la IA puede pasar el prompt, el modelo y las imágenes; duración, resolución y relación de aspecto se quedan por defecto.",
    colInput: "Entrada",
    colStatus: "Estado",
    colNote: "Lo que conviene saber",
    status: {
      works: "Funciona",
      notAvailable: "No disponible",
      generatorOnly: "Solo en el generador de vídeo",
      notForwarded: "No se envía",
      notCovered: "Fuera de esta guía",
      alwaysOn: "Siempre activo",
      off: "Desactivado",
    },
    rows: {
      prompt: {
        name: "Prompt de texto",
        note: "Hasta 2.000 caracteres. Sujeto, acción, cámara, luz, sonido.",
      },
      firstFrame: {
        name: "Imagen inicial",
        note: "Se convierte en el primer fotograma. Eso es imagen a vídeo.",
      },
      lastFrame: {
        name: "Imagen final",
        note: "Fija el último fotograma. El modelo anima del inicio al final.",
      },
      references: {
        name: "Vídeo o audio de referencia",
        note: "OpenRouter indica entradas de vídeo y audio para Wan 3.0. No las hemos verificado en esta ruta, así que esta guía no cuenta con ellas.",
      },
      negative: {
        name: "Prompt negativo",
        note: "El campo existe en el generador de vídeo, pero en esta ruta no se envía. Mejor describe lo que quieres ver.",
      },
      duration: {
        name: "Duración",
        note: "De {{minSeconds}} a {{maxSeconds}} segundos. El chat pide {{chatSeconds}} segundos.",
      },
      resolution: {
        name: "Resolución",
        note: "{{resolutions}}. Más resolución cuesta más por segundo.",
      },
      aspect: {
        name: "Relación de aspecto",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Sonido",
        note: "En esta ruta, cada clip genera su propio audio junto con la imagen.",
      },
    },
  },
  workflow: {
    title: "Flujo: un storyboard inofensivo se convierte en tres clips",
    intro:
      "Proyecto de ejemplo: una apertura de tres planos para un corto sobre un farero. Nada gráfico. La lista de planos de abajo es una entrada de ejemplo; no mostramos resultado porque cada ejecución es distinta.",
    storyboardLabel: "Storyboard de ejemplo (lo que escribes tú)",
    shots: {
      one: "Plano 1, general: un faro blanco sobre una punta rocosa al anochecer, olas abajo, la cámara avanza despacio, viento y gaviotas.",
      two: "Plano 2, primer plano: unas manos curtidas encienden una cerilla y prenden un quinqué, parpadeo cálido, el siseo de la llama.",
      three:
        "Plano 3, general: el haz de luz barre el mar oscuro, cámara fija, un zumbido grave y el oleaje a lo lejos.",
    },
    steps: {
      write: {
        title: "Un plano, un prompt",
        body: "Escribe cada plano como un clip propio: sujeto, acción, movimiento de cámara, luz, sonido. Wan 3.0 genera sonido, así que nombra el que quieres.",
      },
      frames: {
        title: "Opcional: una imagen inicial por plano",
        body: "Crea un fotograma fijo por plano con un modelo de imagen y adjúntalo como imagen inicial. La misma paleta en cada fotograma mantiene los planos unidos. Añade una imagen final cuando el último fotograma tenga que caer exacto.",
      },
      draft: {
        title: "Boceta barato",
        body: "Lanza primero los tres planos en {{lowRes}} y {{draftSeconds}} segundos. El conjunto cuesta {{draftTotal}} créditos ({{draftTotalPrice}}). Corrige los prompts aquí, no en el render final.",
      },
      final: {
        title: "Renderiza los buenos",
        body: "Vuelve a lanzar los prompts aprobados en el generador de vídeo en {{finalRes}} y {{finalSeconds}} segundos: {{finalTotal}} créditos ({{finalTotalPrice}}) por tres planos.",
      },
      edit: {
        title: "Monta en tu editor",
        body: "Descarga los clips y móntalos en cualquier editor de vídeo. {{appName}} no une clips.",
      },
    },
    generatorLink: "Abrir el generador de vídeo con Wan 3.0",
  },
  cost: {
    title: "Lo que cuesta Wan 3.0 aquí",
    intro:
      "Créditos por segundo por segundos. Las tarifas de abajo incluyen nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colResolution: "Resolución",
    colRate: "Créditos por segundo",
    colChat: "Clip de {{chatSeconds}} s",
    colLong: "Clip de {{maxSeconds}} s",
    defaultResolution: "Por defecto del proveedor",
    reported:
      "Wan 3.0 funciona a través de OpenRouter, que informa del coste real del proveedor en cada trabajo. Cobramos ese coste más nuestro margen, así que el cargo final puede quedar por debajo o por encima de estas tarifas.",
    failed:
      "Los créditos se descuentan solo cuando se entrega un clip. Trabajo fallido, prompt rechazado, tiempo agotado: no se cobra nada.",
    plans:
      "Planes desde {{subPrice}} al mes. Los paquetes de créditos recargan cualquier plan.",
    pricingLink: "Ver planes y paquetes de créditos",
  },
  decide: {
    title: "¿Wan 3.0 u otro modelo de vídeo?",
    intro: "Elige por los datos que necesitas, no por el ruido.",
    use: "Elige Wan 3.0 para tomas largas de hasta {{maxSeconds}} segundos, imagen inicial y final, sonido en la misma pasada y {{highRes}} como techo.",
    compare:
      "¿Lo comparas con Seedance 2.5? El cara a cara pone ambos lado a lado con los mismos trabajos y sus precios.",
    compareLink: "Seedance vs Wan: la guía para decidir",
    allLink: "Todos los modelos de vídeo comparados, con precios",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conócelos antes de gastar.",
    filter:
      "Nivel abierto: nosotros no añadimos censura, pero se aplica la moderación del proveedor. El contenido explícito puede rechazarse en origen.",
    chat: "En el chat, duración, resolución y relación de aspecto se quedan por defecto. El generador de vídeo te da el control completo.",
    time: "Un clip tarda de un minuto a varios.",
    references:
      "Aquí solo cubrimos la imagen inicial y la final. Otras entradas de referencia que listan los proveedores no están verificadas en esta ruta.",
    legacy:
      "Las versiones antiguas de Wan ({{legacyNames}}) están marcadas como obsoletas y quedan fuera de esta guía.",
    stitch:
      "Un clip por petición. Las películas de varios planos las montas tú.",
    callout:
      "Sin censura es nuestra promesa para el chat y para los modelos de imagen dedicados sin censura. El vídeo en {{appName}} funciona con modelos de grandes laboratorios y los filtros de sus proveedores.",
  },
  faq: {
    title: "Preguntas frecuentes",
    uncensored: {
      q: "¿Wan 3.0 es sin censura?",
      a: "No en {{appName}}. Aquí funciona a través de {{provider}} en nuestro nivel abierto, con la moderación del proveedor. Venice.ai marca sus propias variantes de Wan 3.0 como sin censura, pero {{appName}} no usa esa ruta. Para resultados sin censura, usa aquí los modelos de imagen y de chat sin censura.",
    },
    length: {
      q: "¿Cuánto puede durar un clip de Wan 3.0?",
      a: "De {{minSeconds}} a {{maxSeconds}} segundos por clip en esta ruta. Una petición desde el chat pide {{chatSeconds}} segundos; la duración mayor se fija en el generador de vídeo.",
    },
    cost: {
      q: "¿Cuánto cuesta Wan 3.0?",
      a: "De {{lowRate}} créditos por segundo en {{lowRes}} a {{highRate}} en {{highRes}}, margen incluido. Un clip de {{chatSeconds}} segundos en {{lowRes}} cuesta {{chatLowCredits}} créditos ({{chatLowPrice}}).",
    },
    image: {
      q: "¿Wan 3.0 puede animar mi imagen?",
      a: "Sí. Adjunta la imagen en un chat o ponla como imagen inicial en el generador de vídeo. Una segunda imagen como final fija el desenlace.",
    },
    audio: {
      q: "¿Wan 3.0 genera sonido?",
      a: "Sí. Esta ruta genera audio propio en cada clip. Describe el sonido en el prompt.",
    },
    negative: {
      q: "¿Funciona el prompt negativo con Wan 3.0?",
      a: "No en esta ruta: el campo no se envía. Describe en su lugar lo que quieres ver.",
    },
    older: {
      q: "¿Qué pasó con Wan 2.x?",
      a: "Las versiones antiguas de Wan están marcadas como obsoletas en {{appName}}. En la oferta actual las sustituye Wan 3.0.",
    },
    imageLink:
      "Generador de imágenes IA sin censura: modelos y precios en vivo",
    faqLink: "Preguntas frecuentes sobre IA sin censura: respuestas claras",
  },
  sources: {
    title: "Fuentes",
    intro: "Fuentes primarias, comprobadas el 3 de diciembre de 2026.",
    items: {
      openrouterModel:
        "OpenRouter, página del modelo Wan 3.0: proveedor, entradas, duraciones, resoluciones, precio de lista.",
      openrouterTerms:
        "Condiciones de servicio de OpenRouter: se aplican los términos del modelo y del proveedor, revisión de entradas.",
      veniceModels:
        "API de Venice, lista en vivo de modelos de vídeo: marca uncensored en sus propias variantes de Wan 3.0.",
      registry:
        "Nuestro registro de modelos de vídeo (código abierto): ruta, nivel, duraciones, tarifas, sonido.",
    },
  },
  cta: {
    title: "Primero el storyboard. Luego el render.",
    subtitle:
      "Wan 3.0 ya viene elegido en el generador de vídeo. Boceta en {{lowRes}}, termina en {{highRes}}.",
    generate: "Abrir Wan 3.0",
    compare: "Seedance vs Wan",
  },
};
