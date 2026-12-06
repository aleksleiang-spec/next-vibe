import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leady",
    analytics: "analityka",
  },
  enums: {
    groupBy: {
      landingPage: "Strona wejścia",
      signupPage: "Strona rejestracji",
      firstModel: "Pierwszy model",
    },
  },
  get: {
    title: "Strony wejścia",
    titleShort: "Strony wejścia",
    description:
      "Rejestracje i pierwsze zakupy według pierwszej strony wejścia, strony rejestracji lub pierwszego modelu w wybranym okresie. Bez prefiksu języka i parametrów: /de-DE/story i /en-US/story liczą się jako /story.",
    fields: {
      groupBy: {
        label: "Grupuj według",
        description:
          "Pierwsza strona wejścia, strona, na której nastąpiła rejestracja, albo model pierwszej wiadomości na czacie.",
      },
      limit: {
        label: "Wiersze",
        description:
          "Ile wierszy zwrócić, według liczby rejestracji (domyślnie 30).",
      },
    },
    response: {
      window: "Okres",
      groupByUsed: "Grupowanie",
      limitUsed: "Wiersze",
      kpis: "Sumy",
      rows: "Wiersze",
    },
    errors: {
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Zaloguj się jako admin.",
      },
      validation: {
        title: "Nieprawidłowe filtry",
        description: "Sprawdź okres, grupowanie i liczbę wierszy.",
      },
      server: {
        title: "Raport nie powstał",
        description: "Nie udało się policzyć raportu stron wejścia.",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Coś poszło nie tak.",
      },
      network: {
        title: "Błąd sieci",
        description: "Serwer nieosiągalny.",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Tylko dla adminów.",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Brak danych raportu.",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Zastosuj lub odrzuć zmiany filtrów.",
      },
      conflict: {
        title: "Konflikt",
        description: "Dane się zmieniły. Odśwież.",
      },
    },
    success: {
      title: "Raport gotowy",
      description: "Raport stron wejścia wczytany.",
    },
  },
  widget: {
    loading: "Liczymy rejestracje na stronę...",
    subtitle:
      "Która strona przyprowadziła konta, które się rejestrują i płacą. Jeden wiersz na stronę we wszystkich językach.",
    dimension: {
      landingPage: "Strona wejścia",
      signupPage: "Strona rejestracji",
      firstModel: "Pierwszy model",
    },
    none: {
      landingPage: "Brak zapisanej strony wejścia",
      signupPage: "Brak zapisanej strony rejestracji",
      firstModel: "Brak zapisanego modelu",
    },
    signups: "Rejestracje",
    signupsHint: "Konta założone w tym okresie",
    paidSignups: "Płacące rejestracje",
    paidSignupsHint: "Rejestracje z okresu, które już zapłaciły",
    firstPurchases: "Pierwsze zakupy",
    firstPurchasesHint:
      "Pierwsza płatność w okresie, niezależnie od daty rejestracji",
    payRate: "Odsetek płacących",
    coverage: "Przypisane",
    coverageHint: "Rejestracje z zapisaną stroną",
    coverageModelHint:
      "Rejestracje z zapisanym pierwszym modelem. Zapisywane od 05.12.2026.",
    tableTitle: "Top {{count}}: {{dimension}}",
    tableSubtitle:
      "Według liczby rejestracji. Odsetek płacących = płacące rejestracje / rejestracje w tym samym wierszu.",
    empty: "Brak rejestracji i pierwszych zakupów w tym okresie.",
  },
};
