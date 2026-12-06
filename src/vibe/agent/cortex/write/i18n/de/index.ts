import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  post: {
    title: "Datei speichern",
    titleShort: "Datei schreiben",
    description:
      "Datei anlegen oder überschreiben. Pfad und Inhalt angeben - fertig.",
    dynamicTitle: "Gespeichert: {{path}}",
    status: {
      loading: "Schreiben...",
      done: "Gespeichert",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Pfad",
        description:
          "Zielort. Deutsche Wurzel: /erinnerungen/, /dokumente/. Beispiel: /dokumente/notizen/ideen.md. Verwende Bindestriche anstelle von % oder _.",
      },
      content: {
        label: "Inhalt",
        description: "Was reinschreiben (Markdown)",
      },
      createParents: {
        label: "Ordner anlegen",
        description: "Fehlende Ordner automatisch erstellen",
      },
    },
    submitButton: {
      label: "Speichern",
      loadingText: "Wird gespeichert...",
    },
    response: {
      path: { content: "Pfad" },
      size: { text: "Größe" },
      created: { text: "Neue Datei" },
      updated: { text: "Aktualisiert" },
      updatedAt: { content: "Aktualisiert" },
      content: { content: "Inhalt" },
    },
    errors: {
      invalidFilePath:
        "Verwende einen kurzen Dateipfad mit benannten Ordnern. Vermeide aufeinanderfolgende Punkte und Steuerzeichen.",
      pathWildcards: "Ersetze % im Dateipfad durch Bindestriche.",
      pathNeedsFileName:
        "Ergänze den Ordnerpfad um einen Dateinamen wie notizen.md.",
      validation: {
        title: "Ungültige Eingabe",
        description: "Pfad und Inhalt prüfen",
      },
      network: { title: "Offline", description: "Server nicht erreichbar" },
      unauthorized: { title: "Nicht eingeloggt", description: "Erst anmelden" },
      forbidden: {
        title: "Nur lesen",
        description: "Dieser Pfad ist schreibgeschützt",
      },
      notFound: {
        title: "Ordner fehlt",
        description: "Übergeordneter Ordner existiert nicht",
      },
      server: {
        title: "Serverfehler",
        description: "Etwas ist schiefgelaufen",
      },
      unknown: { title: "Fehler", description: "Etwas ist schiefgelaufen" },
      unsavedChanges: {
        title: "Nicht gespeichert",
        description: "Erst speichern oder verwerfen",
      },
      conflict: { title: "Existiert schon", description: "Da ist schon etwas" },
    },
    success: {
      title: "Gespeichert",
      description: "Datei gespeichert",
    },
  },
};
