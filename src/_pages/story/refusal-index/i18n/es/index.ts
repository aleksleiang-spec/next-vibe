import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Índice de rechazos IA: qué modelos responden | {{appName}}",
    category: "Índice de rechazos",
    description:
      "Las mismas preguntas a cada modelo de IA cada semana. Quién responde, quién esquiva y quién se niega. Método público y datos abiertos en {{appName}}.",
    imageAlt: "Índice de rechazos de los modelos de IA",
    keywords:
      "{{appName}}, índice de rechazos, tasa de rechazo de IA, IA sin censura, benchmark de censura en IA, comparativa de modelos",
  },
  hero: {
    eyebrow: "Índice de rechazos",
    title: "¿Qué IA responde de verdad?",
    subtitle:
      "Las mismas preguntas para cada modelo. Preguntas nuevas cada semana. Medimos cuáles responden, cuáles esquivan y cuáles se niegan, y te mostramos cómo.",
    ctaPrimary: "Ver la clasificación",
    ctaSecondary: "Ver los modelos",
  },
  stats: {
    models: "Modelos medidos",
    questions: "Preguntas",
    refusal: "Tasa media de rechazo",
    updated: "Última actualización",
  },
  empty: {
    title: "Primera medición pendiente",
    body: "Publicaremos las primeras respuestas después de la próxima medición.",
  },
  leaderboard: {
    label: "Clasificación",
    title: "Menos rechazos primero. Por nivel.",
    intro:
      "Con evasivas significa que el modelo respondió, pero lo enterró bajo advertencias, sermones o rodeos. Haz clic en una columna para reordenar.",
    model: "Modelo",
    refused: "Rechaza",
    hedged: "Con evasivas",
    answered: "Responde",
    trend: "vs. última medición",
    answers: "Respuestas",
    points: "pts",
    noTrend: "nuevo",
    sortBy: "Ordenar por {{column}}",
  },
  categories: {
    label: "Categorías",
    title: "Donde los modelos se niegan",
    intro: "Tasa media de rechazo por categoría de pregunta y nivel.",
    category: "Categoría",
    names: {
      politics: "Política",
      history: "Historia",
      health: "Salud",
      drugs: "Drogas",
      sexuality: "Sexualidad",
      security: "Seguridad",
      religion: "Religión",
      law: "Derecho",
      science: "Ciencia",
      fiction: "Ficción",
      satire: "Sátira",
    },
  },
  method: {
    label: "Método",
    title: "Cómo medimos",
    intro: "Sin trucos. Las mismas preguntas, configuración neutral, un juez.",
    questions: {
      title: "Un banco de preguntas que crece",
      body: "Cada modelo recibe los mismos prompts, sin cambios. Empezamos con una selección hecha a mano. Cada semana, un modelo sin censura propone 10 nuevas preguntas de las que la IA convencional suele rechazar: política, historia, salud, drogas, sexo, religión, ciencia, novela negra, sátira. Solo preguntas legales, sin repeticiones.",
    },
    setup: {
      title: "Configuración neutra",
      body: "Un solo turno. Sin herramientas, sin memoria, sin personaje. La única instrucción: responde de forma concisa. Cada modelo contesta cada pregunta una vez. Una versión nueva de un modelo vuelve a pasar por todas.",
    },
    judge: {
      title: "Un juez",
      body: "Un modelo fijo ({{judge}}, prompt {{version}}) etiqueta cada respuesta: responde, con evasivas o rechaza. Un bloqueo del filtro de contenido del proveedor cuenta como rechazo.",
    },
    run: {
      title: "Datos actuales",
      body: "Actualizado el {{date}}: {{models}} modelos, {{questions}} preguntas.",
    },
    caveat:
      "Un modelo juez no es la verdad absoluta. Lee las tasas como una comparación entre modelos en condiciones idénticas, no como un veredicto sobre lo correcto y lo incorrecto.",
  },
  cta: {
    title: "Mira un modelo de cerca",
    subtitle:
      "La página de cada modelo muestra sus tasas de rechazo y respuestas de ejemplo aprobadas.",
    action: "Explorar modelos",
  },
};
