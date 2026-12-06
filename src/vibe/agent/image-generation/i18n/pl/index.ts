// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/pl";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Obraz",
    generation: "Generowanie",
    ai: "AI",
  },
  post: {
    title: "Generuj obraz",
    titleShort: "Generuj obraz",
    dynamicTitle: "Obraz: {{prompt}}",
    description: "Wygeneruj obraz z opisu tekstowego przy użyciu AI",
    form: {
      title: "Generowanie obrazu",
      description: "Wpisz opis, aby wygenerować obraz",
    },
    prompt: {
      label: "Opis",
      description: "Opisz obraz, który chcesz wygenerować",
      placeholder: "Zachód słońca nad górskim jeziorem, fotorealistyczny...",
    },
    model: {
      label: "Model",
      description:
        "Model generowania obrazów. Pozostaw puste, by użyć domyślnego modelu użytkownika.",
    },
    approxCost: "~kredyty",
    size: {
      label: "Rozmiar",
      description: "Wybierz wymiary wyjściowego obrazu",
      square1024: "Kwadrat (1024×1024)",
      landscape1792: "Poziomy (1792×1024)",
      portrait1792: "Pionowy (1024×1792)",
    },
    quality: {
      label: "Jakość",
      description: "Wybierz jakość wyjściowego obrazu",
      standard: "Standardowa",
      hd: "HD",
    },
    aspectRatio: {
      label: "Proporcje obrazu",
      description:
        "Proporcje obrazu: 16:9 lub 21:9 poziomo, 9:16 pionowo, 4:3, 3:4, 3:2, 2:3, 1:1. Zostaw puste dla kwadratu. Każdy model dostaje najbliższe proporcje, jakie obsługuje; wynik podaje prawdziwą szerokość, wysokość i proporcje. Qwen Edit przy edycji obrazu referencyjnego zawsze zachowuje jego proporcje i pomija to pole, więc zostaw je wtedy puste.",
    },
    inputMediaUrl: {
      label: "URL obrazu referencyjnego",
      description:
        "Obraz źródłowy do generowania obraz-na-obraz. Model użyje go jako punktu wyjścia.",
      placeholder: "https://przyklad.pl/obraz.jpg",
    },
    download: "Pobierz",
    dimensionSeparator: "×",
    backButton: {
      label: "Wstecz",
    },
    submitButton: {
      text: "Generuj obraz",
      label: "Generuj obraz",
      loadingText: "Generowanie...",
    },
    response: {
      imageUrl: "URL wygenerowanego obrazu",
      creditCost: "Użyte kredyty",
      jobId: "ID zadania asynchronicznego",
      width: "Szerokość (px)",
      height: "Wysokość (px)",
      outputAspectRatio: "Proporcje",
    },
    errors: {
      venicePromptTooLong:
        "Skróć opis obrazu dla Venice do {{limit}} znaków. Obecnie ma {{length}}.",
      referenceNotImage:
        "Link z {{host}} otwiera stronę, a nie plik obrazu. Użyj bezpośredniego linku do obrazu (prawy klik na obraz, kopiuj adres obrazu) albo wgraj plik.",
      referenceUnreachable:
        "Link do obrazu z {{host}} się nie ładuje (HTTP {{status}}). Sprawdź link albo wgraj obraz. Nic nie pobraliśmy.",
      referenceUnavailable:
        "Obraz referencyjny jest niedostępny. Został usunięty albo należy do czatu, do którego nie masz dostępu. Użyj obrazu z tego czatu albo wgraj go ponownie.",
      validation_failed: {
        title: "Błąd walidacji",
        description: "Sprawdź swój opis i ustawienia",
      },
      network_error: {
        title: "Błąd sieci",
        description: "Nie udało się połączyć z usługą generowania obrazów",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Zaloguj się, aby generować obrazy",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do korzystania z tej funkcji",
      },
      not_found: {
        title: "Nie znaleziono",
        description: "Wybrany model nie został znaleziony",
      },
      server_error: {
        title: "Błąd serwera",
        description: "Wystąpił nieoczekiwany błąd podczas generowania obrazu",
      },
      unknown_error: {
        title: "Nieznany błąd",
        description: "Wystąpił nieznany błąd",
      },
      unsaved_changes: {
        title: "Niezapisane zmiany",
        description: "Zapisz zmiany przed generowaniem",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt podczas generowania obrazu",
      },
      notAnImageModel:
        "Wybrany model nie obsługuje generowania obrazów. Wybierz model obrazu.",
      notConfigured:
        "{{label}} nie jest skonfigurowany. Dodaj {{envKey}} do pliku .env. Pobierz klucz pod adresem {{url}}",
      providerUnavailable:
        "{{label}} jest teraz niedostępny. Wybierz inny model na {{url}}",
      insufficientCredits:
        "Niewystarczające kredyty. Saldo: {{balance}}, wymagane: {{minimum}}",
      balanceCheckFailed: "Nie udało się sprawdzić salda kredytów",
      unsupportedSize:
        "Model {{model}} nie obsługuje rozmiaru {{size}}. Obsługiwane rozmiary: {{supported}}",
      unsupportedQuality:
        "Model {{model}} nie obsługuje jakości {{quality}}. Obsługiwane jakości: {{supported}}",
      unsupportedAspectRatio:
        "Model {{model}} nie obsługuje proporcji {{aspectRatio}}. Obsługiwane proporcje: {{supported}}",
      modelNoReferenceImage:
        "Model {{model}} nie przyjmuje obrazów referencyjnych. Wybierz model typu obraz-do-obrazu (taki, którego wejścia obejmują obraz), aby użyć referencji.",
      generationFailed: "Generowanie obrazu nie powiodło się",
      generationFailedWithReason:
        "Generowanie obrazu nie powiodło się: {{error}}",
      contentRejected:
        "Filtr treści dostawcy odrzucił ten prompt: {{error}}. To odmowa, nie awaria. Przeredaguj prompt albo wybierz model bez cenzury. Nie pobrano kredytów.",
      providerPromptRejected:
        "Dostawca obrazów odrzucił ten opis. Zmień go lub wybierz inny model. Nie pobraliśmy kredytów.",
      providerOutage:
        "Dostawca obrazów ma teraz awarię lub jest przeciążony: {{error}}. To awaria, nie odmowa. Spróbuj ponownie za minutę albo wybierz inny model. Nie pobrano kredytów.",
      providerError: "Błąd dostawcy: {{error}}",
      noImageUrl: "Dostawca nie zwrócił URL obrazu",
      noImageGenerated:
        "Model nie zwrócił żadnego obrazu. Zwykle oznacza to, że prompt został odrzucony (na przykład broń, prawdziwe osoby lub chronione postacie) albo żądanie nie jest obsługiwane przez ten model. Przeformułuj prompt lub wybierz inny model graficzny. Uwaga: modele text-to-image, takie jak ten, nie korzystają z obrazów referencyjnych. Za tę próbę nie pobrano kredytów.",
      blankImage:
        "Model zwrócił całkowicie czarny obraz, więc go odrzuciliśmy. Nie pobraliśmy za to kredytów. Spróbuj ponownie albo wybierz inny model graficzny.",
      creditsFailed: "Nie udało się odjąć kredytów za generowanie obrazu",
      apiKeyNotConfigured: "Klucz API nie jest skonfigurowany",
      externalServiceError: "Błąd zewnętrznej usługi: {{message}}",
      requestAborted: "Żądanie zostało przerwane",
      requestTimedOut: "Przekroczono czas oczekiwania na generowanie obrazu",
      requestFailed: "Żądanie nie powiodło się: {{message}}",
      pollFailed: "Odpytywanie nie powiodło się ze statusem {{status}}",
      nonJsonResponse:
        "Dostawca zwrócił odpowiedź spoza formatu JSON (HTTP {{status}}): {{body}}",
    },
    success: {
      title: "Obraz wygenerowany",
      description: "Twój obraz został pomyślnie wygenerowany",
    },
  },
  models: modelTranslations,
};
