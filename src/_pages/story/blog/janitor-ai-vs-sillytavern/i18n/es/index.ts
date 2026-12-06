import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Janitor AI vs SillyTavern: instalación, coste y privacidad",
    description:
      "Janitor AI es una web alojada de personajes. SillyTavern es una app gratis que alojas tú con tu API. Comparamos instalación, costes y exportación.",
    category: "Comparativa",
    imageAlt:
      "Janitor AI vs SillyTavern: chat de personajes alojado frente a un frontend propio",
    keywords:
      "Janitor AI vs SillyTavern, SillyTavern vs Janitor AI, Janitor AI o SillyTavern, proxy Janitor AI, coste SillyTavern, precio Janitor+, exportar chats Janitor AI, instalar SillyTavern, rol sin censura, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "8 min de lectura",
    title: "Janitor AI vs SillyTavern: alquilar o construir tu propia casa",
    subtitle:
      "Una plataforma de personajes alojada frente a un frontend que montas tú. Comprobado en las páginas de ambos proyectos el {{date}}.",
  },
  intro: {
    lead: "En Janitor AI y en SillyTavern chateas con un personaje. Ahí se acaba el parecido. Cambia quién lo aloja, quién paga el modelo, dónde quedan tus chats y qué pasa cuando te quieres ir.",
    p2: "Janitor AI es una web con app y millones de bots públicos y modelos propios. SillyTavern es software libre y de código abierto (AGPL-3.0) que corre en tu ordenador y habla con cualquier API de modelos que conectes. Esta guía responde a una sola pregunta: cuál encaja con tu forma de hacer rol. Cada dato sale de las páginas de los propios proyectos, leídas el {{date}}.",
  },
  answer: {
    title: "La respuesta corta",
    a: "Janitor AI si quieres abrir el navegador y empezar hoy. Las cuentas gratis chatean sin límite en modelos estándar con unos 9k tokens de contexto. Janitor+ cuesta {{monthly}} al mes en la App Store.",
    b: "SillyTavern si quieres control y tus chats en tu propio disco. El programa es gratis, pero pagas el modelo al proveedor por tokens o lo corres en local con tu hardware.",
    c: "Los dos admiten tu propia clave de API. Janitor AI lo llama proxy y SillyTavern, conexión de API. Esa clave decide qué modelo escribe y qué le está permitido escribir.",
  },
  table: {
    title: "Cara a cara",
    intro:
      "A fecha de {{date}}, según las páginas de ayuda, la documentación y la ficha de la tienda.",
    colTopic: "Tema",
    colA: "Janitor AI",
    colB: "SillyTavern",
    rows: {
      what: {
        label: "Qué es",
        a: "Web alojada y app móvil con una biblioteca pública de personajes.",
        b: "Frontend de código abierto (AGPL-3.0) que instalas y ejecutas tú. Última versión: 1.19.1.",
      },
      setup: {
        label: "Puesta en marcha",
        a: "Te creas una cuenta y a chatear. Modelo propio: rueda dentada, API Settings, nombre del modelo, URL del proxy y clave.",
        b: "Instalas Node.js y Git, clonas la rama release, ejecutas Start.bat o start.sh y conectas una API de modelos.",
      },
      models: {
        label: "Modelos",
        a: "Los modelos estándar de Janitor, swipes con sus mejores modelos en Janitor+, o tu propia clave por proxy.",
        b: "Cualquier API conectada: OpenAI, Claude, Google, Mistral, OpenRouter, DeepSeek y más, o en local KoboldCpp, llama.cpp y Ollama.",
      },
      price: {
        label: "Precio",
        a: "Plan gratis. Janitor+ a {{weekly}} por semana, {{monthly}} al mes o {{yearly}} al año (App Store).",
        b: "Programa gratis. La API del modelo se paga por tokens; con un modelo local, nada más.",
      },
      adult: {
        label: "Contenido adulto",
        a: "Los bots con temas sexuales o románticos deben marcarse como Limitless. La app arranca en Safe Mode hasta que activas el NSFW desde la web.",
        b: "Sin filtro propio. Las reglas las pone el modelo y el proveedor que conectes.",
      },
      data: {
        label: "Dónde viven los chats",
        a: "En los servidores de Janitor, ligados a tu cuenta.",
        b: "En la carpeta de datos de tu instalación (data/default-user por defecto).",
      },
      export: {
        label: "Exportar",
        a: "No encontramos ningún artículo de ayuda sobre exportar chats o personajes. Borrar la cuenta elimina personajes, personas y publicaciones para siempre.",
        b: "Los chats se exportan en .jsonl (se pueden reimportar) o .txt. Los personajes se importan desde archivo y se exportan desde la lista.",
      },
      phone: {
        label: "Móvil",
        a: "App oficial para iOS y Android.",
        b: "No hay app. Corres un servidor y lo abres en el navegador del móvil, con el acceso remoto configurado por ti.",
      },
    },
  },
  cost: {
    title: "Lo que cuesta de verdad",
    intro:
      "Ninguno esconde tarifas. La diferencia está en quién te pasa la factura.",
    a: "Janitor AI: gratis, o Janitor+ a {{monthly}} al mes con 5 veces más contexto, respuestas prioritarias y swipes mensuales con sus mejores modelos. Con proxy propio, además pagas a ese proveedor.",
    b: "SillyTavern: la app no cuesta nada. Cada respuesta cuesta lo que tu proveedor cobre por los tokens enviados y recibidos. Todo el historial que mantienes en contexto se vuelve a enviar en cada respuesta.",
    math: "Cálculo de ejemplo, no una medición: una respuesta que envía {{contextTokens}} tokens de historial y recibe {{replyTokens}} cuesta unos {{perReply}} al precio de lista de Venice para GLM 5.3 Flash Uncensored ({{inputPrice}} de entrada y {{outputPrice}} de salida por millón de tokens). Son unos {{perThousand}} por cada 1000 respuestas. Más contexto o un modelo más caro, factura más alta.",
  },
  example: {
    title: "Ejemplo: un personaje, dos caminos",
    intro:
      "Imagina que quieres una aventura larga y a fuego lento con un personaje fijo. Esto es lo que escribirías para arrancar:",
    inputLabel: "Entrada de usuario ilustrativa, no una respuesta del modelo",
    input:
      "La capitana Mara Vell, contrabandista con una deuda con el gremio del puerto. Humor seco, nunca suplica. Escenario: soy el nuevo navegante y acabo de descubrir que la carga está viva.",
    aTitle: "En Janitor AI",
    aOne: "Creas el personaje en la web y eliges Limited o Limitless según los temas.",
    aTwo: "Chateas con el modelo por defecto o, en API Settings, añades tu modelo, URL y clave.",
    aThree:
      "El personaje y el chat quedan en tu cuenta de Janitor. Planea la salida antes de que la historia crezca: no hay exportación documentada.",
    bTitle: "En SillyTavern",
    bOne: "Instalas Node.js y Git, clonas la rama release y arrancas el servidor.",
    bTwo: "En API Connections añades la clave de un proveedor o un backend local.",
    bThree: "Creas el personaje o importas un archivo de tarjeta y a chatear.",
    bFour:
      "Haces copia de la carpeta de datos. Exporta el chat en .jsonl si quieres llevarlo a otra instalación.",
  },
  criteria: {
    title: "Cómo decidir",
    aTitle: "Janitor AI te conviene si",
    aOne: "quieres empezar en un minuto, también en el móvil, sin instalar nada.",
    aTwo: "te gusta curiosear una biblioteca pública enorme de personajes ajenos.",
    aThree: "no te importa que tus chats vivan en el servidor de otro.",
    bTitle: "SillyTavern te conviene si",
    bOne: "quieres tus chats y personajes como archivos en tu propia máquina.",
    bTwo: "quieres elegir cualquier modelo, local o en la nube, y ajustar prompts y presets.",
    bThree: "te ves capaz de mantener y actualizar un pequeño servidor.",
  },
  limits: {
    title: "Lo que esta comparativa no puede decirte",
    intro:
      "Solo contamos lo que publican los proyectos. Hay cosas que no publican.",
    one: "La política de privacidad de Janitor AI no cargó el día de la comprobación, así que no afirmamos nada sobre cuánto tiempo guarda los chats.",
    two: "La guía de proxy de Janitor AI usa OpenRouter como ejemplo. Otros proveedores compatibles con OpenAI pueden funcionar, pero la guía no los cita.",
    three:
      "La propia documentación de SillyTavern avisa de que su servidor no es lo bastante seguro para internet abierto. El acceso remoto corre de tu cuenta.",
    four: "La calidad depende del modelo que elijas, no del frontend. Ninguna de las dos herramientas mejora un modelo flojo.",
  },
  us: {
    title: "Dónde encaja {{appName}}",
    intro:
      "Una tercera vía: alojado como Janitor AI, portable como SillyTavern. {{modelCount}} modelos en un chat, {{uncensored}} de ellos sin censura.",
    cards:
      "Tarjetas de ida y vuelta: importa una Character Card V1, V2 o V3 en .json o .png como personaje tuyo y exporta cualquiera de tus personajes como PNG y JSON V2 para SillyTavern. Los lorebooks no se importan.",
    models:
      "Modelos: los mismos modelos sin censura que conectan los usuarios de SillyTavern, sin pegar ninguna clave. {{veniceModels}} de nuestros modelos van por Venice y {{nanoGptModels}} por NanoGPT. Los modelos sin censura piden una confirmación única de mayoría de edad.",
    privacy:
      "Privacidad: los chats de incógnito se quedan en el almacenamiento local de tu navegador, sin cuenta.",
    api: "API: endpoints compatibles con OpenAI, así que SillyTavern puede usar nuestros modelos como fuente propia. Cualquier compra desbloquea el acceso a la API.",
    weak: "Donde ganan los otros: Janitor AI tiene una biblioteca pública de personajes mucho mayor. SillyTavern te da extensiones, presets y modelos totalmente locales. Todavía no importamos lorebooks.",
    skillsLink: "Ver personajes y skills",
    buildLink: "Crea tu propio personaje",
    modelLink: "GLM 5.3 Flash Uncensored: precios y rutas",
    versusLink: "{{appName}} vs Janitor AI: comparativa completa",
  },
  faq: {
    title: "Preguntas frecuentes",
    which: {
      q: "¿Qué es mejor para rol, Janitor AI o SillyTavern?",
      a: "Las respuestas no las escribe ninguno de los dos, sino el modelo. Janitor AI gana si quieres cero configuración y una biblioteca pública de bots. SillyTavern gana si quieres control, cualquier modelo y los chats en tu máquina.",
    },
    free: {
      q: "¿SillyTavern es gratis?",
      a: "Sí, el programa es libre y de código abierto bajo AGPL-3.0. El modelo no, salvo que lo corras en local con tu propio hardware. Las API en la nube cobran por tokens.",
    },
    move: {
      q: "¿Puedo pasar mis personajes de Janitor AI a SillyTavern?",
      a: "Janitor AI no documenta cómo exportar personajes ni chats. Puedes recrear un personaje en SillyTavern copiando su descripción pública en una tarjeta nueva. Las tarjetas que ya tienes en archivo se importan directamente.",
    },
    private: {
      q: "¿Cuál es más privado?",
      a: "SillyTavern con un modelo local: nada sale de tu máquina. Con una API en la nube, ese proveedor ve tus prompts. Janitor AI guarda los chats en sus servidores, en tu cuenta.",
    },
    phone: {
      q: "¿SillyTavern funciona en el móvil?",
      a: "No hay app. Corres SillyTavern en un ordenador o servidor y lo abres en el navegador del móvil, lo que exige configurar el acceso remoto de forma segura. Janitor AI tiene apps oficiales para iOS y Android.",
    },
  },
  sources: {
    title: "Fuentes",
    intro: "Solo fuentes primarias, todas leídas el {{date}}.",
    items: {
      janitorPlus:
        "Ayuda de Janitor AI: qué incluyen Janitor+ y el plan gratis.",
      janitorStore: "Ficha de la App Store de EE. UU.: precios de Janitor+.",
      janitorProxy: "Ayuda de Janitor AI: guía rápida de proxy.",
      janitorLimitless: "Ayuda de Janitor AI: Limited frente a Limitless.",
      janitorApp: "Ayuda de Janitor AI: moderación en la app.",
      janitorDelete: "Ayuda de Janitor AI: borrar la cuenta.",
      stInstall: "Documentación de SillyTavern: instalación en Windows.",
      stApis: "Documentación de SillyTavern: conexiones de API.",
      stChats: "Documentación de SillyTavern: archivos de chat y exportación.",
      stAdmin: "Documentación de SillyTavern: administración y seguridad.",
      stReleases: "Versiones de SillyTavern: 1.19.1.",
      veniceModels:
        "API de modelos de Venice: precio de GLM 5.3 Flash Uncensored.",
    },
  },
  cta: {
    title: "Sin instalar nada. Con tus tarjetas.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta y sin clave de API.",
    start: "Empezar una partida de rol",
    chat: "Abrir un chat de incógnito",
  },
};
