import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Niezawodność",
  },

  get: {
    title: "Niezawodność API",
    titleShort: "Niezawodność API",
    description:
      "Odsetek udanych żądań, opóźnienia i klasy błędów dla /v1, w podziale na modele i klucze API.",
    hours: "Okres (godziny)",
    since: "Od",
    empty: "Brak żądań /v1 w tym okresie.",
    successRateHint:
      "Błędy po stronie klienta (złe żądanie, brak klucza, brak kredytów) nie wliczają się do odsetka udanych.",
    totals: {
      requests: "Żądania",
      ok: "Udane",
      successRate: "Odsetek udanych",
      p50Ms: "p50 łącznie",
      p95Ms: "p95 łącznie",
      ttftP50Ms: "p50 do pierwszego tokena",
      ttftP95Ms: "p95 do pierwszego tokena",
      latency: "p50 / p95 łącznie",
      firstToken: "p50 / p95 do pierwszego tokena",
      credits: "Naliczone kredyty",
    },
    sections: {
      models: "Według modelu",
      keys: "Według klucza API",
      errors: "Błędy według klasy",
    },
    columns: {
      model: "Model",
      provider: "Dostawca",
      key: "Klucz API",
      user: "Konto",
      requests: "Żądania",
      successRate: "Udane",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 pierwszy token",
      ttftP95Ms: "p95 pierwszy token",
      retries: "Ponowienia",
      topErrorClass: "Najczęstszy błąd",
      status: "Status",
      errorClass: "Klasa",
      errorCode: "Kod",
      count: "Liczba",
      credits: "Kredyty",
    },
    success: {
      title: "Raport wczytany",
      description: "Wyniki /v1 dla wybranego okresu.",
    },
  },

  cleanup: {
    title: "Usuń stare wpisy wyników /v1",
    titleShort: "Czyszczenie wyników",
    description:
      "Usuwa wpisy wyników żądań /v1 starsze niż okres przechowywania.",
    taskName: "Czyszczenie wyników /v1",
    taskDescription:
      "Codziennie: usuwa wpisy wyników żądań /v1, którym minął okres przechowywania.",
    deleted: "Usunięte wpisy",
    retentionDays: "Przechowywanie (dni)",
    success: {
      title: "Wyczyszczono",
      description: "Stare wpisy wyników zostały usunięte.",
    },
  },

  capAlert: {
    title: "Alert dziennego limitu dostawcy",
    titleShort: "Alert limitu",
    description:
      "Wysyła maila do zespołu ops, gdy klucz dostawcy osiągnie 80% lub 100% dziennego limitu wydatków. Jeden mail na dostawcę, próg i dzień UTC.",
    taskName: "Alert dziennego limitu dostawcy",
    taskDescription:
      "Co 15 minut: porównuje dzisiejsze wydatki z ledgera dla każdego dostawcy z dziennym limitem jego klucza.",
    alertsSent: "Wysłane alerty",
    providersChecked: "Sprawdzeni dostawcy",
    success: {
      title: "Limity sprawdzone",
      description: "Wydatki dostawców porównano z dziennymi limitami.",
    },
  },

  errors: {
    validation: {
      title: "Nieprawidłowe dane",
      description: "Sprawdź wartości i spróbuj ponownie.",
    },
    network: {
      title: "Błąd sieci",
      description: "Żądanie nie dotarło do serwera.",
    },
    unauthorized: {
      title: "Wymagane logowanie",
      description: "Zaloguj się jako admin, aby kontynuować.",
    },
    forbidden: {
      title: "Brak dostępu",
      description: "Tylko dla adminów.",
    },
    notFound: {
      title: "Nie znaleziono",
      description: "Nic nie znaleziono.",
    },
    server: {
      title: "Błąd serwera",
      description: "Nie udało się wczytać ani zmienić danych o wynikach.",
    },
    unknown: {
      title: "Nieznany błąd",
      description: "Stało się coś nieoczekiwanego.",
    },
    unsavedChanges: {
      title: "Niezapisane zmiany",
      description: "Najpierw zapisz lub odrzuć zmiany.",
    },
    conflict: {
      title: "Konflikt",
      description: "W międzyczasie dane się zmieniły.",
    },
  },
};
