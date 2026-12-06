import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Sprawdzono {{time}} (UTC)",
  checkedAtLocal: "Sprawdzono {{time}}",
  title: "Podsumowanie dnia",
  preview: "Podsumowanie dnia nie jest dostępne w podglądzie roli.",
  loading: "Wczytywanie podsumowania…",
  refreshing: "Odświeżanie…",
  unavailable: "Podsumowanie jest chwilowo niedostępne.",
  retry: "Spróbuj ponownie",
  operations: {
    title: "Stan systemu",
    scope: "Ta instancja",
    briefing:
      "Sprawdź otwarte błędy i zaplanowane zadania, których ostatnie wykonanie się nie powiodło.",
    errorAlert: "Nierozwiązane typy błędów",
    taskAlert: "Zaplanowane zadania z błędem",
    reviewErrors: "Sprawdź błędy",
    reviewTasks: "Sprawdź zadania",
    clear: "Brak otwartych błędów i zaplanowanych zadań zakończonych błędem.",
    partial: "Nie udało się odczytać części wyników.",
  },
  account: {
    title: "Przegląd konta",
    unread: "Nieprzeczytane powiadomienia",
    latestUnread: "Najnowsze nieprzeczytane powiadomienia",
    showingLatest: "Najnowsze: {{shown}} z {{total}}",
    notification: "Powiadomienie dotyczące konta",
    clear: "Nie masz nieprzeczytanych powiadomień.",
    open: "Otwórz powiadomienia",
  },
};
