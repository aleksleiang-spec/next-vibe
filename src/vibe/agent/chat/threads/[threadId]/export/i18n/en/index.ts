export const translations = {
  category: "Chat",
  tags: {
    export: "Export",
  },
  get: {
    title: "Export thread",
    titleShort: "Export",
    description:
      "Download a thread as JSON (every message, tool call and result, model and timestamp) and as a readable Markdown transcript. Secrets are stripped.",
    threadId: {
      label: "Thread",
      description: "The thread to export",
    },
    rootFolderId: {
      label: "Folder",
      description:
        "Root folder of the thread. Incognito threads export from this browser.",
    },
    response: {
      title: "Title",
      messageCount: "Messages",
      json: "JSON export",
      jsonFilename: "JSON file name",
      markdown: "Markdown transcript",
      markdownFilename: "Markdown file name",
    },
    errors: {
      validation: {
        title: "Invalid request",
        description: "Check the thread ID and try again",
      },
      unauthorized: {
        title: "Sign in required",
        description: "Sign in to export this thread",
      },
      forbidden: {
        title: "No access",
        description: "You can only export threads you can read",
      },
      notFound: {
        title: "Thread not found",
        description: "This thread was deleted or never existed",
      },
      network: {
        title: "Network error",
        description: "The export could not reach the server",
      },
      server: {
        title: "Export failed",
        description: "The thread could not be exported. Try again.",
      },
      unknown: {
        title: "Unexpected error",
        description: "The export stopped unexpectedly. Try again.",
      },
      unsavedChanges: {
        title: "Unsaved changes",
        description: "Save or discard your changes first",
      },
      conflict: {
        title: "Conflict",
        description: "The thread changed during the export. Try again.",
      },
    },
    success: {
      title: "Export ready",
      description: "Your thread is ready to download",
    },
  },
  markdown: {
    untitled: "Untitled thread",
    threadId: "Thread ID",
    folder: "Folder",
    created: "Created",
    updated: "Last activity",
    exported: "Exported",
    messages: "Messages",
    model: "Model",
    toolCall: "Tool call",
    arguments: "Input",
    result: "Result",
    error: "Error",
    roles: {
      user: "You",
      assistant: "Assistant",
      system: "System",
      tool: "Tool",
      error: "Error",
    },
    folders: {
      private: "Private",
      shared: "Shared",
      public: "Public",
      incognito: "Incognito",
      background: "Background",
      remote: "Remote",
    },
  },
  widget: {
    intro:
      "JSON holds everything, including tool calls and timestamps. Markdown reads like the chat.",
    downloadJson: "Download JSON",
    downloadMarkdown: "Download Markdown",
    messageCount: "{{count}} messages",
  },
  menu: {
    export: "Export",
    exportJson: "JSON (all data)",
    exportMarkdown: "Markdown (readable)",
    sendToSupport: "Send to support",
  },
  support: {
    dialogTitle: "Send this thread to support",
    dialogDescription:
      '"{{title}}" is attached. Tell us what went wrong, or send it as is.',
    preparing: "Attaching the thread...",
  },
};
