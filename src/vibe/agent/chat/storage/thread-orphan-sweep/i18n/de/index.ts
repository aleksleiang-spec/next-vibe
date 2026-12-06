import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Wartung",
  },
  post: {
    title: "Dateien gelöschter Chats",
    titleShort: "Chat-Datei-Bereinigung",
    description:
      "Findet Dateien, deren Chat nicht mehr existiert, und löscht sie. Bei markiert gelöschten Chats immer, bei nicht zugeordneten nur auf ausdrücklichen Wunsch.",
    container: {
      title: "Dateien gelöschter Chats",
      description: "Übrig gebliebene Chat-Dateien prüfen oder löschen",
    },
    fields: {
      dryRun: {
        label: "Testlauf",
        description: "Verwaiste Dateien zählen, nichts löschen",
      },
      includeUntracked: {
        label: "Nicht zugeordnete einbeziehen",
        description:
          "Auch Konto-Dateien in Ordnern löschen, auf die kein Chat, kein Studio-Ergebnis und kein API-Auftrag verweist",
      },
      minAgeDays: {
        label: "Mindestalter (Tage)",
        description: "Nicht zugeordnete Dateien müssen mindestens so alt sein",
      },
      maxNamespaces: {
        label: "Höchstzahl Ordner pro Lauf",
        description: "Nach so vielen Chat-Ordnern mit dem Löschen aufhören",
      },
    },
    response: {
      namespacesScanned: "Geprüfte Ordner",
      storedThreads: "Bestehende Chats",
      tombstonedOrphans: "Gelöschte Chats mit Dateien",
      untrackedOrphans: "Nicht zugeordnete Ordner",
      skipped: "Übersprungene Ordner",
      filesMatched: "Verwaiste Dateien",
      bytesMatched: "Verwaiste Bytes",
      namespacesDeleted: "Geleerte Ordner",
      filesDeleted: "Gelöschte Dateien",
      bytesDeleted: "Gelöschte Bytes",
      failed: "Fehlgeschlagen",
      limitReached: "Limit erreicht",
      scanComplete: "Prüfung vollständig",
      executionTimeMs: "Laufzeit (ms)",
    },
    success: {
      title: "Bereinigung abgeschlossen",
      description: "Chat-Datei-Bereinigung beendet",
    },
  },
  errors: {
    failed: "Chat-Datei-Bereinigung fehlgeschlagen: {{error}}",
    server: {
      title: "Bereinigungsfehler",
      description: "Chat-Datei-Bereinigung fehlgeschlagen",
    },
  },
  task: {
    name: "Dateien gelöschter Chats",
    description:
      "Löscht täglich Dateien von Chats, die auf dieser Instanz gelöscht wurden",
  },
};
