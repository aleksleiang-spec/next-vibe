import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Wczytywanie",
  firstRun: "Nie ma jeszcze wpisów",
  filteredEmpty: "Żaden wpis nie pasuje do tych filtrów",
  failed: "Nie udało się wczytać strony",
  retry: "Spróbuj ponownie",
  cached: "Wyświetlamy zapisane dane",
  cachedAt: "Zapisano {{time}}",
  stale: "Dane z tego źródła docierają z opóźnieniem",
  partial: "W danych z tego źródła są luki",
  asOf: "Stan na {{time}}",
  queueZero: "Nie masz nic do zrobienia",
};
