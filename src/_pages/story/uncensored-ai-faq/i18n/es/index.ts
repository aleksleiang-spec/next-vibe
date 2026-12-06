import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ IA sin censura: modelos, gratis y API | {{appName}}",
    description:
      "IA sin censura en respuestas directas: mejores modelos, abliterados vs ajuste fino, créditos gratis sin registro, precios reales, privacidad y API.",
    category: "FAQ",
    imageAlt: "Preguntas sobre IA sin censura, respondidas",
    keywords:
      "preguntas frecuentes IA sin censura, mejor chat de IA sin censura, mejor chatbot sin censura, ChatGPT sin restricciones, ChatGPT sin censura, abliterado vs sin censura, qué es abliterado, IA sin censura gratis, API de IA sin censura, IA sin censura autoalojada, uncensored AI FAQ, UncensoredLM, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "El mejor chat de IA sin censura, ChatGPT sin restricciones, abliterado vs sin censura, precios y API. Cada pregunta, respondida en una frase.",
  linkLabel: "FAQ de IA sin censura: respuestas claras",
  footerLabel: "FAQ de IA sin censura",
  back: "IA sin censura",
  hero: {
    category: "FAQ",
    readTime: "5 min de lectura",
    updated: "Actualizado el {{date}}",
    title: "IA sin censura: respuestas claras",
    subtitle:
      "Las preguntas que la gente hace sobre el chat de IA sin censura, respondidas en la primera frase. Cada cifra de esta página se lee en directo de nuestro catálogo de modelos y nuestra lista de precios.",
  },
  lead: "{{appName}} es una plataforma de chat de IA sin censura con {{modelCount}} modelos de chat de {{labCount}} laboratorios, {{uncensored}} de ellos en la categoría sin censura. Los invitados reciben {{guestCredits}} créditos gratis al mes sin cuenta. Los planes de pago empiezan en {{subPrice}} al mes.",
  disclosure:
    "Aviso: esta es nuestra propia web. Cuando otra plataforma encaja mejor para una tarea, lo decimos. Los datos de cada plataforma salen de nuestra comparativa con fuentes.",
  toc: "En esta página",
  readMore: "Más información",
  best: {
    q: "¿Cuál es el mejor chat de IA sin censura?",
    a: "Depende de la tarea. Para muchos modelos sin censura y convencionales en un solo chat del navegador, con créditos gratis y sin registro: {{appName}}. Para una app centrada en la privacidad con sus propios modelos sin censura: Venice.ai. Para pagar por uso en un catálogo enorme: NanoGPT. Para roleplay con personajes: Janitor AI o SillyTavern. Para privacidad total en tu propio hardware: Ollama o LM Studio.",
    tableIntro:
      "Las plataformas que más se comparan, con precios y filtros sacados de sus propias páginas. La comparativa completa cubre {{platformCount}}.",
    link: "Comparativa completa: {{platformCount}} plataformas de IA sin censura, con fuentes",
  },
  different: {
    q: "¿Qué hace diferente a {{appName}}?",
    a: "Modelos convencionales, abliterados y realmente sin censura en una sola cuenta, y tú eliges el nivel de filtro en cada chat. {{modelCount}} modelos de chat de {{labCount}} laboratorios, los mismos modelos por una API compatible con OpenAI y Anthropic, y toda la plataforma es de código abierto y autoalojable.",
    link: "{{appName}} frente a otras {{platformCount}} plataformas",
  },
  chatgpt: {
    q: "¿Existe un ChatGPT sin restricciones?",
    a: "No. OpenAI mantiene el mismo entrenamiento de seguridad en todos los modelos GPT, en ChatGPT, en la API y en {{appName}}. Los prompts de jailbreak dejan de funcionar con la siguiente actualización. Lo que funciona es otro modelo: un modelo abliterado, que es un modelo convencional al que se le han quitado las negativas, o un modelo realmente sin censura como UncensoredLM.",
    tableIntro: "Qué cambia cuando dejas GPT.",
    colOption: "Opción",
    colRefusals: "Negativas",
    colWorldview: "Visión del mundo",
    colExamples: "Pruébalo en {{appName}}",
    gpt: {
      name: "ChatGPT / modelos GPT",
      refusals: "Se niega o se escaquea en temas delicados",
      worldview: "Convencional",
    },
    abliterated: {
      name: "Modelos abliterados",
      refusals: "Negativas eliminadas de los pesos",
      worldview: "La misma que el modelo base",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Entrenado para responder",
      worldview: "Opiniones políticas contrarias",
    },
    gptExamples: "Todos los modelos GPT, con sus filtros",
    link: "ChatGPT sin restricciones: las alternativas que funcionan",
    jailbreakLink: "Por qué los jailbreaks de ChatGPT siempre acaban fallando",
  },
  abliterated: {
    q: "Abliterado vs sin censura: ¿cuál es la diferencia?",
    a: "Abliterado es una forma de hacer que un modelo sea sin censura. La abliteración edita los pesos de un modelo convencional para eliminar su dirección de negativa, así que conocimientos, estilo y visión del mundo no cambian. Sin censura es el término general: también abarca modelos ajustados para responder con libertad y modelos entrenados con otro material. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
    tableIntro:
      "Tres formas de que un modelo sea sin censura, del cambio más pequeño al más grande.",
    colMethod: "Método",
    colChanges: "Qué cambia",
    colStays: "Qué se mantiene",
    colExamples: "Ejemplos en {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterado",
        changes: "Negativas eliminadas de los pesos",
        stays: "Conocimientos, estilo de escritura, visión del mundo",
      },
      fineTuned: {
        method: "Ajuste fino",
        changes: "Las negativas y a menudo la voz",
        stays: "Casi todo el conocimiento del modelo base",
      },
      ownWorldview: {
        method: "Visión del mundo propia",
        changes: "El material de entrenamiento y las propias respuestas",
        stays: "Nada del enfoque de un modelo convencional",
      },
    },
    none: "Ninguno disponible ahora mismo",
    link: "Modelos abliterados vs sin censura, explicado a fondo",
    hubLink: "Prueba modelos abliterados en el chat",
  },
  models: {
    q: "¿Qué modelos sin censura puedo usar?",
    a: "Ahora mismo hay {{count}} modelos de chat sin censura disponibles, desde {{cheapestCredits}} créditos por mensaje. Cada uno enlaza a su página con ventana de contexto, precio y el método que hay detrás.",
    empty:
      "Ahora mismo no hay modelos de chat sin censura disponibles en esta instancia.",
    colModel: "Modelo",
    colKind: "Tipo",
    colContext: "Contexto",
    colCredits: "Créditos por mensaje",
    footnote:
      "Los créditos por mensaje cubren {{input}} tokens de entrada y {{output}} de salida en la ruta más barata. 1 crédito = {{creditValue}}.",
    link: "Todos los modelos sin censura con chat en directo",
  },
  free: {
    q: "¿Hay una IA sin censura gratis?",
    a: "Sí. Los invitados reciben {{guestCredits}} créditos gratis al mes sin cuenta y sin tarjeta. Una cuenta gratuita con el email confirmado recibe hasta {{freeCredits}} créditos al mes, {{maxCredits}} con el boletín. El modelo sin censura más barato cuesta {{cheapestCredits}} créditos por mensaje.",
    link: "IA sin censura gratis: lo que da de verdad cada plataforma",
    noSignUpLink: "Chat de IA sin censura y sin registro: créditos de invitado",
  },
  noSignUp: {
    q: "¿Puedo usar una IA sin censura sin registro?",
    a: "Sí. Abre {{appName}} en tu navegador como invitado: tienes {{guestCredits}} créditos gratis al mes sin cuenta, sin correo y sin tarjeta. Confirma una sola vez que tienes 18 años o más, elige un modelo sin censura y empieza a chatear al instante.",
  },
  price: {
    q: "¿Cuánto cuesta un chat de IA sin censura?",
    a: "Los planes empiezan en {{subPrice}} al mes: {{planList}}. 1 crédito vale {{creditValue}} y cada página de modelo muestra su precio por mensaje. Los suscriptores pueden recargar con paquetes de créditos ({{packPrice}} por {{packCredits}} créditos) que no caducan nunca.",
    colPlan: "Plan",
    colPrice: "Precio",
    colCredits: "Créditos",
    link: "Precios y planes",
  },
  payment: {
    q: "¿Cómo puedo pagar?",
    a: "Ahora mismo: {{payment}}. Los planes se cobran al mes o al año. Los paquetes de créditos recargan un plan activo y no caducan nunca.",
    link: "Planes y pago",
  },
  api: {
    q: "¿Existe una API de IA sin censura?",
    a: "Sí. Los mismos modelos sin censura responden en endpoints compatibles con OpenAI y Anthropic en {{apiBaseUrl}}. Las claves de API se desbloquean con cualquier compra, desde {{apiSubPrice}}. Los créditos gratis no desbloquean la API.",
    link: "API de LLM sin censura: IDs de modelo, precios y código",
    docsLink: "Documentación de la API",
  },
  selfHost: {
    q: "¿Puedo autoalojarlo?",
    a: "Sí. {{appName}} es de código abierto: el código de la app tiene licencia MIT y el núcleo del framework next-vibe, GPL-3.0. Clona el repositorio, instala con Bun y arráncalo. La configuración se hace en el navegador.",
    link: "Guía de autoalojamiento",
    repoLink: "Código fuente en GitHub",
  },
  privacy: {
    q: "¿Son privados los chats de IA sin censura?",
    a: "Las cuentas, los chats y los archivos se guardan en nuestros propios servidores en Alemania. Los chats de incógnito se quedan en tu navegador, no en nuestros servidores. El proveedor de IA recibe cada prompt para responderlo. Sin rastreadores de terceros ni píxeles publicitarios. Con una cuenta puedes exportar tus datos o borrar la cuenta desde los ajustes.",
    link: "Política de privacidad",
  },
  legal: {
    q: "¿Es legal la IA sin censura? ¿Tengo que ser mayor de 18?",
    a: "Usar un modelo que se niega menos es legal. Lo que hagas con las respuestas está sujeto a las mismas leyes que cualquier otro texto. Antes de tu primer modelo sin censura confirmas una sola vez que tienes 18 años o más.",
  },
  nsfw: {
    q: "¿Puede una IA sin censura escribir ficción adulta y temas oscuros?",
    a: "Sí, tras la confirmación única de mayoría de edad. Los modelos de la categoría sin censura escriben violencia, villanos y escenas adultas que los modelos convencionales suavizan o rechazan. Para historias largas, elige un modelo con una ventana de contexto grande.",
    link: "Escritor IA sin censura: modelos y método para ficción",
    roleplayLink: "Roleplay con IA en modelos sin censura",
    imageLink: "Generador de imágenes IA sin censura: modelos y precios",
    videoLink:
      "¿Generador de vídeo IA sin censura? Todos los modelos comparados",
  },
  gpu: {
    q: "¿Necesito una GPU para usar modelos sin censura?",
    a: "No. Todos los modelos funcionan en tu navegador, en ordenador o móvil, sin instalar nada. Una GPU solo importa si quieres ejecutar un modelo entero en tu propio hardware.",
    link: "LLM sin censura online, sin GPU",
  },
  cta: {
    title: "Haz tu propia pregunta",
    subtitle:
      "{{guestCredits}} créditos gratis, sin registro. Confirma una vez que tienes 18 años o más y elige un modelo de la categoría sin censura.",
    try: "Empieza un chat sin censura",
    models: "Compara modelos sin censura",
  },
};
