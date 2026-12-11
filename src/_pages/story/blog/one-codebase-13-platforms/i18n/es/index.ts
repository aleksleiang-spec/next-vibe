import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un solo código para 13 plataformas.",
    category: "Arquitectura",
    description:
      "Cómo Unified Surface convierte tres archivos en app web, comando CLI, herramienta MCP, pantalla nativa y tarea cron de forma automática.",
    imageAlt: "Arquitectura de superficie unificada de next-vibe",
    keywords:
      "next-vibe, superficie unificada, patrón de endpoints, MCP, CLI, TypeScript, framework SaaS, full-stack",
  },
  readingTime: "12 min de lectura",
  category: "Arquitectura",
  backToBlog: "Volver al blog",

  hero: {
    eyebrow: "El principio de superficie unificada",
    title: "Un solo código para 13 plataformas.",
    subtitle:
      "Cómo tres archivos se convierten a la vez en un formulario web, un comando CLI, una herramienta MCP, una pantalla nativa y una tarea automatizada.",
    fileBarLabel: "definition.ts → web · cli · mcp · nativo · cron · 10 más",
    theaCardTitle: "¿Quién es Thea?",
    fileTreePath: "~/src/explain-to-my-boss/",
    codeBlockLabel: "allowedRoles: [",
    closingBracket: "]",
    vibeCliCommand:
      "vibe analytics/indicators/ema --source=leads_created --period=7",
  },

  intro: {
    hook: "5.802 archivos TypeScript. ~2,1 millones de líneas. Cero `any`. Cero errores de tipo en tiempo de ejecución. Un patrón. Repetido 374 veces.",
    para1:
      "Ese es el código que hay detrás de {{appName}} y del framework que lo mueve, next-vibe. La misma arquitectura ejecuta una app web, una app móvil, una CLI, una interfaz para agentes de IA, un servidor MCP, un sistema cron, un bus de eventos por websocket y un motor de flujo de datos en vivo.",
    para2:
      "El patrón se llama superficie unificada. En cuanto veas cómo funciona, te costará volver atrás.",
  },

  fileTreeSection: {
    title: "Una funcionalidad es una carpeta",
    intro:
      "Cada funcionalidad de next-vibe vive en una carpeta. Tres archivos son obligatorios. Todo lo demás es opcional.",
    fileTree: {
      line1: "explain-to-my-boss/",
      line2: "  definition.ts    ← qué hace",
      line3: "  repository.ts    ← cómo lo hace",
      line4: "  route.ts         ← hace que exista en todas partes",
      line5: "  widget.tsx       ← interfaz React propia (opcional)",
      line6: "  widget.cli.tsx   ← interfaz de terminal propia (opcional)",
    },
    explanation:
      "Y ya está. Una carpeta. Tres archivos obligatorios. Y con esos tres archivos, la funcionalidad existe a la vez en hasta 13 plataformas.",
  },

  platformsSection: {
    title: "13 plataformas a partir de 3 archivos",
    subtitle:
      "Cuando añades una funcionalidad a next-vibe, no se queda en un endpoint de API. Se convierte en todo a la vez.",
    platforms: {
      webApi: {
        label: "API web",
        description:
          "Endpoint REST, validado automáticamente, con tipos completos",
      },
      reactUi: {
        label: "Interfaz React",
        description: "Generada a partir de la definición: sin escribir JSX",
      },
      cli: {
        label: "CLI",
        description:
          "Cada endpoint es un comando con flags generados automáticamente",
      },
      aiTool: {
        label: "Esquema de herramienta de IA",
        description: "Esquema de function calling generado automáticamente",
      },
      mcpServer: {
        label: "Servidor MCP",
        description:
          "Se conecta a Claude Desktop, Cursor o cualquier cliente MCP",
      },
      reactNative: {
        label: "React Native",
        description: "Pantallas para iOS y Android con la misma definición",
      },
      cron: {
        label: "Tarea cron",
        description:
          "Programa cualquier endpoint para que se ejecute periódicamente",
      },
      websocket: {
        label: "Eventos WebSocket",
        description:
          "Envía actualizaciones a los clientes conectados al terminar",
      },
      electron: {
        label: "Escritorio con Electron",
        description:
          "App de escritorio nativa con los mismos contratos de endpoint",
      },
      adminPanel: {
        label: "Panel de administración",
        description: "Interfaz de administración generada, sin código a medida",
      },
      vibeFrame: {
        label: "Widget VibeFrame",
        description: "Widget en iframe que puedes incrustar en cualquier web",
      },
      remoteSkill: {
        label: "Skill de agente",
        description:
          "Los agentes de IA pueden llamarlo como una skill estructurada",
      },
      vibeBoard: {
        label: "Nodo de Vibe Sense",
        description:
          "Un nodo en un grafo de flujo de datos en vivo: el mismo endpoint",
      },
    },
  },

  deleteFolderQuote:
    "Borra la carpeta. La funcionalidad desaparece de todas partes a la vez.",

  platformMarkersSection: {
    title: "El acceso por plataforma es un único array de enums",
    para1:
      "No escribes una capa de permisos distinta para cada plataforma. El acceso se declara en la propia definición: un array de enums que cada plataforma lee directamente en tiempo de ejecución.",
    codeComment: "// Este único array controla dónde aparece la funcionalidad",
    cliOff: "  CLI_OFF,         // la bloquea en la CLI",
    mcpVisible: "  MCP_VISIBLE,     // la añade a la lista de herramientas MCP",
    remoteSkill:
      "  REMOTE_SKILL,    // la incluye en el archivo de skills del agente",
    productionOff: "  PRODUCTION_OFF,  // la desactiva en producción",
    para2:
      "La misma definición. El mismo sitio. Sin archivos de configuración que sincronizar. Sin sistemas de permisos por plataforma.",
  },

  noApiSplitQuote:
    "No hay una API para humanos y otra para la IA. Solo existe la herramienta.",

  demoSection: {
    title: "La demo en vivo: Thea construye un endpoint",
    subtitle:
      "En vez de explicar el patrón en abstracto, te enseño cómo se ve en la práctica.",
    theaIntro:
      "Thea es la IA que administra esta plataforma. Funciona en producción 24/7 a través de los mismos contratos de endpoint que cualquier usuario: misma validación, mismos permisos, sin puertas traseras. Y puede delegar trabajo en una máquina local.",
    demoStory:
      "Le pedí a Thea que construyera un endpoint llamado explain-to-my-boss con Claude Code ejecutándose en mi PC. Le das una decisión técnica y te devuelve una justificación que tu jefe se va a creer. Todo desarrollador lo ha necesitado alguna vez.",

    flow: {
      step1: {
        actor: "Tú",
        label: "Se lo pides a Thea",
        description:
          "Escribes la tarea en el chat: dos campos de entrada, una respuesta generada por IA, todas las plataformas, MCP_VISIBLE, widgets propios de React y CLI.",
      },
      step2: {
        actor: "Thea",
        label: "Crea la tarea",
        description:
          'Thea razona en voz alta, crea una tarea con targetInstance="hermes" (tu máquina local) y se queda en espera.',
      },
      step3: {
        actor: "Hermes local",
        label: "Recoge la tarea",
        description:
          "La instancia local se sincroniza cada 60 segundos. Sin puertos abiertos. Es tu máquina la que inicia la conexión.",
      },
      step4: {
        actor: "Claude Code",
        label: "Construye el endpoint",
        description:
          "Sesión interactiva. Primero lee los patrones existentes, crea cinco archivos y ejecuta vibe check. Cero errores.",
      },
      step5: {
        actor: "Claude Code",
        label: "Informa de que ha terminado",
        description:
          "Llama a complete-task con el ID de la tarea. Estado: completada. Resumen adjunto.",
      },
      step6: {
        actor: "Thea",
        label: "Se despierta",
        description:
          "Salta wakeUp. Thea retoma la conversación por websocket, transmite su respuesta en streaming y el TTS la lee en voz alta.",
      },
      step7: {
        actor: "Resultado",
        label: "Existe en todas partes",
        description:
          "Formulario web. Comando CLI. Herramienta MCP. Pantalla de React Native. Todo en marcha. Con cinco archivos.",
      },
    },

    proofTitle: "La prueba",
    proofPara:
      "Cuando Claude Code llamó a complete-task, existían tres cosas que cinco minutos antes no estaban:",
    proof1:
      "Un widget de React propio: titular dramático, degradado animado sobre la respuesta de la IA y una puntuación falsa de alineación corporativa.",
    proof2:
      "Un widget de CLI: banner ASCII, spinner mientras la IA piensa y la justificación impresa en verde, línea a línea.",
    proof3:
      "La herramienta explain-to-my-boss_POST apareció en MCP porque la definición incluía MCP_VISIBLE. Ahora Claude Desktop puede explicarle tus decisiones a tu jefe por ti.",
    proofClosing:
      "Una definición. Cinco archivos en total. Tres interfaces completamente distintas. El contrato del endpoint no cambió. Solo cambió la capa de presentación.",
  },

  underTheHoodSection: {
    title: "Por dentro",
    definitionTitle: "definition.ts: el contrato vivo",
    definitionPara:
      "La definición es un contrato vivo que cada plataforma lee en tiempo de ejecución. Cámbiala y todo se actualiza. Borra la carpeta y nada se rompe en cadena. No hay código generado que limpiar.",
    repositoryTitle: "repository.ts: nunca un throw",
    repositoryPara:
      "Las funciones del repositorio devuelven los errores como datos tipados y explícitos. Quien llama puede gestionarlos y la IA puede razonar sobre los fallos. Sin excepciones inesperadas.",
    repositoryCodeComment:
      "// Devuelve ResponseType<T>, nunca lanza excepciones",
    routeTitle: "route.ts: todo el puente",
    routePara:
      "route.ts conecta la definición con el handler. endpointsHandler se encarga de la validación, la autenticación, los logs y la exposición en las 13 plataformas. La lógica de negocio en sí es una línea.",
    statsTitle: "Las cifras",
    statEndpoints: "374 endpoints",
    statEndpointsDetail: "Un patrón, aplicado 374 veces",
    statAny: "Cero `any`",
    statAnyDetail: "Impuesto al compilar, no por convención",
    statLanguages: "Tres idiomas",
    statLanguagesDetail:
      'Comprobado al compilar: t("typo.here") es un error de compilación',
    statsClosing: "No es una convención. Se impone al compilar.",
  },

  onePatternQuote: "Un patrón. Repetido 374 veces.",

  vibeSenseTeaser: {
    eyebrow: "A continuación",
    title: "Vibe Sense: el pipeline es la plataforma",
    description:
      "Cada nodo de un grafo de Vibe Sense es un endpoint normal de next-vibe. El mismo createEndpoint(). La misma estructura de 3 archivos. Un indicador EMA es un endpoint. Un evaluador de umbrales es un endpoint. Y como es un endpoint, puedes llamarlo desde la CLI, desde la IA, desde cualquier sitio.",
    calloutLine: "El pipeline es la plataforma.",
    teaser:
      "Vibe Sense añade endpoints para series temporales. Embudos de leads, uso de créditos y crecimiento de usuarios. Tu plataforma se vigila sola.",
    cta: "Volver al blog",
  },

  closing: {
    title: "Defínelo una vez. Existe en todas partes.",
    para: "WordPress puso la publicación al alcance de todos. Con next-vibe puedes construir plataformas para web, móvil, CLI, agentes de IA y automatización. Pueden supervisarse, razonar sobre sus propios datos y actuar según lo que observen.",
    cta: "Dale una estrella a next-vibe en GitHub",
    frameworkCta: "Explora next-vibe",
  },
};
