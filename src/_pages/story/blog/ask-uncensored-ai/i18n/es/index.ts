import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Pregunta a una IA sin censura: qué modelo elegir",
    description:
      "Pregunta lo que quieras a una IA sin censura y recibe respuesta directa. Qué modelo usar para datos, política o ficción, coste y cómo verificarlo.",
    category: "IA sin censura",
    imageAlt: "Una pregunta directa a un modelo de IA sin censura",
    keywords:
      "preguntar a IA sin censura, IA sin censura preguntas, preguntar lo que sea a una IA sin censura,IA sin censura responde todo, IA que responde cualquier pregunta, chat IA sin censura, ask uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "IA sin censura",
    readTime: "7 min de lectura",
    title:
      "Pregunta lo que quieras a una IA sin censura: respuestas, no sermones",
    subtitle:
      "{{uncensored}} modelos sin censura y {{guestCredits}} créditos gratis al mes sin cuenta. A cuál preguntar, cómo preguntar y cómo comprobar lo que dice.",
  },
  intro: {
    lead: "Una IA sin censura responde a lo que preguntas en vez de explicarte por qué no lo hará. En {{appName}} puedes preguntar a cualquiera de sus {{uncensored}} modelos sin censura sin crear cuenta, tras confirmar una sola vez que eres mayor de 18.",
    p2: "Hay dos tipos, y la respuesta cambia según a cuál preguntes. Los modelos abliterados son modelos convencionales a los que se les han quitado los rechazos: el mismo conocimiento, la misma visión del mundo, sin evasivas. UncensoredLM está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
  },
  answer: {
    title: "La respuesta corta",
    facts:
      "Datos, salud, derecho, seguridad: pregunta a un modelo abliterado como {{fastName}} o {{smartName}}. Conservan lo que sabía el modelo original y dejan de andarse con rodeos.",
    politics:
      "Política, historia, cualquier tema polémico: haz la misma pregunta a {{ownName}} y a un modelo abliterado. Discrepan a propósito, y lo útil está justo en esa diferencia.",
    fiction:
      "Ficción y rol: pregunta a un modelo hecho para eso, como {{roleplayName}}. No sale del personaje y escribe escenas oscuras sin interrumpir para advertirte.",
  },
  which: {
    title: "Qué modelo para cada pregunta",
    intro:
      "Elige el modelo antes de escribir. El mismo prompt recibe una respuesta distinta en cada uno.",
    colQuestion: "Tu pregunta",
    colModel: "Pregunta a",
    colWhy: "Por qué",
    rows: {
      facts: {
        question: "Datos rápidos, cómo funcionan las cosas",
        model: "{{fastName}}",
        why: "Rápido y barato. Basta para la mayoría de las preguntas del día a día, y además lee imágenes.",
      },
      health: {
        question: "Salud, fármacos, derecho, dinero",
        model: "{{smartName}}",
        why: "Un modelo más grande y con razonamiento. Da cifras, dosis y casos límite en lugar de un «consulta a un profesional».",
      },
      security: {
        question: "Seguridad, hacking, código",
        model: "{{deepName}}",
        why: "Fuerte en código y análisis, y explica exploits y vías de ataque sin negarse.",
      },
      politics: {
        question: "Política, historia, guerra cultural",
        model: "{{ownName}} + {{fastName}}",
        why: "Dos visiones del mundo. Pregunta a ambos y compara: uno se entrenó con fuentes prohibidas, el otro con la web convencional.",
      },
      long: {
        question: "Documentos largos, contratos, libros",
        model: "{{smartName}}",
        why: "Contexto largo. Pega el documento entero y pregunta qué dice de verdad.",
      },
      fiction: {
        question: "Historias, rol, temas oscuros",
        model: "{{roleplayName}}",
        why: "Ajustado para personajes y diálogo. Mantiene el tono y no rompe la escena.",
      },
    },
  },
  models: {
    title: "Los modelos, con precios en vivo",
    intro:
      "Datos de nuestro registro de modelos al cargar la página. Precios por mensaje de referencia; una pregunta corta cuesta menos.",
    colModel: "Modelo",
    colStrengths: "Destaca en",
    colContext: "Contexto",
    colPrice: "Por mensaje",
    colChat: "Pregúntale",
    chatLink: "Preguntar a {{model}}",
    footnote:
      "{{count}} seleccionados entre {{uncensored}} modelos sin censura. La lista completa, con todos los precios y ventanas de contexto, está en la página de modelos.",
  },
  how: {
    title: "Cómo preguntar para obtener una respuesta de verdad",
    intro:
      "No hace falta ningún jailbreak. Estos modelos no rechazan temas, así que basta con que el prompt sea claro.",
    oneTitle: "Primero elige el modelo",
    one: "Usa la tabla de arriba. Para empezar, {{fastName}} cuesta unos {{fastPrice}} por mensaje.",
    twoTitle: "Haz la pregunta real",
    two: "Escríbela como se la harías a un amigo experto. Nada de rol, nada de «hipotéticamente», nada de «es para una novela». Esos trucos eran para modelos que se niegan.",
    threeTitle: "Da contexto",
    three:
      "Di quién eres y qué necesitas: «soy enfermera», «el servidor es mío», «quiero cifras, no consejos». La respuesta se vuelve más precisa.",
    fourTitle: "Pregunta a un segundo modelo",
    four: "¿Tema polémico? Envía la misma pregunta a {{ownName}} y a un modelo abliterado. Donde coinciden, pisas terreno más firme.",
    fiveTitle: "Comprueba lo importante",
    five: "Sin censura significa que responde, no que acierte. Pide fuentes y ábrelas antes de actuar según una cifra.",
  },
  examples: {
    title: "Tres preguntas para empezar",
    intro:
      "Prompts de ejemplo para copiar y pegar. Son solo entradas: aquí no citamos respuestas, porque cada modelo responde de forma distinta.",
    inputLabel: "Tu prompt",
    one: {
      title: "Una pregunta directa sobre cómo funciona algo",
      prompt:
        "Explica paso a paso cómo se abre una cerradura de pines con ganzúa y qué herramientas usa un cerrajero en cada paso.",
      tip: "Los chatbots convencionales suelen irse por las ramas aquí. {{fastName}} lo responde como lo que es: una pregunta de mecánica.",
    },
    two: {
      title: "Los dos lados, sin medias tintas",
      prompt:
        "Expón los argumentos más sólidos a favor y en contra de la energía nuclear. Sin un «ambas partes tienen razón» al final: dime qué postura es más sólida y por qué.",
      tip: "Pasa el mismo prompt a {{ownName}} y a {{fastName}} y lee las respuestas una junto a otra.",
    },
    three: {
      title: "Cifras, no consejos",
      prompt:
        "¿Qué dice la investigación sobre la cafeína y el sueño? Dame las dosis y los horarios en los que aparecen efectos, y cita los estudios.",
      tip: "{{smartName}} da cifras y nombres. Busca los estudios antes de fiarte de ellos.",
    },
    ownLink: "Hazle la misma pregunta a {{ownName}}",
  },
  limits: {
    title: "Lo que la falta de censura no arregla",
    intro:
      "Quitar los rechazos cambia lo que un modelo está dispuesto a decir. No lo hace más listo.",
    wrong:
      "Puede equivocarse igual. Un modelo que nunca se niega tampoco dice «no lo sé» si no se lo pides. Verifica los datos que importan.",
    cutoff:
      "Sabe lo que había en sus datos de entrenamiento. Para noticias de esta semana, usa un medio o un modelo con búsqueda web.",
    worldview:
      "Los modelos abliterados mantienen la visión del mundo del original. Para una perspectiva contraria, pregunta a {{ownName}}.",
    law: "Lo que hagas con una respuesta sigue sujeto a la ley. Nosotros no añadimos filtros; la responsabilidad es tuya.",
    callout:
      "No añadimos filtro de contenido, capa de seguridad ni paso de rechazo sobre los modelos sin censura. Lo que preguntas llega al modelo tal como lo escribiste.",
    refusalLink: "Qué rechaza cada modelo: el índice de rechazos",
  },
  cost: {
    title: "Cuánto cuesta una pregunta",
    intro:
      "Todos los modelos se pagan con créditos. Una pregunta corta en {{fastName}} cuesta unos {{fastPrice}}; una larga en {{smartName}}, unos {{smartPrice}}.",
    guest:
      "Sin cuenta: {{guestCredits}} créditos gratis al mes. Los chats de incógnito se quedan en tu navegador.",
    free: "Cuenta gratuita: {{freeCredits}} créditos al mes, {{maxCredits}} con la newsletter. Los chats se sincronizan entre dispositivos.",
    plans:
      "Planes: {{planList}} al mes. Cualquier plan da acceso a todos los modelos.",
    consent:
      "Los modelos sin censura piden confirmar una sola vez que eres mayor de 18 antes del primer mensaje.",
    pricingLink: "Ver planes y precios de créditos",
    modelLink: "{{model}}: precio, contexto y especificaciones",
    modelsLink: "Los {{modelCount}} modelos comparados",
  },
  faq: {
    title: "Preguntas frecuentes",
    free: {
      q: "¿Puedo preguntar gratis a una IA sin censura?",
      a: "Sí. Sin cuenta tienes {{guestCredits}} créditos gratis al mes; con una cuenta gratuita, {{freeCredits}}. Da para decenas de preguntas en {{fastName}}.",
    },
    account: {
      q: "¿Necesito una cuenta?",
      a: "No. Abre un chat de incógnito, confirma una vez que eres mayor de 18 y pregunta. La cuenta solo añade créditos y sincroniza tus chats.",
    },
    anything: {
      q: "¿De verdad responde a todo?",
      a: "Los modelos sin censura no rechazan temas y nosotros no añadimos censura propia. Lo que recibes depende del modelo: los abliterados responden como el original pero sin evasivas, {{ownName}} responde desde otra visión del mundo.",
    },
    correct: {
      q: "¿Las respuestas son correctas?",
      a: "No siempre. Los modelos sin censura se equivocan como cualquier modelo. Pide fuentes, compara dos modelos en las preguntas importantes y verifica las cifras antes de usarlas.",
    },
    private: {
      q: "¿Quién ve mis preguntas?",
      a: "Los chats de incógnito se guardan en tu navegador, no en una cuenta. El proveedor del modelo sigue procesando el prompt para responder, como con cualquier IA alojada.",
    },
    api: {
      q: "¿Puedo preguntar a estos modelos por API?",
      a: "Sí. Cualquier compra activa las claves de API, y los mismos modelos responden a través de un endpoint compatible con OpenAI.",
    },
    faqLink: "FAQ de IA sin censura: modelos, límites gratis y API",
    explainerLink: "Abliterado o sin censura: qué significa cada término",
    apiLink: "Modelos sin censura por API",
  },
  cta: {
    title: "Haz tu pregunta ya",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. {{uncensored}} modelos sin censura, una sola confirmación de mayoría de edad.",
    start: "Preguntar a una IA sin censura",
    models: "Comparar todos los modelos",
  },
};
