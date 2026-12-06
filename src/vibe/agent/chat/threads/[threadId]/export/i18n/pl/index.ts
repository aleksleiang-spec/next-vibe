import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Czat",
  tags: {
    export: "Eksport",
  },
  get: {
    title: "Eksportuj wątek",
    titleShort: "Eksportuj",
    description:
      "Pobierz wątek jako JSON (każda wiadomość, każde wywołanie narzędzia z wynikiem, model i znacznik czasu) oraz jako czytelny zapis w Markdown. Klucze i hasła usuwamy.",
    threadId: {
      label: "Wątek",
      description: "Wątek do eksportu",
    },
    rootFolderId: {
      label: "Folder",
      description:
        "Główny folder wątku. Wątki incognito eksportujesz z tej przeglądarki.",
    },
    response: {
      title: "Tytuł",
      messageCount: "Wiadomości",
      json: "Eksport JSON",
      jsonFilename: "Nazwa pliku JSON",
      markdown: "Zapis w Markdown",
      markdownFilename: "Nazwa pliku Markdown",
    },
    errors: {
      validation: {
        title: "Nieprawidłowe żądanie",
        description: "Sprawdź ID wątku i spróbuj ponownie",
      },
      unauthorized: {
        title: "Musisz się zalogować",
        description: "Zaloguj się, żeby wyeksportować ten wątek",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Możesz eksportować tylko wątki, które możesz czytać",
      },
      notFound: {
        title: "Nie znaleziono wątku",
        description: "Ten wątek został usunięty albo nigdy nie istniał",
      },
      network: {
        title: "Błąd sieci",
        description: "Eksport nie połączył się z serwerem",
      },
      server: {
        title: "Eksport nie powiódł się",
        description: "Nie udało się wyeksportować wątku. Spróbuj ponownie.",
      },
      unknown: {
        title: "Nieoczekiwany błąd",
        description: "Eksport niespodziewanie się przerwał. Spróbuj ponownie.",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Najpierw zapisz albo odrzuć zmiany",
      },
      conflict: {
        title: "Konflikt",
        description: "Wątek zmienił się w trakcie eksportu. Spróbuj ponownie.",
      },
    },
    success: {
      title: "Eksport gotowy",
      description: "Twój wątek czeka na pobranie",
    },
  },
  markdown: {
    untitled: "Wątek bez tytułu",
    threadId: "ID wątku",
    folder: "Folder",
    created: "Utworzono",
    updated: "Ostatnia aktywność",
    exported: "Wyeksportowano",
    messages: "Wiadomości",
    model: "Model",
    toolCall: "Wywołanie narzędzia",
    arguments: "Dane wejściowe",
    result: "Wynik",
    error: "Błąd",
    roles: {
      user: "Ty",
      assistant: "Asystent",
      system: "System",
      tool: "Narzędzie",
      error: "Błąd",
    },
    folders: {
      private: "Prywatne",
      shared: "Udostępnione",
      public: "Publiczne",
      incognito: "Incognito",
      background: "W tle",
      remote: "Zdalne",
    },
  },
  widget: {
    intro:
      "JSON zawiera wszystko, łącznie z wywołaniami narzędzi i czasem. Markdown czyta się jak czat.",
    downloadJson: "Pobierz JSON",
    downloadMarkdown: "Pobierz Markdown",
    messageCount: "Wiadomości: {{count}}",
  },
  menu: {
    export: "Eksportuj",
    exportJson: "JSON (wszystkie dane)",
    exportMarkdown: "Markdown (do czytania)",
    sendToSupport: "Wyślij do wsparcia",
  },
  support: {
    dialogTitle: "Wyślij ten wątek do wsparcia",
    dialogDescription:
      "Załączyliśmy „{{title}}”. Napisz, co poszło nie tak, albo wyślij bez komentarza.",
    preparing: "Dołączamy wątek...",
  },
};
