import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI vs Character.AI: ¿quién deja ir a tus personajes?",
    description:
      "Chub usa tarjetas Tavern abiertas y permite NSFW. Character.AI veta el porno y no exporta fichas. Formatos, publicación, privacidad y cómo mudarte.",
    category: "Comparativa",
    imageAlt:
      "Chub AI vs Character.AI: portabilidad de personajes, publicación y privacidad",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI o Character.AI, exportar personaje Character.AI, descargar datos Character.AI, tarjeta de personaje Chub, Tavern Card V2, pasar personajes de Character.AI, chat de personajes sin censura, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "8 min de lectura",
    title: "Chub AI vs Character.AI: de dónde pueden salir tus personajes",
    subtitle:
      "Formatos de tarjeta, publicación, reglas de contenido adulto y privacidad, según la documentación y el centro de ayuda de ambas plataformas el {{date}}.",
  },
  intro: {
    lead: "Un personaje se come meses de trabajo. La pregunta de verdad no es qué web chatea mejor hoy. Es si ese personaje se viene contigo cuando cambien las reglas o los precios.",
    p2: "Chub AI construye personajes con los mismos campos que el formato abierto de tarjetas Tavern que leen SillyTavern y RisuAI. Character.AI usa un formato propio y lo guarda en su plataforma. Esta guía compara las dos en portabilidad, publicación, contenido adulto y privacidad, con un ejemplo paso a paso de cómo sacar un personaje.",
  },
  answer: {
    title: "La respuesta corta",
    a: "Chub AI si quieres rol para adultos y personajes sobre campos de tarjeta abiertos. Sus modelos Mars cuestan {{mars}} al mes, o conectas tu propia clave de API.",
    b: "Character.AI si quieres una app grande y conocida, con voz y sin configurar nada, y aceptas sus reglas: nada de contenido pornográfico y verificación de edad para todos.",
    c: "Si te importa la portabilidad, guarda una copia propia de cada personaje en archivo, uses la web que uses.",
  },
  table: {
    title: "Cara a cara",
    intro:
      "A fecha de {{date}}, según la documentación de Chub y el centro de ayuda de Character.AI.",
    colTopic: "Tema",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Qué es",
        a: "Plataforma de personajes y frontend de chat. Se define como sin censura.",
        b: "App generalista de chat con personajes en web, iOS y Android.",
      },
      adult: {
        label: "Contenido adulto",
        a: "Permitido. Cada personaje se clasifica como SFW o NSFW.",
        b: "El contenido pornográfico va contra los términos y, en palabras de Character.AI, no se admitirá nunca.",
      },
      age: {
        label: "Verificación de edad",
        a: "La documentación no fija edad mínima.",
        b: "Todos los usuarios pasan una verificación de edad con Persona. Los menores de 18 tienen un modo lectura sin chat con personajes.",
      },
      models: {
        label: "Modelos",
        a: "Los modelos Mars de Chub, o tu clave de OpenAI, Anthropic, OpenRouter, Google o NovelAI, o un backend local Kobold u Ooba.",
        b: "Estilos de chat propios de Character.AI, como PipSqueak 2 en todos los planes y DeepSqueak y LongSqueak en los de pago.",
      },
      price: {
        label: "Precio",
        a: "Gratis con tu propio backend. Mars: {{mars}} al mes, mensajes ilimitados.",
        b: "Gratis, mensajes ilimitados y con anuncios. lite y c.ai+ suman estilos premium, más memoria y menos o ningún anuncio. c.ai+ cuesta {{caiPlus}} al año.",
      },
      format: {
        label: "Formato del personaje",
        a: "Campos de tarjeta Tavern: descripción, escenario, diálogos de ejemplo, system prompt, character book. Los campos V2 requieren activar Use V2 Spec.",
        b: "Formato propio. El campo Definition admite hasta {{definitionChars}} caracteres y tú decides si otros lo ven.",
      },
      publish: {
        label: "Publicación",
        a: "Público, Oculto (solo con enlace) o Privado.",
        b: "Público, Oculto (solo con enlace) o Privado. Se puede cambiar cuando quieras.",
      },
      export: {
        label: "Sacar tus datos",
        a: "Los chats se exportan en JSONL para SillyTavern, PNG o texto.",
        b: "Solicitas una exportación de datos de la cuenta. Tarda {{exportWeeks}} semanas y el enlace de descarga vale {{linkDays}} días.",
      },
      training: {
        label: "Entrenamiento con chats",
        a: "La política de privacidad de Chub no se nos mostró, así que no afirmamos nada.",
        b: "El contenido de los chats se usa para entrenar modelos. Los usuarios del EEE y Reino Unido pueden desactivarlo en ajustes.",
      },
    },
  },
  cost: {
    title: "Cómo sacar un personaje",
    intro:
      "Los mismos tres pasos sirven en ambas plataformas. Solo cambia el primero.",
    a: "Consigue el texto en bruto. En Chub, abre el editor y copia los campos de la definición, o exporta el chat en JSONL para SillyTavern. En Character.AI, copia tu propia Definition o pide la exportación de datos y espera {{exportWeeks}} semanas.",
    b: "Mételo en una tarjeta. Un archivo Character Card V2 o V3 (JSON, o PNG con los datos dentro) es lo que leen SillyTavern, RisuAI y Chub. Nombre, descripción, personalidad, escenario, primer mensaje y diálogo de ejemplo pasan uno a uno.",
    c: "Guarda el archivo. Una tarjeta en tu disco sobrevive a subidas de precio, cambios de reglas y cuentas borradas.",
    math: "Character.AI importa lorebooks en JSON o texto plano de hasta {{lorebookMb}} MB, pero no documenta ninguna exportación de personajes. Chub documenta la exportación de chats, pero no la descarga del archivo de tarjeta: compruébalo en la página del personaje antes de contar con ello.",
  },
  example: {
    title: "Ejemplo: un personaje, dos plataformas",
    intro:
      "Imagina que escribiste este personaje y lo quieres en las dos webs, más una copia de seguridad:",
    inputLabel: "Entrada de usuario ilustrativa, no una respuesta del modelo",
    input:
      "Sor Ilse, monja archivera en una abadía inundada que cambia libros prohibidos por chismes. Habla con frases cortas y secas. Saludo: Estás goteando sobre mis manuscritos.",
    aTitle: "En Chub AI",
    aOne: "Create Character, rellenas descripción, escenario, mensaje inicial y diálogos de ejemplo, y lo clasificas SFW o NSFW.",
    aTwo: "Eliges Público, Oculto o Privado, y luego Mars o tu propia clave de API.",
    aThree:
      "Tus campos ya siguen la estructura de la tarjeta Tavern, así que el mismo texto entra tal cual en SillyTavern o RisuAI.",
    bTitle: "En Character.AI",
    bOne: "Creas el personaje, escribes saludo y Definition, eliges una voz.",
    bTwo: "Mantén la Definition libre de contenido sexual: la plataforma no lo permite.",
    bThree:
      "Decide si la Definition es visible para otros. Si la ocultas, solo tú podrás copiarla después.",
    bFour:
      "Pega el mismo texto en tu propio archivo de tarjeta como copia de seguridad.",
  },
  criteria: {
    title: "Cómo decidir",
    aTitle: "Chub AI te conviene si",
    aOne: "escribes ficción adulta u oscura y no quieres un filtro de contenido sobre tus personajes.",
    aTwo: "ya usas SillyTavern o RisuAI y quieres los mismos campos de tarjeta en todas partes.",
    aThree:
      "quieres elegir el modelo, también con tu clave de API o uno local.",
    bTitle: "Character.AI te conviene si",
    bOne: "quieres una app móvil pulida, voces y un público enorme para personajes públicos.",
    bTwo: "tus historias caben dentro de sus reglas de contenido.",
    bThree: "puedes vivir con que tus personajes se queden en Character.AI.",
  },
  limits: {
    title: "Lo que esta comparativa no puede decirte",
    intro: "Solo contamos lo que publican las plataformas. Falta información.",
    one: "La política de privacidad y los términos de Chub solo se cargan con un script del navegador y no nos devolvieron texto, así que aquí no queda verificado cuánto tiempo guarda los chats.",
    two: "La documentación de Chub no describe la descarga del archivo de tarjeta. Muchos usuarios dicen verla en las páginas de personaje; no lo hemos verificado.",
    three:
      "Los precios mensuales y el de lite de Character.AI no aparecían legibles en su página pública de planes. Solo citamos el precio anual de c.ai+.",
    four: "Copiar el personaje público de otra persona a otra web depende de su permiso y de los términos de cada sitio. Tus propios personajes, muévelos libremente.",
  },
  us: {
    title: "Dónde encaja {{appName}}",
    intro:
      "Portable a propósito. {{modelCount}} modelos en un chat, {{uncensored}} de ellos sin censura.",
    cards:
      "Tarjetas de entrada: importa una Character Card V1, V2 o V3 en .json o .png. Los lorebooks y scripts de la tarjeta no se importan y nada de ella se ejecuta.",
    models:
      "Character.AI de entrada: pega un enlace público de Character.AI o Talkie. Copiamos lo que la página muestra en público (nombre, avatar, saludo, descripción, definición, etiquetas) y citamos a quien lo creó. Requiere iniciar sesión.",
    privacy:
      "Tarjetas de salida: exporta cualquiera de tus personajes como Character Card V2 en PNG y JSON, para SillyTavern, RisuAI o Chub.",
    api: "Publicación: Privado, Oculto o Público, como en ambas plataformas. Los modelos sin censura piden una confirmación única de mayoría de edad, y los chats de incógnito se quedan en tu navegador.",
    weak: "Donde ganan los otros: la biblioteca de tarjetas de Chub y el catálogo público de Character.AI son mucho mayores que el nuestro, y Character.AI tiene una app móvil más pulida.",
    skillsLink: "Ver personajes y skills",
    buildLink: "Crea o importa un personaje",
    modelLink: "Guía: rol con IA sin censura",
    versusLink: "{{appName}} vs Character.AI: comparativa completa",
  },
  faq: {
    title: "Preguntas frecuentes",
    which: {
      q: "¿Qué es mejor, Chub AI o Character.AI?",
      a: "Para rol adulto y formatos de tarjeta abiertos, Chub AI. Para una app generalista con voz dentro de reglas de contenido estrictas, Character.AI. Responden a necesidades distintas.",
    },
    export: {
      q: "¿Puedo exportar un personaje de Character.AI?",
      a: "Character.AI no documenta ninguna exportación de tarjetas de personaje. Puedes pedir los datos de tu cuenta, que tardan {{exportWeeks}} semanas, o copiar a mano la Definition de tu propio personaje.",
    },
    move: {
      q: "¿Cómo paso un personaje de Character.AI a Chub o SillyTavern?",
      a: "Copia nombre, saludo y Definition en una tarjeta nueva. El saludo pasa a ser el primer mensaje; la Definition, descripción y diálogo de ejemplo. Después importa la tarjeta donde la quieras.",
    },
    adult: {
      q: "¿Character.AI permite NSFW?",
      a: "No. Su centro de ayuda dice que el contenido pornográfico va contra los términos y no se admitirá. Chub permite personajes NSFW y clasifica cada uno como SFW o NSFW.",
    },
    private: {
      q: "¿Character.AI entrena con mis chats?",
      a: "Sí, su centro de ayuda dice que usa el contenido de los chats para entrenar sus modelos. Los usuarios del EEE y Reino Unido pueden desactivar Improve the Model for Everyone en ajustes.",
    },
  },
  sources: {
    title: "Fuentes",
    intro: "Solo fuentes primarias, todas leídas el {{date}}.",
    items: {
      chubStart: "Documentación de Chub: primeros pasos.",
      chubApi: "Documentación de Chub: conexiones de API y precio de Mars.",
      chubCreate:
        "Documentación de Chub: creación de personajes, visibilidad y campos V2.",
      chubLore: "Documentación de Chub: lorebooks.",
      chubChat: "Documentación de Chub: página de chat y exportación.",
      chubThirdParty:
        "Documentación de Chub: modelos de Chub en otras interfaces.",
      caiNsfw: "Ayuda de Character.AI: What about NSFW?",
      caiAge: "Ayuda de Character.AI: verificación de edad.",
      caiPlans: "Character.AI: página de planes.",
      caiLite: "Ayuda de Character.AI: About (c.ai) lite.",
      caiDefinition: "Ayuda de Character.AI: Character Definition.",
      caiSharing: "Ayuda de Character.AI: compartir y visibilidad.",
      caiDownload: "Ayuda de Character.AI: descargar tus datos.",
      caiLorebook: "Ayuda de Character.AI: importar lorebooks.",
      caiTraining:
        "Ayuda de Character.AI: ajustes de entrenamiento del modelo.",
      cardV2: "Especificación Character Card V2.",
      cardV3: "Especificación Character Card V3 (borrador).",
    },
  },
  cta: {
    title: "Tus personajes. Tus archivos.",
    subtitle:
      "Importa una tarjeta, elige modelo y a chatear. {{guestCredits}} créditos gratis al mes, sin cuenta para probar.",
    start: "Empezar una partida de rol",
    chat: "Abrir un chat de incógnito",
  },
};
