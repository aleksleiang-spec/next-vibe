import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Stan płatności",
    titleShort: "Stan płatności",
    description:
      "Wysyła mail do hi@ i thea@, gdy płatności są otwierane, ale nikt nie płaci: co najmniej 5 w 12 godzin bez żadnej wpłaty albo 24 godziny bez opłaconej płatności. Najwyżej jeden mail na 12 godzin.",
    tag: "Płatności",
    container: {
      title: "Stan płatności",
      description: "Rozpoczęte i opłacone płatności, bez odnowień",
    },
    fields: {
      dryRun: {
        label: "Próba",
        description: "Pokaż, co zostałoby wysłane, bez wysyłki maila",
      },
    },
    response: {
      checkoutsStarted: "Rozpoczęte płatności (12 h)",
      checkoutsPaid: "Opłacone płatności (12 h)",
      hoursSinceLastPaid: "Godziny od ostatniej opłaconej płatności",
      alertDelivery: "Alert",
    },
    errors: {
      unauthorized: {
        title: "Brak logowania",
        description: "Zaloguj się jako admin, aby to uruchomić",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Tylko admini mogą uruchomić sprawdzenie płatności",
      },
      server: {
        title: "Błąd serwera",
        description: "Sprawdzenie nie mogło odczytać płatności",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Coś poszło nie tak",
      },
      validation: {
        title: "Nieprawidłowe dane",
        description: "Sprawdź wartość próby",
      },
    },
    success: {
      title: "Stan płatności sprawdzony",
      description: "Porównano rozpoczęte i opłacone płatności",
    },
  },
  task: {
    name: "Stan płatności",
    description:
      "Co 30 minut: alert, gdy płatności przestają dochodzić do skutku",
  },
};
