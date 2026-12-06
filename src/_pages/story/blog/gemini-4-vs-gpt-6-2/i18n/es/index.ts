import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 o GPT-6.2: Hydrogen, Argon, Carbon y Sol",
    description:
      "Gemini 4 Hydrogen, Argon y Carbon frente a GPT-6.2 Sol y Astra: precios en vivo por millón de tokens, entradas, contexto y qué modelo encaja en cada tarea.",
    category: "Comparativa",
    imageAlt: "Modelos Gemini 4 y GPT-6.2 comparados por precio y entradas",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, precio Gemini 4 Argon, cuánto cuesta Gemini 4 Argon, precio GPT-6.2 Astra, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparativa",
    readTime: "8 min de lectura",
    title: "Gemini 4 o GPT-6.2: qué modelo para cada tarea",
    subtitle:
      "Hydrogen, Argon y Carbon frente a Sol y Astra. Precios en vivo desde nuestro registro; precios de lista de origen comprobados el {{checked}}.",
  },
  intro: {
    lead: "Google vende tres modelos Gemini 4 y OpenAI dos GPT-6.2, y los nombres no dicen nada del precio ni de la potencia. Esta página reúne los cinco en una tabla y te dice cuál abrir para cada tarea.",
    p2: "Los cinco son modelos convencionales con los filtros de seguridad de los grandes laboratorios. Cuando uno se niega, {{appName}} tiene {{uncensored}} modelos sin censura en el mismo chat, a una confirmación de mayoría de edad.",
  },
  answer: {
    title: "La respuesta corta",
    cheap:
      "Chat y código del día a día: {{hydrogen}} o {{sol}}. Ahora mismo el más barato de los cinco es {{cheapestName}}.",
    media:
      "Vídeo o audio en el prompt: Gemini 4. Los tres modelos Gemini 4 leen vídeo y audio; GPT-6.2 acepta texto e imágenes.",
    hard: "El razonamiento, el código y el trabajo de agentes más exigentes: {{carbon}} o {{astra}}. {{priciestName}} es el más caro de los cinco.",
    refuse:
      "¿Te lo rechaza o te lo descafeína? Pregunta a un modelo sin censura como {{kimi}} en vez de reformular el prompt cinco veces.",
  },
  models: {
    title: "Los cinco, con precios en vivo",
    intro:
      "Datos de nuestro registro de modelos al cargar la página. Los precios por token incluyen nuestro margen; por mensaje significa un mensaje de referencia.",
    colModel: "Modelo",
    colInputs: "Lee",
    colContext: "Contexto",
    colTokens: "Por 1M de tokens",
    colMessage: "Por mensaje",
    tokensValue: "{{input}} entrada / {{output}} salida",
    modality: {
      text: "texto",
      image: "imágenes",
      video: "vídeo",
      audio: "audio",
    },
    footnote:
      "Cada nombre enlaza a su ficha completa. Cuando los laboratorios cambian sus precios, esta tabla los sigue.",
    longPrompt:
      "En GPT-6.2 los prompts largos cuestan más: por encima de {{longPrompt}} tokens de prompt se aplica una tarifa más alta. Gemini 4 mantiene una sola tarifa en todo su contexto.",
  },
  families: {
    title: "Qué significa cada nombre",
    intro: "Cómo posiciona cada laboratorio sus modelos, en pocas palabras.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: el caballo de batalla. Código y análisis rápidos, lee todos los tipos de medios, unos {{hydrogenPrice}} por mensaje.",
    argon:
      "{{argon}}: el buque insignia de Google, con razonamiento de primera línea, unos {{argonPrice}} por mensaje.",
    carbon:
      "{{carbon}}: el Gemini más fuerte de Google para el código, los agentes y el razonamiento más difíciles, unos {{carbonPrice}} por mensaje.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: lee texto e imágenes, escribe código y llama a herramientas. Unos {{solPrice}} por mensaje.",
    astra:
      "{{astra}}: pensado para ingeniería y análisis complejos. Unos {{astraPrice}} por mensaje, lo más alto de la gama de OpenAI.",
  },
  jobs: {
    title: "Qué modelo para cada tarea",
    intro:
      "Empieza por el modelo más barato. Sube solo cuando la respuesta no sea lo bastante buena.",
    colJob: "Tarea",
    colPick: "Elige",
    colWhy: "Por qué",
    rows: {
      everyday: {
        job: "Chat diario, correos, resúmenes",
        pick: "{{hydrogen}} o {{sol}}",
        why: "Los modelos potentes más baratos de cada laboratorio. Aquí más músculo rara vez cambia la respuesta.",
      },
      media: {
        job: "Vídeo, notas de voz, grabaciones",
        pick: "{{hydrogen}}",
        why: "Gemini 4 lee vídeo y audio directamente. GPT-6.2 solo acepta texto e imágenes.",
      },
      hardest: {
        job: "Código difícil, agentes, razonamiento en varios pasos",
        pick: "{{carbon}} o {{astra}}",
        why: "El modelo tope de cada laboratorio. Compensa el precio cuando los más baratos se atascan.",
      },
      longDocs: {
        job: "Documentos muy largos",
        pick: "{{hydrogen}} o {{argon}}",
        why: "Gemini 4 mantiene una sola tarifa por token en todo su contexto; GPT-6.2 cobra más por los prompts largos.",
      },
      budget: {
        job: "Presupuesto ajustado, mucho volumen",
        pick: "{{cheapestName}}",
        why: "Ahora mismo, el más barato de los cinco por mensaje.",
      },
      refused: {
        job: "El modelo se negó o se fue por las ramas",
        pick: "{{kimi}}",
        why: "Un modelo de razonamiento abliterado: capacidad parecida, sin rechazos.",
      },
    },
  },
  refusals: {
    title: "Cuando Gemini o GPT dicen que no",
    intro:
      "Los dos laboratorios filtran: dosis médicas, investigación de seguridad, ficción para adultos, temas políticos espinosos.",
    p1: "No necesitas un jailbreak. Cambia de modelo en el mismo chat. {{kimi}} es un modelo de razonamiento sin rechazos, por unos {{kimiPrice}} el mensaje. {{glm}} es la versión grande de GLM con el mismo tratamiento.",
    p2: "¿Quieres otra visión del mundo, no solo menos rechazos? UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
    chatLink: "Preguntar a {{model}} ({{price}} por mensaje)",
    indexLink: "Qué rechaza cada modelo: el índice de rechazos",
    callout:
      "No añadimos censura sobre los modelos sin censura. Solo piden confirmar una vez que eres mayor de 18.",
  },
  price: {
    title: "Cuánto cuesta en {{appName}}",
    intro:
      "Un solo saldo de créditos paga los cinco y todos los demás modelos. Sin suscripción aparte a Google ni a OpenAI.",
    guest:
      "Sin cuenta: {{guestCredits}} créditos gratis al mes, suficientes para probar unas cuantas veces los modelos más baratos.",
    free: "Cuenta gratuita: {{freeCredits}} créditos al mes, {{maxCredits}} con la newsletter.",
    plans:
      "Planes: {{planList}} al mes. Todos los planes incluyen todos los modelos.",
    api: "Cualquier compra activa las claves de API: los mismos modelos a través de un endpoint compatible con OpenAI.",
    pricingLink: "Ver planes y precios de créditos",
    compareLink: "{{a}} vs {{b}}: cara a cara",
  },
  faq: {
    title: "Preguntas frecuentes",
    better: {
      q: "¿Qué es mejor, Gemini 4 o GPT-6.2?",
      a: "Ninguno gana en todas las tareas. Gemini 4 lee vídeo y audio y mantiene un solo precio con prompts largos. GPT-6.2 es fuerte en código y llamadas a herramientas. Para problemas difíciles, compara {{carbon}} y {{astra}} con tu propio prompt.",
    },
    argonCarbon: {
      q: "¿Qué diferencia hay entre Gemini 4 Argon y Carbon?",
      a: "Google presenta {{argon}} como su buque insignia con razonamiento de primera línea y {{carbon}} como su modelo más fuerte para el código y los agentes más difíciles. Ahora mismo cuestan unos {{argonPrice}} y {{carbonPrice}} por mensaje.",
    },
    solAstra: {
      q: "¿GPT-6.2 Sol o Astra?",
      a: "{{sol}} para código, análisis y llamadas a herramientas del día a día, por unos {{solPrice}} el mensaje. {{astra}} para ingeniería compleja, por unos {{astraPrice}}. Prueba primero Sol.",
    },
    price: {
      q: "¿Cuánto cuesta Gemini 4 Argon?",
      a: "Aquí, unos {{argonPrice}} por mensaje de referencia; los precios por token están en la tabla de arriba. Pagas con los mismos créditos que cualquier otro modelo.",
    },
    video: {
      q: "¿Qué modelo puede ver un vídeo?",
      a: "Los Gemini 4: {{hydrogen}}, {{argon}} y {{carbon}} leen vídeo y audio. GPT-6.2 lee texto e imágenes.",
    },
    refuse: {
      q: "¿Qué hago si Gemini o GPT se niegan?",
      a: "Cambia a un modelo sin censura en el mismo chat, por ejemplo {{kimi}}. Tras confirmar una vez que eres mayor de 18, responde sin negarse.",
    },
    chatgptLink: "Alternativas a ChatGPT sin censura que funcionan",
    claudeLink: "Alternativas a Claude: convencionales y sin censura",
    bestLink: "Los mejores LLM sin censura, por tarea y precio",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Precios de lista de origen consultados el {{checked}}. Nuestros precios, entradas y contexto salen del registro de modelos al generar esta página.",
    openrouter:
      "API de modelos de OpenRouter: precios de lista, entradas y contexto de los modelos Gemini 4 y GPT-6.2.",
    registry:
      "Nuestro registro de modelos (código abierto): rutas, entradas, tramos para prompts largos y posicionamiento de cada modelo.",
  },
  cta: {
    title: "Prueba los cinco en un solo chat",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Cambia de modelo en mitad de la conversación y compara.",
    start: "Empezar con {{hydrogen}}",
    models: "Comparar todos los modelos",
  },
};
