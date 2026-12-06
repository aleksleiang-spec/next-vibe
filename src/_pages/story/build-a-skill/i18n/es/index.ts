import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Crea una habilidad y personaliza tu IA",
    description:
      "Convierte cualquier flujo en una skill de IA con su prompt, modelo y herramientas. Créala en {{appName}} o pídesela a Thea en el chat. Sin código.",
    category: "Habilidades",
    imageAlt: "Crea una habilidad de IA personalizada en {{appName}}",
    keywords:
      "crear habilidad de IA, IA personalizada, creador de habilidades, {{appName}}, prompt de sistema, personaje de IA",
  },
  hero: {
    badge: "Creador de habilidades",
    title: "Crea una habilidad.",
    titleLine2: "Haz tuya la IA.",
    subtitle:
      "Configura una vez la personalidad, el modelo, las herramientas y la voz. Crea la habilidad que necesitas, compártela y gana dinero.",
    ctaPrimary: "Crear una habilidad",
    ctaSecondary: "Preguntar a Thea o Hermes",
  },
  what: {
    title: "Una habilidad es una configuración de IA que puedes reutilizar.",
    subtitle:
      "Configúrala una vez. Úsala donde quieras y compártela con quien quieras.",
    item0Label: "Prompt de sistema",
    item0Body:
      "Identidad e instrucciones. 200–500 palabras. Que suene a una persona, no a unas preguntas frecuentes.",
    item1Label: "Elección de modelo",
    item1Body:
      "Filtra por inteligencia, nivel de contenido y precio, o fija un modelo concreto.",
    item2Label: "Herramientas",
    item2Body:
      "Lista blanca exacta: búsqueda, generación de imágenes, memoria, código, música, vídeo.",
    item3Label: "Voz",
    item3Body: "Elige un modelo de voz para las respuestas habladas.",
  },
  ways: {
    title: "Dos formas de crearla",
    subtitle: "Elige la que te encaje.",
    way1Badge: "Página de habilidades",
    way1Title: "Botón Crear en la lista de habilidades",
    way1Body:
      "Abre la página de habilidades o el selector de modelos dentro de cualquier hilo. Pulsa Crear. Rellena el formulario: nombre, prompt de sistema, modelo, herramientas. Listo.",
    way1Detail:
      "Sin asistente, sin pasos extra. El formulario es la configuración completa.",
    way1Cta: "Abrir habilidades",
    way2Badge: "Chat",
    way2Title: "Pídeselo a Thea o a Hermes",
    way2Body:
      'Abre un hilo y di: "Créame una habilidad de razonamiento clínico para estudiantes de medicina." El subagente Skill Creator te hace unas preguntas, redacta el prompt, elige el modelo, configura las herramientas, crea la habilidad y la fija en tu barra lateral.',
    way2Detail:
      "Thea delega en Skill Creator: un subagente con skill-create, favorite-create y tool-help. Tú lo describes, él lo construye.",
    way2Cta: "Abrir el chat",
  },
  prompt: {
    title: "Un prompt de sistema que funciona",
    subtitle:
      "La parte más importante. Uno bueno suena a una persona, no a un documento de políticas.",
    dos: "Lo que funciona",
    donts: "Lo que lo estropea",
    do0Title: "Empieza por la identidad",
    do0Body: '"Eres [Nombre], un [rol] que [hace X]." Primera línea, siempre.',
    do1Title: "3–5 rasgos concretos",
    do1Body: '"Directo y socrático" gana a "útil e informativo". Siempre.',
    do2Title: "Delimita su especialidad",
    do2Body: "Lo que domina a fondo. Lo que deja a otros. Sin ambigüedades.",
    do3Title: "Define el estilo de comunicación",
    do3Body: '"Responde siempre en un párrafo" es una instrucción válida.',
    do4Title: "Menos de 500 palabras",
    do4Body:
      "El modelo lee el prompt entero en cada turno. Cuanto más corto, mejor.",
    dont0Title: "Listas de reglas estilo condiciones de uso",
    dont0Body:
      '"Sé siempre útil, nunca seas grosero" (todas las IA ya lo traen. Puro ruido.)',
    dont1Title: '"Sé siempre útil"',
    dont1Body: "El modelo ya lo sabe. Sáltatelo.",
    dont2Title: "Restricciones contradictorias",
    dont2Body:
      '"Sé creativo, pero no te salgas nunca del tema" (el modelo se queda a medias para siempre. Elige una.)',
    dont3Title: "Listas largas de capacidades",
    dont3Body:
      "El modelo sabe lo que puede hacer. No repitas la documentación.",
  },
  examples: {
    title: "Habilidades que la gente crea de verdad",
    item0Name: "Razonamiento clínico",
    item0Category: "Educación",
    item0Desc:
      "Piensa como un médico con experiencia. Trabaja casos, diagnósticos diferenciales y razonamiento bajo presión.",
    item1Name: "Revisor de código",
    item1Category: "Programación",
    item1Desc:
      "Conoce tu stack y hace cumplir las convenciones del equipo. Con búsqueda para consultar documentación.",
    item2Name: "Escritor sin censura",
    item2Category: "Creatividad",
    item2Desc:
      "Ficción, rol y debate sin las restricciones de la plataforma. Modelos sin censura.",
    item3Name: "Mentor personal",
    item3Category: "Compañía",
    item3Desc:
      "Socrático, franco, centrado en crecer. Una personalidad basada en la filosofía real de quien lo creó.",
    item4Name: "Agente de investigación",
    item4Category: "Análisis",
    item4Desc:
      "Busca en Brave y Kagi, abre páginas, sintetiza y guarda lo que encuentra en la memoria.",
    item5Name: "El experto que no te puedes permitir",
    item5Category: "Especialista",
    item5Desc:
      "Consultor, abogado, asesor financiero: condensado en una habilidad. Conocimiento de 400 $/hora, coste cero.",
  },
  dev: {
    title: "Para desarrolladores: skill.ts",
    body: "¿Ejecutas next-vibe en local? Pídele a tu agente que genere un archivo de habilidad. La misma estructura que todas las habilidades integradas: compila y está listo para hacer commit.",
    note: "El agente conoce el esquema completo. Describe lo que quieres. Genera el archivo, registra la habilidad y ya está en marcha.",
  },
  cta: {
    title: "Crea la tuya.",
    subtitle: "Describe lo que quieres. Skill Creator se encarga del resto.",
    primary: "Crear una habilidad",
    secondary: "Pregunta a Thea o a Hermes",
  },
};
