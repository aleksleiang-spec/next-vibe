import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    studio: "Media Studio",
    history: "Historia",
  },
  get: {
    title: "Twoje generacje",
    titleShort: "Generacje",
    description:
      "Obrazy, wideo, muzyka, efekty dźwiękowe, mowa i transkrypcje ze Studia, z czatu i przez API. Najnowsze na górze.",
    fields: {
      kind: {
        label: "Typ",
        description:
          "image, video, music, sound, speech lub transcribe. Zostaw puste, żeby zobaczyć wszystko.",
      },
      cursor: {
        label: "Kursor strony",
        description:
          "Zostaw puste, żeby zobaczyć najnowsze wyniki. Aby iść dalej, podaj nextCursor z poprzedniej strony.",
      },
    },
    response: {
      deletable: "Można usunąć",
      items: "Generacje",
      id: "ID",
      kind: "Typ",
      title: "Prompt",
      createdAt: "Utworzono",
      status: "Status",
      url: "Plik",
      transcript: "Transkrypcja",
      credits: "Kredyty",
      model: "Model",
      settings: "Ustawienia",
      source: "Źródło",
      threadId: "Wątek",
      rootFolderId: "Folder",
      nextCursor: "Kursor następnej strony",
    },
    success: {
      title: "Historia wczytana",
      description: "Oto Twoje generacje.",
    },
    errors: {
      validation: {
        title: "Nieprawidłowy filtr",
        description: "Sprawdź typ i stronę, potem spróbuj ponownie.",
      },
      unauthorized: {
        title: "Nie jesteś zalogowany",
        description: "Zaloguj się, żeby zobaczyć swoje generacje.",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Widzisz tylko własne generacje.",
      },
      notFound: {
        title: "Pusto",
        description: "Żadna generacja nie pasuje do tego filtra.",
      },
      server: {
        title: "Historia niedostępna",
        description: "Nie udało się wczytać historii. Spróbuj za chwilę.",
      },
      network: {
        title: "Brak połączenia",
        description: "Sprawdź połączenie i spróbuj ponownie.",
      },
      unknown: {
        title: "Coś poszło nie tak",
        description: "Nie udało się wczytać historii. Spróbuj ponownie.",
      },
      conflict: {
        title: "Historia się zmieniła",
        description: "Odśwież, żeby zobaczyć najnowsze wyniki.",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Najpierw zapisz albo odrzuć zmiany.",
      },
    },
  },
  delete: {
    title: "Usuń multimedia",
    action: "Usuń",
    description: "Trwale usuń wybraną pozycję z Media Studio.",
    confirmTitle: "Usunąć tę pozycję?",
    confirmDescription:
      "Pozycja zniknie na stałe z biblioteki. Jeśli przechowujemy jej plik, też go usuniemy.",
    cancel: "Anuluj",
    deleted: "Pozycja usunięta",
    failed: "Nie udało się usunąć tej pozycji. Spróbuj ponownie.",
    notFound: "Ta pozycja nie istnieje lub nie masz do niej dostępu.",
    inProgress: "Poczekaj na zakończenie generowania, a potem usuń pozycję.",
    invalid: "Podaj identyfikator i źródło pozycji z media-history.",
    idHint: "Identyfikator pozycji w Twojej bibliotece.",
    sourceHint: "Miejsce utworzenia pozycji.",
    unavailable: "Multimedia usunięte lub niedostępne",
  },
  widget: {
    title: "Twoje generacje",
    titles: {
      image: "Twoje obrazy",
      video: "Twoje filmy",
      music: "Twoje utwory",
      sound: "Twoje efekty dźwiękowe",
      speech: "Twoje nagrania głosowe",
      transcribe: "Twoje transkrypcje",
    },
    count: "{{count}} łącznie",
    error: "Nie udało się wczytać historii.",
    retry: "Odśwież",
    loadMore: "Pokaż więcej",
    loadingMore: "Ładowanie",
    loadMoreFailed: "Nie udało się wczytać kolejnych wyników.",
    endOfList: "To już wszystko.",
    moreHint:
      "Wyświetlono {{shown}} z {{count}}. Starsze wyniki: kursor {{cursor}}",
    emptyTitle: "Jeszcze nic tu nie ma",
    emptyHint: "Każdy wynik trafia tutaj, gotowy do pobrania.",
    emptyKindHint:
      "Twój pierwszy wynik pojawi się tu, gdy tylko będzie gotowy.",
    runAgain: "Powtórz",
    editImage: "Edytuj obraz",
    upscaleImage: "Powiększ obraz",
    upscaled: "Powiększenie {{title}}",
    download: "Pobierz",
    copyPrompt: "Kopiuj prompt",
    copied: "Skopiowano",
    copyFailed: "Kopiowanie zablokowane",
    openInChat: "Otwórz w czacie",
    continueInChat: "Kontynuuj w czacie",
    chatPrompt: "Oto, co zrobiłem: {{url}}\n\nPrompt: {{prompt}}",
    open: "Otwórz w pełnym rozmiarze",
    credits: "{{amount}} kredytów",
    source: {
      studio: "w Studio",
      chat: "w czacie",
      api: "przez API",
    },
    status: {
      queued: "W kolejce",
      running: "Generuję",
      saving: "Zapisuję plik",
      completed: "Gotowe",
      failed: "Nie udało się",
    },
    pendingHint: "Wideo i muzyka mogą zająć kilka minut.",
    kinds: {
      image: "Obraz",
      video: "Wideo",
      music: "Muzyka",
      sound: "Dźwięk",
      speech: "Mowa",
      transcribe: "Transkrypcja",
    },
  },
};
