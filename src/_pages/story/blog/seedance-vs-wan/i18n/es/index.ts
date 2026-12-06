import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 vs Wan 3.0: ¿qué modelo elegir? | {{appName}}",
    description:
      "¿Seedance 2.5, Seedance 2.5 Flash o Wan 3.0? Mismos trabajos con precio, duraciones, resoluciones, fotogramas, reglas del proveedor y cuál va con tu plano.",
    category: "Comparativa de modelos",
    imageAlt: "{{appName}}: Seedance 2.5 frente a Wan 3.0",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 sin censura, Wan 3 uncensored, mejor modelo de vídeo IA para artistas, precio de vídeo IA por segundo, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa de modelos",
    readTime: "8 min de lectura",
    title: "Seedance 2.5 vs Wan 3.0: cuál para tu plano",
    subtitle:
      "Dos familias de modelos de vídeo, tres rutas, un solo saldo. Precios de los mismos trabajos, los datos que importan a un artista y quién filtra qué.",
  },
  intro: {
    lead: "En corto. Boceto más barato: {{cheapSketch}}. Mayor resolución aquí: {{hiResPick}}. Último fotograma fijo: {{endFramePick}}. Los {{count}} funcionan en nuestro nivel abierto con los filtros de sus proveedores, así que ninguno es sin censura en {{appName}}.",
    p2: "Abajo: los datos lado a lado desde nuestro registro, los mismos cuatro trabajos con precio en cada modelo, recomendaciones para trabajos artísticos habituales, las reglas de los proveedores detrás de las búsquedas «uncensored» y los límites.",
    unavailable:
      "Algunos de estos modelos no están disponibles ahora mismo en esta instancia. Las tablas solo muestran los disponibles.",
  },
  specs: {
    title: "Lado a lado",
    intro:
      "En vivo desde nuestro registro de modelos. Tarifas con nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colSpec: "Dato",
    rows: {
      provider: "Funciona a través de",
      tier: "Nivel de filtro aquí",
      input: "Entrada",
      frames: "Control de fotogramas",
      length: "Duración",
      resolution: "Resolución",
      aspect: "Relaciones de aspecto",
      audio: "Sonido",
      negative: "Prompt negativo",
      rateLow: "Créditos por segundo, resolución mínima",
      rateHigh: "Créditos por segundo, resolución máxima",
    },
    inputText: "Texto",
    inputImage: "Texto o imagen inicial",
    framesBoth: "Primer y último fotograma",
    framesFirst: "Solo primer fotograma",
    framesNone: "Ninguno",
    seconds: "De {{min}} a {{max}} s",
    audioYes: "Propio, en cada clip",
    audioNo: "Mudo",
    negativeYes: "Se envía",
    negativeNo: "No se envía",
    higherTiers:
      "OpenRouter también lista niveles 1080p y 4K para Seedance 2.5. Nuestra ruta aún no los ofrece, por eso no aparecen en esta tabla.",
  },
  jobs: {
    title: "Los mismos cuatro trabajos, con precio en cada modelo",
    intro:
      "Precio de lista por clip, margen incluido. Las duraciones se ajustan a lo que admite cada modelo.",
    colJob: "Trabajo",
    sketch: "Boceto: {{seconds}} s en {{resolution}}",
    social: "Clip para redes: {{seconds}} s en {{resolution}}",
    long: "Toma larga: {{seconds}} s en {{resolution}}",
    top: "Lo máximo que permite esta ruta: clip más largo, resolución más alta",
    topCell: "{{seconds}} s en {{resolution}}",
    note: "Las rutas de OpenRouter cobran el coste real que informa el proveedor más nuestro margen; la ruta de Venice cobra su tarifa de lista. El cargo final puede desviarse un poco de estas cifras. Los trabajos fallidos o rechazados no cuestan nada.",
  },
  test: {
    title: "Pruébalo tú antes de decidir",
    intro:
      "Los datos no te dicen qué estética te gusta. Lanza un prompt en cada modelo con ajustes de boceto y compara.",
    label:
      "Prompt de prueba de ejemplo (lo que escribes tú, no un resultado del modelo)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Un boceto en cada uno de los {{count}} modelos cuesta {{testTotal}} créditos ({{testTotalPrice}}) en total.",
    generatorLink: "Abrir el generador de vídeo",
  },
  picks: {
    title: "Qué modelo para qué trabajo",
    intro:
      "Reglas, no gustos. Cada recomendación se calcula a partir de los datos de arriba, así que sigue siendo válida cuando cambia la oferta.",
    pickLine: "Elige: {{names}}",
    none: "Ninguno de los tres en nuestras rutas hoy.",
    hiRes: {
      title: "Pieza de portfolio en la máxima resolución",
      body: "Cuando el clip es el entregable y la resolución es lo que más pesa.",
    },
    endFrame: {
      title: "Un plano que debe acabar en un fotograma exacto",
      body: "Bucles, revelaciones, transiciones al siguiente plano. Necesitas control del último fotograma.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Encuadre de cine con bandas, sin recortar después.",
    },
    sketch: {
      title: "Bocetos más baratos",
      body: "Probar movimiento y encuadre en cantidad antes del render de verdad.",
    },
    longCheap: {
      title: "Toma larga con poco presupuesto",
      body: "El precio de lista más bajo para una toma larga en 720p.",
    },
    negative: {
      title: "Dependes del prompt negativo",
      body: "Solo las rutas que envían el campo de prompt negativo al proveedor.",
    },
  },
  claims: {
    title: "Lo que prometen los laboratorios y lo que exponen nuestras rutas",
    intro:
      "Descripciones del fabricante, comprobadas el 3 de diciembre de 2026. Describen los modelos, no lo que obtienes en cada servicio.",
    seedance:
      "ByteDance Seed describe Seedance 2.5 como pensado para contar historias en 30 segundos, con control por referencias, edición y la opción de alargar un clip dos veces.",
    wan: "OpenRouter describe Wan 3.0 como texto a vídeo, imagen a vídeo y vídeo guiado por referencias, de 2 a 30 segundos, de 480p a 1080p.",
    ours: "En {{appName}} las tres rutas aceptan texto más una imagen inicial; Seedance 2.5 y Wan 3.0 también una imagen final. Aquí no hay edición de vídeo, extensión de clips ni vídeos de referencia.",
  },
  policy: {
    title:
      "«Seedance uncensored», «Wan 3 uncensored»: las reglas del proveedor",
    intro:
      "Filtra el servicio que ejecuta el trabajo. Comprobado el 3 de diciembre de 2026:",
    ours: "En {{appName}}: los {{count}} modelos están en nuestro nivel abierto. Nosotros no añadimos censura, se aplica la moderación del proveedor y un trabajo rechazado no cuesta nada.",
    openrouter:
      "OpenRouter (Seedance 2.5 vía ByteDance Seed, Wan 3.0 vía Alibaba): sus condiciones exigen cumplir los términos del modelo y del proveedor, y le permiten revisar las entradas.",
    venice:
      "Venice.ai (nuestra ruta para Seedance 2.5 Flash): su lista pública de modelos marca sus propias variantes de Wan 3.0 como sin censura, pero no las de Seedance. No enrutamos Wan 3.0 por Venice, así que esa marca no se aplica en {{appName}}.",
    takeaway:
      "Resultados sin censura en {{appName}} hoy significan los modelos de chat sin censura y los modelos de imagen dedicados sin censura. No ofrecemos vídeo explícito.",
    lustifyLink: "Guía de Lustify v8: imágenes fotorrealistas sin censura",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conócelos antes de gastar.",
    chat: "En el chat, duración, resolución y relación de aspecto se quedan por defecto ({{chatSeconds}} segundos). El generador de vídeo lo ajusta todo.",
    time: "Un clip tarda de un minuto a varios. Agotar el tiempo no cuesta nada.",
    stitch: "Un clip por petición. Las películas más largas las montas tú.",
    taste:
      "No puntuamos la calidad visual. Lanza el prompt de prueba y juzga tú.",
  },
  faq: {
    title: "Preguntas frecuentes",
    which: {
      q: "Seedance 2.5 o Wan 3.0: ¿cuál es mejor?",
      a: "Depende del plano. Mayor resolución aquí: {{hiResPick}}. Último fotograma fijo: {{endFramePick}}. Boceto más barato: {{cheapSketch}}. Lanza el mismo prompt en cada uno con ajustes de boceto, por {{testTotal}} créditos en total, y decide a ojo.",
    },
    uncensored: {
      q: "¿Seedance 2.5 o Wan 3.0 son sin censura?",
      a: "No en {{appName}}. Las {{count}} rutas están en nuestro nivel abierto con los filtros de sus proveedores. Venice.ai marca sus propias variantes de Wan 3.0 como sin censura, pero {{appName}} no enruta Wan 3.0 por Venice.",
    },
    flash: {
      q: "¿Qué diferencia hay entre Seedance 2.5 y Seedance 2.5 Flash?",
      a: "Aquí, Flash funciona a través de Venice.ai, acepta solo el primer fotograma y envía el prompt negativo. Seedance 2.5 funciona a través de OpenRouter y acepta primer y último fotograma. Compara sus tarifas en la tabla de arriba.",
    },
    length: {
      q: "¿Cuál hace los clips más largos?",
      a: "Los tres llegan a {{longest}} segundos por clip en nuestras rutas. La duración se fija en el generador de vídeo; el chat pide {{chatSeconds}} segundos.",
    },
    artist: {
      q: "¿Puedo usar los clips con fines comerciales?",
      a: "Nuestras páginas de modelos marcan el uso comercial de los tres como no aclarado, porque los términos no están confirmados o el host los limita. Lee los términos del proveedor antes de vender trabajos hechos con ellos.",
    },
    wanLink: "Guía de Wan 3.0: del storyboard al vídeo",
    imageLink:
      "Generador de imágenes IA sin censura: todos los modelos y su precio por imagen",
    allLink: "Todos los modelos de vídeo comparados, con precios",
    faqLink: "Preguntas frecuentes sobre IA sin censura: respuestas claras",
  },
  sources: {
    title: "Fuentes",
    intro: "Fuentes primarias, comprobadas el 3 de diciembre de 2026.",
    items: {
      seed: "ByteDance Seed, página de Seedance 2.5: descripción del fabricante, clips de 30 segundos, extensión.",
      openrouterSeedance:
        "OpenRouter, página del modelo Seedance 2.5: proveedor, entradas, niveles de resolución, precio de lista.",
      openrouterWan:
        "OpenRouter, página del modelo Wan 3.0: proveedor, entradas, duraciones, precio de lista.",
      openrouterTerms:
        "Condiciones de servicio de OpenRouter: se aplican los términos del modelo y del proveedor, revisión de entradas.",
      veniceModels:
        "API de Venice, lista en vivo de modelos de vídeo: datos de Seedance 2.5 Flash, marcas uncensored.",
      registry:
        "Nuestro registro de modelos de vídeo (código abierto): rutas, niveles, duraciones, tarifas.",
    },
  },
  cta: {
    title: "Prueba primero. Luego elige.",
    subtitle:
      "Los tres modelos con un solo saldo y control total en el generador de vídeo.",
    generate: "Abrir el generador de vídeo",
    wan: "Leer la guía de Wan 3.0",
  },
};
