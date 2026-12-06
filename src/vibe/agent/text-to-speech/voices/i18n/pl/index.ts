import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    voices: "Głosy",
    voiceClone: "Klonowanie głosu",
  },

  list: {
    title: "Moje głosy",
    titleShort: "Moje głosy",
    description:
      "Twoje sklonowane głosy. Każdy przeczyta dowolny tekst głosem z nagrania wzorcowego. W syntezie mowy podaj ID głosu jako customVoiceId.",
    response: {
      consent: "Zgoda",
      voices: "Głosy",
      readAloudVoiceId: "Głos do czytania odpowiedzi w czacie",
      creditsPer1000Characters: "Kredyty za 1000 znaków",
    },
    success: {
      title: "Głosy wczytane",
      description: "Twoje zapisane głosy",
    },
  },

  upload: {
    title: "Sklonuj głos",
    titleShort: "Sklonuj głos",
    description:
      "Zapisz głos z nagrania trwającego od 5 do 90 sekund. Zgodę raz potwierdza człowiek. AI nie może zrobić tego za niego.",
    fields: {
      name: {
        label: "Nazwa głosu",
        description: "Pod tą nazwą głos pojawi się na Twoich listach.",
        placeholder: "Mój głos lektora",
      },
      fileUpload: {
        title: "Nagranie wzorcowe",
        description: "MP3, WAV, M4A, OGG, WebM lub FLAC, do 10 MB.",
      },
      files: {
        label: "Nagranie",
        description:
          "Jedna osoba, wyraźna mowa, bez muzyki. Najlepiej 10 do 30 sekund.",
      },
      sampleSeconds: {
        label: "Długość nagrania (sekundy)",
        description: "Mierzona w Twojej przeglądarce przed wysłaniem.",
      },
      transcript: {
        label: "Co pada w nagraniu (opcjonalnie)",
        description: "Dokładne słowa. Dzięki nim klon brzmi wierniej.",
        placeholder: "Wpisz słowa wypowiedziane w nagraniu",
      },
      consent: {
        label: "Potwierdzam zgodę na użycie głosu",
        description:
          "Wymagane przed pierwszym wysłaniem: to Twój głos albo masz wyraźną zgodę osoby, która mówi.",
      },
    },
    response: {
      id: "ID głosu",
      name: "Nazwa głosu",
    },
    success: {
      title: "Głos zapisany",
      description:
        "Wybierz go w studiu mowy albo do czytania odpowiedzi w czacie.",
    },
  },

  update: {
    title: "Edytuj głos",
    titleShort: "Edytuj głos",
    description:
      "Zmień nazwę jednego z głosów albo ustaw go do czytania odpowiedzi w czacie.",
    fields: {
      id: {
        label: "ID głosu",
        description: "Głos, który chcesz zmienić.",
      },
      name: {
        label: "Nazwa głosu",
        description: "Nowa nazwa głosu.",
      },
      readAloud: {
        label: "Czytaj odpowiedzi w czacie tym głosem",
        description: "Odpowiedzi w czacie może czytać tylko jeden głos.",
      },
    },
    response: {
      message: "Wynik",
    },
    success: {
      title: "Głos zaktualizowany",
      description: "Zmiana zapisana.",
    },
    saved: "Głos zaktualizowany.",
  },

  remove: {
    title: "Usuń głos",
    titleShort: "Usuń głos",
    description:
      "Trwale usuwa głos razem z nagraniem wzorcowym. Gotowe już nagrania zostają.",
    fields: {
      id: {
        label: "ID głosu",
        description: "Głos do usunięcia.",
      },
    },
    response: {
      message: "Wynik",
    },
    success: {
      title: "Głos usunięty",
      description: "Głos i nagranie zniknęły.",
    },
    deleted: "Głos usunięty.",
  },

  block: {
    title: "Zablokuj głos",
    titleShort: "Zablokuj głos",
    description:
      "Tylko dla adminów. Zablokowany głos już nie mówi, a jego właściciel widzi powód.",
    fields: {
      id: {
        label: "ID głosu",
        description: "Głos do zablokowania lub odblokowania.",
      },
      blocked: {
        label: "Zablokowany",
        description: "Włączone blokuje głos, wyłączone zdejmuje blokadę.",
      },
      reason: {
        label: "Powód",
        description: "Widoczny dla właściciela głosu.",
        placeholder: "Zgłoszony jako podszywanie się",
      },
    },
    response: {
      message: "Wynik",
    },
    success: {
      title: "Blokada zapisana",
      description: "Status blokady zaktualizowany.",
    },
    blockedDone: "Głos zablokowany.",
    unblockedDone: "Blokada zdjęta.",
  },

  consent: {
    title: "Zanim dodasz pierwszy głos",
    text: "To mój głos albo osoba, do której należy, wyraźnie pozwoliła mi go sklonować. Nie użyję go, żeby się pod kogoś podszywać, kogoś oszukać lub nękać. unbottled.ai zapisuje to potwierdzenie z godziną, moim kontem i adresem IP i może zablokować głosy używane do nadużyć.",
    accept: "Potwierdzam",
  },

  errors: {
    validation: {
      title: "Sprawdź dane",
      description: "Brakuje niektórych pól albo są niepoprawne.",
    },
    unauthorized: {
      title: "Zaloguj się, żeby korzystać ze swoich głosów",
      description: "Do klonowania głosu potrzebujesz konta.",
    },
    forbidden: {
      title: "Brak dostępu",
      description: "Nie możesz zmienić tego głosu.",
    },
    notFound: {
      title: "Nie znaleziono głosu",
      description: "Został usunięty albo należy do kogoś innego.",
    },
    server: {
      title: "Coś się zepsuło po naszej stronie",
      description: "Spróbuj ponownie za chwilę.",
    },
    unknown: {
      title: "Nieoczekiwany błąd",
      description: "Spróbuj ponownie za chwilę.",
    },
    network: {
      title: "Brak połączenia",
      description: "Sprawdź połączenie i spróbuj ponownie.",
    },
    conflict: {
      title: "Już istnieje",
      description: "Ta zmiana koliduje z Twoimi zapisanymi głosami.",
    },
    unsavedChanges: {
      title: "Niezapisane zmiany",
      description: "Najpierw zapisz albo odrzuć zmiany.",
    },
    consentRequired:
      "Najpierw potwierdź zgodę: to Twój głos albo masz zgodę osoby, która mówi.",
    fileMissing: "Wybierz nagranie.",
    fileTooLarge: "Nagranie ma więcej niż 10 MB.",
    fileTooSmall: "Nagranie jest za małe, żeby zawierać głos.",
    unsupportedType:
      "Ten typ pliku nie jest obsługiwany. Użyj MP3, WAV, M4A, OGG, WebM lub FLAC.",
    tooShort: "Nagranie jest krótsze niż {{seconds}} s.",
    tooLong: "Nagranie jest dłuższe niż {{seconds}} s.",
    limitReached: "Masz już {{max}} głosów, to limit. Najpierw usuń jeden.",
    uploadFailed: "Nie udało się zapisać nagrania. Spróbuj ponownie.",
    blocked: "Ten głos jest zablokowany: {{reason}}",
    blockedNoReason: "Ten głos został zablokowany z powodu nadużycia.",
    sampleMissing:
      "Brakuje nagrania wzorcowego tego głosu. Wyślij je ponownie.",
  },

  widget: {
    loading: "Wczytujemy Twoje głosy",
    loadFailed: "Nie udało się wczytać Twoich głosów.",
    retry: "Spróbuj ponownie",
    back: "Wstecz",
    signIn: "Zaloguj się, żeby sklonować głos",
    signInHint:
      "Klonowanie wymaga konta. Dzięki temu każdy głos ma potwierdzonego właściciela.",
    emptyTitle: "Nie masz jeszcze głosów",
    emptyHint:
      "Wyślij 10 do 30 sekund nagrania jednej osoby. Potem ten głos przeczyta dowolny tekst.",
    addVoice: "Dodaj głos",
    measuring: "Mierzymy nagranie",
    duration: "{{seconds}} s",
    durationUnknown: "Nie da się odczytać długości. Użyj MP3 lub WAV.",
    save: "Zapisz głos",
    saving: "Zapisywanie",
    cancel: "Anuluj",
    price: "{{credits}} kredytów za 1000 znaków",
    seconds: "Nagranie {{seconds}} s",
    created: "Dodano {{date}}",
    blockedBadge: "Zablokowany",
    readAloudBadge: "Czyta odpowiedzi w czacie",
    useForReadAloud: "Czytaj odpowiedzi w czacie",
    stopReadAloud: "Przestań czytać odpowiedzi",
    delete: "Usuń",
    deleteTitle: "Usunąć {{name}}?",
    deleteDescription:
      "Głos i nagranie wzorcowe zostaną trwale usunięte. Gotowe już nagrania zostają.",
    deleteConfirm: "Usuń głos",
    voiceId: "ID głosu: {{id}}",
    count: "{{count}} z {{max}} głosów",
    consentAccepted: "Zgoda potwierdzona {{date}}",
  },

  picker: {
    label: "Twoje głosy",
    none: "Bez sklonowanego głosu",
    manage: "Zarządzaj moimi głosami",
    hide: "Ukryj moje głosy",
    hint: "Sklonuj głos z krótkiego nagrania i wybierz go tutaj.",
  },
};
