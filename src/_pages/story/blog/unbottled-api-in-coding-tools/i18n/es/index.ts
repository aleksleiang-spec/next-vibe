import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Codex CLI y Claude Code en cada modelo: {{appName}} API",
    description:
      "Codex CLI, Claude Code, OpenCode, Continue, Aider y Cline con una clave de {{appName}}. Claude, GPT, DeepSeek, GLM y modelos sin censura. Una base URL.",
    category: "Guía para desarrolladores",
    imageAlt: "La API de {{appName}} en herramientas de programación",
    keywords:
      "{{appName}}, Codex CLI, Claude Code, OpenCode, Continue, Aider, Cline, API compatible con OpenAI, Responses API, Anthropic Messages API, agente de programación, modelos sin censura, proveedor personalizado",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía para desarrolladores",
    readTime: "8 min de lectura",
    title: "Una clave para todos los modelos, también en Codex y Claude Code.",
    subtitle:
      "Codex CLI y Claude Code ahora se conectan a {{appName}} directamente, junto a OpenCode, Continue, Aider y Cline. Una base URL, una clave, un comando por herramienta.",
  },
  intro: {
    lead: "Tu agente de programación está atado a los modelos de un solo proveedor. ¿Quieres una segunda opinión de otro laboratorio, un modelo más barato para el trabajo pesado o un modelo que no se niegue? Eso significa otra cuenta, otra clave, otra factura.",
    p2: "{{appName}} habla los tres formatos que usan los agentes de programación: chat completions de OpenAI, la Responses API de OpenAI y la Messages API de Anthropic. Nada que instalar entre medias. Apunta una herramienta a nosotros una vez y cambia entre Claude, GPT, DeepSeek, GLM, Kimi, Qwen y los modelos sin censura cambiando un solo id de modelo.",
    access:
      "Antes de empezar: la API necesita una cuenta de pago. Viene con cualquier plan, desde {{subPrice}} al mes. Los créditos gratis y de bonificación no cuentan.",
    accessLink: "Ver planes con acceso a la API",
  },
  why: {
    title: "Por qué merece la pena",
    oneKey:
      "Una clave, un saldo. Sin cuentas separadas en Anthropic, OpenAI, DeepSeek, Moonshot y Z.ai.",
    uncensored:
      "Modelos sin censura en tu editor. Investigación de seguridad, prompts de red team, herramientas para ficción, datos que hacen saltar los filtros convencionales. El nivel de filtro lo eliges tú, no el proveedor.",
    switch:
      "El modelo adecuado para cada tarea. Un modelo de primer nivel para la refactorización difícil, un modelo flash para renombrados y andamiaje de tests. La misma configuración, otro id.",
    billing:
      "Los mismos créditos que la app de chat, los mismos precios. Cada respuesta informa de lo que ha costado.",
  },
  setup: {
    title: "Consigue una clave y una base URL",
    intro:
      "Dos valores. Todas las herramientas de abajo necesitan exactamente estos.",
    p1: "Crea una clave en Ajustes > Claves de API. Empieza por sk-unb- y solo se muestra una vez.",
    shortcut:
      "El camino más rápido: justo después de crear una clave, la página de claves de API muestra cada bloque de abajo con tu clave ya rellenada. Elige tu herramienta, copia y ejecuta.",
    baseUrlLabel: "Base URL",
    baseUrlNote:
      "Para herramientas de estilo OpenAI: Codex, OpenCode, Continue, Aider, Cline. El idioma de la ruta solo cambia el idioma de los mensajes de error.",
    anthropicBaseUrlLabel: "Base URL de Anthropic",
    anthropicBaseUrlNote:
      "Para Claude Code y los SDK de Anthropic. La misma URL sin /v1: ellos añaden /v1/messages por su cuenta.",
    p2: "Guarda la clave en una variable de entorno, nunca en un archivo del que hagas commit. La llamada con curl comprueba que la clave funciona y lista cada id de modelo que tu cuenta puede usar, con tamaño de contexto, soporte de herramientas y precio en créditos.",
  },
  compat: {
    title: "Todas las herramientas se conectan directamente",
    intro:
      "Los agentes de programación hablan tres formatos de protocolo distintos. Servimos los tres, con la misma clave y los mismos modelos.",
    codex: "Codex CLI: Responses API de OpenAI.",
    claudeCode: "Claude Code: Messages API de Anthropic.",
    chat: "OpenCode, Continue, Aider, Cline: chat completions de OpenAI.",
    other:
      "Cualquier otra herramienta con un campo de base URL funciona igual: base URL, clave, id de modelo.",
  },
  wire: {
    responses: "Responses API",
    messages: "Messages API",
    chat: "Chat completions",
  },
  codex: {
    intro:
      "El agente de terminal de OpenAI. Lee tu repo, ejecuta comandos, edita archivos.",
    p1: "Codex habla la Responses API, y nosotros también. Un único comando define el proveedor en línea: nada que editar, nada que instalar. Para el uso diario, añade la configuración una vez y arranca Codex con el perfil.",
    p2: 'Cambia de modelo con -m o con la línea model del perfil. Mantén wire_api = "responses": la versión actual de Codex no acepta otra cosa.',
  },
  claudeCode: {
    intro:
      "El agente de terminal de Anthropic. Planifica, edita, ejecuta tests, lanza subagentes.",
    p1: "Claude Code lee su gateway de variables de entorno. ANTHROPIC_BASE_URL es la base URL sin /v1. ANTHROPIC_MODEL fija el modelo principal. Los valores por defecto de OPUS y SONNET cubren el selector de modelos y el modo plan, el de HAIKU manda las tareas de fondo, como los títulos de sesión, a un modelo barato, y CLAUDE_CODE_SUBAGENT_MODEL cubre los subagentes. CLAUDE_CODE_MAX_CONTEXT_TOKENS le dice a Claude Code el tamaño de contexto real de un modelo que no es Claude, para que compacte en el momento justo.",
    p2: "¿Quieres usar Claude? Quita las líneas de modelo. Claude Code pide sus ids de Claude habituales y los enviamos a nuestro modelo Claude equivalente, facturado en créditos.",
    p3: "Claude Code envía un prompt de sistema enorme, más de 30k tokens de entrada incluso para una tarea trivial. Un modelo barato por defecto lo mantiene asequible.",
  },
  opencode: {
    intro:
      "Agente de terminal de código abierto con TUI y modo de ejecución sin interfaz.",
    p1: "Guarda la configuración como opencode.json en tu proyecto, o como ~/.config/opencode/opencode.json para todos tus proyectos. La clave se queda en tu entorno. Añade cualquier id de GET /v1/models al mapa de modelos y elige uno con /models en la TUI.",
    gotcha:
      "Actualiza OpenCode primero. Las versiones antiguas 1.0.x descargan el paquete @ai-sdk/openai-compatible más reciente y fallan tras la primera llamada a herramienta con DecimalError: Invalid argument. La 1.19.5 ejecuta la misma configuración sin problemas.",
  },
  continue: {
    intro: "Asistente de programación para VS Code y JetBrains, más la CLI cn.",
    p1: "secrets.UNBOTTLED_API_KEY se resuelve desde tu entorno. Añade -p con un prompt para ejecutarlo sin interfaz. La extensión del IDE lee ~/.continue/config.yaml: pon ahí la misma entrada de modelo.",
  },
  aider: {
    intro: "Programación en pareja en tu terminal, commits incluidos.",
    p1: "Un comando, sin archivo de configuración. Aider quiere openai/ delante del id del modelo y lo quita antes de llamarnos. --edit-format diff mantiene las ediciones pequeñas; sin él, Aider vuelve a reenviar archivos enteros para los ids de modelo que no conoce. Indica en la línea de comandos los archivos que quieres editar, como siempre con Aider.",
  },
  cline: {
    intro: "Agente de programación autónomo, en VS Code y como CLI.",
    p1: "Dos comandos con la CLI de Cline: guarda el proveedor una vez y luego ejecuta cline. Base URL, clave e id de modelo son los mismos tres valores de siempre.",
  },
  models: {
    title: "Qué modelo para qué tarea",
    intro:
      "Todos usan herramientas, que es lo que necesitan los agentes. Los ids son lo que va en tu configuración.",
    strong: {
      title: "Problemas difíciles",
      body: "Refactorizaciones grandes, código que no conoces, depuración en varios pasos. Precio en créditos más alto, menos pasos en falso.",
    },
    cheap: {
      title: "Barato y rápido",
      body: "Renombrados, tests, código repetitivo, tareas de fondo. Una fracción del precio de un modelo de primer nivel. Buena opción por defecto para agentes que envían prompts grandes.",
    },
    uncensored: {
      title: "Sin censura",
      body: "El mismo flujo de agente, sin el reflejo de negarse. Análisis de exploits, herramientas de red team, pipelines de ficción adulta, scrapers por los que otros modelos te sermonean. Sigues siendo responsable de lo que construyes.",
    },
    listNote:
      "Los ids cambian a medida que se sustituyen modelos. GET /v1/models es la fuente de verdad: si un id no aparece para tu clave, la API devuelve 404 model_not_found. La única equivalencia es para Claude Code: sus ids de Claude integrados van a nuestro Claude más reciente de la misma familia.",
  },
  gotchas: {
    title: "Tropiezos que ya nos llevamos",
    intro: "Para que tú no tengas que llevártelos.",
    localeUrl:
      "Copia la base URL exacta, /api/<locale>/v1 incluido. Sin el idioma recibes una redirección que algunos clientes ignoran. Sin /api recibes una página HTML en vez de JSON.",
    anthropicUrl:
      "A Claude Code se le da la base URL sin /v1. Con /v1 llama a /v1/v1/messages y recibe un 404.",
    modelId:
      "Usa el id exacto de GET /v1/models, como {{model}}. Aider quiere openai/ delante. Los ids de Claude integrados en Claude Code se asignan automáticamente a nuestro Claude más reciente de la misma familia. Cualquier otro id desconocido devuelve 404 model_not_found.",
    paid: "HTTP 402 con paid_plan_required significa que la cuenta todavía no tiene plan ni ha comprado créditos. Cualquier plan lo soluciona.",
    tools:
      "Un modelo sin soporte de herramientas devuelve 400 tools_not_supported en cuanto el agente envía herramientas. Revisa supports_tools en GET /v1/models.",
    rateLimit:
      "Sin límite fijo de peticiones. El consumo se descuenta por solicitud de tus créditos, con una protección antiabuso generosa frente a bucles descontrolados. Los 429 de los proveedores pasan con su encabezado Retry-After para que tu agente espere y reintente.",
  },
  cta: {
    title: "Conectado con un solo comando.",
    subtitle:
      "Crea una clave, copia el bloque de tu herramienta y elige un modelo. La documentación de la API cubre cada endpoint, campo, código de error y detalle del streaming.",
    key: "Crear una clave de API",
    docs: "Leer la documentación de la API",
  },
};
