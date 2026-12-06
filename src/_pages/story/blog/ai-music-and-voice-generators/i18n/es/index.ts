import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Música, voz y transcripción con IA | {{appName}}",
    description:
      "{{musicCount}} modelos de música con IA, {{voiceCount}} voces de texto a voz, {{sttCount}} modelos de transcripción. Alternativas a Suno, precios reales por clip y minuto. Créditos gratis.",
    category: "Comparación de modelos",
    imageAlt:
      "{{appName}}: modelos de música, voz y transcripción con IA comparados",
    keywords:
      "generador de música con IA, alternativa a Suno, generador de canciones con IA, generador de beats con IA, Lyria 3, ElevenLabs Music, Sonauto, MusicGen, texto a voz con IA, generador de voz con IA, generador de voz con IA con créditos gratis, voces de texto a voz, alternativa a ElevenLabs, Kokoro TTS, Gemini TTS, voz a texto, transcripción con IA, Whisper, Whisper Large V3, Deepgram Nova-2, GPT-4o Mini Transcribe, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparación de modelos",
    readTime: "11 min de lectura",
    title: "Canciones, ritmos, voces y transcripciones. Una sola cuenta.",
    subtitle:
      "{{musicCount}} modelos de música, {{voiceCount}} voces y {{sttCount}} modelos de transcripción con un solo saldo en {{appName}}. Cuánto cuesta cada clip, minuto u hora y qué modelo conviene para cada tarea.",
  },
  intro: {
    lead: "Una app de música. Una app de voz. Una app de transcripción. Tres suscripciones, tres inicios de sesión, tres montones de créditos que caducan. Y tú solo querías una sintonía, una locución y una transcripción.",
    p2: "{{appName}} ejecuta {{modelCount}} modelos de audio de {{labCount}} laboratorios con un solo saldo de créditos. Cada cifra de abajo sale en directo de nuestro registro de modelos: duraciones, voces, niveles, precios reales. Cuatro tareas, cuatro respuestas:",
    songs:
      "Canciones con voz: Sonauto, ElevenLabs Music, Lyria 3 Pro. Clips de hasta {{longestMusic}} segundos.",
    beats:
      "Beats e instrumentales: MusicGen Stereo, ModelsLab Music Gen, Lyria 3.",
    voiceovers:
      "Locuciones y lectura en voz alta: {{voiceCount}} voces, de {{cheapVoiceMinute}} a {{priceyVoiceMinute}} por minuto de habla.",
    transcription:
      "Transcripción: {{sttCount}} modelos, de {{cheapSttHour}} a {{priceySttHour}} por hora de audio.",
  },
  tiers: {
    mainstream: "Convencional",
    open: "Abierto",
    uncensored: "Sin censura",
  },
  music: {
    title: "Generador de música con IA: los {{musicCount}} modelos",
    intro:
      "Del clip más barato al más caro. Los precios incluyen nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colLength: "Duración del clip",
    colTier: "Nivel",
    colCredits: "Créditos / clip",
    colPrice: "Precio / clip",
    lengthChoice: "{{lengths}} s",
    lengthFixed: "{{seconds}} s",
    footnote:
      "Un precio por clip, elijas la duración que elijas. Si pides una duración que el modelo no ofrece, se ajusta a la más cercana disponible.",
    factLine: "{{credits}} créditos ({{price}}) por clip · {{length}}",
    picks: {
      songs: {
        title: "Canciones con voz",
        body: "Una voz y un estribillo. Describe el género, el ambiente, la voz y de qué trata la canción. Estos modelos están hechos para canciones cantadas.",
      },
      beats: {
        title: "Beats e instrumentales",
        body: "Música de fondo, loops para un vídeo, una base para rapear. Sin voz. Indica género, tempo e instrumentos: «lo-fi hip hop, 85 bpm, piano polvoriento, crujido de vinilo».",
      },
      short: {
        title: "Clips cortos, cortinillas, sintonías",
        body: "Intros, sonidos de notificación, una cortinilla para un pódcast. Cortos y baratos. Haz diez y quédate con uno.",
      },
    },
    suno: "¿Buscas una alternativa a Suno? Suno y Udio no están en {{appName}}. Lo que tienes a cambio: {{musicCount}} modelos de música con un solo saldo, desde {{cheapMusicPrice}} por clip, sin otra suscripción. La pega, con sinceridad: los clips llegan como mucho a {{longestMusic}} segundos. Para temas completos de tres minutos siguen haciendo falta las apps de canciones especializadas.",
    toolLink: "Abrir el generador de música",
  },
  voices: {
    title: "Texto a voz con IA: {{voiceCount}} voces comparadas",
    intro:
      "De la más barata a la más cara. Se factura por carácter de texto. La última columna estima un minuto de habla con unos {{charsPerMinute}} caracteres.",
    colVoice: "Voz",
    colCharacter: "Sonido",
    colTier: "Nivel",
    colCredits: "Créditos / 1.000 caracteres",
    colMinute: "Aprox. 1 min de habla",
    gender: {
      male: "Masculina",
      female: "Femenina",
      neutral: "Neutra",
    },
    style: {
      conversational: "conversacional",
      warm: "cálida",
      deep: "grave",
      expressive: "expresiva",
      calm: "tranquila",
      friendly: "amable",
      authoritative: "con autoridad",
      clear: "clara",
      soft: "suave",
      steady: "estable",
      confident: "segura",
      british: "británica",
      lively: "vivaz",
      bright: "luminosa",
      upbeat: "animada",
    },
    footnote:
      "Las tarifas incluyen nuestro margen del {{markup}} %. El minuto es una estimación: quien habla rápido o usa palabras largas lo mueve. Pagas por los caracteres que envías, no por los segundos que recibes.",
    factLine:
      "{{credits}} créditos / 1.000 caracteres · aprox. {{minute}} por minuto · {{character}}",
    picks: {
      everyday: {
        title: "Lectura en voz alta para el día a día",
        body: "Limpia, clara y tan barata que puedes dejarla siempre activada. {{defaultVoice}} es la voz predeterminada para leer las respuestas en voz alta.",
      },
      natural: {
        title: "Las más naturales: locuciones para publicar",
        body: "Rango emocional, ritmo humano. Para narraciones de YouTube, anuncios, muestras de audiolibro. Son las voces más caras de la lista, así que termina el guion antes y genera una sola vez.",
      },
      multilingual: {
        title: "Muchos idiomas, una sola voz",
        body: "Las voces de Gemini hablan más de 100 idiomas y siguen indicaciones de interpretación: más despacio, en susurro, con entusiasmo.",
      },
      expressive: {
        title: "Personajes y narración",
        body: "Más drama, más registro. Hechas para ficción, personajes de juegos y escenas de rol.",
      },
      budget: {
        title: "Más barato, sin censura",
        body: "Kokoro es un modelo open-weight de 82M de parámetros. {{uncensoredVoiceCount}} voces de Kokoro están en nuestro nivel sin censura: leen tu guion tal cual lo escribes, sin rechazos. Además son las voces más baratas de la plataforma.",
      },
    },
    languages:
      "Todas las voces de aquí están ajustadas para el inglés. Las de Gemini manejan más de 100 idiomas. El resto puede leer otros idiomas, a menudo con acento. Prueba una frase antes de generar un guion entero.",
    toolLink: "Abrir texto a voz",
  },
  stt: {
    title: "Transcripción con IA: {{sttCount}} modelos de voz a texto",
    intro:
      "Del más barato por minuto al más caro. Se factura por segundo de audio. Los precios incluyen nuestro margen del {{markup}} %.",
    colModel: "Modelo",
    colTier: "Nivel",
    colCredits: "Créditos / minuto",
    colHour: "Precio / hora",
    footnote:
      "Cuando un proveedor informa del coste real de un trabajo, cobramos ese coste más el margen. El cargo final puede variar un poco respecto a la tabla.",
    factLine: "{{credits}} créditos / minuto · {{hour}} por hora",
    picks: {
      cheapest: {
        title: "El más barato: horas de audio por céntimos",
        body: "Whisper open-weight, 99 idiomas. Una suscripción cubre unas {{subSttHours}} horas de audio a este precio.",
      },
      accuracy: {
        title: "La precisión primero",
        body: "Menos palabras equivocadas, mejor detección del idioma. Para entrevistas, citas y todo lo que vayas a publicar. {{defaultStt}} es el modelo predeterminado para la entrada de voz.",
      },
      languages: {
        title: "Muchos idiomas",
        body: "Whisper cubre 99 idiomas; Nemotron, 40 variantes regionales. Voxtral es el modelo de transcripción de Mistral, pensado para grabaciones de hasta 10 minutos.",
      },
      fast: {
        title: "Rápido y resistente al ruido",
        body: "Baja latencia y aguanta en salas ruidosas. Hecho para notas de voz rápidas y dictado.",
      },
    },
    toolLink: "Abrir voz a texto",
  },
  chat: {
    title: "Cómo funciona en el chat",
    intro:
      "Sin apps aparte. La música, la voz y la transcripción viven dentro de cada chat de {{appName}}.",
    steps: {
      song: {
        title: "Pide una canción",
        body: "Escribe «haz una intro synthwave de 30 segundos para mi pódcast». La IA llama al generador de música con el modelo de música de tu habilidad, {{defaultMusic}} salvo que lo hayas cambiado. Menciona otro modelo en el prompt para cambiarlo.",
      },
      voice: {
        title: "Escucha cualquier respuesta",
        body: "Pulsa el icono del altavoz en una respuesta y se lee en voz alta con la voz de tu habilidad, {{defaultVoice}} por defecto. Puedes poner una voz distinta en cada habilidad.",
      },
      dictate: {
        title: "Habla en vez de escribir",
        body: "Toca el micrófono y habla. {{defaultStt}} transcribe tus palabras en el campo de texto, o la grabación va directamente a los modelos que entienden audio.",
      },
      transcribe: {
        title: "Transcribe archivos enteros",
        body: "Reuniones, entrevistas, notas de voz: sube hasta {{sttMaxFiles}} archivos en la página de voz a texto y elige el modelo.",
      },
      call: {
        title: "Modo llamada",
        body: "Manos libres. Hablas, la IA responde en voz alta y tú le contestas. Voz de entrada, voz de salida, el mismo saldo.",
      },
    },
    toolPages:
      "¿Quieres control total? Cada tarea tiene su propia página: elige el modelo o la voz, fija la duración del clip, pega un guion largo.",
  },
  pricing: {
    title: "Cuánto cuestan aquí la música y la voz con IA",
    intro:
      "Tres fórmulas, un saldo. Cada precio es lo que nos cobra el proveedor más nuestro margen. 1 crédito = {{creditValue}}.",
    music:
      "Música: un precio fijo por clip. Desde {{cheapMusicCredits}} créditos ({{cheapMusicPrice}}) en {{cheapMusicName}} hasta {{priceyMusicCredits}} créditos ({{priceyMusicPrice}}) en {{priceyMusicName}}.",
    voice:
      "Voz: por carácter. Desde {{cheapVoiceCredits}} créditos por 1.000 caracteres en {{cheapVoiceName}} hasta {{priceyVoiceCredits}} en {{priceyVoiceName}}.",
    stt: "Transcripción: por segundo de audio. Desde {{cheapSttCredits}} créditos por minuto en {{cheapSttName}} hasta {{priceySttCredits}} en {{priceySttName}}.",
    failed:
      "Los créditos solo se descuentan cuando tienes el resultado. Trabajo fallido, tiempo agotado, prompt rechazado: no pagas nada.",
    free: "Gratis: {{guestCredits}} créditos al mes sin cuenta, {{freeCredits}} con una cuenta gratuita, {{maxCredits}} con el boletín. Con {{freeCredits}} créditos tienes {{freeClips}} clips en {{cheapMusicName}}, o unos {{freeVoiceMinutes}} minutos de {{cheapVoiceName}}.",
    sub: "Planes mensuales: cuatro tamaños, desde {{subCredits}} créditos por {{subPrice}}.",
    pack: "Paquetes para recargar los créditos de tu suscripción. {{packCredits}} créditos por {{packPrice}}. Nunca vencen. Ahora mismo: {{payment}}.",
    link: "Ver planes y paquetes de créditos",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conoce los límites antes de gastar un crédito.",
    musicLength:
      "Los clips de música duran {{longestMusic}} segundos como máximo. Sin temas de tres minutos y sin alargar un clip.",
    musicFlat:
      "Un clip cuesta lo mismo dure lo que dure. Los clips cortos son la forma barata de probar un prompt, no un descuento.",
    noSuno: "Ni Suno ni Udio. Sus API no están en {{appName}}.",
    ttsLength:
      "Texto a voz admite hasta {{ttsMaxChars}} caracteres por petición. ¿Guiones más largos? Divídelos.",
    sttFiles:
      "La transcripción admite hasta {{sttMaxFiles}} archivos por petición, de {{sttMaxMb}} MB cada uno.",
    noCloning:
      "No se pueden clonar voces. Eliges entre las voces de la tabla. No puedes subir la tuya.",
    filters:
      "La mayoría de los modelos de música y voz pasan por la moderación de su proveedor. Un prompt puede ser rechazado en origen. Ese rechazo no cuesta nada.",
    callout:
      "Antes de publicar: revisa las condiciones del proveedor sobre el uso comercial de la música y las voces generadas. Las reglas cambian según el laboratorio, y cambian con el tiempo.",
  },
  faq: {
    title: "Preguntas frecuentes",
    bestMusic: {
      q: "¿Cuál es el mejor generador de música con IA?",
      a: "Depende del tema. Canciones con voz: Sonauto o ElevenLabs Music. Temas cortos y pulidos: Lyria 3 Pro. Beats y loops: MusicGen Stereo. El más barato: {{cheapMusicName}}, a {{cheapMusicPrice}} por clip. Los {{musicCount}} funcionan con un solo saldo de {{appName}}, así que cambias de modelo en cada clip.",
    },
    suno: {
      q: "¿Hay una buena alternativa a Suno?",
      a: "Para canciones cortas y beats, sí: Sonauto, ElevenLabs Music y Lyria 3 de Google funcionan aquí con un solo saldo, desde {{cheapMusicPrice}} por clip, sin otra suscripción. Para canciones completas de tres minutos, todavía no: los clips de aquí llegan como mucho a {{longestMusic}} segundos.",
    },
    vocals: {
      q: "¿Puede la IA hacer canciones con voz?",
      a: "Sí. Pídele una canción a Sonauto, ElevenLabs Music o Lyria 3 Pro y describe el tema, el ambiente y la voz. Los modelos instrumentales como MusicGen Stereo hacen música sin voz.",
    },
    bestVoice: {
      q: "¿Qué generador de voz con IA suena más natural?",
      a: "Para la lectura en voz alta del día a día, las voces de OpenAI como {{defaultVoice}} suenan limpias y cuestan poco. Las más expresivas: xAI Eve e Inworld. Para muchos idiomas: Gemini. Para el precio más bajo y una voz sin censura: Kokoro.",
    },
    free: {
      q: "¿Hay un generador de voz con IA con créditos gratis?",
      a: "Sí. {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con una cuenta gratuita, {{maxCredits}} con el boletín. En {{cheapVoiceName}} equivale a unos {{freeVoiceMinutes}} minutos de habla. Los mismos créditos sirven para música y transcripción.",
    },
    transcribeCost: {
      q: "¿Cuánto cuesta la transcripción con IA?",
      a: "Desde {{cheapSttHour}} por hora de audio en {{cheapSttName}} hasta {{priceySttHour}} en {{priceySttName}}. Se factura por segundo. Los trabajos fallidos no cuestan nada.",
    },
    cloning: {
      q: "¿Puedo clonar mi propia voz?",
      a: "No. {{appName}} ofrece {{voiceCount}} voces ya listas. No hay clonación ni puedes subir tu propia voz.",
    },
    uncensored: {
      q: "¿Hay un modelo de texto a voz sin censura?",
      a: "Sí. {{uncensoredVoiceCount}} voces de Kokoro están en nuestro nivel sin censura: un modelo open-weight sin censura que lee los guiones tal cual se escriben. La mayoría de los modelos de música y el resto de voces operan detrás de los filtros de sus proveedores.",
    },
    modelsLink: "Ver todos los modelos con especificaciones y precios",
    imageLink:
      "Generador de imágenes IA sin censura: todos los modelos y su precio por imagen",
    videoLink:
      "¿También necesitas vídeo? Generadores de vídeo con IA comparados",
    pricingLink: "Ver planes y precios",
  },
  partners: {
    body: "¿Haces música, pódcasts o locuciones? El programa de socios de {{appName}} te paga una parte recurrente de cada pago que traigas.",
    link: "Únete al programa de socios",
  },
  cta: {
    title: "Elige un modelo. Dale al play.",
    subtitle:
      "Canciones, ritmos, voces y transcripciones con un solo saldo. Empieza con {{guestCredits}} créditos gratis, sin cuenta.",
    music: "Crear música",
    voice: "Generar una voz",
    transcribe: "Transcribir audio",
    models: "Ver todos los modelos",
  },
};
