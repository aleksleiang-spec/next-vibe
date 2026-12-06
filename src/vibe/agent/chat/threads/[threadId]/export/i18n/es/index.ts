import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Exportar",
  },
  get: {
    title: "Exportar conversación",
    titleShort: "Exportar",
    description:
      "Descarga una conversación en JSON (cada mensaje, cada llamada a herramienta con su resultado, modelo y hora) y como transcripción legible en Markdown. Las claves y credenciales se eliminan.",
    threadId: {
      label: "Conversación",
      description: "La conversación que quieres exportar",
    },
    rootFolderId: {
      label: "Carpeta",
      description:
        "Carpeta raíz de la conversación. Las conversaciones de incógnito se exportan desde este navegador.",
    },
    response: {
      title: "Título",
      messageCount: "Mensajes",
      json: "Exportación JSON",
      jsonFilename: "Nombre del archivo JSON",
      markdown: "Transcripción en Markdown",
      markdownFilename: "Nombre del archivo Markdown",
    },
    errors: {
      validation: {
        title: "Solicitud no válida",
        description: "Revisa el ID de la conversación y vuelve a intentarlo",
      },
      unauthorized: {
        title: "Inicia sesión",
        description: "Inicia sesión para exportar esta conversación",
      },
      forbidden: {
        title: "Sin acceso",
        description: "Solo puedes exportar conversaciones que puedes leer",
      },
      notFound: {
        title: "Conversación no encontrada",
        description: "Esta conversación se borró o nunca existió",
      },
      network: {
        title: "Error de red",
        description: "La exportación no pudo conectar con el servidor",
      },
      server: {
        title: "La exportación falló",
        description:
          "No se pudo exportar la conversación. Vuelve a intentarlo.",
      },
      unknown: {
        title: "Error inesperado",
        description:
          "La exportación se detuvo sin motivo claro. Vuelve a intentarlo.",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Guarda o descarta tus cambios primero",
      },
      conflict: {
        title: "Conflicto",
        description:
          "La conversación cambió durante la exportación. Vuelve a intentarlo.",
      },
    },
    success: {
      title: "Exportación lista",
      description: "Tu conversación está lista para descargar",
    },
  },
  markdown: {
    untitled: "Conversación sin título",
    threadId: "ID de la conversación",
    folder: "Carpeta",
    created: "Creada",
    updated: "Última actividad",
    exported: "Exportada",
    messages: "Mensajes",
    model: "Modelo",
    toolCall: "Llamada a herramienta",
    arguments: "Entrada",
    result: "Resultado",
    error: "Error",
    roles: {
      user: "Tú",
      assistant: "Asistente",
      system: "Sistema",
      tool: "Herramienta",
      error: "Error",
    },
    folders: {
      private: "Privada",
      shared: "Compartida",
      public: "Pública",
      incognito: "Incógnito",
      background: "Segundo plano",
      remote: "Remota",
    },
  },
  widget: {
    intro:
      "El JSON lo guarda todo, también las llamadas a herramientas y las horas. El Markdown se lee como el chat.",
    downloadJson: "Descargar JSON",
    downloadMarkdown: "Descargar Markdown",
    messageCount: "{{count}} mensajes",
  },
  menu: {
    export: "Exportar",
    exportJson: "JSON (todos los datos)",
    exportMarkdown: "Markdown (legible)",
    sendToSupport: "Enviar a soporte",
  },
  support: {
    dialogTitle: "Enviar esta conversación a soporte",
    dialogDescription:
      "Hemos adjuntado «{{title}}». Cuéntanos qué falló o envíala tal cual.",
    preparing: "Adjuntando la conversación...",
  },
};
