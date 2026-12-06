import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Wartung",
  },
  post: {
    title: "Inkognito- und Gastmedien bereinigen",
    titleShort: "Medienaufbewahrung",
    description:
      "Medien aus Inkognito-Chats und der Tool-Nutzung als Gast werden nach vier Monaten gelöscht. Die Frist gilt auch für Inkognito-Dateien, die bei aktiver Anmeldung erstellt wurden.",
    container: {
      title: "Inkognito- und Gastmedien bereinigen",
      description: "Bereinigung ausführen oder testen",
    },
    fields: {
      batchSize: {
        label: "Max. Löschungen",
        description:
          "Höchstzahl gelöschter Dateien pro Lauf. Der Rest folgt im nächsten Lauf.",
      },
      dryRun: {
        label: "Testlauf",
        description: "Nur zählen und protokollieren, nichts löschen",
      },
    },
    response: {
      cutoff: "Stichtag",
      namespacesScanned: "Namensräume geprüft",
      storedThreadNamespaces: "Gespeicherte Threads übersprungen",
      filesScanned: "Dateien geprüft",
      eligibleFiles: "Dateien zur Löschung",
      eligibleBytes: "Bytes zur Löschung",
      filesDeleted: "Dateien gelöscht",
      bytesDeleted: "Bytes gelöscht",
      skippedTooNew: "Behalten: innerhalb der Frist",
      skippedUserOwned: "Behalten: kontogebunden",
      skippedUnowned: "Behalten: ohne Besitzer",
      skippedAccountLead: "Behalten: Studio-Medien mit Kontobezug",
      deferred: "Auf nächsten Lauf verschoben",
      failed: "Fehlgeschlagen",
      rowsDeleted: "Gelöschte Studio-Einträge",
      scanComplete: "Prüfung abgeschlossen",
      executionTimeMs: "Laufzeit (ms)",
    },
    success: {
      title: "Bereinigung abgeschlossen",
      description: "Aufbewahrungsfrist für Medien geprüft",
    },
  },
  errors: {
    scheduledOnly:
      "Nur der geplante Job in der Produktionsumgebung darf Dateien löschen.",
    failed: "Medienbereinigung fehlgeschlagen: {{error}}",
    server: {
      title: "Bereinigungsfehler",
      description: "Medienbereinigung fehlgeschlagen",
    },
  },
  task: {
    name: "Inkognito- und Gastmedien bereinigen",
    description:
      "Entfernt täglich Medien aus Inkognito-Chats und der Tool-Nutzung als Gast, deren Frist abgelaufen ist.",
  },
};
