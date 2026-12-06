import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas sin censura a Chub AI: fichas y precios",
    description:
      "Chub AI pasó a solo cripto y limitó el chat gratis. Compara alternativas sin censura con fichas y lorebooks: {{appName}}, Janitor AI y SillyTavern.",
    category: "Comparativa",
    imageAlt: "Alternativas a Chub AI para rol con personajes, comparadas",
    keywords:
      "alternativas a Chub AI, alternativa a Chub AI, webs como Chub AI, alternativa a chub.ai, alternativa a Chub Venus, chat con fichas de personaje, IA de personajes sin censura, rol con lorebooks, alternativa a la app de Chub AI, Janitor AI vs Chub, Chub AI alternatives, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "9 min de lectura",
    title: "Alternativas a Chub AI para rol con personajes",
    subtitle:
      "{{count}} alternativas y {{appName}}, comprobadas en sus propias páginas de precios, filtros y ayuda el {{date}}.",
  },
  intro: {
    lead: "Chub tiene la mayor biblioteca abierta de fichas de personaje de la web. Desde el verano de 2026 también tiene un muro de pago solo en cripto, una cuota gratis diaria pequeña y ninguna app oficial para iPhone.",
    p2: "Así que aquí tienes adónde llevar a tus personajes. Cada opción se comprobó en sus propias páginas el {{date}}. Nosotros somos una de ellas, y decimos dónde sigue ganando Chub.",
  },
  subject: {
    title: "Chub AI hoy",
    intro:
      "Lo que dice la documentación de Chub, más lo que cuentan reseñas independientes sobre el muro de pago.",
    plans:
      "Precio: {{plans}} para sus propios modelos con mensajes ilimitados, según la documentación de Chub. Las reseñas cuentan que en 2026 dejó de aceptar tarjeta y el plan se paga en cripto.",
    filter:
      "Filtro: Chub se presenta como sin censura y no restringe personajes. Las fichas llevan la etiqueta SFW o NSFW, y la búsqueda NSFW está bloqueada en algunas regiones.",
    privacy:
      "Privacidad: Chub dice que sus modelos Mars no se entrenaron con chats de Chub. Con tu propio motor, todo lo que envías sigue la política de ese proveedor.",
    extra:
      "Vía gratis: unos pocos mensajes de prueba y una cuota diaria pequeña con un modelo básico, o conectar tu propia clave API o un modelo local.",
  },
  why: {
    title: "Por qué la gente busca otra opción",
    intro: "Tres motivos salen una y otra vez.",
    paywall:
      "El muro de pago cambió. Desapareció el plan Mercury, más barato, el chat gratis quedó limitado por día contando los swipes, y el pago pasó a ser solo en cripto.",
    mobile:
      "Sin app oficial. La ficha de Chub en iOS ya no existe y ahora hay apps imitadoras que usan su nombre.",
    setup:
      "Configuración pesada. Una buena sesión sigue dando por hecho que dominas presets, modelos y ajustes de contexto.",
  },
  criteria: {
    title: "Qué comprobar antes de mudarte",
    intro: "Cinco preguntas deciden dónde acaban tus personajes.",
    one: "Fichas: ¿puedes importar las fichas PNG o JSON de Chub, o tienes que rehacerlas?",
    two: "Memoria: lorebooks, datos fijados o resúmenes que mantengan coherente una historia larga.",
    three:
      "Filtro: qué contenido adulto permite cada plan y si hay verificación de edad.",
    four: "Precio: cuota gratis, tarifa plana o pago por mensaje, y con qué puedes pagar.",
    five: "Dispositivos: navegador, app móvil o una instalación local que mantienes tú.",
  },
  table: {
    title: "Todas, lado a lado",
  },
  us: {
    title: "{{appName}}: personajes en cualquier modelo",
    intro:
      "{{modelCount}} modelos en un chat. Tu personaje se queda, el modelo que lo mueve puede cambiar en cada mensaje.",
    models:
      "Modelos: {{uncensored}} sin censura junto a {{mainstream}} convencionales y {{open}} abiertos. {{ownModel}} está entrenado con libros y documentos prohibidos en el internet convencional, con el resultado de un modelo con opiniones políticas contrarias.",
    fit: "Personajes: abre la habilidad de rol o crea tu propio personaje como habilidad, y luego compártelo o guárdalo en privado. La memoria conserva datos entre chats.",
    privacy:
      "Privacidad: los chats de incógnito se quedan en el almacenamiento local de tu navegador, sin cuenta.",
    price:
      "Precio: {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con cuenta, {{maxCredits}} con el boletín. Planes: {{planList}}, con tarjeta o cripto. Los paquetes de créditos recargan un plan activo.",
    api: "API: los mismos modelos a través de endpoints compatibles con OpenAI y Anthropic. Cualquier compra la desbloquea.",
    weak: "Dónde gana Chub: su biblioteca de fichas es mucho mayor y tiene lorebooks con activación por palabras clave. Nuestra importación de fichas trae el personaje, pero no su lorebook: el trasfondo clave lo añades tú a la descripción.",
    ownLink: "Ver {{ownModel}}",
    skillLink: "Abre la habilidad de rol",
  },
  list: {
    title: "Las alternativas documentadas, una a una",
    intro:
      "Las plataformas con perfil completo en nuestros datos de comparación, comprobadas en sus propias páginas. El resto está en la tabla de arriba.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    price: "Precio:",
    priceValue: "Plan gratis: {{free}}. De pago: {{plans}}.",
    pro: "Lo mejor:",
    con: "La pega:",
    forWho: "Elígela si:",
    versusLink: "{{appName}} vs {{name}}: comparativa completa",
    visit: "Visitar {{name}}",
  },
  stay: {
    title: "Cuándo Chub sigue siendo la opción correcta",
    intro: "A veces el original es mejor trato.",
    one: "Quieres la mayor biblioteca pública de fichas y lorebooks de la comunidad en un solo sitio.",
    two: "Ya tienes tu propio motor. Chub te sirve como interfaz gratis para él.",
    three:
      "Ya pagas en cripto de todos modos y quieres mensajes ilimitados con una sola tarifa plana.",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es la mejor alternativa a Chub AI?",
      a: "Depende de lo que eches de menos. Una gran biblioteca de personajes en el navegador: Janitor AI o Character Tavern. Control total con tus propias fichas y lorebooks: SillyTavern o RisuAI. Un compañero que te recuerda: Kindroid o Nomi. Personajes en modelos sin censura, abiertos y convencionales con un solo saldo: {{appName}}.",
    },
    free: {
      q: "¿Hay una alternativa gratis a Chub AI?",
      a: "Sí. Perchance y Character Tavern son gratis en el navegador. SillyTavern, RisuAI y KoboldCpp son software gratuito: solo pagas el modelo, o lo ejecutas en local. {{appName}} da {{guestCredits}} créditos gratis al mes sin cuenta y {{freeCredits}} con cuenta, {{maxCredits}} con el boletín.",
    },
    filter: {
      q: "¿Qué alternativas a Chub permiten rol NSFW?",
      a: "Janitor AI, CrushOn, SpicyChat y Venice permiten texto adulto según sus propias normas, casi siempre tras verificar la edad. Character.AI no. En {{appName}}, los modelos sin censura se desbloquean tras una confirmación 18+ única. Todos los servicios siguen prohibiendo el contenido con menores.",
    },
    privacy: {
      q: "¿Qué alternativa mantiene mi rol en privado?",
      a: "Una instalación local: SillyTavern o KoboldCpp con un modelo en tu propio PC no envía ni una palabra fuera. Entre las alojadas, los chats de incógnito de {{appName}} se quedan en el almacenamiento local de tu navegador. Cualquier modelo alojado ve igualmente los mensajes a los que responde.",
    },
    move: {
      q: "¿Puedo llevarme mis personajes de Chub?",
      a: "Sí, si tienes el archivo de la ficha (.png o .json). La documentación de Chub no explica cómo descargar fichas, así que búscalo en la página del personaje. SillyTavern, RisuAI y Agnaistic importan la ficha tal cual. En {{appName}}, inicia sesión, crea una habilidad y elige Importar tarjeta. Las fichas V1, V2 y V3 traen nombre, descripción, personalidad, escenario, primer mensaje, diálogos de ejemplo y etiquetas, y la imagen de un PNG pasa a ser el avatar. Lorebooks, saludos alternativos y scripts se quedan fuera. Cualquier personaje se exporta de vuelta como ficha V2.",
    },
  },
  cta: {
    title: "Tus personajes. Cualquier modelo.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Empieza una partida de rol y cambia de modelo cuando la historia lo pida.",
    start: "Empieza una partida de rol",
    chat: "Abre un chat de incógnito",
  },
};
