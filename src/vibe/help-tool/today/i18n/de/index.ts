import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Abgerufen am {{time}} (UTC)",
  checkedAtLocal: "Abgerufen am {{time}}",
  title: "Tagesüberblick",
  preview: "In der Rollenvorschau gibt es keinen Tagesüberblick.",
  loading: "Tagesüberblick wird geladen…",
  refreshing: "Wird aktualisiert…",
  unavailable: "Der Tagesüberblick ist gerade nicht verfügbar.",
  retry: "Erneut versuchen",
  operations: {
    title: "Betrieb im Überblick",
    scope: "Diese Instanz",
    briefing:
      "Hier siehst du offene Fehler und geplante Aufgaben, deren letzter Lauf fehlgeschlagen ist.",
    errorAlert: "Offene Fehlerklassen",
    taskAlert: "Fehlgeschlagene geplante Aufgaben",
    reviewErrors: "Fehler prüfen",
    reviewTasks: "Aufgaben prüfen",
    clear:
      "Es gibt keine offenen Fehler oder fehlgeschlagenen Aufgaben zu prüfen.",
    partial: "Einige Prüfergebnisse fehlen.",
  },
  account: {
    title: "Dein Konto im Überblick",
    unread: "Ungelesene Benachrichtigungen",
    latestUnread: "Neueste ungelesene Benachrichtigungen",
    showingLatest: "Die {{shown}} neuesten von {{total}}",
    notification: "Kontobenachrichtigung",
    clear: "Du hast keine ungelesenen Benachrichtigungen.",
    open: "Benachrichtigungen öffnen",
  },
};
