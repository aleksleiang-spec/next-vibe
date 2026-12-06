import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas a Grok Imagine para vídeo | {{appName}}",
    description:
      "Grok Imagine frente a Wan 3.0, Seedance, Hailuo y Veo: primer y último fotograma, referencias, tomas largas y edición. ¿Wan 3.0 es sin censura?",
    category: "Guía de medios",
    imageAlt: "Grok Imagine junto a sus alternativas, comparadas por control",
    keywords:
      "alternativa a Grok para vídeo, alternativa a Grok Imagine, Grok vídeo alternativa, Wan 3.0 sin censura, Wan 3.0 uncensored, vídeo IA primer y último fotograma, vídeo IA imagen de referencia, Seedance vs Grok, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de medios",
    readTime: "9 min de lectura",
    title: "Alternativas a Grok Imagine para vídeo: qué control da cada modelo",
    subtitle:
      "Qué hace Grok Imagine en xAI, qué hace aquí y {{count}} alternativas ordenadas por el control que de verdad necesitas.",
  },
  intro: {
    lead: "Quien busca una alternativa a Grok para vídeo suele echar de menos una sola cosa: fijar el último fotograma, una toma más larga, una referencia que mantenga una cara o editar un clip que ya tiene. Parte de eso lo ofrece Grok Imagine en la API propia de xAI. Esta guía muestra qué otros modelos de vídeo lo tienen y cuáles funcionan hoy en {{appName}}.",
    p2: "Primero, qué ofrece Grok Imagine según la documentación de xAI. Después, una tabla en directo con {{grokName}} y {{count}} alternativas de nuestro registro, los controles comparados uno a uno, una entrada de ejemplo y una respuesta clara a la pregunta más buscada: ¿Wan 3.0 es sin censura?",
  },
  grok: {
    title: "Qué hace Grok Imagine en xAI",
    intro:
      "Según la documentación de la API de xAI. No todo funciona en todos los proveedores.",
    modes:
      "Texto a vídeo, imagen a vídeo (la imagen pasa a ser el primer fotograma) y referencias a vídeo: hasta 14 imágenes de referencia en grok-imagine-video-1.5 y hasta 7 en el modelo clásico.",
    frames:
      "En los modelos 1.5: último fotograma, primer y último fotograma, y hasta 4 fotogramas clave en momentos fijos. El modelo clásico rechaza el último fotograma y los fotogramas clave.",
    reference:
      "Audio de referencia: hasta 3 voces predefinidas. El audio propio queda reservado a socios de confianza.",
    edit: "La edición y la extensión funcionan con el grok-imagine-video clásico. Edita clips de hasta 8,7 segundos y devuelve como máximo 720p. Las extensiones añaden de 2 a 10 segundos.",
    specs:
      "Clips de 1 a 15 segundos, de 480p a 1080p, 9 relaciones de aspecto y pista de audio por defecto. Sin parámetro de cámara ni de movimiento: el movimiento sale del prompt.",
    hereFirstOnly:
      "En {{appName}}, {{grokName}} funciona con una ruta que solo acepta el primer fotograma, hasta {{grokMax}} segundos. El último fotograma, los fotogramas clave, las referencias de varias imágenes, la edición y la extensión son funciones de la API de xAI que no pasamos para Grok. Las alternativas de abajo cubren primer y último fotograma, tomas largas y edición con el mismo saldo.",
    hereBookends:
      "En {{appName}}, {{grokName}} acepta primer y último fotograma, hasta {{grokMax}} segundos. Los fotogramas clave, las referencias de varias imágenes, la edición y la extensión son funciones de la API de xAI que no pasamos para Grok.",
  },
  table: {
    title: "Grok Imagine y {{count}} alternativas de un vistazo",
    intro:
      "En directo desde nuestro registro de vídeo. Pulsa un nombre para ver la página del modelo.",
    colModel: "Modelo",
    colFirst: "Primer fotograma",
    colLast: "Último fotograma",
    colFootage: "Edita vídeo",
    colAudio: "Audio propio",
    colMax: "Clip más largo",
    colPrice: "Un clip",
    yes: "Sí",
    no: "No",
    seconds: "{{seconds}} s",
    clip: "{{price}} ({{seconds}} s)",
    footnote:
      "Las columnas de fotogramas, vídeo y audio muestran lo que nuestras rutas pasan hoy, no todas las funciones de cada laboratorio. Un clip es la duración por defecto de una petición, con nuestro margen incluido. Clip más largo es el máximo por petición.",
  },
  controls: {
    title: "Elige según el control que necesitas",
    intro:
      "Seis funciones que se echan de menos en Grok. Quién tiene cada una.",
    bookendsTitle: "Fotograma inicial y final",
    bookends:
      "Aquí, {{bookendNames}} aceptan primer y último fotograma. Tú fijas dónde empieza y termina el plano y el modelo rellena el movimiento intermedio. Grok Imagine 1.5 lo hace en la API de xAI, no en nuestra ruta.",
    longTitle: "Tomas largas de una vez",
    long: "El clip único más largo aquí: {{longestName}}, hasta {{longestSeconds}} segundos. Modelos de tomas largas en esta lista: {{longNames}}. Grok Imagine se queda en 15 segundos.",
    referenceTitle: "Referencias para caras, estilo y voz",
    reference:
      "Lo que documentan los laboratorios: Grok Imagine 1.5 acepta hasta 14 imágenes de referencia. Alibaba indica varias imágenes, vídeos y audios de referencia para Wan 3.0. La API H3 de MiniMax acepta hasta 9 imágenes, 3 vídeos y 3 audios de referencia, pero no junto con imagen a vídeo. ByteDance afirma que Seedance 2.0 usa imágenes, audio y vídeo como referencia.",
    referenceHere:
      "Aquí el generador de vídeo acepta archivos de referencia: una imagen, un clip o un audio. En las rutas servidas a través de OpenRouter los pasamos como referencia y el modelo decide cómo usarlos. Aún no publicamos qué admite cada modelo, así que prueba primero con un clip corto y barato. Si además fijas el primer o el último fotograma, los fotogramas mandan y el trabajo va como imagen a vídeo.",
    motionTitle: "Cámara y movimiento",
    motion:
      "Ninguna de las API que leímos tiene un parámetro de recorrido de cámara. El movimiento sale del prompt: nombra el movimiento, la velocidad y la dirección. ByteDance afirma que Seedance 2.0 puede tomar el movimiento de cámara de un vídeo de referencia.",
    editTitle: "Cambiar un clip que ya tienes",
    edit: "{{editNames}} aceptan material existente como entrada. Sirven para cambiar un clip en lugar de generar uno nuevo.",
    audioTitle: "Sonido en la misma pasada",
    audio:
      "{{audioNames}} pueden devolver sonido junto con el vídeo. En xAI, Grok Imagine añade una pista de audio por defecto.",
  },
  example: {
    title: "Ejemplo: un plano con fotograma inicial y final",
    intro: "Un trabajo con los dos fotogramas fijados, escrito como entrada.",
    filename: "plano-dos-fotogramas.txt",
    prompt:
      "Primer fotograma: foto de un puerto vacío al amanecer (tu archivo)\nÚltimo fotograma: el mismo puerto con una barca de pesca roja en el muelle (tu archivo)\nPrompt: Lento avance desde el final del muelle. Una barca de pesca roja entra por la izquierda y amarra. Gaviotas, viento suave, agua en calma. Nadie en pantalla.\nDuración: 8 segundos. Relación de aspecto: 16:9.",
    step1:
      "Abre el generador de vídeo y elige un modelo con Sí en las dos columnas de fotogramas.",
    step2:
      "Sube las dos fotos como primer y último fotograma y pega el prompt.",
    step3:
      "Haz el borrador con la duración más corta en el modelo adecuado más barato y después genera la versión buena.",
    illustrative:
      "Es una entrada de ejemplo escrita por nosotros. No mostramos ningún clip generado: el resultado depende del modelo y de cada ejecución.",
  },
  wan: {
    title: "¿Wan 3.0 es sin censura?",
    intro: "No. Tres datos lo explican.",
    weights:
      "Wan 3.0 solo está disponible por API. Alibaba lo ofrece en Model Studio como wan3.0-video y wan3.0-video-prime: de 2 a 30 segundos, hasta 1080p, con audio.",
    open: "No hay pesos de Wan 3.0 para descargar. El GitHub Wan-Video de Alibaba no tiene repositorio de Wan 3.0 a {{date}}. El modelo de generación Wan abierto más reciente allí es Wan 2.2, con licencia Apache 2.0.",
    here: "Wan 3.0 funciona aquí con una ruta alojada, hasta {{wanMax}} segundos, con primer y último fotograma y audio. Como todos los modelos de vídeo de aquí, pasa por la moderación de su proveedor.",
    callout:
      "Sin censura en {{appName}} significa modelos de chat e imagen. El vídeo funciona con modelos convencionales y los filtros de sus proveedores, Wan 3.0 incluido. Solo los pesos abiertos en tu propio hardware funcionan sin la moderación de un proveedor.",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conviene saberlo antes de gastar créditos.",
    filters:
      "Todos los modelos de vídeo de aquí vienen de laboratorios convencionales y pasan por la moderación de su proveedor. El contenido sexual explícito, las figuras públicas reales, los menores y la violencia gráfica pueden rechazarse antes de llegar a ti. Un trabajo fallido no cuesta nada.",
    reference:
      "Los archivos de referencia tienen que ser accesibles para el proveedor. Un enlace a una página web o a un servidor bloqueado falla.",
    time: "Un clip tarda desde un minuto hasta varios minutos.",
    changes:
      "Las API de vídeo cambian rápido. Las funciones de los laboratorios de arriba se consultaron el {{date}}. Revisa su documentación antes de apoyarte en ellas.",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es la mejor alternativa a Grok para vídeo?",
      a: "La que tiene el control que te falta. Primer y último fotograma: {{bookendNames}}. Tomas largas: {{longestName}}, hasta {{longestSeconds}} segundos. Editar clips existentes: {{editNames}}. Todos funcionan con un solo saldo de {{appName}}.",
    },
    bookends: {
      q: "¿Hay una alternativa a Grok Imagine con primer y último fotograma?",
      a: "Sí. Aquí, {{bookendNames}} aceptan los dos. Grok Imagine 1.5 lo admite en la API propia de xAI.",
    },
    here: {
      q: "¿Puedo usar Grok Imagine para vídeo en {{appName}}?",
      a: "Sí. {{grokName}} funciona aquí, hasta {{grokMax}} segundos, con una imagen como primer fotograma. Los fotogramas clave, las referencias de varias imágenes, la edición y la extensión son funciones de xAI que no pasamos para Grok.",
    },
    wan: {
      q: "¿Wan 3.0 es sin censura?",
      a: "No. Wan 3.0 es un modelo de API alojado de Alibaba sin pesos públicos. Todos los proveedores lo ejecutan con moderación, nosotros también. Sin censura en {{appName}} significa modelos de chat e imagen.",
    },
    local: {
      q: "¿Puedo ejecutar Wan 3.0 en local?",
      a: "A {{date}}, no: el GitHub Wan-Video de Alibaba no tiene pesos de Wan 3.0. El modelo de generación Wan abierto más reciente allí es Wan 2.2, con licencia Apache 2.0.",
    },
    reference: {
      q: "¿Qué modelo de vídeo acepta un vídeo de referencia?",
      a: "En las API de los laboratorios: Wan 3.0 y MiniMax H3 aceptan vídeos de referencia, y según ByteDance, Seedance 2.0 toma de ellos el movimiento de cámara. Aquí los clips de referencia pasan en las rutas de OpenRouter. Prueba con un clip corto, porque aún no publicamos qué admite cada modelo.",
    },
    compareLink: "Todos los generadores de vídeo con IA de aquí, comparados",
    grokChatLink: "Alternativas a Grok para chatear",
    imageLink: "Generador de imágenes con IA sin censura: modelos y precios",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Datos externos de esta página, consultados el {{date}}. El soporte de fotogramas, las duraciones y los precios salen de nuestro registro de vídeo.",
    xaiGeneration:
      "Documentación de xAI, generación de vídeo: modelos, de 1 a 15 segundos, resoluciones, relaciones de aspecto, último fotograma y fotogramas clave en 1.5, audio por defecto, edición y extensión.",
    xaiReference:
      "Documentación de xAI, referencias a vídeo: hasta 14 imágenes de referencia en 1.5, 7 en el clásico, voces de referencia predefinidas.",
    wanDocs:
      "Alibaba Cloud Model Studio, generación de vídeo: wan3.0-video y wan3.0-video-prime, primer y último fotograma, referencias, de 2 a 30 segundos, audio.",
    wanGithub:
      "Wan-Video en GitHub: repositorios abiertos hasta Wan 2.2 (Apache 2.0), sin Wan 3.0.",
    minimax:
      "Documentación de la API de MiniMax, generación de vídeo V2: primer y último fotograma, hasta 9 imágenes, 3 vídeos y 3 audios de referencia.",
    seedance:
      "ByteDance Seed, Seedance 2.0: referencias de imagen, audio y vídeo para interpretación, luz, sombra y movimiento de cámara.",
    openrouter:
      "Documentación de OpenRouter, generación de vídeo: imágenes de fotograma y entradas de referencia, los fotogramas tienen prioridad.",
    own: "Nuestra parte: el registro de modelos de vídeo y la lógica de rutas y cobro del generador, leídos en directo al cargar esta página.",
  },
  cta: {
    title: "Elige el control. Rueda el plano.",
    subtitle:
      "Todos los modelos de la tabla funcionan en el generador de vídeo con un solo saldo. Borradores baratos, la versión buena al final.",
    create: "Abrir el generador de vídeo",
    models: "Comparar todos los modelos",
  },
};
