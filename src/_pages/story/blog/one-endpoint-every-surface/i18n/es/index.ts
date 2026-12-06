import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un endpoint para todas las interfaces | next-vibe",
    description:
      "Una definition.ts por función: formulario web, comando CLI, herramienta MCP, pantalla nativa y cron a la vez. Sin duplicar código y con tipos.",
    category: "Arquitectura",
    imageAlt:
      "Arquitectura unificada de next-vibe: un endpoint en todas las plataformas",
    keywords:
      "next-vibe, TypeScript, superficie unificada, MCP, CLI, definition.ts, código abierto, framework SaaS",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Arquitectura",
    readTime: "5 min de lectura",
    title: "Un endpoint para todas las interfaces.",
    subtitle:
      "Una definición por función genera a la vez un formulario web, un comando CLI, una herramienta MCP, una pantalla nativa y una tarea cron. Sin duplicación.",
  },
  intro: {
    paragraph1:
      "Cada funcionalidad necesitaba un formulario web, un comando CLI, una herramienta MCP para agentes de IA y a veces una pantalla móvil. La misma validación con Zod, el mismo i18n, el mismo manejo de errores, solo que con otra ropa. Así que construí next-vibe: un framework en el que escribes un definition.ts por funcionalidad y se convierte en todo eso a la vez.",
    paragraph2:
      "También es la base de {{appName}}: {{modelCount}} modelos de IA y la censura la controla el usuario. El mismo código funciona como app web en Next.js, servidor de desarrollo TanStack/Vite, app móvil en React Native, CLI, servidor MCP, sistema cron y bus de eventos WebSocket. Una definición de endpoint. Sin duplicación.",
  },
  typeRules: {
    title: "Los tipos deben alinearse. Sin excepciones.",
    subtitle:
      "No son preferencias de estilo. Son reglas de arquitectura integradas en el framework.",
    intro:
      "La regla es estricta: los tipos deben coincidir de principio a fin. Si los tipos están mal, la arquitectura está mal. Creamos vibe check para hacerlo cumplir: Oxlint, ESLint y TypeScript en paralelo, con plugins propios para las reglas del proyecto.",
    any: {
      name: "sin any",
      description:
        "Sustitúyelo por una interfaz con tipos reales. Si recurres a any, tu arquitectura tiene un agujero.",
    },
    unknown: {
      name: "sin unknown",
      description:
        "La misma regla. unknown es any con pasos extra. Define el tipo.",
    },
    object: {
      name: "sin object a secas",
      description:
        "Un object a secas no dice nada. Escribe la forma que esperas de verdad.",
    },
    asX: {
      name: "sin as X",
      description:
        "Las aserciones de tipo son mentiras al compilador. Arregla la arquitectura.",
    },
    throwStatements: {
      name: "sin throw",
      description:
        "Usa ResponseType<T> con success(data) o fail({message, errorType}). Los errores son datos, no excepciones.",
    },
    hardcodedStrings: {
      name: "sin textos fijos en JSX",
      description:
        "El verificador detecta los textos literales sin traducir. Cada texto necesita su clave de traducción.",
    },
  },
  vibeSense: {
    title: "El motor de grafos accidental",
    subtitle: "Un bot de trading que no puede operar",
    description:
      "Vibe Sense empezó como un bot de trading. Nunca ejecutó órdenes: solo observaba precios y emitía señales. Cuando lo abandoné, conservé el flujo de datos. Las fuentes alimentan los indicadores, los indicadores alimentan los evaluadores y las señales de los evaluadores activan acciones. Cada nodo es un endpoint HTTP.",
    quote:
      "Cada nodo del grafo es un endpoint HTTP. Puedes consultar cualquier paso con curl, probarlo por separado o llamarlo desde un agente de IA. El motor del grafo funciona como planificador.",
    whyItMatters:
      "Como cada nodo es un endpoint estándar, se puede probar por separado desde la CLI, los agentes de IA pueden usarlo por MCP y se cachea con la misma infraestructura que todo lo demás. El motor de grafos no inventa su propio lenguaje. Planifica endpoints.",
  },
  cta: {
    title: "Lee el código. Ejecútalo tú mismo.",
    subtitle:
      "next-vibe es de código abierto. Clona el repositorio, ejecuta vibe dev y publica tu primer endpoint en todas las interfaces en una tarde.",
    github: "Ver en GitHub",
    clone: "git clone https://github.com/techfreaque/next-vibe",
    framework: "Explora next-vibe",
  },
};
