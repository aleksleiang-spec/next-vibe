import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  category: "Informacja",
  get: {
    title: "Pobierz Zawartość URL",
    titleShort: "Pobierz URL",
    description:
      "Pobierz i wyodrębnij zawartość z dowolnego adresu URL, konwertując ją na czytelny format markdown. Użyj tego, gdy potrzebujesz przeczytać lub przeanalizować zawartość strony internetowej.",
    form: {
      title: "Parametry Pobierania URL",
      description:
        "Skonfiguruj adres URL, z którego ma zostać pobrana zawartość",
    },
    fields: {
      url: {
        title: "URL",
        description:
          "Pełny adres URL do pobrania (musi zawierać http:// lub https://)",
        placeholder: "https://przyklad.pl",
      },
      query: {
        title: "Zapytanie (opcjonalne)",
        description:
          "Filtr regex stosowany po pobraniu. Zwracane są tylko akapity pasujące do wzorca, posortowane według liczby dopasowań, do limitu znaków. Pominięcie zwraca pełną stronę (obciętą środkowo przy dużych stronach). Składnia: regex JS - 'uwierzytelnianie', '(login|rejestracja)', 'class\\s+\\w+'. Nieprawidłowy regex wraca do dopasowania dosłownego.",
        placeholder: "uwierzytelnianie",
      },
    },
    response: {
      message: {
        title: "Wiadomość",
        description: "Status operacji pobierania",
      },
      content: {
        title: "Zawartość",
        description: "Wyodrębniona zawartość w formacie markdown",
      },
      truncated: {
        title: "Skrócono",
        description: "Czy zawartość została skrócona ze względu na rozmiar",
      },
      truncatedNote: {
        title: "Informacja o skróceniu",
        description: "Szczegóły skrócenia i jak uzyskać więcej treści",
      },
      url: {
        title: "Zobacz oryginał",
        description: "Pobrany adres URL",
      },
      statusCode: {
        title: "Kod Statusu",
        description: "Kod statusu HTTP odpowiedzi",
      },
      timeElapsed: {
        title: "Czas Wykonania (ms)",
        description: "Czas potrzebny na pobranie zawartości w milisekundach",
      },
    },
    errors: {
      validation: {
        title: "Błąd Walidacji",
        description: "Adres URL jest nieprawidłowy lub brakujący",
      },
      internal: {
        title: "Błąd Pobierania",
        description: "Wystąpił błąd podczas pobierania adresu URL",
        detail: "Błąd pobierania: {{message}}",
      },
      scraperUnavailable:
        "Nie udało się pobrać strony. Spróbuj później lub skorzystaj z innego źródła.",
      target: {
        noContent:
          "Pod tym adresem nie ma treści do odczytania (HTTP 204). Użyj bezpośredniego linku do strony, którą chcesz przeczytać.",
        httpStatus:
          "Witryna zwróciła kod HTTP {{status}}. Spróbuj ponownie później lub wybierz inne źródło.",
        network: {
          timeout:
            "Witryna nie odpowiedziała na czas. Spróbuj ponownie później lub wybierz inne źródło.",
          dns: "Nie udało się rozpoznać adresu witryny. Sprawdź link lub wybierz inne źródło.",
          tls: "Nie udało się połączyć bezpiecznie z witryną. Sprawdź link lub wybierz inne źródło.",
          reset:
            "Połączenie z witryną zostało przerwane. Spróbuj ponownie później lub wybierz inne źródło.",
        },
        badRequest:
          "Witryna odrzuciła żądanie (HTTP 400). Sprawdź link i jego parametry.",
        authenticationRequired:
          "Witryna wymaga zalogowania (HTTP 401). Użyj publicznego linku do treści.",
        accessDenied:
          "Witryna odmówiła dostępu (HTTP 403). Spróbuj użyć publicznego linku lub innego źródła.",
        notFound:
          "Witryna nie znalazła tej strony (HTTP 404). Sprawdź link lub użyj aktualnego adresu.",
        methodNotAllowed:
          "Witryna odrzuciła żądanie GET (HTTP 405). Użyj linku, który otwiera treść bezpośrednio w przeglądarce.",
      },
      notConfigured: {
        title:
          "Brak klucza API {{label}}. Dodaj {{envKey}}=<twój-klucz> do pliku .env. Klucz pobierzesz na {{url}}",
        description: "Skonfiguruj {{label}}, aby pobierać strony",
      },
      timeout: {
        title: "Przekroczono czas",
        description: "Pobieranie URL przekroczyło limit czasu",
        detail:
          "Pobieranie {{url}} przekroczyło limit czasu. Strona może być zbyt wolna lub niedostępna.",
      },
    },
    success: {
      title: "Pobieranie Zakończone Sukcesem",
      description: "Zawartość URL została pomyślnie pobrana",
      detail: "Pobrano {{url}}",
    },
  },
  tags: {
    scraping: "Scraping",
    web: "Internet",
    content: "Zawartość",
  },
  cleanup: {
    post: {
      title: "Czyszczenie Cache URL",
      titleShort: "Wyczyść cache",
      description: "Usuń stare pliki cache URL starsze niż 7 dni",
      container: {
        title: "Wyniki czyszczenia",
        description: "Podsumowanie usuniętych plików cache",
      },
      response: {
        deletedCount: "Usunięte pliki",
        totalScanned: "Łącznie przeskanowano",
        retentionDays: "Dni przechowywania",
      },
      success: {
        title: "Cache wyczyszczony",
        description: "Stare pliki cache URL zostały usunięte",
      },
    },
    errors: {
      server: {
        title: "Błąd czyszczenia",
        description: "Wystąpił błąd podczas czyszczenia cache URL",
      },
    },
    name: "Czyszczenie pamięci podręcznej adresów URL",
    description:
      "Co tydzień usuwa nieaktualne pliki z pamięci podręcznej adresów URL.",
  },
};
