import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Konserwacja",
  },
  post: {
    title: "Czyszczenie plików incognito i gości",
    titleShort: "Okres przechowywania plików",
    description:
      "Pliki z czatów incognito i narzędzi używanych w trybie gościa są usuwane po czterech miesiącach. Ten sam termin dotyczy plików incognito utworzonych po zalogowaniu.",
    container: {
      title: "Czyszczenie plików incognito i gości",
      description: "Uruchom lub sprawdź czyszczenie",
    },
    fields: {
      batchSize: {
        label: "Maks. usunięć",
        description:
          "Górny limit plików usuwanych w jednym przebiegu. Reszta poczeka na kolejny.",
      },
      dryRun: {
        label: "Próba na sucho",
        description:
          "Policz i zapisz w logu, co zostałoby usunięte, nic nie usuwaj",
      },
    },
    response: {
      cutoff: "Data graniczna",
      namespacesScanned: "Sprawdzone przestrzenie",
      storedThreadNamespaces: "Pominięte zapisane wątki",
      filesScanned: "Sprawdzone pliki",
      eligibleFiles: "Pliki do usunięcia",
      eligibleBytes: "Bajty do usunięcia",
      filesDeleted: "Usunięte pliki",
      bytesDeleted: "Usunięte bajty",
      skippedTooNew: "Zachowane: w okresie przechowywania",
      skippedUserOwned: "Zachowane: przypisane do konta",
      skippedUnowned: "Zachowane: bez właściciela",
      skippedAccountLead: "Zachowane: pliki ze Studia powiązane z kontem",
      deferred: "Przeniesione na kolejny przebieg",
      failed: "Nieudane",
      rowsDeleted: "Usunięte wpisy Studia",
      scanComplete: "Skanowanie zakończone",
      executionTimeMs: "Czas wykonania (ms)",
    },
    success: {
      title: "Czyszczenie zakończone",
      description: "Sprawdzono terminy przechowywania plików",
    },
  },
  errors: {
    scheduledOnly:
      "Pliki może usuwać tylko zaplanowane zadanie w środowisku produkcyjnym.",
    failed: "Czyszczenie plików nie powiodło się: {{error}}",
    server: {
      title: "Błąd czyszczenia",
      description: "Czyszczenie plików nie powiodło się",
    },
  },
  task: {
    name: "Czyszczenie plików incognito i gości",
    description:
      "Codziennie usuwa pliki z czatów incognito i narzędzi używanych w trybie gościa, jeśli minął termin ich przechowywania.",
  },
};
