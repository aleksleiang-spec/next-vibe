import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  get: {
    title: "Datei lesen",
    titleShort: "Datei lesen",
    description:
      "Beliebige Datei öffnen - Notizen, Threads, Erinnerungen, Skills oder Aufgaben.",
    dynamicTitle: "Gelesen: {{path}}",
    status: {
      loading: "Lesen...",
      done: "Geladen",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Pfad",
        description:
          "Welche Datei. Deutsche Wurzel: /erinnerungen/, /dokumente/. Beispiel: /dokumente/notizen/ideen.md",
      },
      startLine: {
        label: "Erste Zeile",
        description: "Zeile, ab der gelesen wird. Die Zählung beginnt bei 1.",
      },
      maxLines: {
        label: "Max. Zeilen",
        description: "Nur so viele Zeilen anzeigen",
      },
      download: {
        label: "Herunterladen",
        description: "Liefert die Datei selbst, statt sie anzuzeigen",
      },
    },
    submitButton: {
      label: "Lesen",
      loadingText: "Wird gelesen...",
    },
    download: {
      label: "Datei herunterladen",
    },
    emptyFile: "Diese Datei ist leer.",
    response: {
      path: { content: "Pfad" },
      content: { content: "Inhalt" },
      size: { text: "Größe" },
      truncated: { text: "Gekürzt" },
      readonly: { text: "Nur lesen" },
      nodeType: { text: "Typ" },
      updatedAt: { content: "Aktualisiert" },
      downloadUrl: { content: "Download-Link" },
    },
    errors: {
      validation: { title: "Ungültige Eingabe", description: "Pfad prüfen" },
      network: { title: "Offline", description: "Server nicht erreichbar" },
      unauthorized: { title: "Nicht eingeloggt", description: "Erst anmelden" },
      forbidden: {
        title: "Kein Zugriff",
        description: "Darfst du nicht lesen",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Nichts unter diesem Pfad",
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
      conflict: {
        title: "Konflikt",
        description: "Versionen stimmen nicht überein",
      },
    },
    success: {
      title: "Geladen",
      description: "Datei geladen",
    },
  },
};
