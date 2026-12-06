import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Kredyty",
  tags: {
    credits: "kredyty",
    balance: "saldo",
  },
  purchase: {
    post: {
      title: "Kup kredyty",
      description: "Utwórz sesję płatności Stripe dla zakupu pakietu kredytów",
      container: {
        title: "Kup kredyty",
        description: "Kup pakiety kredytów do korzystania z funkcji AI",
      },
      quantity: {
        label: "Ilość",
        description: "Liczba pakietów kredytów do zakupu (1-10)",
        placeholder: "Wprowadź ilość (1-10)",
      },
      provider: {
        label: "Wybierz metodę płatności",
        description: "Wybierz sposób płatności za pakiet kredytów",
        placeholder: "Wybierz dostawcę płatności",
      },
      checkoutUrl: {
        content: "URL płatności",
      },
      sessionId: {
        content: "ID sesji",
      },
      totalAmount: {
        content: "Kwota całkowita (centy)",
      },
      totalCredits: {
        content: "Całkowita liczba kredytów",
      },
      success: {
        title: "Płatność utworzona",
        description: "Sesja płatności Stripe została pomyślnie utworzona",
      },
      errors: {
        validation: {
          title: "Błąd walidacji",
          description: "Nieprawidłowa ilość zakupu",
        },
        network: {
          title: "Błąd sieci",
          description: "Błąd połączenia sieciowego",
        },
        unauthorized: {
          title: "Brak autoryzacji",
          description: "Musisz być zalogowany, aby kupić kredyty",
        },
        forbidden: {
          title: "Zabronione",
          description: "Nie masz uprawnień do zakupu kredytów",
        },
        notFound: {
          title: "Nie znaleziono",
          description: "Zasób nie został znaleziony",
        },
        server: {
          title: "Błąd serwera",
          description: "Nie udało się utworzyć sesji płatności",
        },
        unknown: {
          title: "Nieznany błąd",
          description: "Wystąpił nieoczekiwany błąd",
        },
        unsavedChanges: {
          title: "Niezapisane zmiany",
          description: "Masz niezapisane zmiany",
        },
        conflict: {
          title: "Konflikt",
          description: "Wystąpił konflikt zasobów",
        },
        noActiveSubscription: {
          title: "Wymagana aktywna subskrypcja",
          description:
            "Musisz mieć aktywną subskrypcję, aby kupić pakiety kredytów",
        },
      },
    },
  },
  repository: {
    bonusCreditsAdded: "Dodano {{amount}} kredytów bonusowych",
    tts: "Tekst na mowę",
    stt: "Mowa na tekst",
    search: "Wyszukiwanie",
    sttHotkey: "Mowa na tekst (Skrót klawiszowy)",
  },
  enums: {
    freeStatus: {
      active: "Darmowe kredyty aktywne",
      verifyEmail: "Potwierdź e-mail, aby odblokować kredyty konta",
      subnetLimit: "Wspólne darmowe kredyty",
    },
    creditType: {
      userSubscription: "Kredyty subskrypcji użytkownika",
      leadFree: "Darmowe kredyty leada",
    },
    creditFeature: {
      textToSpeech: "Tekst na mowę",
      speechToText: "Mowa na tekst",
      memoryWrite: "Zapis w pamięci",
      memoryEdit: "Edycja pamięci",
      memorySearch: "Wyszukiwanie w pamięci",
      memoryEmbedding: "Osadzanie pamięci",
    },
    transactionType: {
      purchase: "Zakup",
      subscription: "Subskrypcja",
      usage: "Użycie",
      expiry: "Wygaśnięcie",
      freeTier: "Darmowy",
      monthlyReset: "Miesięczne odnowienie",
      freeGrant: "Darmowe przyznanie",
      freeReset: "Darmowe odnowienie",
      refund: "Zwrot",
      transfer: "Transfer",
      otherDevices: "Zużyte na innym urządzeniu",
      referralEarning: "Zarobki z polecenia",
      referralPayout: "Wypłata z polecenia",
    },
    grantReason: {
      giftCreator: "Prezent / współpraca z twórcą",
      tester: "Kredyty testerskie",
      compensation: "Rekompensata / zwrot",
      goodwill: "Gest dobrej woli",
      feedback: "Nagroda za opinię",
    },
    grantSurface: {
      web: "Aplikacja web",
      cli: "CLI",
      mcp: "MCP",
      remote: "Zdalna instancja",
      aiTool: "Narzędzie AI",
      cron: "Zadanie cykliczne",
      other: "Inne",
    },
    fundingType: {
      freeAllowance: "Darmowy limit miesięczny",
      freeBonus: "Bonus za konto / newsletter",
      referral: "Kredyty polecające",
      purchased: "Kupiony pakiet",
      subscription: "Kredyty z subskrypcji",
      adminGrant: "Przyznane przez admina",
      freeUnknown: "Darmowe, poziom nieznany",
      packUnknown: "Pakiet, źródło nieznane",
    },
    packType: {
      subscription: "Subskrypcja",
      permanent: "Stałe",
      bonus: "Bonus",
      earned: "Zarobione",
    },
  },
  historyLabels: {
    signupCarryover: "Zużyte jako gość przed rejestracją",
    sharedLimit: "Powiązane urządzenia mają wspólny limit miesięczny",
    monthly: "Miesięczne darmowe kredyty",
    monthlyGuest: "Miesięczne darmowe kredyty (bez konta)",
    monthlyAccount: "Miesięczne darmowe kredyty (darmowe konto)",
    monthlyAccountNewsletter:
      "Miesięczne darmowe kredyty (konto z newsletterem)",
    freeGuest: "Darmowe kredyty (bez konta)",
    accountUpgrade: "Bonus za darmowe konto",
    newsletterBonus: "Bonus za newsletter",
    otherDevices: "Zużyte na innym urządzeniu",
    linkedAccount: "Zużyte przez powiązane konto",
  },
  expire: {
    post: {
      title: "Wygaszanie kredytów",
      titleShort: "Wygaś kredyty",
      description:
        "Usuwa kredyty z subskrypcji po dacie ważności. Działa codziennie automatycznie; ręczne uruchomienie wygasza tylko należne pakiety.",
      tag: "wygaśnięcie",
      container: {
        title: "Wygaś kredyty",
        description:
          "Wygasają tylko pakiety subskrypcji po dacie ważności. Kupione pakiety i bonusy zostają.",
      },
      response: {
        expiredCount: "Wygasłe pakiety",
      },
      success: {
        title: "Kredyty wygasły",
        description: "Stare kredyty subskrypcyjne wygasły pomyślnie",
      },
      errors: {
        unauthorized: {
          title: "Nieautoryzowany",
          description: "Wymagane uwierzytelnienie",
        },
        forbidden: {
          title: "Zabronione",
          description: "Odmowa dostępu",
        },
        server: {
          title: "Błąd serwera",
          description: "Nie udało się wygasić kredytów",
        },
        unknown: {
          title: "Nieznany błąd",
          description: "Wystąpił nieoczekiwany błąd",
        },
        validation: {
          title: "Błąd walidacji",
          description: "Nieprawidłowe parametry żądania",
        },
      },
    },
    task: {
      description: "Codziennie wygasza stare kredyty z subskrypcji.",
      error: "Nie udało się wygasić kredytów",
    },
  },
  cleanup: {
    task: {
      description: "Czyści osierocone portfele leadów tygodniowo",
      error: "Nie udało się wyczyścić osieroconych portfeli",
    },
  },
  errors: {
    purchasedModel:
      "Ten model wymaga kupionych kredytów. Doładuj konto na {{path}} lub wybierz darmowy model.",
    clusterLimit:
      "Wspólna pula darmowych kredytów jest wyczerpana. Użyj kupionych kredytów lub poczekaj na odnowienie puli.",
    getBalanceFailed: "Nie udało się pobrać salda kredytów",
    getLeadBalanceFailed: "Nie udało się pobrać salda kredytów leada",
    getOrCreateLeadFailed: "Nie udało się pobrać lub utworzyć leada",
    addCreditsFailed: "Nie udało się dodać kredytów",
    deductCreditsFailed: "Nie udało się odjąć kredytów",
    insufficientCredits:
      "Niewystarczające kredyty. Potrzebujesz {{cost}} kredytów, aby użyć tej funkcji.",
    deductionFailed: "Nie udało się odjąć {{cost}} kredytów. Spróbuj ponownie.",
    getTransactionsFailed: "Nie udało się pobrać transakcji kredytowych",
    invalidIdentifier: "Nieprawidłowy identyfikator użytkownika lub leada",
    userNotFound: "Nie znaleziono użytkownika",
    noLeadFound: "Nie znaleziono leada dla użytkownika",
    getCreditIdentifierFailed: "Nie udało się pobrać identyfikatora kredytu",
    noCreditSource: "Brak dostępnego źródła kredytów",
    stripeCustomerFailed: "Nie udało się utworzyć klienta Stripe",
    checkoutFailed: "Nie udało się utworzyć sesji płatności",
    mergeFailed: "Nie udało się połączyć kredytów leada",
    mergeLeadWalletsFailed:
      "Nie udało się połączyć portfeli leadów z kontem użytkownika",
    cleanupOrphanedFailed:
      "Nie udało się wyczyścić osieroconych portfeli leadów",
    monthlyResetFailed: "Nie udało się odnowić miesięcznych kredytów",
    noLeadsToMerge: "Brak leadów do połączenia",
    oldestLeadNotFound: "Nie znaleziono najstarszego leada w klastrze",
    transactionFailed: "Nie udało się utworzyć rekordu transakcji",
    not_implemented_on_native:
      "{{method}} nie jest zaimplementowana na platformie natywnej. Użyj wersji webowej dla tej operacji.",
    expireCreditsFailed: "Nie udało się wygasić kredytów",
    invalidAmount: "Kwota kredytu musi być liczbą dodatnią",
    walletNotFound: "Nie znaleziono portfela",
    walletCreationFailed: "Nie udało się utworzyć portfela",
    addEarnedCreditsFailed: "Nie udało się dodać zarobionych kredytów",
    getEarnedBalanceFailed: "Nie udało się pobrać salda zarobionych kredytów",
    insufficientEarnedCredits:
      "Niewystarczające zarobione kredyty dla tej operacji",
    deductEarnedCreditsFailed: "Nie udało się odjąć zarobionych kredytów",
    getReferralTransactionsFailed: "Nie udało się pobrać transakcji poleceń",
  },
  get: {
    title: "Pobierz saldo kredytów",
    titleShort: "Saldo",
    description: "Pobierz aktualne saldo kredytów z podziałem",
    response: {
      title: "Saldo kredytów",
      description: "Twoje aktualne saldo kredytów i podział",
    },
    balance: {
      subscribe: "Zobacz plany",
      freePlanHint:
        "{{count}} darmowych kredytów miesięcznie, z newsletterem {{max}}. Plany od {{planPrice}} za {{subCredits}} kredytów miesięcznie.",
      lowBalance: {
        title: "Zostało {{count}} kredytów",
        emptyTitle: "Skończyły Ci się kredyty",
        hint: "Doładuj poniżej: {{packCredits}} kredytów za {{packPrice}}, nigdy nie wygasają.",
        hintPlans:
          "Wybierz plan poniżej. Kredyty wpadają od razu po płatności.",
        offersHint:
          "Doładuj i za chwilę piszesz dalej. Kredyty z pakietu nigdy nie wygasają.",
        offersHintPlans: "Wybierz plan i za chwilę piszesz dalej.",
      },
      packNudge: {
        title: "Niskie saldo: zostało {{count}} kredytów",
        description:
          "Dokup jednorazowy pakiet {{packCredits}} stałych kredytów za {{packPrice}}. Nigdy nie wygasają, bez automatycznego zakupu.",
        buyTabDescription:
          "Dokup jednorazowy pakiet poniżej: {{packCredits}} stałych kredytów za {{packPrice}}. Nigdy nie wygasają, bez automatycznego zakupu.",
      },
      freePlan: "Korzystasz z planu darmowego",
      guestPlan: "Saldo gościa",
      signUp: "Załóż darmowe konto",
      loadFailed: "Saldo się nie wczytało.",
      retry: "Ponów",
      title: "Twoje kredyty",
      adminTitle: "Limit wydatków",
      description: "Jedno saldo na wszystkie modele ({{modelCount}}).",
      adminDescription:
        "Kredyty działają jako limit wydatków. Kontrolujesz, ile AI mogą zużyć wszyscy użytkownicy.",
      credit: "{{count}} kredyt",
      credits: "{{count}} kredytów",
      expiring: {
        title: "Wygasające kredyty",
        description: "Kredyty z planu, odnawiane co okres rozliczeniowy",
        adminDescription: "Kredyty z limitem czasowym (cykl subskrypcji)",
      },
      permanent: {
        title: "Stałe kredyty",
        description: "Nie wygasają. Należą do Ciebie",
        adminDescription: "Stałe kredyty, nie wygasają",
      },
      free: {
        title: "Darmowe kredyty",
        description: "{{count}} za darmo co miesiąc, z newsletterem {{max}}",
        descriptionGuest:
          "{{guest}} za darmo co miesiąc. Z kontem {{signedIn}}, z kontem i newsletterem {{max}}.",
        adminDescription:
          "Darmowy limit na pulę/miesiąc (wspólny dla urządzeń): {{guest}} gość, {{signedIn}} zalogowany, {{max}} zalogowany z newsletterem",
      },
      earned: {
        title: "Zarobione kredyty",
        description: "Zarobione z poleceń. Kliknij, aby zaprosić znajomych",
      },
      spending: {
        title: "Twoje zarobione kredyty",
        adminDescription:
          "Twoje osobiste zarobki z poleceń (nie dla całej instancji)",
      },
    },
    total: {
      content: "Łączne kredyty",
    },
    expiring: {
      content: "Wygasające kredyty (Subskrypcja)",
    },
    permanent: {
      content: "Stałe kredyty (Pakiety)",
    },
    free: {
      content: "Darmowe kredyty",
    },
    earned: {
      content: "Zarobione kredyty (Polecenia)",
    },
    expiresAt: {
      content: "Wygasa",
    },
    capacity: {
      content: "Całkowita pojemność",
    },
    freeStatus: {
      content: "Status darmowych kredytów",
      subnetLimit:
        "Dzielisz pulę darmowych kredytów z powiązanymi kontami lub wizytami. Kupione kredyty zostają na Twoim koncie.",
    },
    success: {
      title: "Saldo pobrane",
      description: "Saldo kredytów pobrane pomyślnie",
    },
    errors: {
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe parametry żądania",
      },
      network: {
        title: "Błąd sieci",
        description: "Połączenie sieciowe nie powiodło się",
      },
      unauthorized: {
        title: "Nieautoryzowany",
        description: "Musisz być zalogowany, aby zobaczyć swoje saldo kredytów",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do tego zasobu",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Zasób nie znaleziony",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się pobrać salda kredytów",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Wystąpił nieoczekiwany błąd",
      },
      noActiveSubscription: {
        title: "Wymagane aktywne subskrypcja",
        description:
          "Musisz mieć aktywną subskrypcję, aby kupić pakiety kredytów",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Masz niezapisane zmiany",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt zasobów",
      },
      no_active_subscription: {
        title: "Wymagane aktywne subskrypcja",
        description:
          "Musisz mieć aktywną subskrypcję, aby kupić pakiety kredytów",
      },
    },
  },
  history: {
    get: {
      packId: "Pakiet kredytów",
      showFilters: "Pokaż filtry",
      hideFilters: "Ukryj filtry",
      guestGrantsHidden: "Darmowe przydziały gości ukryte",
      recent: "Ostatnia aktywność",
      payment: "Płatność",
      recentTitle: "Ostatnie ruchy kredytów",
      guestDevice: "Urządzenie gościa",
      kindAccount: "Konto",
      kindLead: "Lead bez konta",
      openPayment: "Otwórz płatność",
      grantedBy: "Przyznane przez {{actor}} przez {{surface}}",
      grantedByRemote:
        "Przyznane przez {{actor}} przez {{surface}} z {{instance}}",
      grantedByUnknown: "nieznane konto",
      currentBalance: "Obecne saldo",
      currentBalanceHint: "{{paid}} z pakietów · {{free}} darmowych",
      showingRange: "Pozycje od {{from}} do {{to}} z {{total}}",
      from: "Od",
      to: "Do",
      totals: "Sumy",
      allTypes: "Wszystkie rodzaje",
      filteredBy: "Filtry",
      clearFilters: "Wyczyść wszystko",
      removeFilter: "Usuń filtr",
      spent: "Kredyty odjęte",
      granted: "Kredyty dodane",
      entries: "Wpisy",
      periodHint: "W wybranym okresie",
      emptyFiltered: "Brak wpisów dla tych filtrów.",
      typeFilter: {
        label: "Rodzaj",
      },
      target: {
        label: "Klient",
        description: "E-mail konta, ID użytkownika lub ID leada",
        placeholder: "klient@example.com albo ID",
      },
      resolvedTarget: "Historia konta",
      detail: "Model lub funkcja",
      targetNotFound: "Żadne konto ani lead nie pasuje do {{target}}.",
      lookupTitle: "Historia klienta",
      lookupHint:
        "Wyszukaj konto lub leada po e-mailu, ID użytkownika albo ID leada, aby zobaczyć każdy ruch kredytów.",
      openLedger: "Otwórz historię",
      changeTarget: "Szukaj innego",
      colDate: "Data",
      colType: "Rodzaj",
      colDetail: "Model lub funkcja",
      colAmount: "Kwota",
      colBalance: "Saldo po",
      showing: "Historia: {{who}}",
      bonusGrant: "Przyznanie kredytów bonusowych",
      relatedRecords: "Powiązane dane",
      account: "Konto klienta",
      lead: "Lead",
      openAccount: "Otwórz konto klienta",
      openLead: "Otwórz lead",
      openPayouts: "Zobacz wypłaty partnera",
      loading: "Wczytywanie historii kredytów…",
      delta: "{{amount}} kred.",
      entryBalance: "Saldo po operacji: {{count}} kred.",
      emptyHint: "Każdy kredyt na plus i na minus trafi tutaj.",
      title: "Pobierz historię kredytów",
      titleShort: "Historia",
      description: "Pobierz stronicowaną historię transakcji kredytowych",
      container: {
        title: "Historia kredytów",
        description: "Zobacz swoją historię transakcji kredytowych",
      },
      emptyState: "Brak transakcji",
      balance: "Saldo po: {{count}}",
      limit: {
        label: "Limit",
        description: "Maksymalna liczba transakcji do zwrócenia (1-100)",
      },
      offset: {
        label: "Przesunięcie",
        description: "Liczba transakcji do pominięcia dla stronicowania",
      },
      targetUserId: {
        label: "ID docelowego użytkownika",
      },
      targetLeadId: {
        label: "ID docelowego leada",
      },
      id: "ID transakcji",
      amount: "Kwota",
      type: "Typ",
      modelId: "Model",
      messageId: "ID wiadomości",
      createdAt: "Data",
      transactions: {
        title: "Transakcje",
        description: "Lista transakcji kredytowych",
      },
      paginationInfo: {
        total: "Łączne transakcje",
        totalPages: "Łączne strony",
      },
      totalCount: {
        content: "Łączna liczba",
      },
      transaction: {
        id: {
          content: "ID transakcji",
        },
        amount: {
          content: "Kwota",
        },
        balanceAfter: {
          content: "Saldo po",
        },
        type: {
          content: "Typ",
        },
        modelId: {
          content: "Model",
        },
        messageId: {
          content: "ID wiadomości",
        },
        createdAt: {
          content: "Data",
        },
      },
      success: {
        title: "Historia pobrana",
        description: "Historia kredytów pobrana pomyślnie",
      },
      errors: {
        validation: {
          title: "Błąd walidacji",
          description: "Nieprawidłowe parametry żądania",
        },
        network: {
          title: "Błąd sieci",
          description: "Połączenie sieciowe nie powiodło się",
        },
        unauthorized: {
          title: "Nieautoryzowany",
          description:
            "Musisz być zalogowany, aby zobaczyć swoją historię kredytów",
        },
        forbidden: {
          title: "Zabronione",
          description: "Nie masz uprawnień do tego zasobu",
        },
        notFound: {
          title: "Nie znaleziono",
          description: "Zasób nie znaleziony",
        },
        server: {
          title: "Błąd serwera",
          description: "Nie udało się pobrać historii kredytów",
        },
        unknown: {
          title: "Nieznany błąd",
          description: "Wystąpił nieoczekiwany błąd",
        },
        unsavedChanges: {
          title: "Niezapisane zmiany",
          description: "Masz niezapisane zmiany",
        },
        conflict: {
          title: "Konflikt",
          description: "Wystąpił konflikt zasobów",
        },
      },
    },
  },
  adminAdd: {
    recipient: {
      details: "Dane odbiorcy",
      lookup: "E-mail lub ID konta",
      lookupDescription: "Wpisz pełny adres e-mail lub ID użytkownika.",
      renewsOn: "Odnowienie {{date}}",
      endsOn: "Kończy się {{date}}",
      packBalance: "Kredyty z pakietów",
      freeBalance: "Darmowe kredyty",
      balanceSplit:
        "{{total}} razem · {{paid}} z pakietów · {{free}} darmowych",
      stepHint: "Krok 1: sprawdź odbiorcę. Krok 2: wybierz kwotę.",
      verified: "Odbiorca zweryfikowany",
      kind: "Typ odbiorcy",
      kindAccount: "Konto · połączone urządzenia: {{count}}",
      subscription: "Subskrypcja",
      noSubscription: "Brak subskrypcji",
      linkedDevices: "Połączone urządzenia",
      recentGrants: "Ostatnie bonusy",
      noGrants: "Brak bonusów",
      grantLine: "{{count}} kredytów, {{date}}",
      nextStep: "Dalej: przyznaj kredyty temu kontu",
      grant: "Przyznaj kredyty",
      openLedger: "Otwórz historię",
      name: "Imię",
      balance: "Obecne saldo",
      joinedAt: "Dołączył",
      noName: "Brak imienia",
      credits: "{{count}} kredytów",
      balanceLine: "Saldo {{count}} kredytów",
      joinedLine: "Dołączył {{date}}",
      title: "Sprawdź odbiorcę",
      description: "Sprawdź, czy konto może otrzymać kredyty bonusowe.",
      accountId: "Identyfikator konta",
      email: "Adres e-mail odbiorcy",
      noLinkedDevice: "Z tym kontem nie powiązano żadnego urządzenia.",
      loadFailed: "Nie udało się sprawdzić odbiorcy.",
      loading: "Sprawdzanie odbiorcy…",
      retry: "Spróbuj ponownie",
      openAccount: "Otwórz konto klienta",
      change: "Wybierz innego odbiorcę",
      verify: "Sprawdź",
    },
    post: {
      stepTwo: "Krok 2 z 2: kwota",
      testerPreset: "Użyj {{amount}} kredytów",
      preview: "Saldo {{before}} → {{after}} (+{{amount}})",
      title: "Dodaj kredyty",
      titleShort: "Dodaj kredyty",
      description: "Dodaj pakiety kredytów do konta użytkownika (tylko admin)",
      tag: "admin",
      container: {
        title: "Przyznaj kredyty bonusowe",
        description:
          "Wybierz odbiorcę i podaj dokładną liczbę kredytów do dopisania do portfela.",
        selfTitle: "Przyznaj kredyty swojemu kontu",
        selfDescription: "Dopisz kredyty bonusowe do własnego konta",
      },
      targetUserId: {
        label: "Odbiorca",
        description: "Wybierz klienta z listy kont.",
      },
      amount: {
        label: "Kwota w kredytach",
        description: "Wpisz co najmniej 1 kredyt. Użyj liczby całkowitej.",
        placeholder: "np. 25",
      },
      reason: {
        label: "Powód",
        description:
          "Dlaczego przyznajesz te kredyty. Raporty oddzielają dzięki temu zwroty i rekompensaty od prezentów.",
      },
      packType: {
        label: "Typ pakietu",
        description: "Rodzaj pakietu kredytów",
      },
      response: {
        message: {
          content: "Wynik",
        },
      },
      backButton: {
        label: "Wstecz",
      },
      submitButton: {
        label: "Przyznaj kredyty bonusowe",
        loadingText: "Przyznawanie kredytów…",
      },
      success: {
        title: "Kredyty dodane",
        description: "Kredyty zostały dodane do konta użytkownika",
      },
      errors: {
        validation: {
          title: "Błąd walidacji",
          description: "Nieprawidłowe parametry żądania",
        },
        network: {
          title: "Błąd sieci",
          description: "Połączenie sieciowe nie powiodło się",
        },
        unauthorized: {
          title: "Brak autoryzacji",
          description: "Wymagane uwierzytelnienie",
        },
        forbidden: {
          title: "Zabronione",
          description: "Wymagany dostęp administratora",
        },
        notFound: {
          title: "Nie znaleziono",
          description: "Nie znaleziono użytkownika",
        },
        server: {
          title: "Błąd serwera",
          description: "Nie udało się dodać kredytów",
        },
        unknown: {
          title: "Nieznany błąd",
          description: "Wystąpił nieoczekiwany błąd",
        },
        unsavedChanges: {
          title: "Niezapisane zmiany",
          description: "Masz niezapisane zmiany",
        },
        conflict: {
          title: "Konflikt",
          description: "Wystąpił konflikt zasobów",
        },
      },
    },
  },
  email: {
    creditPack: {
      user: {
        subject: "Twój pakiet kredytów w {{appName}} jest gotowy",
        title: "Kredyty zostały dodane do Twojego konta",
        previewText: "{{credits}} kredytów zostało dodanych do Twojego konta",
        greeting: "Cześć {{privateName}},",
        body: "Zakup pakietu kredytów zakończył się sukcesem. {{credits}} stałych kredytów zostało dodanych do Twojego konta i jest gotowych do użycia.",
        cta: "Zacznij używać kredytów",
        signoff: "Dziękujemy za zakup!\n\nZespół {{appName}}",
      },
      admin: {
        labelUser: "Użytkownik",
        labelCredits: "Kredyty",
        offer: "{{credits}} kredytów",
      },
    },
  },
};
