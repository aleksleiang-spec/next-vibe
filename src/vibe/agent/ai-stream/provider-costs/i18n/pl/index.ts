import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Rozliczenia",
  },
  post: {
    title: "Rozliczenie kosztów dostawcy",
    titleShort: "Koszty dostawcy",
    description:
      "Pobiera rzeczywisty koszt OpenRouter dla zapytań, które skończyły się, zanim dotarł ich koszt (zatrzymane, nieudane, wysłane ponownie), i oznacza, które trafiły do rejestru kredytów. Użytkownicy nie są tu obciążani.",
    container: {
      title: "Rozliczenie kosztów dostawcy",
      description: "Sprawdź otwarte koszty generacji",
    },
    fields: {
      batchSize: {
        label: "Maks. zapytań",
        description: "Górny limit zapytań na jedno uruchomienie",
      },
      dryRun: {
        label: "Próba",
        description:
          "Tylko policz zaległe zapytania, nic nie sprawdzaj i nie zmieniaj",
      },
    },
    response: {
      claimed: "Zaległe zapytania",
      settled: "Koszt znany",
      lookedUp: "Sprawdzone w OpenRouter",
      retrying: "Ponowię później",
      notFound: "Nigdy nie naliczone",
      failed: "Sprawdzanie przerwane",
      ledgered: "W rejestrze",
      absorbedCostUsd: "Koszt poza rejestrem ($)",
      executionTimeMs: "Czas wykonania (ms)",
    },
    success: {
      title: "Koszty rozliczone",
      description: "Otwarte koszty generacji sprawdzone",
    },
  },
  errors: {
    failed: "Rozliczenie kosztów dostawcy nie powiodło się: {{error}}",
    server: {
      title: "Błąd rozliczenia",
      description: "Rozliczenie kosztów dostawcy nie powiodło się",
    },
  },
  task: {
    name: "Rozliczenie kosztów dostawcy",
    description:
      "Co 10 minut: pobiera rzeczywisty koszt OpenRouter dla zapytań zakończonych bez kosztu",
  },
};
