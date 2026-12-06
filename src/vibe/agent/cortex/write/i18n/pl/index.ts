import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  post: {
    title: "Zapisz plik",
    titleShort: "Zapisz plik",
    description: "Zapisz plik. Podaj ścieżkę i treść - gotowe.",
    dynamicTitle: "Zapisano: {{path}}",
    status: {
      loading: "Zapisywanie...",
      done: "Zapisano",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Ścieżka",
        description:
          "Gdzie zapisać. Polskie korzenie: /wspomnienia/, /dokumenty/. Przykład: /dokumenty/notatki/pomysly.md. Zamiast % i _ używaj myślników.",
      },
      content: {
        label: "Treść",
        description: "Co zapisać (Markdown)",
      },
      createParents: {
        label: "Twórz foldery",
        description: "Utwórz brakujące foldery po drodze",
      },
    },
    submitButton: {
      label: "Zapisz",
      loadingText: "Zapisywanie...",
    },
    response: {
      path: { content: "Ścieżka" },
      size: { text: "Rozmiar" },
      created: { text: "Nowy plik" },
      updated: { text: "Zaktualizowano" },
      updatedAt: { content: "Zaktualizowano" },
      content: { content: "Treść" },
    },
    errors: {
      invalidFilePath:
        "Użyj krótkiej ścieżki do pliku. Nadaj folderom nazwy i pomiń kolejne kropki oraz znaki sterujące.",
      pathWildcards: "Zastąp znaki % w ścieżce pliku myślnikami.",
      pathNeedsFileName:
        "Dodaj nazwę pliku do ścieżki folderu, np. notatki.md.",
      validation: {
        title: "Błędne dane",
        description: "Sprawdź ścieżkę i treść",
      },
      network: { title: "Offline", description: "Brak połączenia z serwerem" },
      unauthorized: {
        title: "Niezalogowany",
        description: "Najpierw się zaloguj",
      },
      forbidden: {
        title: "Tylko odczyt",
        description: "Ta ścieżka jest tylko do odczytu",
      },
      notFound: {
        title: "Brak folderu",
        description: "Folder nadrzędny nie istnieje",
      },
      server: { title: "Błąd serwera", description: "Coś poszło nie tak" },
      unknown: { title: "Błąd", description: "Coś poszło nie tak" },
      unsavedChanges: {
        title: "Niezapisane",
        description: "Najpierw zapisz lub odrzuć",
      },
      conflict: { title: "Już istnieje", description: "Coś tam już jest" },
    },
    success: {
      title: "Zapisano",
      description: "Plik zapisany",
    },
  },
};
