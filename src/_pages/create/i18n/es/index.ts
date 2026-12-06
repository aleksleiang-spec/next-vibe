import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Generación con IA",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Media Studio",
  navName: "Studio",
  hub: {
    metaTitle: "Estudio IA sin censura: imagen, vídeo, voz y música",
    metaDescription:
      "Crea imágenes IA, vídeos, música, efectos de sonido, voz y transcripciones en un solo estudio. Compara modelos sin censura y principales, pagando solo por cada resultado.",
    keywords:
      "estudio multimedia IA, generador de imágenes IA sin censura, generador de vídeo IA, generador de música IA, texto a voz, voz a texto",
    title: "Estudio multimedia",
    subtitle:
      "{{count}} herramientas. Todos los grandes modelos, también los sin censura. Pagas por resultado y te quedas con todo lo que creas.",
    from: "Desde {{price}}",
    free: "Gratis",
    models: "{{count}} modelos",
    voices: "{{count}} voces",
    open: "Abrir",
  },
  asyncProgress:
    "En marcha. El vídeo, la música y los efectos de sonido suelen tardar de uno a tres minutos. El progreso también aparece en tu historial.",
  ooc: {
    title: "No tienes suficientes créditos gratis",
    need: "Esta generación cuesta {{amount}} créditos.",
    description:
      "Una cuenta gratuita recibe {{signedIn}} créditos al mes, {{max}} con la newsletter. Tras registrarte vuelves aquí con tus ajustes intactos.",
    signUp: "Regístrate gratis",
    defaults: "Ajustes más baratos",
    haveAccount: "¿Ya tienes cuenta?",
    logIn: "Inicia sesión",
  },
  moreOptions: "Más opciones",
  modelDefault: "Automático",
  model: "Modelo",
  voice: "Voz",
  estimate: "Costo estimado",
  credits: "{{amount}} créditos",
  failed: "La generación falló",
  historyError: "No se pudo abrir tu historial de Studio. Inténtalo de nuevo.",
  unavailable: "No hay modelo disponible para este generador ahora mismo.",
  file: "Archivo de audio",
  language: "Idioma de la grabación",
  languageAuto: "Detectar automáticamente",
  needsImage: "Necesita una imagen de entrada",
  commercialUse: {
    compare: "Todos los modelos por licencia",
    title: "Uso comercial por modelo",
    intro:
      "La licencia de cada modelo decide qué puedes hacer con el resultado, por ejemplo en un anuncio o un proyecto para un cliente. Revisa el estado antes de publicar.",
    showAll:
      "Los {{count}} modelos por licencia ({{allowed}} permiten uso comercial)",
  },
  referenceAudio: "URL del audio de referencia",
  durationSeconds: "Duración de la grabación en segundos",
  duration: "Duración",
  ratio: "Relación de aspecto",
  size: "Tamaño",
  quality: "Calidad",
  reference: "URL de la imagen de referencia",
  startImageRequired:
    "Este modelo anima una imagen. Añade una imagen inicial para generar.",
  lastFrame: "URL del último fotograma",
  creating: "Generando · {{seconds}} s",
  submitImage: "Generar imagen",
  submitVideo: "Generar vídeo",
  submitMusic: "Generar música",
  submitSound: "Generar sonido",
  submitEdit: "Editar imagen",
  submitUpscale: "Ampliar imagen",
  imageModes: {
    label: "Herramientas de imagen",
    generate: "Crear",
    edit: "Editar",
    upscale: "Ampliar",
  },
  editSource: "Imagen para editar",
  upscaleSource: "Imagen para ampliar",
  sourceHint:
    "Pega un enlace directo a un archivo PNG, JPEG o WebP, o abre un resultado en tu historial y toca Editar o Ampliar.",
  noEditModels:
    "Ahora mismo no hay ningún modelo de edición de imágenes disponible.",
  submitSpeech: "Generar voz",
  submitTranscribe: "Transcribir audio",
  meteredCost: "El cargo final se basa en el consumo que informa el proveedor.",
  estimatePending: "Añade audio para calcular el coste.",
  needsCredits: "Requiere {{amount}} créditos",
  units: {
    image: "{{amount}} créditos / imagen",
    video: "{{amount}} créditos / s",
    music: "{{amount}} créditos / pista",
    sound: "{{amount}} créditos / s",
    speech: "{{amount}} créditos / 1.000 caracteres",
    transcribe: "{{amount}} créditos / min",
    tokenImage: "≈ {{amount}} créditos / imagen",
  },
  kinds: {
    image: {
      label: "Imagen",
      tab: "Imagen",
      pitch:
        "De texto a imagen, retoca una foto o amplíala 4x. Fotorrealista, anime, arte: lo que describas.",
      title: "Crear una imagen",
      metaTitle: "Generador de imágenes IA sin censura | {{appName}}",
      metaDescription:
        "Crea imágenes desde texto o edita fotos con modelos sin censura, abiertos y convencionales, lado a lado. Pagas por imagen. Créditos gratis de invitado.",
      description:
        "Crea imágenes desde texto, edita una foto o amplíala con modelos sin censura, abiertos y convencionales, todo con un solo saldo de créditos.",
      keywords: "generador de imágenes IA sin censura, arte IA, texto a imagen",
    },
    video: {
      label: "Video",
      tab: "Vídeo",
      pitch:
        "Un texto o un primer fotograma se convierte en un clip. Tú eliges duración, formato y resolución.",
      title: "Crear un vídeo",
      metaTitle: "Generador de vídeo IA: modelos actuales | {{appName}}",
      metaDescription:
        "Convierte un prompt o un primer fotograma en un clip con los mejores modelos de vídeo, sin marca de agua nuestra. Elige duración, formato y resolución.",
      description:
        "Convierte un prompt o un fotograma de referencia en un clip, con control total de duración, formato y resolución.",
      keywords:
        "generador de vídeo IA, generador de vídeo IA sin censura, texto a vídeo, imagen a vídeo",
    },
    music: {
      label: "Música",
      tab: "Música",
      pitch:
        "Una pista completa a partir de un prompt: ambiente, género, instrumentos, duración.",
      title: "Crea música",
      metaTitle: "Generador de música con IA: {{appName}}",
      metaDescription:
        "Un tema completo a partir de un prompt: ambiente, género, instrumentos y duración. Varios modelos musicales en un solo estudio. Pagas por resultado.",
      description:
        "Describe el ambiente, los instrumentos y la duración de tu pista.",
      keywords: "generador de música IA, texto a música, canción IA",
    },
    sound: {
      label: "Sonido",
      tab: "Sonido",
      pitch:
        "Pasos, lluvia, explosiones, clics de interfaz. Describe un sonido y recibe el clip.",
      title: "Crea un efecto de sonido",
      metaTitle: "Generador de efectos de sonido con IA | {{appName}}",
      metaDescription:
        "Describe un sonido y recibe el clip en segundos: foley, ambientes, impactos, clics de interfaz. ElevenLabs y modelos abiertos lado a lado. Pagas por segundo de audio.",
      description: "Describe el sonido, elige la duración y descarga el clip.",
      keywords:
        "generador de efectos de sonido IA, texto a efecto de sonido, generador SFX, foley",
    },
    speech: {
      label: "Voz",
      tab: "Voz",
      pitch: "Tu texto leído por voces naturales en muchos idiomas.",
      title: "Ponle voz a tu texto",
      metaTitle: "Texto a voz con IA: {{appName}}",
      metaDescription:
        "Pega un texto, elige una voz y descarga el audio. Voces de IA naturales en muchos idiomas, de varios proveedores. Pagas por resultado.",
      description: "Elige una voz que lea tu guion en voz alta.",
      keywords: "texto a voz, voz IA, TTS",
    },
    transcribe: {
      label: "Transcripción",
      tab: "Texto",
      pitch:
        "Sube una grabación y recibe texto limpio. Descárgalo como archivo.",
      title: "Transcribir audio",
      metaTitle: "Transcribir audio a texto con IA online | {{appName}}",
      metaDescription:
        "Sube tu audio y transcribe voz a texto limpio y descargable en decenas de idiomas. Compara modelos rápidos como Whisper y Deepgram online, pago por uso.",
      description:
        "Convierte una grabación en una transcripción que puedes descargar.",
      keywords: "voz a texto, transcripción IA, audio a texto",
    },
  },
  answer: {
    faqTitle: "Preguntas frecuentes",
    table: {
      colModel: "Modelo",
      colTier: "Nivel de filtro",
      colInput: "Entrada",
      colCost: "Precio",
      imageRequired: "Requiere imagen",
      textOrImage: "Prompt de texto",
    },
    links: {
      abliterated: "Modelos abliterados online: pruébalos en tu navegador",
      noSignUp: "Chat de IA sin censura y sin registro: créditos de invitado",
      api: "API de IA sin censura: compatible con OpenAI y Anthropic",
      faq: "FAQ de IA sin censura: respuestas directas",
    },
    image: {
      heading:
        "Generador de imágenes IA sin censura: modelos, niveles y precios",
      lead: "{{appName}} ofrece {{uncensoredCount}} modelos de imagen IA sin censura junto a modelos abiertos y convencionales, {{modelCount}} en total, desde {{uncensoredPrice}} por imagen sin censura. Sin desenfoque. Empieza con {{guestCredits}} créditos gratis de invitado al mes y sin registro, o usa los mismos modelos por la API de imágenes /v1 con cualquier plan desde {{subPrice}} al mes. El chat, con el mismo saldo, ofrece modelos abliterados y UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional.",
      tableTitle:
        "Comparativa de los {{modelCount}} modelos de imagen disponibles",
      guideLink:
        "Guía completa del generador de imágenes IA sin censura: el modelo para cada tarea",
      faq: {
        uncensored: {
          q: "¿Qué modelos de imagen son de verdad sin censura?",
          a: "Los {{uncensoredCount}} modelos marcados como sin censura en la tabla. El más barato es {{uncensoredName}}, a {{uncensoredPrice}} por imagen. Se desbloquean tras confirmar una sola vez que eres mayor de 18 años.",
        },
        free: {
          q: "¿Puedo usar el generador de imágenes sin censura sin registro?",
          a: "Sí. Los invitados reciben {{guestCredits}} créditos gratis al mes, sin cuenta. Con una cuenta gratis llegas a {{freeCredits}} créditos al mes ({{maxCredits}} con el boletín).",
        },
        api: {
          q: "¿Están disponibles estos modelos de imagen por API?",
          a: "Sí. Los mismos modelos de imagen funcionan en nuestros endpoints /v1/images/generations y /v1/images/edits, compatibles con OpenAI. Cualquier compra desbloquea las claves API, con planes desde {{subPrice}} al mes.",
        },
      },
    },
    video: {
      heading: "¿Hay aquí un generador de vídeo IA sin censura?",
      lead: "Sí, para desnudos y escenas sensuales. Seedance 2.5 Uncensored y su versión rápida Flash generan lo que los modelos de vídeo convencionales rechazan, tras confirmar una sola vez que eres mayor de 18. El sexo explícito sigue saliendo suavizado. El resto de modelos de vídeo pasan por los filtros de sus laboratorios y proveedores. El vídeo empieza en {{cheapestPrice}} por segundo con {{cheapestName}}, sin marca de agua nuestra. Para contenido totalmente explícito con el mismo saldo, usa los modelos de imagen sin censura o el chat sin censura: modelos abliterados y UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional.",
      tableTitle:
        "Comparativa de los {{modelCount}} modelos de vídeo disponibles",
      guideLink:
        "Comparativa completa de generadores de vídeo IA: duración, sonido y fotogramas",
      faq: {
        uncensored: {
          q: "¿Existe un generador de vídeo IA sin censura en {{appName}}?",
          a: "Sí. Seedance 2.5 Uncensored y Seedance 2.5 Flash Uncensored muestran desnudos y escenas sensuales tras confirmar una sola vez que eres mayor de 18. El sexo explícito sale suavizado. Los demás modelos de vídeo pasan por los filtros de su proveedor, y los trabajos rechazados no cuestan nada.",
        },
        free: {
          q: "¿Puedo probar la generación de vídeo IA sin cuenta?",
          a: "Sí. Los invitados tienen {{guestCredits}} créditos gratis al mes, {{freeCredits}} con una cuenta gratis y {{maxCredits}} con el boletín. El modelo más barato ahora mismo es {{cheapestName}}, a {{cheapestCredits}} créditos por segundo.",
        },
        api: {
          q: "¿Puedo generar vídeos mediante la API?",
          a: "Sí. Los mismos modelos de vídeo funcionan de forma asíncrona en POST /v1/videos y se cobran del mismo saldo de créditos. Cualquier compra desbloquea las claves API, con planes desde {{subPrice}} al mes.",
        },
      },
    },
  },
};
