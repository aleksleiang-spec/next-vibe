import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Uzgodnij NOWPayments",
    titleShort: "Uzgodnij krypto",
    description:
      "Pobierz ponownie nierozliczone płatności krypto z NOWPayments i zakończ je tą samą ścieżką co podpisane IPN.",
    tag: "Płatności",
    container: {
      title: "Uzgodnij NOWPayments",
      description:
        "Zamówienia z zapisanym ID płatności są sprawdzane w NOWPayments",
    },
    fields: {
      lookbackDays: {
        label: "Wstecz (dni)",
        description: "Tylko zamówienia z ostatnich dni",
      },
      limit: {
        label: "Maks. zamówień",
        description: "Górny limit płatności pobieranych w jednym przebiegu",
      },
      dryRun: {
        label: "Próba",
        description: "Tylko policz, nic nie zmieniaj",
      },
    },
    response: {
      checkedCount: "Sprawdzone zamówienia",
      updatedCount: "Zaktualizowane zamówienia",
      failedCount: "Nieudane zapytania",
      dryRun: "Próba",
    },
    errors: {
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Zaloguj się jako administrator",
      },
      forbidden: {
        title: "Zabronione",
        description: "Tylko administratorzy mogą uzgadniać płatności",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się uzgodnić płatności NOWPayments",
      },
      unknown: { title: "Nieznany błąd", description: "Coś poszło nie tak" },
      validation: {
        title: "Nieprawidłowe dane",
        description: "Sprawdź wartości dni i limitu",
      },
    },
    success: {
      title: "Płatności uzgodnione",
      description: "Nierozliczone zamówienia krypto sprawdzono w NOWPayments",
    },
  },
  task: {
    name: "Uzgodnij NOWPayments",
    description:
      "Co godzinę: nierozliczone zamówienia krypto z zapisanym ID płatności są pobierane ponownie z NOWPayments",
  },
};
