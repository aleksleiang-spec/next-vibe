import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Wird geladen",
  firstRun: "Hier gibt es noch keine Einträge",
  filteredEmpty: "Keine Einträge passen zu diesen Filtern",
  failed: "Diese Seite konnte nicht geladen werden",
  retry: "Erneut versuchen",
  cached: "Gespeicherte Daten werden angezeigt",
  cachedAt: "Gespeichert am {{time}}",
  stale: "Diese Quelle ist im Rückstand",
  partial: "Die Daten dieser Quelle sind lückenhaft",
  asOf: "Stand {{time}}",
  queueZero: "Für dich ist nichts offen",
};
