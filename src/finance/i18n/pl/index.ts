import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  profit: {
    periodInvalid:
      "Wybierz datę końcową przypadającą w dniu rozpoczęcia lub później.",
    periodFrom: "Od",
    periodTo: "Do",
    run: "Pokaż raport",
    back: "Wstecz",
    openFullPl: "Pełny wynik finansowy",
    loading: "Wczytywanie miesięcznego wyniku finansowego…",
    selectCompany: "Wybierz firmę, aby zobaczyć miesięczny wynik finansowy.",
    unallocatedRevenue:
      "Zaksięgowane przychody bez przypisania do modeli: {{amount}}",
    estimatedCosts: "Szacowane koszty modeli: {{amount}}",
    usageValue: "Płatne użycie według znanych cen zakupu: {{amount}}",
    estimatedMargin: "Szacowana marża na użyciu: {{amount}}",
    marginUnknown:
      "Marża niedostępna z powodu niepełnych danych o finansowaniu lub wartości użycia.",
    missingPrice:
      "Brak potwierdzonej ceny zakupu dla {{credits}} zużytych kredytów.",
    title: "Miesięczny rachunek wyników",
    description:
      "Sprawdź zaksięgowane przychody, koszty i wynik za dany miesiąc.",
    revenue: "Przychody netto",
    expenses: "Koszty",
    net: "Zysk lub strata netto",
    empty: "W tym miesiącu nie zaksięgowano przychodów ani kosztów.",
    areas: "Źródła kosztów",
    signedExpenseAreas:
      "Storna i inne uznania zmniejszają koszty. Ujemna suma oznacza, że w tym miesiącu uznania przewyższyły obciążenia.",
    openLedger: "Zobacz zapisy",
    noAccounts: "Brak obrotów.",
    estimatesHint:
      "Szacunki w USD na podstawie użycia. Obejmują do {{limit}} modeli przypisanych usługodawców. Zestawienie pomija ryczałty i koszty bez danych o użyciu.",
    estimatesEmpty: "Dla tego wyboru nie ma szacunków kosztów modeli.",
    unknownModel: "Niezidentyfikowany model",
    paid: "Płatne kredyty: {{amount}}",
    free: "Darmowy limit: {{amount}}",
    gifted: "Kredyty podarowane: {{amount}}",
    unknownFunding: "Nieznane finansowanie: {{amount}}",
    missing: "Brak dokładnego kosztu dla {{credits}} zużytych kredytów.",
  },
  suppliers: {
    bankTransaction: "Transakcja bankowa",
    bankLoading: "Wczytywanie transakcji bankowej…",
    bankUnavailable: "Zweryfikowana transakcja bankowa jest niedostępna.",
    previewBankLink: "Sprawdź powiązanie dokumentu",
    linkToBankBill: "Powiąż dokument",
    bankDraftBill: "Faktura z transakcji bankowej (opcjonalnie)",
    sponsorshipSource: "Sponsoring twórcy",
    confirmSeparateBankBill:
      "Potwierdzam, że to osobna opłata względem szkiców z banku",
    possibleBankDuplicate:
      "Faktura utworzona na podstawie banku ma podobne dane. Wybierz ją, aby powiązać dokument, lub potwierdź osobną opłatę.",
    monthlyReview: "Miesięczny podgląd źródeł",
    monthlyReviewHint:
      "Sprawdź zapisane odczyty oraz potwierdzenia przedpłat za ten miesiąc. Niepełne okresy mogą pozostawiać luki.",
    counterTotal: "Użycie według licznika (USD): {{amount}}",
    estimatedTotal: "Szacowane użycie (USD): {{amount}}",
    unclassifiedTotal: "Brak podstawy użycia (USD): {{amount}}",
    readingCoverage: "Odczyty: {{readings}}. Brak kosztu okresu: {{missing}}.",
    receiptTotal:
      "Potwierdzone przedpłaty: {{amount}} w {{count}} dokumentach, w tym {{posted}} zaksięgowanych.",
    noReceipts: "Brak potwierdzonych przedpłat za ten miesiąc.",
    ledgerPrepaid: "Zaksięgowane saldo przedpłat",
    estimates: "Szacowane koszty modeli",
    estimatesHint:
      "{{limit}} najwyższych szacunków na podstawie użycia u przypisanych usługodawców. Zestawienie pomija abonamenty ryczałtowe i koszty bez danych o użyciu.",
    month: "Miesiąc (RRRR-MM)",
    monthly: "Zaksięgowane koszty miesięczne",
    noMonthly: "W tym miesiącu nie zaksięgowano kosztów.",
    area: {
      referral: "Prowizje za polecenia",
      provider: "Usługodawcy",
      processor: "Obsługa płatności",
      sponsorship: "Sponsoring",
      supplier: "Pozostałe dokumenty dostawców",
      unallocated: "Nieprzypisane",
    },
    spendBasis: {
      counter: "Licznik zużycia usługodawcy",
      "balance-delta": "Szacunek ze zmiany salda",
      "usage-estimate": "Szacunek z użycia wewnętrznego",
    },
    title: "Dokumenty dostawców",
    description: "Sprawdź salda dostawców oraz dokumenty źródłowe.",
    record: "Zarejestruj dokument dostawcy",
    recordDescription:
      "Sprawdź dokument historyczny przed utworzeniem faktury lub zapisu.",
    company: "Firma",
    vendor: "Dostawca",
    chooseSupplier: "Wybierz dostawcę",
    operation: "Działanie",
    provider: "Usługodawca",
    reference: "Identyfikator źródła",
    invoiceReference: "Numer faktury dostawcy",
    servicePeriodStart: "Początek świadczenia usługi (RRRR-MM-DD)",
    servicePeriodEnd: "Koniec świadczenia usługi (RRRR-MM-DD)",
    date: "Data księgowania (RRRR-MM-DD)",
    gross: "Kwota brutto",
    tax: "Potwierdzona kwota podatku",
    currency: "Waluta (EUR, USD lub PLN)",
    memo: "Opis",
    preview: "Tylko podgląd",
    debit: "Konto Wn lub konto kosztów",
    credit: "Konto Ma",
    result: "Wynik",
    balances: "Salda usługodawców",
    observed: "Odczytane saldo",
    interval: "Koszt ostatniego okresu bez potwierdzonej podstawy",
    unavailable: "Brak danych",
    recent: "Ostatnie dokumenty",
    noBindings: "Nie przypisano usługodawców do tej firmy.",
    noEvidence: "Nie zarejestrowano dokumentów dostawców.",
    loading: "Wczytywanie dokumentów dostawców…",
    selectCompany: "Wybierz firmę, aby zobaczyć dokumenty dostawców.",
    run: "Pokaż dokumenty dostawców",
    previewEvidence: "Sprawdź dokument",
    invalid:
      "Sprawdź identyfikator, potwierdzone kwoty, walutę firmy, konta i otwarty okres.",
    conflict: "Ten identyfikator przypisano już do innego dokumentu.",
    taxHint: "Wpisz 0, jeśli źródło potwierdza brak podatku.",
    referralHint:
      "Wybierz dostawcę ze zweryfikowanym adresem e-mail odbiorcy. Przepisz kwotę brutto, walutę i podatek z dokumentu prowizyjnego. Wniosek o wypłatę podaje jedynie liczbę kredytów.",
    evidenceHint:
      "Użyj oryginalnego potwierdzenia lub wyciągu. Samo saldo usługodawcy nie wystarcza.",
    openBill: "Otwórz fakturę",
    openJournal: "Otwórz zapis",
    banked:
      "Odczytane salda i koszty służą do weryfikacji. Historyczne koszty mogą być szacunkowe.",
    kind: {
      processorFee: "Użyj potwierdzonej opłaty operatora",
      fundBill: "Faktura za przedpłatę",
      bind: "Przypisz usługodawcę",
      bill: "Faktura dostawcy",
      fund: "Zasil saldo przedpłat",
      consume: "Rozlicz przedpłatę",
      paid: "Zarejestruj opłacony koszt",
      sponsorship: "Użyj zapisu sponsorskiego",
      referral: "Przygotuj rozliczenie prowizji",
    },
    outcome: {
      linked: "Dokument dostawcy powiązany",
      preview: "Podgląd zweryfikowany",
      bound: "Przypisano usługodawcę",
      bill: "Utworzono szkic faktury",
      posted: "Zaksięgowano zapis",
      replayed: "Już zarejestrowano",
      review:
        "Wymaga sprawdzenia. Zapis źródłowy nie wystarcza do potwierdzenia rozliczenia w walucie firmy ani podatku.",
    },
  },
  openUncensoredReconciliation: {
    window: "OpenUncensored za {{day}} (UTC). {{outcome}}",
    balanceGap: "Brakuje jednego z odczytów salda o północy UTC.",
    invalidBalance:
      "Nie udało się potwierdzić jednego z odczytów salda o północy UTC.",
    credentialChanged: "Między odczytami zmieniono klucz API.",
    fundingUnresolved:
      "Brakuje potwierdzenia doładowań i korekt salda za ten okres.",
    missingAttempts: "Brakuje danych o kosztach prób lub są one niepełne.",
    partialComparison:
      "Z portfela pobrano {{actual}}, a udokumentowane próby kosztowały {{recorded}} ({{drift}}). Do sprawdzenia progu 5% brakuje części kosztów.",
    withinLimit:
      "Z salda pobrano {{actual}}, a koszt zapisanych prób wyniósł {{recorded}}. Odchylenie {{drift}} mieści się w granicy 5%.",
    drift:
      "Z salda pobrano {{actual}}, a koszt zapisanych prób wyniósł {{recorded}}. Odchylenie {{drift}} wykracza poza granicę 5%.",
    zeroSpend: "Z salda nic nie pobrano. Zapisany koszt prób to {{recorded}}.",
    readFailed: "Nie udało się odczytać danych do uzgodnienia kosztów.",
  },
  spendAlert: {
    explained: "Rejestr rozliczeń wyjaśnia wzrost użycia: {{provider}}.",
    unexplained: "Możliwe przejęcie klucza API: {{provider}}.",
    underRecorded: "Rejestr zaniża koszty dostawcy {{provider}}.",
    estimateGap:
      "Dostawca wykazał koszty o {{gap}} wyższe niż w rejestrze. Rejestr obejmuje {{estimated}} szacowanych kosztów.",
    cap: "Wydano {{spend}} w ciągu {{hours}} godz. ({{rate}}/godz., limit {{cap}}/godz.).",
    drain:
      "Koszt {{rate}}/godz. stanowi {{ratio}}-krotność średniej {{baseline}}/godz. z {{coveredHours}} godz. pomiaru (limit: {{limit}} razy).",
    dailyCap:
      "Obciążenia portfela w dniu {{day}} (UTC) wyniosły {{spend}} przy dziennym limicie {{cap}}.",
    dailyDrain:
      "W dniu {{day}} (UTC) z portfela pobrano {{spend}}. To {{ratio}}-krotność średniego dziennego obciążenia {{baseline}} z {{days}} dni pomiaru (limit {{limit}}×).",
    ledgerCost: "Rejestr wykazuje {{cost}} kosztów dostawcy w tym okresie.",
    absorbedCost:
      "Z tego {{cost}} to próby rozliczone przez dostawcę, za które nie obciążono żadnego użytkownika (pokrywamy je sami).",
    topWallets: "Portfele o największym zużyciu kredytów: {{wallets}}.",
  },
  category: "Finanse",
  documents: {
    status: "Status",
    activeFilters: "Aktywne: {{label}}",
    loadFailed: "Nie udało się wczytać dokumentów",
    loadFailedHint: "Spróbuj wczytać listę ponownie.",
    scopeDenied: "Nie masz dostępu do wybranych dokumentów.",
    retry: "Spróbuj ponownie",
    openAction: "Otwórz",
    pickAction: "Wybierz",
    pageSingle: "Strona {{page}} z {{pages}} · {{total}} wynik",
    clearCompany: "Usuń filtr firmy",
    clearCustomer: "Usuń filtr klienta",
    pageTotals: "Razem · {{currency}}",
    pageDocumentCount: "Liczba dokumentów na tej stronie: {{count}}",
    search: "Szukaj dokumentów",
    matches: "Pasujące dokumenty ({{count}})",
    emptyTitle: "Brak dokumentów dla tych filtrów",
    emptyHint: "Zmień wyszukiwaną frazę lub filtry.",
    allCompanies: "Wszystkie firmy, do których masz dostęp",
    chooseCompany: "Wybierz firmę",
    allCustomers: "Wszyscy klienci",
    chooseCustomer: "Wybierz klienta",
    apply: "Zastosuj filtry",
    clear: "Wyczyść filtry",
    page: "Strona {{page}} z {{pages}} · {{total}} wyników",
    previous: "Poprzednia strona",
    next: "Następna strona",
    select: "Wybierz {{reference}}",
    open: "Otwórz {{reference}}",
    noReference: "Bez numeru dokumentu",
    invoices: "Faktury sprzedażowe",
    bills: "Faktury od dostawców",
    estimates: "Oferty",
    heading: "Dokumenty handlowe",
  },
  tags: {
    finance: "finanse",
    vibeSense: "vibe-sense",
  },
  enums: {
    source: {
      stripe: "Stripe",
      nowpayments: "NOWPayments",
      whop: "Whop",
      openrouter: "OpenRouter",
      nanoGpt: "NanoGPT",
      venice: "Venice",
      uncensoredAi: "uncensored.ai",
      gab: "Gab AI",
      freedomGpt: "FreedomGPT",
      modelsLab: "ModelsLab",
      edenAi: "Eden AI",
      mojeek: "Mojeek",
      yep: "Yep",
      brave: "Brave Search",
      kagi: "Kagi",
      openUncensored: "OpenUncensored",
    },
    provider: {
      all: "Wszyscy dostawcy",
    },
    eventKind: {
      charge: "Płatność",
      refund: "Zwrot",
      dispute: "Spór",
      cancellation: "Anulowanie",
      payout: "Wypłata",
      fee: "Opłata za płatność",
    },
    runStatus: {
      ok: "OK",
      skipped: "Pominięto",
      failed: "Błąd",
    },
    alertType: {
      lowBalance: "Niskie saldo przedpłacone",
      negativeMargin: "Ujemna marża",
      thinMargin: "Niska marża",
      balanceDrain: "Wyciek salda",
      spendSpike: "Skok wydatków",
      refundSpike: "Skok zwrotów",
      disputeSpike: "Skok sporów",
      cancellationSpike: "Skok anulowań",
      billingGap: "Luka w rozliczeniu",
      checkoutStall: "Płatności nie dochodzą do skutku",
    },
    severity: {
      warning: "Ostrzeżenie",
      critical: "Krytyczny",
    },
    threshold: {
      openrouterAutoTopUpFloorUsd:
        "OpenRouter: próg alertu o doładowaniu automatycznym (USD)",
      openrouterAutoTopUpGraceHours:
        "OpenRouter: czas na doładowanie automatyczne (godziny)",
      gabLowBalanceCredits: "Gab AI: minimalne saldo (kredyty)",
      uncensoredAiLowBalanceUsd:
        "Minimalne saldo kluczy API uncensored.ai (USD)",
      freedomGptLowBalanceCredits: "FreedomGPT: minimalne saldo (kredyty)",
      nanoGptAutoTopUpFloorUsd:
        "NanoGPT próg alarmu dla automatycznego doładowania (USD)",
      nanoGptAutoTopUpGraceHours:
        "NanoGPT czas oczekiwania na automatyczne doładowanie (godziny)",
      veniceAutoTopUpFloorUsd:
        "Venice próg alarmu dla automatycznego doładowania (USD)",
      modelsLabAutoTopUpFloorUsd:
        "ModelsLab próg alarmu dla automatycznego doładowania (USD)",
      modelsLabAutoTopUpGraceHours:
        "ModelsLab czas oczekiwania na automatyczne doładowanie (godziny)",
      edenAiLowBalanceUsd: "Próg salda Eden AI (USD)",
      mojeekLowBalanceUsd: "Próg salda Mojeek (USD)",
      yepLowBalanceUsd: "Próg salda Yep (USD)",
      braveLowBalanceUsd: "Próg salda Brave Search (USD)",
      kagiLowBalanceUsd: "Próg salda Kagi (USD)",
      openUncensoredLowBalanceUsd: "Próg salda OpenUncensored (USD)",
      veniceAutoTopUpGraceHours:
        "Venice czas oczekiwania na automatyczne doładowanie (godziny)",
      marginFloorPct: "Dolna granica marży (%)",
      drainMultiplier: "Mnożnik wycieku (x średnia)",
      hourlySpendCapUsd: "Limit godzinowy na dostawcę ($/h)",
      minSpikeUsd: "Minimalny wydatek do oceny skoku ($)",
      refundRatePct: "Limit zwrotów (% płatności)",
      disputeCountDaily: "Spory dziennie",
      cancellationMultiplier: "Skok anulowań (x średnia)",
      cancellationMin: "Minimum anulowań do oceny skoku",
      billingGapPct: "Limit luki w rozliczeniu (% ponad naliczone)",
      alertDedupHours: "Okno powtórzeń alertu (godziny)",
      minRevenueUsd: "Minimalny dzienny przychód do oceny marży ($)",
      minCostUsd: "Minimalny dzienny koszt do oceny marży ($)",
    },
    scope: {
      all: "Wszystko",
      balances: "Tylko salda dostawców",
      revenue: "Tylko przychód",
    },
    costCoverage: {
      complete: "Pełne",
      partial: "Koszt niepełny",
      none: "Koszt nieznany",
    },
    metric: {
      stripeRevenue: "Przychód Stripe (brutto, $)",
      nowpaymentsRevenue: "Przychód NOWPayments (brutto, $)",
      netRevenue: "Przychód netto ($)",
      refunds: "Zwroty ($)",
      upstreamCost: "Koszt u dostawców ($)",
      internalBilled: "Naliczone użytkownikom ($)",
      grossMarginUsd: "Marża brutto ($)",
      grossMarginPct: "Marża brutto (%)",
      providerSpend: "Wydatki u dostawcy ($)",
      providerBalance: "Saldo u dostawcy ($)",
      providerBalanceNative: "Saldo u dostawcy (kredyty dostawcy)",
      providerCost: "Koszt dostawcy z naszych zapisów użycia ($)",
      costTotal: "Koszt dostawców łącznie ($)",
      costPaid: "Koszt dostawców płatnego użycia ($)",
      costFree: "Koszt dostawców darmowego użycia ($)",
      consumedList: "Zużyte kredyty po cenie katalogowej ($)",
      earned: "Zarobione: płatne kredyty po zapłaconej cenie ($)",
      freeList: "Zużyte darmowe kredyty po cenie katalogowej ($)",
      aiMarginUsd: "Marża AI: zarobione minus koszt dostawców ($)",
      aiMarginPct: "Marża AI (% zarobionego)",
      paidMarginUsd: "Marża płatnego użycia ($)",
      paidMarginPct: "Marża płatnego użycia (%)",
      alerts: "Wywołane alerty",
    },
  },
  marginGuard: {
    title: "Strażnik marży dostawców",
    titleShort: "Strażnik marży",
    description:
      "Codzienna kontrola ostatniej zamkniętej doby UTC: wydatki z portfela każdego dostawcy względem naszego rejestru plus próby pokryte przez nas oraz zapisany koszt każdego modelu względem pobranych kredytów. Wysyła maila na hi@ i thea@, gdy coś spadnie poniżej 30% marży netto.",
    taskName: "Strażnik marży dostawców",
    taskDescription:
      "Codziennie: wskazuje każdego dostawcę i model poniżej 30% marży netto z ostatniej zamkniętej doby UTC.",
    fields: {
      dryRun: {
        label: "Próba",
        description: "Policz i pokaż, bez wysyłki maila",
      },
    },
    response: {
      windowFrom: "Początek okresu (UTC)",
      windowTo: "Koniec okresu (UTC)",
      providersChecked: "Sprawdzeni dostawcy",
      modelsChecked: "Sprawdzone modele",
      belowTarget: "Poniżej 30% netto",
      reconcile: "Uzgodnienie portfela i koszty pokryte przez nas",
      alertsSent: "Wysłane alerty",
    },
    success: {
      title: "Kontrola marży gotowa",
      description: "Dostawcy i modele sprawdzone względem celu 30% netto",
    },
  },
  ingest: {
    title: "Pobranie danych finansowych",
    titleShort: "Pobranie",
    description:
      "Tylko do odczytu: prawdziwy przychód (Stripe, Whop, NOWPayments) i prawdziwe salda dostawców. Liczy dzienną marżę i wywołuje alerty. Nie rusza pieniędzy.",
    task: {
      balancesName: "Synchronizacja sald dostawców",
      revenueName: "Synchronizacja przychodów",
      balances:
        "Co godzinę: odczyt sald dostawców, pomiar wydatków, wykrywanie wycieków i skoków.",
      revenue:
        "Codziennie: przychód ze Stripe, Whop i NOWPayments, marża, zwroty, spory i niska marża.",
    },
    fields: {
      scope: {
        label: "Zakres",
        description: "Co pobrać",
      },
      dryRun: {
        label: "Próba",
        description: "Odczyt i obliczenia, bez zapisu i bez wysyłki",
      },
      windowDays: {
        label: "Okno przychodu (dni)",
        description: "Jak daleko wstecz pobrać przychód. Domyślnie 3.",
      },
      backfillFrom: {
        label: "Uzupełnij od (RRRR-MM-DD)",
        description:
          "Przelicz przychody i dzienne podsumowania od tej daty UTC do daty końcowej. Tryb próbny pokazuje podgląd. Zostaw puste dla zwykłego pobrania.",
      },
      backfillTo: {
        label: "Uzupełnij do (RRRR-MM-DD)",
        description: "Ostatni dzień UTC do przeliczenia. Domyślnie: dziś.",
      },
    },
    response: {
      dryRun: "Próba",
      ranAt: "Uruchomiono",
      sources: "Źródła",
      days: "Dzienna marża",
      alertsRaised: "Wywołane alerty",
      alertsSuppressed: "Stłumione alerty (duplikat)",
      alerts: "Alerty",
    },
    widget: {
      hint: "Czyta tylko nasze konta. Źródło bez endpointu jest pomijane, powód zapisany.",
      submit: "Uruchom pobranie",
      submitting: "Trwa…",
      result: "Wynik",
      resultDry: "Próba (nic nie zapisano, nic nie wysłano)",
      events: "{{count}} wierszy",
      margin: "Wpływy i wydatki u dostawców dziennie (to nie marża)",
      dayLine: "wpływy {{cash}} · wydatki u dostawców {{cost}}",
      costUnknown: "koszt nieznany",
      alerts: "Alerty: {{raised}} wywołane, {{suppressed}} stłumione",
    },
  },
  status: {
    title: "Finanse",
    titleShort: "Koszty i marża",
    description:
      "Przychód kontra koszt u dostawców: salda, marża, alerty i progi.",
    response: {
      lastIngestAt: "Ostatnia próba synchronizacji",
      lastSuccessfulIngestAt: "Ostatnia udana synchronizacja źródła",
      asOf: "Czas sprawdzenia stanu",
      sources: "Źródła",
      week: "Ostatnie 7 dni",
      days: "Dzienna marża",
      alerts: "Ostatnie alerty",
      thresholds: "Progi",
    },
    widget: {
      back: "Wróć",
      title: "Finanse",
      refresh: "Odśwież",
      runIngest: "Uruchom pobranie",
      loading: "Wczytuję finanse…",
      lastIngest: "Ostatnia próba {{when}}",
      lastSuccessful: "Ostatnia udana synchronizacja {{when}}",
      snapshot: "Ostatni odczyt od dostawcy {{when}}",
      stale: "Nieaktualny odczyt",
      noBalance: "Brak danych o saldzie",
      noSources: "Żadne źródło finansowe nie zgłosiło jeszcze danych.",
      never: "nigdy",
      neverRun: "Jeszcze nie uruchomiono",
      margin: {
        title: "Marża AI (ostatnie 7 dni)",
        earned: "Zarobione na płatnych kredytach",
        cost: "Koszt dostawców",
        margin: "Marża AI",
        pct: "Marża AI %",
        paidPct: "Marża płatnego użycia %",
        basis:
          "Zarobione = zużyte płatne kredyty po zapłaconej cenie. Koszt = koszt dostawców całego użycia, w tym {{free}} darmowych kredytów po cenie katalogowej.",
        cash: "Wpływy netto: {{net}}, opłaty płatności {{fees}}. Przepływ gotówki, nigdy nie odejmowany od kosztu dostawców.",
        cashDay: "wpływy {{net}}",
        empty: "Brak użycia w ostatnich 7 dniach.",
        missingPct: "Nic nie zarobiono",
      },
      providers: {
        title: "Salda dostawców",
        lastSpend: "Wydano od ostatniego odczytu: {{amount}}",
        lastSpendEstimate:
          "Szacunkowe wydatki od ostatniego odczytu: {{amount}}",
        previousDaySpend: "Zużycie API w dniu {{day}} (UTC): {{amount}}",
        lastNativeSpend:
          "Zużycie w API do ostatniej pełnej godziny: {{amount}}",
        noSpend: "Brak zmierzonych wydatków",
      },
      revenue: {
        title: "Źródła przychodu",
        fallback: "Zastępczo: własne zapisy",
      },
      alerts: {
        title: "Ostatnie alerty",
        empty: "Brak zapisanych alertów",
      },
      thresholds: {
        title: "Progi",
        hint: "Obowiązują wartości domyślne, dopóki nie ustawisz własnej. Alert powtarza się najwyżej raz na okno.",
        custom: "Własna wartość",
        default: "Domyślna",
        edit: "Zmień",
      },
    },
  },
  thresholds: {
    title: "Ustaw próg finansowy",
    titleShort: "Ustaw próg",
    description:
      "Nadpisuje jeden próg alertu. Wyłączone nadpisanie wraca do wartości domyślnej.",
    fields: {
      key: { label: "Próg", description: "Który limit zmienić" },
      value: { label: "Wartość", description: "Nowy limit" },
      enabled: {
        label: "Użyj tej wartości",
        description: "Wyłączone: obowiązuje domyślna",
      },
      note: {
        label: "Notatka",
        description: "Dlaczego ten limit",
        placeholder: "np. tydzień premiery, spodziewane zwroty",
      },
    },
    response: { key: "Zapisany próg" },
    widget: {
      back: "Wstecz",
      hint: "Zmiana działa od następnego pobrania.",
    },
  },
  series: {
    title: "Seria finansowa",
    titleShort: "Finanse",
    description:
      "Szeregi czasowe monitora finansów: przychód wg operatora, przychód netto, koszt u dostawców, marża, wydatki i salda dostawców, alerty.",
    fields: {
      resolution: { label: "Rozdzielczość", description: "Rozmiar przedziału" },
      range: { label: "Zakres", description: "Zakres czasu do pobrania" },
      lookback: {
        label: "Wsteczny zapas",
        description: "Słupki rozgrzewkowe przed zakresem",
      },
      metric: { label: "Metryka", description: "Którą serię rysować" },
      provider: {
        label: "Dostawca",
        description: "Filtruje wydatki i salda dostawców",
      },
      costProvider: {
        label: "Dostawca kosztów",
        description:
          "ID dostawcy API dla kosztów, np. openrouter, nano-gpt lub unattributed",
      },
      result: { label: "Seria", description: "Szereg czasowy finansów" },
      meta: { label: "Meta", description: "Metadane wykonania" },
    },
  },
  errors: {
    validation: {
      title: "Nieprawidłowe dane",
      description: "Sprawdź zaznaczone pola",
    },
    unauthorized: {
      title: "Nie zalogowano",
      description: "Zaloguj się jako admin",
    },
    forbidden: {
      title: "Tylko dla adminów",
      description: "Narzędzia finansowe wymagają roli admina",
    },
    notFound: {
      title: "Nie znaleziono",
      description: "Tego wpisu nie ma",
    },
    conflict: {
      title: "Konflikt",
      description: "Wpis się zmienił, odśwież i spróbuj ponownie",
    },
    server: {
      title: "Błąd serwera",
      description: "Nie udało się wykonać żądania",
    },
    network: {
      title: "Błąd sieci",
      description: "Żądanie nie dotarło do serwera",
    },
    unknown: {
      title: "Nieznany błąd",
      description: "Coś nieoczekiwanego się nie powiodło",
    },
    unsavedChanges: {
      title: "Niezapisane zmiany",
      description: "Najpierw zapisz lub odrzuć zmiany",
    },
    invalidThreshold: "Próg wymaga nieujemnej liczby",
    ingestFailed: "Pobranie danych finansowych nie powiodło się: {{error}}",
    backfill: {
      invalidRange:
        "Uzupełnianie wymaga poprawnej daty od, nie późniejszej niż data do (RRRR-MM-DD)",
      tooWide:
        "Zakres uzupełniania zbyt szeroki: najwyżej {{max}} dni na przebieg",
    },
  },
  success: {
    title: "Gotowe",
    description: "Zapisano",
  },
};
