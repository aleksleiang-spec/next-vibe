import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Sprawdź",
  edit: "Edytuj",
  checking: "Sprawdzamy warunki…",
  confirming: "Potwierdzamy…",
  checkStatus: "Sprawdź status",
  uncertain:
    "Wynik potwierdzenia jest nieznany. Sprawdź status przed kolejną próbą.",
  unavailable: "Nie udało się sprawdzić działania. Spróbuj ponownie.",
  invalidSelection: "Wybór się zmienił. Sprawdź go ponownie.",
  latestResult: "Ostatni wynik",
  previousResult: "Poprzedni wynik",
  resultReady: "Wynik jest gotowy",
  result: "Wynik",
  resultWithTitle: "{{title}}: zakończono",
  reference: "Numer referencyjny",
  entered: "Wpisano ręcznie",
  fromRecord: "Z rekordu",
  grantReview: "Sprawdź przyznanie kredytów",
  grantConfirm: "Przyznaj {{amount}} kredytów dla {{target}}",
  grantDone: "Konto {{target}} otrzymało {{amount}} kredytów.",
  grantRange: "Wpisz liczbę całkowitą od 1 do 10 000.",
  grantIneligible: "Nie można przyznać kredytów na to konto.",
  keyCreateReview: "Sprawdź nowy klucz API",
  keyCreateCapped: "Utwórz {{name}} z miesięcznym limitem {{amount}} kredytów",
  keyCreateUncapped: "Utwórz {{name}} bez limitu miesięcznego",
  keyCreated: "Klucz API {{name}} jest gotowy.",
  keyNameInvalid: "Wpisz nazwę o długości od 1 do 100 znaków.",
  keyCapInvalid:
    "Wpisz liczbę całkowitą od 1 do 100 000 lub zostaw limit pusty.",
  keyIneligible:
    "To konto potrzebuje płatnego dostępu, aby utworzyć klucz API.",
  keyActiveLimit: "Unieważnij aktywny klucz przed utworzeniem nowego.",
  keyRevokeReview: "Sprawdź unieważnienie",
  keyRevokeConfirm: "Unieważnij {{name}}",
  keyRevoked: "Klucz API {{name}} został unieważniony.",
  keyUnavailable: "Tego klucza nie można już unieważnić.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Przyznaj kolejne kredyty",
  keySecretUnavailable:
    "Klucz już istnieje. Jego tajna wartość była dostępna tylko raz.",
};
