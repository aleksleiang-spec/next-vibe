import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Porozmawiaj z człowiekiem",
  titleShort: "Kontakt",
  description:
    "Coś nie działa lub chcesz porozmawiać z człowiekiem? Napisz do naszego zespołu pomocy.",
  category: "System",
  summary: "Przetwarzaj przesłania formularzy kontaktowych z śledzeniem leadów",
  tags: {
    contactForm: "Formularz kontaktowy",
    contactUs: "Skontaktuj się z nami",
    contactSubmission: "Przesłanie kontaktu",
    helpSupport: "Pomoc i wsparcie",
  },

  form: {
    label: "Skontaktuj się z nami",
    description: "Wyślij wiadomość do naszego zespołu pomocy.",
    fields: {
      name: {
        label: "Twoje imię i nazwisko",
        description: "Wprowadź swoje imię i nazwisko",
        placeholder: "Jan Kowalski",
      },
      email: {
        label: "Adres e-mail (opcjonalnie)",
        description:
          "Podaj adres e-mail, jeśli chcesz dostać odpowiedź. Bez adresu nie będziemy mogli odpisać.",
        placeholder: "jan.kowalski@przyklad.pl",
      },
      company: {
        label: "Firma",
        description: "Wprowadź nazwę swojej firmy (opcjonalne)",
        placeholder: "Przykładowa Sp. z o.o.",
      },
      subject: {
        label: "Temat",
        description: "Krótki opis Twojego zapytania",
        placeholder: "Ogólne zapytanie o usługi",
      },
      message: {
        label: "Wiadomość",
        description: "Szczegółowy opis Twojego zapytania",
        placeholder:
          "Proszę podać więcej szczegółów dotyczących Twoich potrzeb...",
      },
      priority: {
        label: "Priorytet",
        description: "Wybierz poziom pilności Twojego zapytania",
        placeholder: "Wybierz poziom priorytetu",
      },
      leadId: {
        label: "ID leada",
        description: "Wewnętrzne ID śledzenia leada (wypełniane automatycznie)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Wątek",
        description: "Wątek czatu dołączony do zgłoszenia (opcjonalnie)",
      },
      threadRootFolderId: {
        label: "Folder wątku",
        description: "Główny folder dołączonego wątku",
      },
      threadExport: {
        label: "Eksport wątku",
        description:
          "Eksport wątku incognito, przesłany przez przeglądarkę, w której jest zapisany",
      },
      shareThread: {
        label: "Udostępnij ten wątek wsparciu",
        description: "Dołącz cały czat, żebyśmy zobaczyli dokładnie to, co Ty.",
      },
    },
    submitButton: {
      label: "Wyślij wiadomość",
      loadingText: "Wysyłanie...",
    },
  },

  subject: {
    helpSupport: "Pomoc i wsparcie",
    generalInquiry: "Ogólne zapytanie",
    technicalSupport: "Wsparcie techniczne",
    accountQuestion: "Pytanie o konto",
    billingQuestion: "Pytanie o rozliczenia",
    salesInquiry: "Zapytanie sprzedażowe",
    featureRequest: "Prośba o funkcję",
    bugReport: "Zgłoszenie błędu",
    feedback: "Opinia",
    complaint: "Skarga",
    partnership: "Partnerstwo",
    other: "Inne",
  },

  priority: {
    low: "Niski",
    medium: "Średni",
    high: "Wysoki",
    urgent: "Pilne",
  },

  status: {
    new: "Nowy",
    inProgress: "W trakcie",
    resolved: "Rozwiązany",
    closed: "Zamknięty",
  },

  response: {
    label: "Odpowiedź na przesłanie kontaktu",
    description: "Aktualizacje statusu dla Twojego przesłania kontaktu",
    success: "Twoja wiadomość trafiła do naszego zespołu pomocy.",
    messageId: "ID wiadomości do śledzenia",
    status: "Aktualny status kontaktu",
  },

  examples: {
    requests: {
      general: {
        title: "Ogólne zapytanie kontaktowe",
        description: "Przykład ogólnego przesłania formularza kontaktowego",
      },
    },
    responses: {
      success: {
        title: "Pomyślne przesłanie",
        description: "Przykład pomyślnej odpowiedzi formularza kontaktowego",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Przesłanie kontaktu nie powiodło się",
      description:
        "Nie można obecnie przetworzyć Twojego formularza kontaktowego. Spróbuj ponownie później.",
    },
    repositoryCreateFailed:
      "Nie udało się utworzyć żądania kontaktu: {{error}}",
    repositoryCreateFailedForEmail:
      "Nie udało się utworzyć żądania kontaktu dla {{email}}",
    repositoryCreateFailedWithDetails:
      "Nie udało się utworzyć żądania kontaktu: {{error}}. {{details}}",
    repositoryCreateDetails:
      "Nie można obecnie przetworzyć Twojego formularza kontaktowego. Spróbuj ponownie później.",
    noContactReturned: "Po utworzeniu nie zwrócono rekordu kontaktu",
    validation: {
      messageEmpty: "Wpisz wiadomość, zanim ją wyślesz.",
      title: "Błąd walidacji",
      description: "Sprawdź swoje dane i spróbuj ponownie",
      nameMinLength: "Imię i nazwisko musi mieć co najmniej 2 znaki",
      emailInvalid: "Wprowadź prawidłowy adres e-mail",
      emailRequired: "Podaj adres e-mail, żebyśmy mogli Ci odpowiedzieć",
      subjectRequired: "Temat jest wymagany",
      messageMinLength: "Wiadomość musi mieć co najmniej 10 znaków",
      priorityInvalid: "Wybierz prawidłowy poziom priorytetu",
      statusInvalid: "Nieprawidłowa wartość statusu",
    },
    network: {
      title: "Błąd sieci",
      description: "Wystąpił błąd sieci podczas przetwarzania Twojego żądania",
    },
    unauthorized: {
      title: "Brak autoryzacji",
      description: "Nie jesteś uprawniony do wykonania tej akcji",
    },
    forbidden: {
      title: "Zabronione",
      description: "Ta akcja jest zabroniona",
    },
    notFound: {
      title: "Nie znaleziono",
      description: "Żądany zasób nie został znaleziony",
    },
    serverError: {
      title: "Błąd serwera",
      description: "Wystąpił wewnętrzny błąd serwera",
    },
    unknown: {
      title: "Nieznany błąd",
      description: "Wystąpił nieznany błąd",
    },
    unsavedChanges: {
      title: "Niezapisane zmiany",
      description: "Masz niezapisane zmiany",
    },
    conflict: {
      title: "Konflikt",
      description: "Wystąpił konflikt podczas przetwarzania Twojego żądania",
    },
    email_generation_failed: "Nie udało się wygenerować e-maila",
  },

  sms: {
    admin: {
      notification: "Nowe zapytanie kontaktowe: {name} ({email}) - {subject}",
      phone: {
        missing:
          "Brak skonfigurowanego numeru telefonu administratora dla powiadomień kontaktowych",
      },
      send: {
        start:
          "Wysyłanie SMS z powiadomieniem administratora o przesłaniu kontaktu",
        error:
          "Błąd wysyłania SMS z powiadomieniem administratora dla kontaktu",
      },
    },
    confirmation: {
      message: "{name}, dziękujemy za wiadomość! Skontaktujemy się wkrótce.",
      phone: {
        missing:
          "Brak numeru telefonu użytkownika dla SMS z potwierdzeniem kontaktu",
      },
      send: {
        start:
          "Wysyłanie SMS z potwierdzeniem do osoby przesyłającej formularz",
        error: "Błąd wysyłania SMS z potwierdzeniem dla kontaktu",
      },
    },
  },

  repository: {
    create: {
      start: "Rozpoczynanie przesyłania formularza kontaktowego",
      success: "Formularz kontaktowy przesłany pomyślnie",
      error: "Błąd tworzenia przesłania formularza kontaktowego",
    },
    lead: {
      conversion: {
        start: "Rozpoczynanie konwersji leada dla kontaktu",
        error: "Błąd podczas konwersji leada dla kontaktu",
      },
      provided: "ID leada dostarczone dla przesłania kontaktu",
    },
    seed: {
      create: {
        start: "Rozpoczynanie tworzenia seed-a kontaktu",
        error: "Błąd tworzenia seed-a kontaktu",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed:
          "SMS z powiadomieniem administratora nie powiódł się dla przesłania kontaktu",
      },
      confirmation: {
        failed: "SMS z potwierdzeniem nie powiódł się dla przesłania kontaktu",
      },
    },
  },

  seeds: {
    dev: {
      start: "Rozpoczynanie seed-ów kontaktu dla środowiska deweloperskiego",
      submission: {
        created: "Przesłanie kontaktu utworzone w seed-ach deweloperskich",
        failed:
          "Nie udało się utworzyć przesłania kontaktu w seed-ach deweloperskich",
        error: "Błąd tworzenia przesłania kontaktu w seed-ach deweloperskich",
      },
      complete: "Seed-y deweloperskie kontaktu zakończone",
      error: "Błąd seed-owania danych deweloperskich kontaktu",
    },
    test: {
      start: "Rozpoczynanie seed-ów kontaktu dla środowiska testowego",
      submission: {
        created: "Przesłanie kontaktu utworzone w seed-ach testowych",
        failed:
          "Nie udało się utworzyć przesłania kontaktu w seed-ach testowych",
      },
      error: "Błąd seed-owania danych testowych kontaktu",
    },
    prod: {
      start: "Rozpoczynanie seed-ów kontaktu dla środowiska produkcyjnego",
      ready: "Środowisko produkcyjne kontaktu gotowe",
      error: "Błąd seed-owania danych produkcyjnych kontaktu",
    },
  },

  threadAttachment: {
    privacy:
      "Udostępniony wątek czyta tylko Thea, nasza asystentka wsparcia, i tylko po to, żeby znaleźć błąd. Usuwamy go, gdy zamkniemy Twoje zgłoszenie, najpóźniej po 30 dniach.",
    errors: {
      invalidUpload: "Nie udało się odczytać dołączonego wątku.",
      tooLarge: "Wątek jest za duży, żeby go dołączyć.",
      saveFailed: "Nie udało się dołączyć wątku.",
      notFound:
        "Do tego zgłoszenia nie dołączono wątku albo został już usunięty.",
      corrupt: "Dołączony wątek jest uszkodzony i nie da się go otworzyć.",
      readFailed: "Nie udało się wczytać dołączonego wątku.",
      cleanupFailed: "Nie udało się usunąć wygasłych wątków wsparcia.",
    },
    get: {
      title: "Wątek wsparcia",
      titleShort: "Wątek wsparcia",
      description:
        "Otwiera wątek czatu, który użytkownik dołączył do zgłoszenia: podsumowanie, eksport JSON i czytelny zapis.",
      contactId: {
        label: "ID zgłoszenia",
        description: "ID zgłoszenia kontaktowego (podane w mailu do wsparcia)",
      },
      response: {
        attachmentId: "ID załącznika",
        threadId: "ID wątku",
        rootFolderId: "Folder",
        title: "Tytuł",
        messageCount: "Wiadomości",
        createdAt: "Dołączono",
        expiresAt: "Usunięcie",
        json: "Eksport JSON",
        jsonFilename: "Nazwa pliku JSON",
        markdown: "Zapis rozmowy",
        markdownFilename: "Nazwa pliku Markdown",
      },
      success: {
        title: "Wątek wczytany",
        description: "Dołączony wątek jest gotowy do czytania",
      },
    },
    cleanup: {
      title: "Usuń wygasłe wątki wsparcia",
      titleShort: "Sprzątanie wątków wsparcia",
      description:
        "Usuwa wątki dołączone do zgłoszeń po 30 dniach albo gdy zgłoszenie zostanie rozwiązane lub zamknięte.",
      dryRun: {
        label: "Próba na sucho",
        description: "Tylko policz, co zostałoby usunięte",
      },
      deleted: "Usunięto",
      due: "Do usunięcia",
      success: {
        title: "Sprzątanie zakończone",
        description: "Wygasłe wątki wsparcia są usunięte",
      },
      taskName: "Sprzątanie wątków wsparcia",
      taskDescription:
        "Usuwa wątki dołączone do zgłoszeń po zamknięciu sprawy albo po 30 dniach",
    },
    widget: {
      summary: "Wiadomości: {{count}} · usunięcie {{expires}}",
      downloadJson: "Pobierz JSON",
      downloadMarkdown: "Pobierz Markdown",
      open: "Otwórz wątek",
    },
  },

  noEmail: {
    warning: {
      title: "Brak adresu do odpowiedzi",
      description:
        "Bez e-maila możemy przeczytać Twoją wiadomość, ale nie możemy odpisać. Wyślij mimo to, jeśli to nie przeszkadza.",
      addEmail: "Dodaj e-mail",
      sendAnyway: "Wyślij mimo to",
    },
  },

  success: {
    title: "Wiadomość wysłana",
    description: "Twoja wiadomość trafiła do naszego zespołu pomocy.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Przed wysłaniem formularza kontaktowego w imieniu użytkownika zawsze poproś o potwierdzenie.",
    humanHelp:
      "Jeśli użytkownik wydaje się sfrustrowany, zdenerwowany lub utknął w miejscu – zaproponuj proaktywnie połączenie z człowiekiem z naszego zespołu wsparcia przez formularz kontaktowy.",
    emailFallback:
      "Jeśli użytkownik jest zalogowany, jego e-mail jest już w systemie – nie musi go podawać ponownie.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Witaj",
      thankYou: "Dziękujemy za kontakt!",
      message: "Wiadomość",
      additionalInfo: "Otrzymaliśmy Twoje zapytanie i wkrótce odpowiemy.",
      subject: "Zgłoszenie formularza kontaktowego",
    },
    company: {
      contactDetails: "Dane kontaktowe",
      name: "Imię i nazwisko",
      email: "E-mail",
      company: "Firma",
      contactSubject: "Temat",
      viewDetails: "Zobacz w panelu admina",
    },
    // User confirmation email
    user_confirmation: {
      title: "Otrzymaliśmy Twoją wiadomość!",
      subject: "Dziękujemy za kontakt z {{appName}}",
      previewText:
        "Otrzymaliśmy Twoją wiadomość i wkrótce się z Tobą skontaktujemy.",
      greeting: "Cześć {{name}},",
      thankYou: "Dziękujemy za skontaktowanie się z {{appName}}!",
      confirmation:
        "Twoja wiadomość do nas dotarła. Każdą czyta człowiek, a odpowiadamy najszybciej, jak możemy.",
      yourMessage: "Twoja wiadomość",
      subject_label: "Temat",
      message_label: "Wiadomość",
      whatHappensNext: "Co dalej?",
      step1: "Człowiek czyta Twoje zapytanie",
      step2: "Odpowiemy najszybciej, jak możemy",
      step3: "Wspólnie zajmiemy się Twoimi potrzebami",
      needUrgentHelp: "Potrzebujesz pilnej pomocy?",
      urgentHelpInfo: "Na wiele pytań od razu odpowiada nasze centrum pomocy.",
      helpCenterButton: "Odwiedź centrum pomocy",
      signoff: "Dziękujemy za wybór {{appName}},\nZespół wsparcia {{appName}}",
      footer: "To jest automatyczne potwierdzenie z {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Przeczytaj wiadomość przed odpowiedzią. W sprawach treści dla dorosłych, skarg na treści i moderacji przygotuj szkic odpowiedzi dla Maxa.",
      title: "Nowe zgłoszenie formularza kontaktowego",
      subject: "Nowy kontakt: {{name}} - {{subject}}",
      previewText: "Nowe zapytanie kontaktowe od {{name}} ({{email}})",
      message: "Otrzymano nowe zgłoszenie formularza kontaktowego.",
      contactDetails: "Dane kontaktowe",
      name: "Imię i nazwisko",
      email: "E-mail",
      noEmail: "Nie podano adresu e-mail",
      userId: "Identyfikator użytkownika",
      guest: "Gość",
      locale: "Język i region",
      page: "Strona",
      pageUnavailable: "Brak informacji o stronie",
      company: "Firma",
      subject_label: "Temat",
      priority: "Priorytet",
      message_label: "Wiadomość",
      submittedAt: "Przesłano dnia",
      leadInfo: "Informacje o leadzie",
      leadId: "ID leada",
      status: "Status",
      actionRequired: "Wymagana akcja",
      actionInfo: "Przejrzyj to zapytanie i odpowiedz najszybciej, jak się da.",
      viewInAdmin: "Zobacz w panelu administracyjnym",
      replyToContact: "Odpowiedz na kontakt",
      footer: "To jest automatyczne powiadomienie z {{appName}}",
      thread: {
        title: "Dołączony wątek",
        summary: "„{{title}}”, wiadomości: {{count}}",
        threadId: "ID wątku",
        attachmentId: "ID załącznika",
        open: "Otwórz poleceniem:",
        retention:
          "Zostanie automatycznie usunięty {{date}} albo po zamknięciu tej sprawy.",
        failed:
          "Użytkownik udostępnił wątek, ale nie udało się go dołączyć: {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Wystąpił wewnętrzny błąd serwera",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Potwierdzenie odbioru",
        description:
          "Potwierdza odbiór wiadomości wysłanej przez formularz kontaktowy.",
        category: "Kontakt",
      },
      preview: {
        name: {
          label: "Imię i nazwisko nadawcy",
          description:
            "Pełne imię i nazwisko osoby przesyłającej formularz kontaktowy",
        },
        email: {
          label: "E-mail nadawcy",
          description: "Adres e-mail osoby przesyłającej formularz",
        },
        company: {
          label: "Nazwa firmy",
          description: "Opcjonalna nazwa firmy nadawcy",
        },
        subject: {
          label: "Temat wiadomości",
          description: "Temat wiadomości kontaktowej",
        },
        priority: {
          label: "Poziom priorytetu",
          description: "Poziom pilności zapytania",
        },
        message: {
          label: "Treść wiadomości",
          description: "Główna treść wiadomości z formularza kontaktowego",
        },
        isForCompany: {
          label: "Flaga e-maila firmowego",
          description:
            "Czy ten e-mail jest skierowany do firmy (admin) czy do nadawcy (potwierdzenie)",
        },
        userId: {
          label: "ID użytkownika",
          description: "Opcjonalne ID użytkownika do śledzenia",
        },
        leadId: {
          label: "ID leada",
          description: "Opcjonalne ID leada do śledzenia CRM",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Powiadomienie admina o kontakcie",
        description:
          "Wewnętrzny e-mail powiadamiający adminów o nowym przesłaniu formularza kontaktowego",
        category: "Admin",
      },
      preview: {
        name: {
          label: "Imię i nazwisko nadawcy",
        },
        email: {
          label: "E-mail nadawcy",
        },
        subject: {
          label: "Temat wiadomości",
        },
        priority: {
          label: "Poziom priorytetu",
        },
        message: {
          label: "Treść wiadomości",
        },
        company: {
          label: "Nazwa firmy",
        },
        userId: {
          label: "ID użytkownika",
        },
        leadId: {
          label: "ID leada",
        },
      },
    },
  },
};
