import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  widgets: {
    errorBoundary: {
      title: "Coś poszło nie tak",
      defaultMessage: "Wystąpił nieoczekiwany błąd",
      errorDetails: "Szczegóły błędu",
    },
    error: {
      title: "Błąd",
    },
    chart: {
      noDataAvailable: "Brak danych",
      noDataToDisplay: "Brak danych do wyświetlenia",
    },
    codeQualityFiles: {
      affectedFiles: "Dotknięte pliki",
      andMoreFiles: "... i jeszcze {{count}} plik(ów)",
    },
    codeQualityList: {
      noIssues: "Brak problemów",
    },
    codeQualitySummary: {
      errors: "Błędy",
      files: "Pliki",
      issues: "Problemy",
      of: "z",
      summary: "Podsumowanie",
    },
    container: {
      noContent: "Brak treści",
    },
    adminForm: {
      advanced: "Więcej opcji",
      confirmDescription: "Tej zmiany może nie dać się cofnąć.",
    },
    endpointRenderer: {
      cancel: "Anuluj",
      submit: "Wyślij",
      submitting: "Wysyłanie...",
      showResults: "Pokaż wyniki",
      saveChanges: "Zapisz zmiany",
      saving: "Zapisywanie...",
      result: "Wynik",
      fixFields: "Sprawdź zaznaczone pola i spróbuj ponownie.",
      hiddenInvalid:
        "Brakuje pola „{{field}}” lub jest nieprawidłowe. Odśwież stronę i spróbuj ponownie.",
    },
    toolUnavailable: {
      permissionTitle: "Nie masz dostępu do tego narzędzia",
      permissionMessage:
        "Twoja rola nie pozwala go otworzyć. Poproś właściciela przestrzeni o dostęp.",
      instanceTitle: "To narzędzie nie działa na tej instancji",
      instanceMessage:
        "Działa na innej połączonej instancji. Przełącz instancję w panelu bocznym, aby je otworzyć.",
      setupTitle: "To narzędzie wymaga konfiguracji",
      setupMessage:
        "Brakuje wymaganego ustawienia. Dokończ konfigurację i otwórz narzędzie ponownie.",
      unknownTitle: "Ten link nie prowadzi do narzędzia",
      unknownMessage: "Link może być nieaktualny albo zawierać literówkę.",
    },
    recordState: {
      loading: "Ładowanie",
      notFoundMessage:
        "Rekord mógł zostać usunięty albo link jest nieaktualny.",
      loadFailed: "Nie udało się wczytać: {{title}}",
      serverError:
        "Coś poszło nie tak po naszej stronie. Spróbuj ponownie za chwilę.",
      technicalDetails: "Szczegóły techniczne",
      moreActions: "Więcej akcji",
      more: "Więcej",
      confirmCancel: "Anuluj",
      details: "Szczegóły",
      emptyTitle: "Nic tu jeszcze nie ma",
      copy: "Kopiuj",
    },
    formField: {
      requiresContext: "To pole wymaga kontekstu",
    },
    markdown: {
      noContent: "Brak treści",
    },
    pagination: {
      itemsPerPage: "Elementów na stronę",
      page: "Strona {{current}} z {{total}}",
      showing: "Pozycje od {{start}} do {{end}} z {{total}}",
    },
    rangeSlider: {
      max: "Maks",
      min: "Min",
    },
    toolCall: {
      creditsUsed_one: "Wykorzystano {{count}} kredyt",
      creditsUsed_other: "Wykorzystano {{count}} kredytów",
      actions: {
        confirm: "Potwierdź",
        deny: "Odmów",
        runInBackground: "Uruchom w tle",
        resumeWhenDone: "Wznowien po ukończeniu",
      },
      status: {
        complete: "Zakończono",
        confirmed: "Potwierdzone",
        confirmedWakeUp: "Potwierdzone (wybudzenie)",
        deferred: "Odroczone",
        denied: "Odmowa",
        deniedWakeUp: "Odmowa (wybudzenie)",
        error: "Błąd",
        executing: "Wykonywanie",
        pendingCancellation: "Oczekuje na anulowanie",
        pendingConfirmation: "Oczekuje na potwierdzenie",
        sentToBackground: "Wysłano do tła",
        waitingForConfirmation: "Oczekiwanie na potwierdzenie",
        waitingForConfirmationWakeUp:
          "Oczekiwanie na potwierdzenie (wybudzenie)",
        waitingForRemote: "Oczekiwanie na zdalne",
        wakeUpBackground: "Wybudzenie (tło)",
      },
      messages: {
        confirmationRequired: "Wymagane potwierdzenie",
        confirmationRequiredWakeUp: "Wymagane potwierdzenie (wybudzenie)",
        deferredResult: "Odroczone wyniki",
        errorLabel: "Błąd",
        executingTool: "Wykonywanie narzędzia...",
        nativeInput: "Dane wejściowe",
        nativeResult: "Wynik",
      },
    },
    formFields: {
      common: {
        enterPhoneNumber: "Podaj numer telefonu",
        required: "Wymagane",
        selectDate: "Wybierz datę",
        openCalendar: "Otwórz kalendarz",
        time: "Godzina",
        startDate: "Data początkowa",
        endDate: "Data końcowa",
        decreaseValue: "Zmniejsz wartość",
        increaseValue: "Zwiększ wartość",
        unknownFieldType: "Nieznany typ pola",
      },
      entityPicker: {
        change: "Zmień",
        loading: "Ładowanie...",
        noItems: "Brak wyników",
        required: "Wymagane",
        select: "Wybierz...",
        selectLabel: "Wybierz: {{label}}",
        useToFind: "Znajdź przez {{alias}}",
      },
      markdownTextarea: {
        edit: "Edytuj",
        preview: "Podgląd",
        toolbar: {
          blockquote: "Cytat",
          bold: "Pogrubienie",
          bulletList: "Lista punktowana",
          code: "Kod",
          heading1: "Nagłówek 1",
          heading2: "Nagłówek 2",
          heading3: "Nagłówek 3",
          horizontalRule: "Linia pozioma",
          italic: "Kursywa",
          link: "Link",
          linkPrompt: "Podaj URL",
          orderedList: "Lista numerowana",
          strike: "Przekreślenie",
        },
      },
    },
  },
  formErrors: {
    required: "Wpisz wartość",
    invalid: "Ta wartość jest nieprawidłowa",
    minLength: "Użyj co najmniej {{min}} znaków",
    maxLength: "Użyj najwyżej {{max}} znaków",
    minNumber: "Wpisz {{min}} lub więcej",
    maxNumber: "Wpisz {{max}} lub mniej",
    minItems: "Dodaj co najmniej {{min}}",
    email: "Wpisz poprawny adres e-mail",
    url: "Wpisz pełny link, np. https://example.com",
    choose: "Wybierz jedną z opcji",
  },
  localstorage: {
    noCallback: "Brak callbacka dla operacji localStorage",
  },
  apiUtils: {
    errors: {
      uploadRejected:
        "Przesyłane pliki są za duże. Usuń lub zmniejsz pliki i spróbuj ponownie.",
      netFreeBlocked:
        "NetFree zablokował to żądanie. Skontaktuj się z administratorem sieci.",
      networkPortalBlocked:
        "Twoja sieć lub strona logowania Wi-Fi przechwyciła to żądanie. Zaloguj się do sieci lub zmień połączenie i spróbuj ponownie.",
      http_error: "Błąd HTTP",
      validation_error: "Błąd walidacji",
      internal_error: "Błąd wewnętrzny",
      auth_required: "Wymagana autoryzacja",
      missingUrlParam: 'Brakuje parametru URL "{{param}}" dla {{path}}',
      httpStatus: "Żądanie do {{url}} zakończone statusem {{status}}",
      responseValidation: "Odpowiedź serwera nie przeszła walidacji: {{error}}",
      malformedResponse: "Błędna odpowiedź z {{url}}",
      recordTimeout:
        "Wczytywanie tego wpisu trwa zbyt długo. Spróbuj ponownie.",
      requestFailed: "Żądanie do {{path}} nie powiodło się: {{error}}",
      endpointFailed: "{{reason}} — {{path}}: {{error}}",
    },
  },
  mutationForm: {
    post: {
      errors: {
        mutation_failed: {
          title: "Mutacja nie powiodła się",
        },
        validation_error: {
          title: "Błąd walidacji",
          detail: "Walidacja formularza nie powiodła się: {{errors}}",
        },
      },
    },
  },
  queryForm: {
    errors: {
      network_failure: "Błąd sieci w formularzu {{formId}}: {{error}}",
      validation_failed: "Walidacja nie powiodła się",
      validationFailedDetail:
        "Walidacja w formularzu {{formId}} nie powiodła się: {{error}}",
    },
  },
  store: {
    errors: {
      validation_failed: "Walidacja nie powiodła się",
      request_failed: "Żądanie nie powiodło się",
      mutation_failed: "Mutacja nie powiodła się",
      unexpected_failure: "Nieoczekiwany błąd",
      refetch_failed: "Ponowne pobieranie nie powiodło się",
    },
    status: {
      loading_data: "Ładowanie danych...",
      cached_data: "Używanie danych z pamięci podręcznej",
      success: "Sukces",
      mutation_pending: "Mutacja w toku...",
      mutation_success: "Mutacja zakończona sukcesem",
    },
  },
};
