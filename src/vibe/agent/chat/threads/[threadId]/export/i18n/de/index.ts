import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Export",
  },
  get: {
    title: "Thread exportieren",
    titleShort: "Exportieren",
    description:
      "Lade einen Thread als JSON herunter (jede Nachricht, jeder Tool-Aufruf samt Ergebnis, Modell und Zeitstempel) und als lesbares Markdown-Protokoll. Schlüssel und Zugangsdaten werden entfernt.",
    threadId: {
      label: "Thread",
      description: "Der Thread, den du exportieren willst",
    },
    rootFolderId: {
      label: "Ordner",
      description:
        "Stammordner des Threads. Inkognito-Threads werden aus diesem Browser exportiert.",
    },
    response: {
      title: "Titel",
      messageCount: "Nachrichten",
      json: "JSON-Export",
      jsonFilename: "Name der JSON-Datei",
      markdown: "Markdown-Protokoll",
      markdownFilename: "Name der Markdown-Datei",
    },
    errors: {
      validation: {
        title: "Ungültige Anfrage",
        description: "Prüfe die Thread-ID und versuch es noch einmal",
      },
      unauthorized: {
        title: "Anmeldung nötig",
        description: "Melde dich an, um diesen Thread zu exportieren",
      },
      forbidden: {
        title: "Kein Zugriff",
        description: "Du kannst nur Threads exportieren, die du lesen darfst",
      },
      notFound: {
        title: "Thread nicht gefunden",
        description: "Dieser Thread wurde gelöscht oder hat nie existiert",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Der Export hat den Server nicht erreicht",
      },
      server: {
        title: "Export fehlgeschlagen",
        description:
          "Der Thread ließ sich nicht exportieren. Versuch es noch einmal.",
      },
      unknown: {
        title: "Unerwarteter Fehler",
        description:
          "Der Export ist unerwartet abgebrochen. Versuch es noch einmal.",
      },
      unsavedChanges: {
        title: "Ungespeicherte Änderungen",
        description: "Speichere oder verwirf zuerst deine Änderungen",
      },
      conflict: {
        title: "Konflikt",
        description:
          "Der Thread hat sich während des Exports geändert. Versuch es noch einmal.",
      },
    },
    success: {
      title: "Export bereit",
      description: "Dein Thread steht zum Download bereit",
    },
  },
  markdown: {
    untitled: "Thread ohne Titel",
    threadId: "Thread-ID",
    folder: "Ordner",
    created: "Erstellt",
    updated: "Letzte Aktivität",
    exported: "Exportiert",
    messages: "Nachrichten",
    model: "Modell",
    toolCall: "Tool-Aufruf",
    arguments: "Eingabe",
    result: "Ergebnis",
    error: "Fehler",
    roles: {
      user: "Du",
      assistant: "Assistent",
      system: "System",
      tool: "Tool",
      error: "Fehler",
    },
    folders: {
      private: "Privat",
      shared: "Geteilt",
      public: "Öffentlich",
      incognito: "Inkognito",
      background: "Hintergrund",
      remote: "Remote",
    },
  },
  widget: {
    intro:
      "JSON enthält alles, auch Tool-Aufrufe und Zeitstempel. Markdown liest sich wie der Chat.",
    downloadJson: "JSON herunterladen",
    downloadMarkdown: "Markdown herunterladen",
    messageCount: "{{count}} Nachrichten",
  },
  menu: {
    export: "Exportieren",
    exportJson: "JSON (alle Daten)",
    exportMarkdown: "Markdown (lesbar)",
    sendToSupport: "An den Support senden",
  },
  support: {
    dialogTitle: "Diesen Thread an den Support senden",
    dialogDescription:
      "„{{title}}“ ist angehängt. Schreib uns, was schiefgelaufen ist, oder schick ihn einfach so ab.",
    preparing: "Thread wird angehängt...",
  },
};
