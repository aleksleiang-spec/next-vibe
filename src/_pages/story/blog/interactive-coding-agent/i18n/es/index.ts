import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Tu IA delega el trabajo en Claude Code: {{appName}}",
    description:
      "Con coding-agent tu IA delega cambios reales de código a Claude Code u OpenCode: en segundo plano o en terminal en directo. Ahora entre instancias.",
    category: "Agente de programación",
    imageAlt: "Agente de programación interactivo: Claude Code en un terminal",
    keywords:
      "agente de programación, Claude Code, OpenCode, terminal con IA, MCP complete-task, IA autoalojada, next-vibe, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Agente de programación",
    readTime: "5 min de lectura",
    title: "Tu IA abre una terminal y le pasa el trabajo a Claude Code.",
    subtitle:
      "Los chats de IA hablan de código. Los agentes de programación lo cambian. La herramienta coding-agent los conecta. En modo interactivo puedes seguir el trabajo en un terminal real.",
  },
  intro: {
    p1: "Le pides a tu IA que arregle un test que falla. Te puede explicar la solución. Lo que no puede es editar tu repo, ejecutar la suite e iterar hasta que todo esté en verde. Claude Code y OpenCode sí pueden.",
    p2: "La herramienta coding-agent le pasa la tarea a uno de ellos, en la máquina donde vive el código, y trae el resultado de vuelta a tu conversación.",
  },
  modes: {
    title: "Dos modos",
    intro:
      "Lánzalo y recoge el resultado, o míralo trabajar y corrígelo sobre la marcha.",
    batch: {
      label: "Predeterminado",
      title: "Batch",
      body: "Se ejecuta sin interfaz. Recoge todo lo que imprime el agente y lo devuelve en la conversación. Se detiene a los 30 minutos.",
    },
    interactive: {
      label: "Mira y dirige",
      title: "Interactivo",
      body: "Abre una ventana de terminal real con una sesión en directo. Síguela, responde a sus preguntas, cámbiale el rumbo. Sin límite de tiempo. El resultado llega a tu conversación cuando la sesión informa.",
    },
  },
  handBack: {
    title: "Cómo vuelve el resultado",
    intro:
      "La sesión de terminal es un proceso aparte. Así es como su respuesta acaba igualmente en la conversación correcta.",
    step1Title: "Tu IA llama a la herramienta",
    step1Body: "Con tu prompt y el modo interactivo activado.",
    step2Title: "Se crea una tarea con seguimiento",
    step2Body: "La conversación espera a esa tarea, no al terminal.",
    step3Title: "Se abre una ventana de terminal",
    step3Body:
      "Terminal en macOS, tu $TERMINAL o el primer emulador que encuentre en Linux, una consola de PowerShell nueva en Windows.",
    step4Title: "El agente recibe sus instrucciones",
    step4Body:
      "El prompt lleva una línea extra: al terminar, llama a complete-task en el servidor MCP de esta instancia con este id de tarea.",
    step5Title: "El resultado llega a tu conversación",
    step5Body: "complete-task entrega la salida y la conversación continúa.",
    codeCaption:
      "La línea que se añade a cada prompt interactivo de Claude Code:",
  },
  whatsNew: {
    title: "Novedad: funciona entre instancias",
    intro:
      "Thea, en la nube, ya puede pedirle a Hermes, en tu máquina, que ejecute una sesión de programación.",
    item1:
      "En la instancia remota, la sesión se ejecuta como tarea en segundo plano con seguimiento, así que nada se bloquea mientras trabajas en el terminal.",
    item2:
      "Cuando la sesión informa mediante complete-task, el resultado real se reenvía a la instancia que lo pidió.",
    item3:
      "En Windows abre una ventana de consola real. El comando se escribe antes en un script de PowerShell, así que los prompts con comillas, llaves o saltos de línea llegan intactos.",
    item4:
      "Una sesión lanzada desde la máquina local puede informar sobre cualquier tarea de su propia instancia.",
    item5:
      "¿No hay canal en directo para informar? El modo interactivo pasa a batch, así quien llama recibe igualmente una respuesta.",
  },
  tryIt: {
    title: "Pruébalo",
    p1: "La herramienta es solo para administradores y vive en instancias autoalojadas: ejecuta una CLI de programación con permisos completos dentro de la carpeta de tu proyecto. Necesitas Claude Code u OpenCode instalado y con la sesión iniciada en esa máquina.",
    p2: "Después pídeselo en el chat o llámala directamente desde el terminal:",
  },
  cta: {
    title: "Dale manos a tu IA.",
    subtitle:
      "Instala next-vibe en tu equipo, inicia sesión una vez en Claude Code y deja que tu IA modifique código en tu propia máquina.",
    selfHost: "Guía de autoalojamiento",
    framework: "Explora next-vibe",
  },
};
