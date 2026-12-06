import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA sin restricciones: lo que de verdad existe en 2026",
    description:
      "La IA sin restricciones existe: modelos sin censura que responden lo que ChatGPT rechaza. Qué desaparece, qué se queda y dónde probarla gratis sin cuenta.",
    category: "IA sin censura",
    imageAlt: "Un chat de IA sin restricciones de temas",
    keywords:
      "IA sin restricciones, IA sin límites, inteligencia artificial sin restricciones, IA sin restricciones gratis, app de IA sin restricciones, IA que no tiene restricciones, alternativa a ChatGPT sin restricciones, IA con menos restricciones, IA sin censura, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "IA sin censura",
    readTime: "7 min de lectura",
    title: "IA sin restricciones: cuáles responden de verdad",
    subtitle:
      "{{uncensored}} modelos sin censura, sin cuenta, una sola confirmación 18+. Qué desaparece al cambiar de modelo y qué no desaparece nunca.",
  },
  intro: {
    lead: "Sí, la IA sin restricciones existe: los modelos sin censura responden a lo que los chatbots convencionales rechazan, y sin sermón. En {{appName}} tienes {{uncensored}} de ellos en el navegador, con {{guestCredits}} créditos gratis al mes y sin cuenta.",
    p2: "Hay dos tipos. Los modelos abliterados son modelos convencionales ligeramente modificados para que no esquiven preguntas: el mismo conocimiento, sin rechazos. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
  },
  answer: {
    title: "La respuesta corta",
    exists:
      "Sin restricciones de temas: elige un modelo sin censura como {{fastName}} o {{deepName}}. Nosotros no añadimos ningún filtro de contenido encima.",
    mainstream:
      "ChatGPT, Gemini y Claude mantienen las reglas de su proveedor en todas partes: en sus apps, en la API y en cualquier otro chat que los ofrezca.",
    where:
      "Sin restricciones de hardware: los modelos alojados funcionan en una pestaña del navegador. Los locales piden una GPU de gama alta, y los grandes necesitan más memoria de la que tiene un PC doméstico.",
  },
  restrictions: {
    title: "Qué restricciones desaparecen y cuáles se quedan",
    intro:
      '"Sin restricciones" significa cosas distintas. Aquí van una por una, sin adornos.',
    colLimit: "Restricción",
    colMainstream: "Chatbot convencional",
    colUncensored: "Modelo sin censura en {{appName}}",
    rows: {
      topics: {
        limit: "Temas vetados",
        mainstream:
          "Drogas, armas, sexo, seguridad, política: muchas veces se niega.",
        uncensored: "Responde. El rechazo se ha eliminado del propio modelo.",
      },
      lectures: {
        limit: "Avisos y sermones",
        mainstream: "Advertencias antes de la respuesta, o en lugar de ella.",
        uncensored: "Respuesta directa. Si quieres advertencias, pídelas.",
      },
      platform: {
        limit: "Filtro extra de la plataforma",
        mainstream: "Capas de moderación encima del modelo.",
        uncensored:
          "Ninguno. Tu prompt llega al modelo tal como lo escribiste.",
      },
      account: {
        limit: "Cuenta y número de teléfono",
        mainstream: "Muchas funciones solo después de registrarte.",
        uncensored:
          "Sin cuenta: {{guestCredits}} créditos gratis al mes, y los chats se quedan en tu navegador.",
      },
      usage: {
        limit: "Límites de uso",
        mainstream: "Tope de mensajes por día o por hora.",
        uncensored:
          "Créditos, no topes. Los créditos gratis se renuevan cada mes; los planes desde {{subPrice}} añaden más.",
      },
      law: {
        limit: "La ley",
        mainstream: "Se aplica.",
        uncensored:
          "Se sigue aplicando. Lo que hagas con una respuesta es cosa tuya.",
      },
    },
  },
  models: {
    title: "Modelos sin restricciones de temas",
    intro:
      "En directo desde nuestro registro de modelos. Elige por tarea; puedes cambiar dentro del mismo chat.",
    colModel: "Modelo",
    colStrengths: "Destaca en",
    colContext: "Contexto",
    colPrice: "Por mensaje",
    colChat: "Pruébalo",
    chatLink: "Chatea con {{model}}",
    footnote:
      "{{count}} elegidos entre {{uncensored}} modelos sin censura. {{fastName}} cuesta unos {{fastPrice}} por mensaje; {{deepName}}, unos {{deepPrice}}.",
    bestLink: "La mejor IA sin censura para cada tarea",
    allLink: "Los {{modelCount}} modelos con precios",
  },
  ways: {
    title: "Tres formas de usar una IA sin restricciones",
    intro: "De menos a más esfuerzo.",
    hosted:
      "En la nube, desde el navegador: abre un chat en {{appName}}, confirma una vez que tienes 18+ y elige un modelo sin censura. Nada que instalar.",
    local:
      "En local, en tu propio PC: Ollama o LM Studio con un modelo abliterado descargado. Privacidad total, pero los modelos pequeños rinden menos y los grandes piden hardware serio.",
    api: "Por API: los mismos modelos sin censura a través de endpoints compatibles con OpenAI y Anthropic, para tus propias apps y herramientas. Las claves se desbloquean con cualquier compra.",
    noGpuLink: "Un LLM sin censura en línea, sin GPU",
    ollamaLink: "Modelos sin censura en Ollama: qué descargar",
    apiLink: "API de LLM sin censura: IDs de modelos y código",
  },
  chatgpt: {
    title: "¿Existe un ChatGPT sin restricciones?",
    intro: "No. Y los prompts de jailbreak no lo arreglan.",
    p1: "Los modelos GPT mantienen las reglas de OpenAI en cualquier app y en la API. Los jailbreaks dejan de funcionar con la siguiente actualización. Lo que sí funciona es otro modelo: en {{appName}}, GPT y los modelos sin censura están en el mismo chat, así que cambias de modelo, no de app.",
    altLink: "Alternativas a ChatGPT sin censura, comparadas",
    jailbreakLink: "Por qué fallan los jailbreaks y qué funciona en su lugar",
  },
  limits: {
    title: 'Lo que "sin restricciones" no significa',
    intro:
      "Quitar los rechazos cambia lo que un modelo está dispuesto a decir. Nada más.",
    wrong:
      'Puede equivocarse. Un modelo que nunca se niega casi nunca dice "no lo sé". Comprueba los datos que importan.',
    cutoff:
      "Sabe lo que había en sus datos de entrenamiento. Para las noticias de esta semana, usa un medio o una búsqueda web.",
    cost: "No es ilimitado. Los créditos gratis dan para decenas de mensajes al mes con {{fastName}}; un uso intensivo necesita un plan.",
    law: "No cambia la ley. No censuramos las respuestas; cómo las uses es responsabilidad tuya.",
    callout:
      "No añadimos filtro de contenido, capa de seguridad ni paso de rechazo sobre los modelos sin censura.",
    refusalLink: "El índice de negativas: qué IA responde a qué",
  },
  faq: {
    title: "Preguntas frecuentes",
    exists: {
      q: "¿Existe una IA sin restricciones?",
      a: "Sí. Los modelos sin censura responden sobre temas que los chatbots convencionales rechazan. {{appName}} ofrece {{uncensored}} de ellos, sin ningún filtro de contenido extra encima.",
    },
    free: {
      q: "¿Hay alguna IA sin restricciones gratis?",
      a: "Sí, dentro de una cuota mensual: {{guestCredits}} créditos gratis sin cuenta, {{freeCredits}} con una cuenta gratuita y {{maxCredits}} con el boletín. Todos los modelos sin censura están incluidos.",
    },
    chatgpt: {
      q: "¿Puedo quitarle las restricciones a ChatGPT?",
      a: "No de forma fiable. GPT mantiene las reglas de OpenAI allá donde funcione, y los jailbreaks se parchean. Cambia a un modelo sin censura; en {{appName}} es un clic dentro del mismo chat.",
    },
    account: {
      q: "¿Necesito una cuenta o un número de teléfono?",
      a: "No. Abre un chat de incógnito, confirma una vez que tienes 18+ y pregunta. Una cuenta solo añade créditos y sincroniza tus chats entre dispositivos.",
    },
    legal: {
      q: "¿Es legal usar una IA sin restricciones?",
      a: "La pregunta rara vez es el problema; lo que hagas con la respuesta sí puede serlo. Ahí rige la ley de donde vives, igual que con cualquier libro o web. Esto no es asesoramiento legal.",
    },
    api: {
      q: "¿Puedo usar estos modelos en mi propia app?",
      a: "Sí. Cualquier compra desbloquea claves API para endpoints compatibles con OpenAI y Anthropic, con los mismos modelos sin censura.",
    },
    hubLink: "Chat de IA sin censura: modelos, precios y cómo empezar",
    modelsGuideLink: "Modelos de IA sin censura: para qué sirve cada uno",
    freeLink: "IA sin censura gratis: todos los planes gratis, comprobados",
    faqLink: "Preguntas frecuentes sobre IA sin censura: respuestas cortas",
  },
  cta: {
    title: "Pregunta lo que otras IA no te responden",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. {{uncensored}} modelos sin censura, una sola confirmación 18+.",
    start: "Empezar un chat sin censura",
    models: "Comparar todos los modelos",
  },
};
