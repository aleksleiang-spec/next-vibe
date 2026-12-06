import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Konserwacja",
  },
  post: {
    title: "Pliki usuniętych czatów",
    titleShort: "Czyszczenie plików czatów",
    description:
      "Znajduje pliki, których czat już nie istnieje, i je usuwa. Pliki czatów oznaczonych jako usunięte zawsze, nieprzypisane tylko na wyraźne życzenie.",
    container: {
      title: "Pliki usuniętych czatów",
      description: "Sprawdź lub usuń pozostałe pliki czatów",
    },
    fields: {
      dryRun: {
        label: "Próba",
        description: "Policz osierocone pliki, niczego nie usuwaj",
      },
      includeUntracked: {
        label: "Uwzględnij nieprzypisane",
        description:
          "Usuń też pliki konta w folderach, na które nie wskazuje żaden czat, wynik Studio ani zadanie API",
      },
      minAgeDays: {
        label: "Minimalny wiek (dni)",
        description: "Nieprzypisane pliki muszą mieć co najmniej tyle dni",
      },
      maxNamespaces: {
        label: "Maks. folderów na przebieg",
        description: "Przestań usuwać po tylu folderach czatów",
      },
    },
    response: {
      namespacesScanned: "Sprawdzone foldery",
      storedThreads: "Istniejące czaty",
      tombstonedOrphans: "Usunięte czaty z plikami",
      untrackedOrphans: "Nieprzypisane foldery",
      skipped: "Pominięte foldery",
      filesMatched: "Osierocone pliki",
      bytesMatched: "Osierocone bajty",
      namespacesDeleted: "Opróżnione foldery",
      filesDeleted: "Usunięte pliki",
      bytesDeleted: "Usunięte bajty",
      failed: "Nieudane",
      limitReached: "Osiągnięto limit",
      scanComplete: "Skanowanie pełne",
      executionTimeMs: "Czas wykonania (ms)",
    },
    success: {
      title: "Czyszczenie gotowe",
      description: "Czyszczenie plików czatów zakończone",
    },
  },
  errors: {
    failed: "Czyszczenie plików czatów nie powiodło się: {{error}}",
    server: {
      title: "Błąd czyszczenia",
      description: "Czyszczenie plików czatów nie powiodło się",
    },
  },
  task: {
    name: "Pliki usuniętych czatów",
    description: "Codzienne usuwanie plików czatów usuniętych na tej instancji",
  },
};
