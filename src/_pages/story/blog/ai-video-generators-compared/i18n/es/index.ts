import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "¿Generador de vídeo IA sin censura? Modelos | {{appName}}",
    description:
      "¿Existe un generador de vídeo IA sin censura? La respuesta real y {{modelCount}} modelos comparados: Kling, Seedance, Veo 3.1, Sora 2 y Wan. Precios reales.",
    category: "Comparación de modelos",
    imageAlt: "{{appName}}: generadores de vídeo IA comparados lado a lado",
    keywords:
      "generador de vídeo IA sin censura, mejor generador de vídeo IA, generador de vídeo IA, Kling vs Seedance, Seedance 2.0, Seedance 2.5, Kling 3.0, Veo 3.1 vs Sora 2, Veo 3.1, Sora 2, Wan 3.0, Hailuo 3, Grok Imagine video, Gemini Omni, Runway Gen-4.5, imagen a vídeo IA, texto a vídeo IA, vídeo IA sin marca de agua, precio vídeo IA por segundo, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparación de modelos",
    readTime: "10 min de lectura",
    title:
      "¿Generador de vídeo IA sin censura? {{modelCount}} modelos comparados",
    subtitle:
      "Kling vs Seedance, Veo vs Sora, Wan, Hailuo, Grok Imagine y Gemini Omni. Estado real de los filtros, precio por segundo al día, duración de los clips, control de fotogramas y sonido.",
  },
  intro: {
    lead: "{{appName}} tiene dos modelos de vídeo sin censura: Seedance 2.5 Uncensored y Seedance 2.5 Flash Uncensored. Tras confirmar una sola vez que eres mayor de 18, muestran desnudos y escenas sensuales; el sexo explícito sigue saliendo suavizado. El resto de modelos de vídeo de {{labCount}} laboratorios están en nuestro nivel abierto, tras los filtros de sus proveedores. {{modelCount}} modelos de vídeo en total, clips desde {{cheapestClipPrice}}, sin marca de agua nuestra. Para generación totalmente explícita con el mismo saldo tienes {{uncensoredImageCount}} modelos de imagen sin censura y {{uncensoredChatCount}} modelos de chat sin censura, entre ellos modelos abliterados y UncensoredLM, entrenado con libros y documentos vetados en el internet convencional.",
    p2: "Abajo: todos los modelos de vídeo disponibles lado a lado, desde nuestro registro (entradas, control de fotogramas, duración, resolución, audio y precio real por segundo), la mejor opción para cada tarea, comparativas cara a cara, cómo crear un clip desde un chat o desde la página del generador de vídeo, y los límites reales.",
  },
  table: {
    title: "Los {{modelCount}} modelos de vídeo, lado a lado",
    intro:
      "Todos los modelos actuales de {{labCount}} laboratorios, del más barato por segundo al más caro. Los precios incluyen nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colInput: "Entrada",
    colFrames: "Fotogramas",
    colLength: "Duración",
    colResolution: "Resolución",
    colAudio: "Audio",
    colRate: "Créditos / s",
    colClip: "Clip desde el chat",
    i2v: "Texto o imagen",
    t2v: "Texto",
    v2v: "Texto y vídeo",
    videoAudio: "Vídeo y audio",
    framesFirst: "Primer fotograma",
    framesFirstLast: "Primer y último fotograma",
    framesNone: "Sin control de fotogramas",
    secondsFixed: "{{max}} s",
    seconds: "De {{min}} a {{max}} s",
    resolutionDefault: "La del proveedor",
    audioYes: "Audio nativo",
    audioNo: "Sin sonido",
    withImage: "Con imagen: {{credits}}",
    clipValue: "{{credits}} créditos, {{seconds}} s",
    footnote:
      "Créditos / s es la tarifa con la resolución por defecto del modelo. Si la resolución cambia el precio, la línea pequeña muestra cada tarifa. «Con imagen» es la tarifa cuando una imagen adjunta pasa el trabajo a la ruta de imagen de ese modelo. Clip desde el chat es lo que cuesta una petición desde el chat: {{seconds}} segundos pedidos, ajustados a la duración más cercana que admite el modelo.",
    allModels: "Ver todos los modelos con sus especificaciones",
  },
  picks: {
    title: "El mejor generador de vídeo IA para cada tarea",
    intro:
      "No existe un único mejor. Existe el que mejor encaja con cada plano. Seis tareas, los modelos que encajan y los datos concretos de cada uno.",
    factLine:
      "{{rate}} créditos/s · hasta {{max}} s · {{resolution}} · {{audio}} · {{frames}}",
    quality: {
      title: "La mejor calidad: el plano final",
      body: "Cuando el clip es el entregable. Realismo cinematográfico, física creíble, acabado pulido. Están en lo más alto de la escala de precios, así que afina el prompt primero en un modelo barato y haz el render aquí.",
    },
    budget: {
      title: "Lo más barato: borradores y volumen",
      body: "Prueba prompts, itera el movimiento, alimenta las redes a lo grande. Menos detalle, una factura mucho menor. La mayoría de tus intentos van aquí.",
    },
    long: {
      title: "Los clips más largos: una toma continua",
      body: "Hasta {{longestSeconds}} segundos en un solo clip. Menos cortes, menos costuras. Fija la duración en la página del generador de vídeo; una petición desde el chat pide {{seconds}} segundos.",
    },
    frames: {
      title: "Control del primer y el último fotograma",
      body: "Entrega el primer fotograma y el último, y el modelo rellena el movimiento entre ambos. Transiciones, presentaciones de producto, bucles limpios. {{lastFrameCount}} modelos aceptan un último fotograma.",
    },
    audio: {
      title: "Sonido nativo en la misma pasada",
      body: "Imagen y audio en una sola generación: ambiente, efectos y, en algunos modelos, diálogo. Sin paso de sonido aparte, sin sincronizar a mano. {{audioCount}} modelos generan sonido de forma nativa.",
    },
    editing: {
      title: "Especialistas: avatares, sincronización labial, edición",
      body: "No sirven para escenas nuevas a partir de un prompt. Omnihuman 1.5 anima a una persona a partir de una foto y una pista de audio. Lipsync 2 ajusta las bocas de un vídeo existente a una voz nueva. Gen4 Aleph edita vídeo existente: añade o quita objetos, cambia el estilo, la iluminación o el ángulo de cámara.",
    },
  },
  versus: {
    title: "Cara a cara: las comparativas que más se buscan",
    intro:
      "Cuatro comparaciones que salen una y otra vez. Para qué está hecho cada modelo y cuándo elegir cuál.",
    pairTitle: "{{a}} vs {{b}}",
    klingSeedance:
      "{{a}} es la opción con mejor relación calidad-precio de la línea Kling 3: movimiento vivo y convincente, audio nativo, primer y último fotograma, clips de hasta {{aMax}} segundos. La pega: 720p es el techo. {{b}} llega hasta 4K y acepta referencias que mantienen coherentes a los personajes recurrentes de un plano a otro. Por segundo: {{aRate}} créditos con {{a}}, {{bRate}} con {{b}}. Borradores y clips para redes: {{a}}. Planos de una historia con el mismo personaje escena tras escena: {{b}}.",
    veoSora:
      "{{a}} es el buque insignia de Google: realismo cinematográfico, audio nativo con diálogo y efectos, primer y último fotograma, una imagen como plano inicial, hasta 4K. {{b}} es el de OpenAI, conocido por su física creíble. En esta plataforma solo acepta texto y solo en horizontal. Duración máxima: {{aMax}} segundos con {{a}}, {{bMax}} con {{b}}. Por segundo: {{aRate}} créditos frente a {{bRate}}. Si necesitas sonido o una imagen inicial: {{a}}. Solo texto y una toma más larga: {{b}}.",
    hailuoWan:
      "{{a}} apuesta por la nitidez: salida en 2K, audio nativo, primer y último fotograma, clips de hasta {{aMax}} segundos. {{b}} apuesta por la duración: hasta {{bMax}} segundos en una toma, audio nativo, control de fotogramas, de 480p a 1080p, y además un nivel barato en 480p para borradores. Por segundo: {{aRate}} créditos con {{a}}, {{bRate}} con {{b}}. Planos cortos y nítidos: {{a}}. Tomas largas con poco presupuesto: {{b}}.",
    grokGemini:
      "{{a}} es el de xAI: de 480p a 1080p, primer fotograma opcional, sin sonido, clips de hasta {{aMax}} segundos. {{b}} es el de Google: audio nativo, primer y último fotograma, de 360p hasta 4K, clips de hasta {{bMax}} segundos. Por segundo: {{aRate}} créditos frente a {{bRate}}. Sonido y control de fotogramas: {{b}}. Clips rápidos sin sonido de cualquier duración desde un segundo: {{a}}.",
    verdict:
      "Ningún modelo gana en todo. Empieza barato: {{cheapestName}} cuesta {{minRate}} créditos por segundo. ¿Necesitas sonido? {{audioCount}} modelos lo generan de forma nativa. ¿Necesitas fijar el final? {{lastFrameCount}} aceptan un último fotograma. Paga lo premium solo por el render que te quedas.",
  },
  chat: {
    title: "Crea un vídeo desde cualquier chat",
    intro:
      "Sin app aparte, sin cuenta nueva. Pídelo en cualquier chat de {{appName}} y la IA llama al generador de vídeo por ti.",
    steps: {
      ask: {
        title: "Describe el plano",
        body: "Sujeto, movimiento, cámara, ambiente. Con palabras normales. «Un zorro corre por la nieve recién caída al amanecer, travelling bajo.» La IA lo convierte en una petición de generación.",
      },
      model: {
        title: "Usa el modelo por defecto o nombra otro",
        body: "El ajuste de vídeo de tu skill elige el modelo: {{defaultModel}}, salvo que lo hayas cambiado. ¿Quieres otro? Dilo en el prompt: «usa Kling 3.0». La IA le pasa ese modelo.",
      },
      image: {
        title: "Adjunta una imagen para animarla",
        body: "Suelta una imagen y se convierte en el fotograma inicial. Eso es imagen a vídeo. Si tu modelo no acepta imágenes, el trabajo pasa a la ruta de imagen de ese modelo o al modelo más barato que acepte una.",
      },
      lastFrame: {
        title: "Fija el último fotograma",
        body: "Adjunta una segunda imagen y di que es el final. El modelo anima de una a otra. Funciona en {{lastFrameCount}} modelos, y los dos fotogramas tienen que ser imágenes. También puedes añadir imágenes, audio o vídeo como referencias para guiar el estilo.",
      },
      result: {
        title: "Míralo y guárdalo",
        body: "El clip se reproduce en el mismo chat y se guarda en tu almacenamiento. En los chats de incógnito queda ligado a la sesión de tu navegador. Cuenta con entre un minuto y varios minutos por clip.",
      },
    },
    toolPage:
      "Una contrapartida. En el chat, la IA no puede fijar duración, resolución ni relación de aspecto: cada clip desde el chat pide {{seconds}} segundos con la resolución por defecto del modelo. ¿Necesitas control total? La página del generador de vídeo fija modelo, duración, relación de aspecto, resolución, primer y último fotograma, y un prompt negativo.",
    toolLink: "Abrir el generador de vídeo",
  },
  pricing: {
    title: "Cuánto cuesta aquí el vídeo IA",
    intro:
      "Créditos por segundo multiplicados por segundos. Esa es toda la fórmula. Un solo saldo paga todos los modelos.",
    perSecond:
      "Cada modelo tiene una tarifa por segundo: el precio del proveedor más nuestro margen del {{markup}} %, redondeado hacia arriba a la décima de crédito. 1 crédito = {{creditValue}}.",
    cheapest:
      "El clip desde el chat más barato ahora mismo: {{cheapestClipName}}, {{cheapestClipCredits}} créditos ({{cheapestClipPrice}}). La tarifa más baja: {{cheapestName}}, a {{minRate}} créditos por segundo.",
    priciest:
      "El clip desde el chat más caro: {{priciestClipName}}, {{priciestClipCredits}} créditos ({{priciestClipPrice}}). La tarifa más alta: {{priciestName}}, a {{maxRate}} créditos por segundo.",
    resolution:
      "En los modelos que cobran según la resolución, más resolución cuesta más por segundo. La tabla muestra esas tarifas.",
    failed:
      "Los créditos se descuentan solo cuando el clip se entrega. Trabajo fallido, prompt rechazado, tiempo agotado: no pagas nada.",
    reported:
      "Las rutas servidas a través de OpenRouter cobran el coste real que informa el proveedor más el margen, así que el cargo final puede variar un poco respecto a la tabla.",
    sub: "Planes mensuales: cuatro tamaños, desde {{subCredits}} créditos por {{subPrice}}.",
    pack: "Paquetes de créditos: una recarga para suscriptores, {{packCredits}} créditos por {{packPrice}}. No caducan nunca. Ahora mismo: {{payment}}.",
    link: "Ver planes y paquetes de créditos",
  },
  watermark: {
    title: "Vídeo IA sin marca de agua",
    intro:
      "{{appName}} no estampa nada en tu clip. Recibes el archivo tal cual.",
    ours: "Sin marca de agua, sin logo, sin sello nuestro. Descargas el vídeo exactamente como lo entregó el modelo.",
    provenance:
      "Algunos laboratorios incrustan por su cuenta marcas de procedencia invisibles o metadatos. Google mete SynthID en lo que generan sus modelos de vídeo. OpenAI añade metadatos C2PA a los clips de Sora. Eso viene del laboratorio, no de nosotros.",
    storage:
      "Cada clip se guarda en tu almacenamiento. En los chats de incógnito sigue ligado a la sesión de tu navegador.",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro:
      "El vídeo es el modo difícil de la IA generativa. Conoce los bordes antes de gastar.",
    time: "Un clip tarda entre un minuto y varios minutos. Los trabajos largos pueden agotar el tiempo, y eso no cuesta nada.",
    cost: "El vídeo es el tipo de medio más caro de {{appName}}. Haz los borradores con un modelo barato y el render definitivo con uno premium.",
    filters:
      "La mayoría de modelos de vídeo vienen de grandes laboratorios y pasan por la moderación de su proveedor. El contenido sexual explícito, las figuras públicas reales, los menores o la violencia gráfica pueden ser rechazados ahí. Ese rechazo es del proveedor, no nuestro, y no te cuesta nada. Los dos modelos Seedance 2.5 Uncensored quitan el filtro de desnudos, aunque el control de salida de ByteDance aún puede frenar un clip, también sin coste.",
    chatControls:
      "En el chat, la duración, la resolución y la relación de aspecto se quedan en sus valores por defecto. La página del generador de vídeo los desbloquea todos.",
    snap: "Cada modelo admite su propio conjunto de duraciones. La petición se ajusta a la más cercana, así que algunos clips desde el chat duran un poco más o un poco menos de {{seconds}} segundos.",
    legacy:
      "{{legacyCount}} modelos antiguos no aparecen en esta tabla. Siguen en la lista completa de modelos.",
    callout:
      "Nuestros modelos de vídeo sin censura son Seedance 2.5 Uncensored y su versión Flash: desnudos y escenas sensuales sí, sexo explícito suavizado. Los demás modelos de vídeo pasan por los filtros de su proveedor.",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es el mejor generador de vídeo IA?",
      a: "El que encaja con el plano. Realismo cinematográfico con sonido: Veo 3.1. Tomas largas y continuas: Wan 3.0 o Seedance 2.5. Personajes coherentes entre escenas: Seedance 2.0. Borradores baratos: {{cheapestName}}. Una persona que habla a partir de una foto: Omnihuman 1.5. Los {{modelCount}} funcionan con un solo saldo de {{appName}}, así que puedes cambiar en cada clip.",
    },
    klingVsSeedance: {
      q: "Kling vs Seedance: ¿cuál es mejor?",
      a: "Sirven para cosas distintas. Kling 3.0 Std es la opción con mejor relación calidad-precio: movimiento vivo, audio nativo, control de fotogramas, con techo en 720p. Seedance 2.0 cuesta más por segundo y llega a 4K, con referencias que mantienen coherente a un personaje de un plano a otro. Borradores en Kling, planos finales de la historia en Seedance.",
    },
    imageToVideo: {
      q: "¿Cómo convierto una imagen en vídeo con IA?",
      a: "Adjunta la imagen en cualquier chat y describe el movimiento. Se convierte en el fotograma inicial. {{i2vCount}} de los {{modelCount}} modelos aceptan una imagen directamente; si el tuyo no, el trabajo pasa a una ruta que sí la acepta. En los modelos compatibles, añade una segunda imagen como último fotograma.",
    },
    watermark: {
      q: "¿Hay un generador de vídeo IA sin marca de agua?",
      a: "Sí. {{appName}} no añade marca de agua, logo ni sello. Descargas el archivo tal cual. Algunos laboratorios incrustan marcas invisibles por su cuenta: SynthID de Google en sus modelos de vídeo, metadatos C2PA en los clips de Sora de OpenAI.",
    },
    cost: {
      q: "¿Cuánto cuesta generar vídeo con IA?",
      a: "Ahora mismo, de {{cheapestClipPrice}} a {{priciestClipPrice}} por clip desde el chat, según el modelo. Cada modelo tiene una tarifa por segundo: precio del proveedor más un margen del {{markup}} %. 1 crédito = {{creditValue}}. Los trabajos fallidos no cuestan nada.",
    },
    free: {
      q: "¿Puedo crear vídeos con IA gratis?",
      a: "Las cuentas nuevas reciben créditos gratis. El vídeo es de lo más caro que puedes generar, así que dan como mucho para unos pocos clips. El clip más barato ahora mismo es {{cheapestClipName}}, a {{cheapestClipCredits}} créditos. Después, un plan desde {{subPrice}} al mes.",
    },
    length: {
      q: "¿Cuánto puede durar un vídeo IA?",
      a: "Hasta {{longestSeconds}} segundos en un clip, con {{longestName}}. La mayoría de modelos se quedan muy por debajo. Una petición desde el chat pide {{seconds}} segundos; fija una duración mayor en la página del generador de vídeo.",
    },
    uncensored: {
      q: "¿Hay un generador de vídeo IA sin censura?",
      a: "Sí, para desnudos y escenas sensuales: Seedance 2.5 Uncensored y Seedance 2.5 Flash Uncensored, tras confirmar una sola vez que eres mayor de 18. El sexo explícito sale suavizado, y no vamos a fingir lo contrario. El resto de modelos de vídeo están en nuestro nivel abierto, tras los filtros de sus proveedores. Para contenido totalmente explícito, usa nuestros {{uncensoredImageCount}} modelos de imagen sin censura o {{uncensoredChatCount}} modelos de chat sin censura (modelos abliterados más UncensoredLM).",
    },
    imageLink: "Generador de imágenes IA sin censura: modelos y precios",
    abliteratedLink: "Modelos abliterados online: pruébalos en tu navegador",
    noSignUpLink: "Chat de IA sin censura y sin registro: créditos de invitado",
    apiLink: "API de IA sin censura: compatible con OpenAI y Anthropic",
    faqLink: "FAQ de IA sin censura: respuestas directas",
    modelsLink: "Explora todos los modelos con especificaciones y precios",
    pricingLink: "Ver planes y precios",
  },
  partners: {
    body: "¿Haces contenido de vídeo con IA? El programa de socios de {{appName}} te paga una parte recurrente de cada pago que traigas.",
    link: "Únete al programa de socios",
  },
  cta: {
    title: "Elige un modelo. Crea el plano.",
    subtitle:
      "Control total en la página del generador de vídeo: modelo, duración, relación de aspecto, resolución, fotogramas. O pídelo sin más en cualquier chat de {{appName}}.",
    generate: "Generar un vídeo",
    models: "Ver todos los modelos",
  },
};
