import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  taskHome: {
    startView: "Obszary zadań",
    all: "Wszystkie zadania",
    accountant: "Księgowość",
    ceo: "Wyniki firmy",
    support: "Sprzedaż i obsługa",
    nextTasks: "Rozpocznij zadanie",
    moreTasks: "Więcej zadań",
    noTasks: "W tym widoku nie ma dostępnych zadań.",
    selectCompany: "Wybierz firmę, aby otworzyć zadanie.",
    searchPlaceholder: "Szukaj zadania, np. zwrot",
    today: "Dzisiejsze operacje kasowe (UTC)",
    orders: "Zakończone transakcje",
    refunds: "Zwroty",
    sales: "Sprzedaż według waluty",
    todayError: "Dzisiejsze dane z kasy są niedostępne.",
    platformToday: "Dzisiejsze wyniki platformy (UTC)",
    platformScope: "Cała platforma",
    collections: "Wpływy brutto (USD)",
    signups: "Nowe rejestracje",
    firstChats: "Pierwsze rozmowy",
    metricUnavailable: "Brak danych",
    platformTodayError: "Dzisiejsze dane platformy są niedostępne.",
    recentHint: "Otwarte zadania pojawią się tutaj.",
    jobs: {
      checkTrialBalance: {
        title: "Sprawdź zestawienie obrotów i sald",
        terms: "zestawienie sald, Wn Ma, saldo konta",
      },
      closeTill: {
        title: "Zamknij kasę i policz gotówkę",
        terms: "zamknięcie zmiany, stan kasy, różnica kasowa",
      },
      exportJournal: {
        title: "Wyeksportuj dziennik księgowy",
        terms: "eksport księgowań, CSV, dokumenty dla księgowości",
      },
      findCustomer: {
        title: "Znajdź konto klienta",
        terms: "wyszukaj użytkownika, e-mail, obsługa klienta",
      },
      findInvoice: {
        title: "Znajdź fakturę klienta",
        terms: "numer faktury, lista faktur, faktura sprzedaży",
      },
      findJournal: {
        title: "Znajdź zapis księgowy dokumentu",
        terms: "dziennik, zapis księgowy, dekret, dokument źródłowy",
      },
      findReceipt: {
        title: "Znajdź paragon lub sprzedaż",
        terms: "numer paragonu, transakcja kasowa, zwrot towaru",
      },
      findSubscription: {
        title: "Znajdź subskrypcję klienta",
        terms: "abonament, plan klienta, status subskrypcji",
      },
      grantCredits: {
        title: "Przyznaj klientowi kredyty",
        terms: "doładuj saldo, dodaj kredyty, korekta salda",
      },
      importBank: {
        title: "Zaimportuj wyciąg bankowy",
        terms: "wgraj wyciąg, import bankowy, CSV, operacje bankowe",
      },
      openTill: {
        title: "Otwórz kasę na zmianę",
        terms: "rozpocznij zmianę, szuflada kasowa, kasa",
      },
      prepareVat: {
        title: "Przygotuj deklarację VAT",
        terms: "VAT, podatek, eksport rozliczenia, deklaracja podatkowa",
      },
      reconcileBank: {
        title: "Uzgodnij operacje bankowe",
        terms: "wyciąg bankowy, dopasuj przelew, uzgodnienie banku",
      },
      recordBill: {
        title: "Wprowadź fakturę od dostawcy",
        terms:
          "zaksięguj fakturę, faktura zakupowa, wprowadź dokument, dostawcy",
        description:
          "Otwórz fakturę dostawcy lub dodaj ją na podstawie dokumentu.",
      },
      refundPayment: {
        title: "Znajdź płatność lub rozpocznij zwrot",
        terms:
          "refund, zwrot pieniędzy, zwrot płatności, nieudana płatność, Stripe",
        description: "Wybierz transakcję i sprawdź, czy można ją zwrócić.",
      },
      refundTill: {
        title: "Zwróć należność za sprzedaż kasową",
        terms: "zwrot na kasie, zwrot gotówki, zwrot towaru",
        description: "Przed zwrotem znajdź paragon.",
      },
      revenueRefunds: {
        title: "Sprawdź zwroty w tym miesiącu",
        terms: "miesięczne zwroty, porównanie zwrotów",
      },
      reviewAcquisition: {
        title: "Sprawdź, skąd przychodzą klienci",
        terms: "pozyskiwanie, źródła, rejestracje, konwersja",
      },
      reviewBooks: {
        title: "Sprawdź gotówkę i salda firmy",
        terms: "finanse firmy, gotówka, pulpit księgowy",
      },
      reviewBusiness: {
        title: "Sprawdź dzisiejszą sprzedaż i aktywność",
        terms: "przegląd działalności, wskaźniki, wyniki biznesowe, dzisiaj",
      },
      reviewPayables: {
        title: "Sprawdź niezapłacone faktury dostawców",
        terms: "zobowiązania, terminy płatności, zaległe faktury",
      },
      reviewPeriod: {
        title: "Sprawdź lub zamknij okres",
        terms: "zamknięcie miesiąca, okres księgowy, blokada okresu",
      },
      reviewProfit: {
        title: "Sprawdź rachunek zysków i strat za ten miesiąc",
        terms: "wynik finansowy, przychody, koszty, zysk",
      },
      reviewReceivables: {
        title: "Sprawdź zaległe faktury klientów",
        terms: "przeterminowane należności, nierozliczone faktury, odbiorcy",
      },
      reviewRevenue: {
        title: "Sprawdź wpływy w tym miesiącu",
        terms: "raport przychodów, wpływy miesięczne, płatności, MRR",
      },
      reviewSubscriptions: {
        title: "Sprawdź liczbę aktywnych płatnych subskrypcji",
        terms: "odnowienia, rezygnacje, aktywne abonamenty",
      },
      takePayment: {
        title: "Rozpocznij sprzedaż i przyjmij płatność",
        terms: "POS, kasa fiskalna, sprzedaż gotówkowa, karta",
        description:
          "Otwórz kasę, aby rozpocząć sprzedaż lub sprawdzić zmianę.",
      },
      topCustomers: {
        title: "Uporządkuj klientów według łącznych wpłat (USD)",
        terms: "najlepsi klienci, największe wpłaty, suma wpłat",
        description:
          "Klienci platformy według wszystkich wpłat przeliczonych na USD.",
      },
    },
  },
  category: "Pomoc i Dokumentacja",
  tag: "Pomoc",
  uncategorized: "Inne",
  admin: {
    recordBackTo: "Wróć do sekcji {{section}}",
    recordAccessDenied: "Nie masz dostępu do tego rekordu",
    overviewLoadError: "Nie udało się wczytać podsumowania",
    accountMenu: "Ustawienia konta",
    homeDescription: "Zarządzaj platformą i sprawdzaj, co wymaga uwagi.",
    new: "Nowy",
    destinations: "Listy i raporty",
    noDestinations: "W tym obszarze nie ma dostępnych list ani raportów.",
    automations: "Automatyzacje",
    developer: "Narzędzia deweloperskie",
    openDeveloper: "Otwórz katalog deweloperski",
    title: "Co chcesz zrobić?",
    workspaces: "Obszary robocze",
    pinned: "Przypięte narzędzia",
    categoryTools: "Narzędzia w tym obszarze",
    results: "Wyniki wyszukiwania",
    resultsForOne: "1 wynik dla „{{query}}”",
    resultsFor: "Wyniki dla „{{query}}”: {{count}}",
    jumpTo: "Albo otwórz obszar roboczy",
    tool: "Narzędzie",
  },
  erp: {
    navigation: {
      sales: "Sprzedaż",
      purchases: "Zakupy",
      invoices: "Faktury sprzedaży",
      estimates: "Oferty",
      bills: "Faktury zakupu",
    },
    overview: {
      noCompany:
        "Utwórz firmę lub dołącz do istniejącej, aby użyć tego narzędzia.",
      chooseCompany: "Wybierz firmę, której raport chcesz zobaczyć.",
      loading: "Ładowanie podsumowania firmy",
      loadError: "Nie udało się wczytać podsumowania firmy",
    },
    home: "Strona główna",
    title: "Centrum księgowości",
    description:
      "Skonfiguruj firmę, zarządzaj fakturami i przygotuj księgi do zamknięcia miesiąca.",
    companies: "Zarządzaj firmami",
    activeDescription: "Sprawdź księgi i przygotuj kolejną fakturę.",
    newInvoice: "Nowa faktura",
    createCompany: "Skonfiguruj firmę",
    companySwitch: {
      label: "Firma w księgowości",
      select: "Wybierz firmę",
      current: "Bieżąca firma: {{name}}",
    },
    workflows: "Najczęstsze zadania",
    sales: {
      title: "Wystaw fakturę klientowi",
      description:
        "Utwórz szkic faktury lub otwórz istniejącą, aby zarejestrować wpłatę.",
      primary: "Utwórz fakturę",
      secondary: "Wyświetl faktury",
    },
    expenses: {
      title: "Zaksięguj fakturę od dostawcy",
      description:
        "Zarejestruj zobowiązanie i śledź jego spłatę w szczegółach faktury.",
      primary: "Dodaj fakturę zakupu",
      secondary: "Wyświetl faktury zakupu",
    },
    receivables: {
      title: "Sprawdź należności",
      description: "Zobacz niezapłacone kwoty według liczby dni po terminie.",
      primary: "Wyświetl należności",
    },
    payables: {
      title: "Sprawdź zobowiązania wobec dostawców",
      description:
        "Zobacz otwarte kwoty, faktury do zatwierdzenia i faktury sporne.",
      primary: "Wyświetl zobowiązania",
    },
    bank: {
      title: "Zaimportuj wyciąg bankowy",
      description:
        "Zaimportuj wyciąg CSV i sprawdź transakcje bez dopasowania.",
      primary: "Importuj wyciąg",
      secondary: "Wyświetl niedopasowane transakcje",
    },
    stock: {
      title: "Sprawdź stany magazynowe",
      description: "Zobacz, czego jest pod dostatkiem, a co trzeba uzupełnić.",
      primary: "Otwórz magazyn",
    },
    tax: {
      title: "Sprawdź VAT",
      description:
        "Sprawdź kwoty podatku za dany okres przed wysłaniem deklaracji.",
      primary: "Otwórz raport podatkowy",
    },
    exports: {
      title: "Sprawdź i wyeksportuj dziennik",
      description:
        "Sprawdź niezgodności księgowań albo pobierz zaksięgowane zapisy w pliku CSV.",
      primary: "Sprawdź księgowania",
      secondary: "Otwórz eksport dziennika",
    },
    close: {
      title: "Zamknij okres księgowy",
      description:
        "Przed zamknięciem okresu sprawdź zestawienie obrotów i sald.",
      primary: "Wyświetl okresy",
      secondary: "Otwórz zestawienie obrotów i sald",
    },
  },
  catalog: {
    homeTitle: "Administracja",
    openDestination: "Otwórz „{{title}}”",
    sectionLabel: "Sekcja „{{title}}”",
    navigation: "Nawigacja po narzędziach",
    breadcrumbs: "Ścieżka narzędzia",
    favorites: "Ulubione",
    viewFavorites: "Zobacz wszystkie",
    noFavorites: "Nie masz jeszcze ulubionych narzędzi",
    recent: "Ostatnio otwierane",
    noRecent: "Nie otwarto jeszcze żadnych narzędzi",
    rolePreview:
      "Podgląd katalogu dla roli {{role}}. Narzędzia działają z uprawnieniami Twojego konta.",
    hidden: "Ukryte narzędzia",
    restoreTool: "Przywróć",
    toolOptions: "Opcje narzędzia",
    unfavoriteTool: "Usuń z ulubionych",
    favoriteTool: "Dodaj do ulubionych",
    hideTool: "Ukryj narzędzie",
    disableAi: "Wyłącz dla AI",
    enableAi: "Włącz dla AI",
    aiRestricted: "Ograniczenie bieżącego profilu AI",
    preferenceError:
      "Nie udało się zapisać ustawienia narzędzia. Spróbuj ponownie.",
    moreMatches: "Więcej wyników ({{count}})",
    title: "Katalog narzędzi",
    searchLabel: "Przeszukaj katalog narzędzi",
    searchAction: "Szukaj narzędzi",
    clearSearch: "Wyczyść wyszukiwanie",
    overview: "Przegląd biznesu",
    allTools: "Wszystkie narzędzia",
    selectRecord: "Wybierz rekord, aby zobaczyć szczegóły.",
    openRecord: "Otwórz rekord",
    findRecord: "Znajdź rekord",
    recordPlaceholder: "Nazwa, adres e-mail lub numer dokumentu",
    loadError: "Nie udało się wczytać katalogu",
    retry: "Spróbuj ponownie",
    noTools: "Brak narzędzi w tym widoku",
    noMatches: "Brak narzędzi dla „{{query}}”. Spróbuj innej nazwy.",
    openPrimary: "Otwórz {{title}}",
    allInCategory: "Wszystkie narzędzia",
    general: "Ogólne",
    toolUnavailable: "Dostępne na innej platformie",
    previous: "Poprzednia",
    next: "Następna",
    page: "Strona {{page}} z {{total}}",
    openSidebar: "Otwórz panel narzędzi",
    browse: "Przeglądaj narzędzia",
    backHome: "Przejdź do strony głównej panelu",
    toolUnavailableHint:
      "Link może być nieaktualny albo Twoja rola nie ma dostępu. Przejdź do listy dostępnych narzędzi.",
    openError: "Nie udało się otworzyć narzędzia",
    toolNotFound: "To narzędzie jest niedostępne",
    localInstance: "Instancja lokalna",
    allowTool: "Zezwól AI na używanie narzędzia",
    blockTool: "Zablokuj narzędzie dla AI",
    pinWeb: "Przypnij do panelu",
    unpinWeb: "Odepnij od panelu",
    webSidebar: "Panel WWW",
    webSidebarHint: "Narzędzia przypięte do panelu.",
  },
  groups: {
    ai: "AI",
    analytics: "Rozwój",
    business: "Firma",
    system: "Operacje",
    comms: "Komunikacja",
    platform: "Platforma",
    people: "Osoby i CRM",
    billing: "Rozliczenia",
    content: "Treści",
  },
  get: {
    title: "Pomoc narzędzi - odkryj dostępne narzędzia",
    titleShort: "Pomoc narzędzia",
    description:
      "Wyszukuj i odkrywaj wszystkie dostępne narzędzia. Użyj query do wyszukiwania, category do filtrowania.",
    tags: {
      tools: "narzędzia",
    },
    fields: {
      interactive: {
        label: "Interaktywny",
        description: "Otwórz pełną interaktywną przeglądarkę narzędzi",
      },
      query: {
        label: "Zapytanie wyszukiwania (opcjonalne)",
        description:
          "Filtruj narzędzia po słowie kluczowym. Słowa oddzielone spacją są wszystkie wymagane. Wyszukuje po nazwie, aliasach, opisie, tagach - dopasowania nazwy/aliasu mają wyższy priorytet. Dokładne dopasowanie nazwy/aliasu automatycznie pokazuje pełne szczegóły. Pozostaw puste aby wyświetlić wszystkie.",
        placeholder: "np. pobierz url, generowanie obrazów...",
      },
      category: {
        label: "Filtr kategorii",
        description:
          "Filtruj narzędzia według kategorii lub podkategorii (bez rozróżniania wielkości liter). Przyjmuje klucz kategorii głównej (np. 'ai') lub nazwę podkategorii (np. 'Search'). Puste pole pokazuje przegląd kategorii.",
      },
      toolName: {
        label: "Nazwa narzędzia (szczegóły)",
        description: "Pobierz pełne szczegóły dla konkretnego narzędzia.",
      },
      page: {
        label: "Strona",
        description: "Numer strony dla wyników stronicowanych (domyślnie: 1)",
        title: "Bieżący numer strony",
      },
      pageSize: {
        label: "Rozmiar strony",
        description:
          "Liczba wyników na stronie. AI/MCP domyślnie: 100. Web/CLI: 800.",
        title: "Efektywny rozmiar strony",
      },
      tools: {
        title: "Dostępne narzędzia",
      },
      totalCount: {
        title: "Łączna liczba narzędzi",
      },
      matchedCount: {
        title: "Liczba dopasowanych narzędzi",
      },
      categories: {
        title: "Kategorie narzędzi",
      },
      hint: {
        title: "Wskazówka użycia",
      },
      pinnedCount: {
        title: "Przypięte narzędzia",
      },
      allowedCount: {
        title: "Dozwolone narzędzia",
      },
      webPinnedCount: {
        title: "Przypięte w sieci",
      },
      currentPage: {
        title: "Bieżąca strona",
      },
      effectivePageSize: {
        title: "Efektywny rozmiar strony",
      },
      totalPages: {
        title: "Łączna liczba stron",
      },
      parameters: {
        title: "Parametry",
      },
      aliases: {
        title: "Aliasy",
      },
      openTool: {
        label: "Otwórz narzędzie",
      },
      includeProdOnly: {
        label: "Uwzględnij narzędzia produkcyjne",
        description:
          "Gdy true, uwzględnia narzędzia oznaczone jako tylko-produkcyjne (tylko admin).",
      },
      platform: {
        label: "Platforma",
        description:
          "Filtruj narzędzia według platformy (tylko admin). Pokazuje narzędzia dostępne na wybranej platformie.",
      },
      platforms: {
        title: "Dostępne platformy",
      },
      viewAsRole: {
        label: "Widok jako rola",
        description:
          "Zobacz jakie narzędzia są widoczne dla danej roli użytkownika (tylko admin)",
        options: {
          admin: "Admin",
          customer: "Klient",
          public: "Publiczny",
        },
      },
      instanceId: {
        label: "ID instancji",
        description:
          "Filtruj do narzędzi z określonej zdalnej instancji. Zwraca narzędzia z przechowywanego snapshotu możliwości.",
      },
      pinnedToolIds: {
        label: "ID przypiętych narzędzi",
        description:
          "Opcjonalna lista ID narzędzi przypiętych przez użytkownika. Serwer filtruje do tych narzędzi, ale zwraca pełną łączną liczbę.",
      },
      statsFilter: {
        label: "Filtr narzędzi",
        description:
          "Pokaż wszystkie, tylko przypięte lub tylko dozwolone narzędzia",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'Brak snapshotu możliwości dla instancji "{{instanceId}}". Połącz instancję i poczekaj na puls synchronizacji.',
      remoteFullSchema:
        'Pełny schemat dla {{count}} narzędzi z "{{instanceId}}". Wywołaj: execute-tool toolName="{{instanceId}}__<name>" input={...}.',
      remoteList:
        '{{matched}} z {{total}} narzędzi zdalnej instancji "{{instanceId}}". Ogranicz do ≤{{detailThreshold}} wyników dla pełnych schematów lub podaj toolName=.{{pagination}}',
      toolNotFound:
        'Narzędzie "{{name}}" nie znalezione. Użyj query do wyszukiwania po słowach kluczowych.',
      detailMode:
        'Wywołaj: execute-tool toolName="{{name}}"{{aliases}}. CLI: vibe {{name}} [--pole=wartość].',
      detailModeAliases: " (aliasy: {{aliases}})",
      noToolsMatched:
        "Brak wyników. Spróbuj szerszego zapytania lub wywołaj bez parametrów.",
      compactFullSchema:
        'Pełny schemat dla {{count}} narzędzi. Wywołaj: execute-tool toolName="<name>" input={...}.',
      compactCategoryOnly:
        '{{matched}} narzędzi w {{categories}} kategoriach. Użyj category="<name>" lub subCategory="<name>". Poniżej {{listThreshold}} wyników pokazuje nazwy; poniżej {{detailThreshold}} pełne schematy.',
      compactList:
        '{{matched}} narzędzi. Ogranicz do ≤{{detailThreshold}} dla schematów lub podaj toolName="<name>" dla szczegółów. Wywołaj: execute-tool toolName="<name>".{{pagination}}',
      cliFullDetail:
        "Pełne szczegóły dla {{count}} narzędzi. CLI: vibe <name> [--pole=wartość].",
      cliList:
        "Strona {{page}}/{{total}} – {{matched}} narzędzi. Szczegóły: vibe help <name>.",
      cliListSingle: "{{matched}} narzędzi. Szczegóły: vibe help <name>.",
      pagination:
        " Strona {{page}}/{{total}} – podaj page={{next}} aby kontynuować.",
      paginationCli: " – vibe help --page={{next}}",
    },
    success: {
      title: "Narzędzia pobrane pomyślnie",
      description: "Dostępne narzędzia zostały pobrane",
    },
    errors: {
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe parametry żądania",
      },
      network: {
        title: "Błąd sieci",
        description: "Nie można połączyć się z serwerem",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Wymagane uwierzytelnienie",
      },
      forbidden: {
        title: "Zabroniony dostęp",
        description: "Brak uprawnień do narzędzi",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Punkt końcowy narzędzi nie został znaleziony",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się pobrać narzędzi",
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
        description: "Wystąpił konflikt podczas pobierania narzędzi",
      },
    },
  },
  interactive: {
    post: {
      title: "Tryb interaktywny",
      description:
        "Uruchom interaktywny tryb eksploratora plików do nawigacji i wykonywania tras",
      category: "Pomoc systemowa",
      tags: {
        system: "system",
        help: "pomoc",
      },
      summary: "Uruchom tryb interaktywny",
    },
    ui: {
      title: "Interaktywny Eksplorator API",
      description: "Przeglądaj i wykonuj wszystkie",
      availableEndpoints: "dostępne punkty końcowe",
      endpointsLabel: "Punkty końcowe",
      aliasesLabel: "Aliasy:",
      selectEndpoint: "Wybierz punkt końcowy z listy, aby rozpocząć",
    },
    response: {
      started: "Tryb interaktywny uruchomiony pomyślnie",
    },
    errors: {
      cliOnly: {
        title: "Tylko CLI",
        description: "Tryb interaktywny jest dostępny tylko z CLI",
      },
      unauthorized: {
        title: "Nieautoryzowany",
        description: "Wymagana autentykacja dla trybu interaktywnego",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się uruchomić trybu interaktywnego",
      },
    },
    success: {
      title: "Sukces",
      description: "Tryb interaktywny uruchomiony pomyślnie",
    },
    grouping: {
      category: "Kategoria",
      tags: "Tagi",
      path: "Ścieżka",
    },
  },
  post: {
    title: "Pokaż informacje pomocy",
    description: "Wyświetl informacje pomocy dotyczące poleceń CLI",
    form: {
      title: "Opcje pomocy",
      description: "Uzyskaj pomoc dla konkretnych poleceń lub ogólne użycie",
    },
    errors: {
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe parametry pomocy",
      },
      network: {
        title: "Błąd sieci",
        description: "Nie udało się pobrać informacji pomocy",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Nie masz uprawnień do wyświetlania pomocy",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do wyświetlania pomocy",
      },
      notFound: {
        title: "Polecenie nie znalezione",
        description: "Określone polecenie nie zostało znalezione",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się wygenerować informacji pomocy",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Wystąpił nieoczekiwany błąd podczas generowania pomocy",
      },
      conflict: {
        title: "Konflikt",
        description: "Wykryto konflikt generowania pomocy",
      },
    },
    success: {
      title: "Pomoc wygenerowana",
      description: "Pomyślnie wygenerowano informacje pomocy",
    },
  },
  fields: {
    command: {
      label: "Polecenie",
      description:
        "Konkretne polecenie, dla którego uzyskać pomoc (pozostaw puste dla ogólnej pomocy)",
      placeholder: "np. check, list, db:ping",
    },
    header: {
      title: "Nagłówek",
      description: "Opis nagłówka",
    },
    title: {
      label: "Tytuł",
    },
    description: {
      label: "Opis",
    },
    usage: {
      title: "Użycie",
      patterns: {
        item: "Wzorzec",
      },
    },
    commonCommands: {
      title: "Popularne polecenia",
      items: "Polecenia",
      command: "Polecenie",
      description: "Opis",
    },
    options: {
      title: "Opcje",
      items: "Opcje",
      flag: "Flaga",
      description: "Opis",
    },
    examples: {
      title: "Przykłady",
      items: "Przykłady",
      command: "Polecenie",
      description: "Opis",
    },
    details: {
      title: "Szczegóły",
      category: {
        content: "Kategoria",
      },
      path: {
        content: "Ścieżka",
      },
      method: {
        content: "Metoda",
      },
      aliases: {
        content: "Aliasy",
      },
    },
  },
  aiTools: {
    modal: {
      webPinnedLabel: "web-piny",
      webPinnedTooltip: "Narzędzia przypięte na pasku bocznym",
      pinnedLabel: "przypięte",
      pinnedTooltip:
        "Przypięte narzędzia są zawsze w kontekście - AI widzi je przy każdym kroku",
      enabledLabel: "AI dozwolone",
      enabledTooltip:
        "Narzędzia dozwolone przez AI mogą być wywoływane na żądanie, gdy pomoc jest włączona",
      totalLabel: "łącznie",
      totalTooltip: "Pokaż wszystkie narzędzia - kliknij aby wyczyścić filtr",
      searchPlaceholder: "Szukaj narzędzi...",
      chipWeb: "Web",
      chipAiPins: "Piny AI",
      chipAiAllowed: "AI dozwolone",
      chipAll: "Wszystkie",
      chipCli: "CLI",
      chipMcpPinned: "MCP widoczne",
      chipMcpAllowed: "MCP wszystkie",
      searchNoResults: "Brak wyników",
      searchResultOne: "1 wynik",
      searchResultMany: "Wyniki: {{count}}",
      expandAll: "Rozwiń wszystkie",
      collapseAll: "Zwiń wszystkie",
      deselectAll: "Odznacz wszystkie",
      selectAll: "Zaznacz wszystkie",
      resetToDefault: "Przywróć domyślne",
      loading: "Ładowanie...",
      noToolsFound: "Nie znaleziono narzędzi",
      noToolsAvailable: "Brak dostępnych narzędzi AI",
      legendActive: "Zawsze w kontekście (przypięte)",
      legendConfirm: "Pyta przed uruchomieniem",
      legendWebPin: "Przypięte na pasku bocznym",
      stats: "{{pinned}} z {{total}} narzędzi przypiętych",
      activeOn:
        "Zawsze w kontekście AI — odepnij, żeby wywoływać tylko na żądanie",
      activeOff:
        "Poza kontekstem — przypnij, żeby AI widziało to przy każdej turze",
      confirmOn: "AI pyta przed uruchomieniem — kliknij żeby auto-zatwierdzać",
      confirmOff: "Działa bez pytania — kliknij żeby wymagać twojej zgody",
      closeSidebar: "Zamknij panel narzędzi",
      selectTool: "Wybierz narzędzie",
      selectToolHint: "Wybierz narzędzie z paska bocznego",
      allPlatforms: "Wszystkie platformy",
      prodOnly: "Tylko prod",
      adminFilters: "Filtry admina",
      resetPins: "Resetuj piny",
      aiPinsTitle: "Przypięte narzędzia AI",
      aiPinsDescription:
        "Te narzędzia są aktywne w każdej rozmowie z AI. AI może je wywoływać automatycznie — bez żadnych poleceń.",
      resetToDefaults: "Przywróć domyślne",
      noPinnedTools: "Brak przypiętych narzędzi",
      noPinnedToolsHint:
        "Przeglądaj wszystkie narzędzia i przypnij te, których chcesz używać z AI",
      webPinsDescription:
        "Skróty w sidebarze. Szybki dostęp do przypiętych narzędzi w panelu admina.",
      aiAllowedDescription:
        "Narzędzia, które AI może wywoływać na żądanie. Wszystko tutaj może być użyte, gdy AI uzna to za potrzebne.",
      noAllowedTools: "Brak dozwolonych narzędzi",
    },

    platformFilter: {
      all: "Wszystkie platformy",
      cli: "CLI",
      cliPackage: "CLI Pkg",
      mcp: "MCP",
      ai: "AI",
      web: "Web",
      cron: "Cron",
      electron: "Desktop",
      frame: "Frame",
      skill: "Skill",
      nextPage: "Next Page",
      nextApi: "Next API",
    },
    envFilter: {
      development: "Rozwojowe",
      production: "Produkcyjne",
    },
  },
  list: {
    post: {
      title: "Lista dostępnych poleceń",
      description:
        "Pokaż wszystkie dostępne polecenia CLI z opisami i aliasami",
      form: {
        title: "Opcje listy poleceń",
        description: "Skonfiguruj sposób wyświetlania poleceń",
      },
      errors: {
        validation: {
          title: "Błąd walidacji",
          description: "Nieprawidłowe parametry polecenia listy",
        },
        network: {
          title: "Błąd sieci",
          description: "Nie udało się pobrać listy poleceń",
        },
        unauthorized: {
          title: "Brak autoryzacji",
          description: "Nie masz uprawnień do wyświetlania poleceń",
        },
        forbidden: {
          title: "Zabronione",
          description: "Nie masz uprawnień do wyświetlania poleceń",
        },
        notFound: {
          title: "Nie znaleziono",
          description: "Lista poleceń nie została znaleziona",
        },
        server: {
          title: "Błąd serwera",
          description: "Nie udało się wygenerować listy poleceń",
          errorLoading: "Błąd podczas ładowania poleceń: {{error}}",
        },
        unknown: {
          title: "Nieznany błąd",
          description:
            "Wystąpił nieoczekiwany błąd podczas wyświetlania poleceń",
        },
        conflict: {
          title: "Konflikt",
          description: "Wykryto konflikt listy poleceń",
        },
      },
      success: {
        title: "Polecenia wyświetlone",
        description: "Pomyślnie pobrano listę poleceń",
      },
    },
    tag: "Pomoc",
    fields: {
      category: {
        label: "Filtruj według kategorii",
        description: "Pokaż tylko polecenia z tej kategorii",
        placeholder: "np. system, database, user",
      },
      format: {
        label: "Format wyjściowy",
        description: "Sposób wyświetlania listy poleceń",
        options: {
          tree: "Widok drzewa (zagnieżdżona hierarchia)",
          flat: "Lista płaska (proste wyświetlanie)",
          json: "Format JSON (do parsowania)",
        },
      },
      showAliases: {
        label: "Pokaż aliasy",
        description: "Wyświetl wszystkie dostępne aliasy poleceń",
      },
      showDescriptions: {
        label: "Pokaż opisy",
        description: "Uwzględnij opisy poleceń w wyniku",
      },
      success: {
        label: "Sukces",
      },
      totalCommands: {
        label: "Łączna liczba poleceń",
        description: "Liczba dostępnych poleceń",
      },
      commandsText: {
        label: "Dostępne polecenia",
        description: "Sformatowana lista wszystkich dostępnych poleceń",
      },
      commands: {
        alias: "Alias polecenia",
        message: "Komunikat polecenia",
        description: "Opis polecenia",
        category: "Kategoria polecenia",
        aliases: "Aliasy polecenia",
        rule: "Reguła polecenia",
      },
    },
    response: {
      commands: {
        title: "Dostępne polecenia",
        emptyState: {
          description: "Nie znaleziono poleceń",
        },
        alias: "Polecenie",
        path: "Ścieżka API",
        method: "Metoda HTTP",
        category: "Kategoria",
        description: "Opis",
        aliases: "Aliasy",
      },
    },
  },
};
