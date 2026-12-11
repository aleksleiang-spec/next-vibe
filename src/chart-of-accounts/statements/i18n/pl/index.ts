import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Sprawozdanie finansowe",
  description:
    "Sporządź bilans i rachunek zysków i strat z zaksięgowanych zapisów. Przed eksportem sprawdź oba lata obrotowe.",
  company: "Jednostka",
  year: "Rok rozpoczęcia roku obrotowego",
  classification: "Kategoria wielkości według lokalnych przepisów",
  country: "Kraj",
  currency: "Waluta funkcjonalna",
  current: "Bieżący rok",
  previous: "Poprzedni rok",
  form: "Formularz urzędowy",
  lines: "Pozycje sprawozdania",
  accounts: "Konta księgi głównej",
  checks: "Różnice uzgodnień (rok bieżący / poprzedni)",
  blockers: "Sprawy do wyjaśnienia",
  downloadWorksheet: "Pobierz arkusz z dowodami",
  downloadXml: "Pobierz zweryfikowany XML",
  reviewToken: "Suma kontrolna arkusza",
  preparedAt: "Data sporządzenia arkusza",
  ready: "Arkusz sprawozdania jest gotowy",
  export: "Sprawdź dane przed eksportem XML",
  exportDescription:
    "Wskaż dokumentację księgową i zweryfikuj dane sprawozdania ze schematem urzędowym.",
  review: "Numer roboczej dokumentacji księgowej",
  notes: "Numer zatwierdzonej informacji dodatkowej",
  largeSchedules:
    "Numer zestawienia zmian w kapitale i rachunku przepływów pieniężnych",
  reviewed: "Potwierdzam sprawdzenie obu lat i danych do złożenia.",
  nace: "SK NACE (np. 62.01.0)",
  street: "Ulica siedziby",
  buildingNumber: "Numer budynku",
  registrationReference: "Rejestr handlowy i numer wpisu",
  preparedOn: "Data sporządzenia sprawozdania",
  approvedOn: "Data zatwierdzenia (jeśli zatwierdzone)",
  prepare: "Sporządź arkusz",
  validate: "Sprawdź i przygotuj XML",
  validated: "Plik XML zgodny ze schematem urzędowym",
  attachNotes:
    "Przy składaniu dołącz zatwierdzoną informację dodatkową osobno. Zachowaj arkusz razem z plikiem XML.",
  filing: "Otwórz wersję roboczą w rejestrze złożeń",
  checklist:
    "Sprawdź kategorię jednostki, podstawę sporządzenia, obowiązek badania, ujawnienia, bilans otwarcia, dane porównawcze, analitykę kont, brak niedozwolonej kompensaty, wycenę walut oraz korekty podatkowe i wyceny. Dla zwykłego formularza potwierdź, że ustawowy obrót netto wynika wyłącznie z przypisanej sprzedaży. Wskaż zweryfikowane podkłady i gotową informację dodatkową.",
  sources: "Źródła urzędowe",
  effectiveFrom: "Formularz obowiązuje od",
  mappedDates: "Okres zweryfikowanego przypisania kont",
  rules: "Przepisy rachunkowości",
  measure: "Rozporządzenie Ministerstwa Finansów",
  act: "Ustawa o rachunkowości",
  instructions: "Instrukcja urzędowa",
  schema: "Urzędowy XSD i SHA-256",
  copied: "Skopiowano",
  copyFailed: "Kopiowanie nie powiodło się",
  copyWorksheet: "Skopiuj arkusz",
  copyXml: "Skopiuj XML",
  unavailable: "Brak danych",
  balance: "Bilans",
  income: "Rachunek zysków i strat",
  trace: "Konta źródłowe",
  turnover: "Obrót netto",
  size: {
    micro: "Jednostka mikro",
    small: "Mała jednostka (formularz zwykły)",
    large: "Duża jednostka (formularz zwykły)",
  },
  check: {
    trial: "Różnica obrotów Wn i Ma",
    balance: "Aktywa pomniejszone o zobowiązania, kapitał i wynik",
    result: "Różnica wyniku z bilansu i z rachunku zysków i strat",
  },
  errors: {
    forbidden:
      "Dostęp ma aktywny księgowy, administrator lub właściciel jednostki.",
    invalid: "Sprawdź jednostkę, rok obrotowy i dane do złożenia.",
    missing: "Jednostka lub zakres sprawozdania są niedostępne.",
    conflict: "Tych danych nie można użyć do sporządzenia sprawozdania.",
    server: "Nie udało się sporządzić sprawozdania. Spróbuj ponownie.",
    changed: "Sporządź arkusz ponownie i sprawdź aktualne kwoty.",
  },
  blocker: {
    entity:
      "Ten formularz jest przeznaczony dla uprawnionych spółek. Dla działalności jednoosobowej użyj arkusza księgi głównej.",
    country:
      "Brak zweryfikowanego układu sprawozdania dla tego kraju. Sprawdź arkusz z księgi głównej.",
    fiscal: "Potwierdź początek roku obrotowego i wybierz rok zakończony.",
    classification:
      "Ustal kategorię wielkości jednostki zgodnie z właściwymi przepisami.",
    effective:
      "Formularz lub przypisanie kont nie zostały zweryfikowane dla tych dat.",
    comparative:
      "W poprzednim roku brakuje okresów księgowych lub okresy się nakładają.",
    periods:
      "W bieżącym roku brakuje okresów księgowych lub okresy się nakładają.",
    open: "Zamknij ten okres przed eksportem XML.",
    draft: "Zaksięguj lub wyjaśnij ten zapis roboczy przed eksportem.",
    empty: "W tym roku brak zaksięgowanych zapisów potwierdzających kwoty.",
    limit:
      "Osiągnięto limit zapisów. Pełne uzgodnienie ksiąg jest niedostępne.",
    currency: "Sprawdź walutę funkcjonalną. Słowacki eksport wymaga EUR.",
    valuation:
      "W tej pozycji brakuje kwoty w walucie funkcjonalnej. Sprawdź kurs i wycenę.",
    journal:
      "Sprawdź poprawność zapisu, przypisanie do jednostki i okresu oraz równowagę Wn i Ma.",
    mapping: "Dla tego konta trzeba zweryfikować przypisanie do sprawozdania.",
    maturity:
      "Udokumentuj terminy wymagalności, kontrahentów oraz rozbicie sald Wn i Ma.",
    correction:
      "Udokumentuj wartość brutto, amortyzację, odpisy lub wycenę tego konta.",
    allocation:
      "Uzgodnij otwarcie, zamknięcie lub rozliczenie wyniku z poprzedniego roku na tym koncie.",
    sign: "Konto ma saldo po przeciwnej stronie. Sprawdź przeksięgowanie i kompensaty.",
    trial: "Suma zapisów Wn różni się od sumy zapisów Ma.",
    balance:
      "Aktywa różnią się od kapitału i zobowiązań po uwzględnieniu wyniku.",
    result:
      "Wynik bilansu i rachunku zysków i strat nie zgadza się z księgami.",
    rounding:
      "Sumy w pełnych euro nie są zgodne. Sprawdź zaokrąglenia w sprawozdaniu bez zmiany zapisów.",
    review: "Wskaż dokumentację przeglądu księgowego i potwierdź sprawdzenie.",
    notes: "Wskaż osobno przygotowaną informację dodatkową.",
    largeSchedules:
      "Wskaż dokumentację przepływów pieniężnych i zmian w kapitale własnym w informacji dodatkowej dużej jednostki.",
    identity:
      "Sprawdź nazwę, DIČ, IČO, adres, SK NACE, rejestr i daty sprawozdania.",
    validator:
      "Nie udało się sprawdzić pliku z urzędowym XSD. Plik XML nie powstał.",
    changed:
      "Po weryfikacji zmieniła się jednostka, zakres lub księgi. Sporządź arkusz ponownie.",
  },
};
