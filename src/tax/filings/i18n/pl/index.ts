import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Wróć",
  list: {
    title: "Rejestr zgłoszeń",
    description:
      "Sprawdzaj zgłoszenia i oryginały potwierdzeń według firmy i okresu.",
    empty: "Brak zgłoszeń dla wybranego zakresu.",
    chooseCompany: "Wybierz firmę, aby sprawdzić jej zgłoszenia.",
    loading: "Wczytywanie historii zgłoszeń…",
    clearPeriod: "Wszystkie okresy",
    previous: "Poprzednia",
    page: "Strona {{page}}",
    next: "Następna",
    total: "Zgłoszenia",
  },
  draft: {
    title: "Nowy projekt zgłoszenia",
    description:
      "Wybierz rodzaj zgłoszenia, okres i tryb. Rejestr zachowa kopię wybranego pliku.",
    save: "Zapisz projekt",
    saved: "Projekt zapisany",
    statementDates: "Wpisz obie daty w formacie RRRR-MM-DD.",
    vatPeriod:
      "Wpisz RRRR-MM, od RRRR-Q1 do RRRR-Q4 albo RRRR dla zgłoszenia rocznego.",
    controlHelp:
      "Zostaw pole pliku puste, aby utworzyć zwykły KVDPH z raportu. Przy korekcie lub zastąpieniu potwierdzonego zgłoszenia dołącz urzędowy plik XML.",
    attachmentHelp:
      "Dołącz dokładnie ten plik PDF lub XML, który złożysz. Wpisz widoczny w nim kod formularza. Limit 2 MiB.",
  },
  actions: {
    title: "Czynność dotycząca zgłoszenia",
    description: "Wybierz czynność i sprawdź dane zgłoszenia.",
    export: "Przygotuj plik do pobrania",
    simulate: "Uruchom symulację",
    confirm: "Zapisz potwierdzenie urzędu",
    saved: "Zgłoszenie zaktualizowane",
    save: "Zastosuj",
    exportHelp:
      "Złóż zapisany plik we właściwym portalu. Zachowaj pozytywne potwierdzenie urzędu, aby je tu wpisać.",
    simulationHelp: "Symulacja działa lokalnie i nadaje numer testowy.",
    confirmedHelp:
      "Osoba obsługująca zgłoszenie zapisała pozytywne potwierdzenie wskazanego urzędu.",
    receiptHelp:
      "Wpisz daty w formacie RRRR-MM-DD i dołącz oryginał pozytywnego potwierdzenia w PDF lub XML (do 2 MiB).",
    attest:
      "Sprawdziłem, że pozytywne potwierdzenie urzędu dotyczy tej firmy, tego okresu i dokładnie tego pliku.",
    saveOriginal: "Zapisz oryginał pliku",
    portal: "Portal zgłoszeń",
    guide: "Oficjalna instrukcja eDane",
    form: "Urzędowy formularz lub instrukcja",
    report: "Otwórz raport źródłowy",
    replace: "Utwórz zgłoszenie zastępcze",
    correct: "Utwórz korektę",
  },
  original: {
    title: "Oryginał potwierdzenia urzędu",
    description: "Pobierz plik dołączony przy rejestrowaniu potwierdzenia.",
  },
  fields: {
    company: "Firma",
    filing: "ID zgłoszenia",
    country: "Kraj",
    kind: "Rodzaj zgłoszenia",
    mode: "Tryb",
    status: "Status",
    source: "Źródło pliku",
    period: "Okres VAT",
    from: "Początek okresu",
    to: "Koniec okresu",
    form: "Kod formularza",
    formFrom: "Formularz ważny od",
    formTo: "Formularz ważny do",
    previous: "ID poprzedniego zgłoszenia",
    relation: "Powiązanie",
    artifact: "Plik zgłoszenia",
    mediaType: "Typ pliku",
    original: "Oryginał pliku",
    sha256: "SHA-256",
    created: "Zapisano projekt",
    operator: "Osoba odpowiedzialna",
    platform: "Kanał dostępu",
    downloaded: "Udostępniono plik",
    resolved: "Zapisano wynik",
    successor: "ID kolejnego zgłoszenia",
    simulation: "Numer symulacji",
    reference: "Numer potwierdzenia urzędu",
    issuer: "Urząd wystawiający",
    submitted: "Data złożenia",
    acknowledged: "Data potwierdzenia",
    receipt: "Pozytywne potwierdzenie urzędu",
    page: "Strona",
  },
  kinds: {
    vat: "Deklaracja VAT",
    control: "Kontrolna informacja VAT",
    statements: "Sprawozdanie finansowe",
  },
  modes: {
    manual: "Złożenie ręczne",
    sandbox: "Lokalne środowisko testowe",
  },
  statuses: {
    draft: "Projekt",
    downloaded: "Pobrane",
    simulated: "Symulowane",
    confirmed: "Potwierdzone przez operatora",
  },
  relations: {
    correction: "Korekta zgłoszenia",
    replacement: "Zastępuje zgłoszenie",
  },
  sources: {
    report: "Utworzono z raportu",
    operator: "Oryginał dołączony przez operatora",
  },
  errors: {
    invalid: "Sprawdź dane zgłoszenia.",
    forbidden: "Ta czynność wymaga odpowiednich uprawnień w firmie.",
    missing: "Brak zgłoszenia lub oryginału dla tej firmy i tego ID.",
    conflict:
      "Czynność koliduje ze stanem zgłoszenia, powiązanym zgłoszeniem lub potwierdzeniem.",
    server: "Operacja się nie powiodła. Spróbuj ponownie.",
    unsaved: "Sprawdź niezapisane zmiany.",
    period: "Podaj okres właściwy dla tego rodzaju zgłoszenia.",
    previous:
      "Wybierz wcześniejsze zgłoszenie tej samej firmy, dla tego samego formularza, okresu i trybu.",
    artifact: "Dołącz właściwy plik PDF lub XML i sprawdź kod formularza.",
    control:
      "Informacja kontrolna musi być zgodna z aktualnym wzorem, danymi firmy, okresem i wariantem zgłoszenia oraz przejść sprawdzenie XSD.",
    receipt:
      "Dołącz pozytywne potwierdzenie urzędu. Sprawdź jego numer, daty i sumę kontrolną pliku zgłoszenia.",
  },
};
