import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Czat",
  tags: {
    threads: "Wątki",
    folders: "Foldery",
    files: "Pliki",
    messages: "Wiadomości",
    characters: "Skille",
    memories: "Wspomnienia",
    favorites: "Ulubione",
    credits: "Kredyty",
    balance: "Saldo",
    permissions: "Uprawnienia",
    hotkey: "Skrót klawiszowy",
    cli: "CLI",
    speech: "Mowa",
    sharing: "Udostępnianie",
    settings: "Ustawienia",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Prywatny",
      shared: "Udostępniony",
      public: "Publiczny",
      incognito: "Incognito",
      background: "W tle",
      remote: "Zdalne",
    },
    foldersShort: {
      private: "Prywatny",
      shared: "Udostępniony",
      public: "Publiczny",
      incognito: "Incognito",
      background: "W tle",
      remote: "Zdalne",
    },
  },
  enums: {
    role: {
      user: "Użytkownik",
      assistant: "Asystent",
      system: "System",
      tool: "Narzędzie",
      error: "Błąd",
    },
    threadModerationStatus: {
      visible: "Widoczny",
      underReview: "W weryfikacji",
      removed: "Usunięty",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Treści nielegalne",
      abuse: "Nadużycie lub nękanie",
      csamFlag: "Zagrożenie bezpieczeństwa dzieci",
      other: "Inne",
    },
    threadModerationAction: {
      dismiss: "Odrzuć zgłoszenia (przywróć)",
      remove: "Usuń treść",
      banAuthor: "Usuń i zbanuj autora",
    },
    threadStatus: {
      active: "Aktywny",
      archived: "Zarchiwizowany",
      deleted: "Usunięty",
    },
    viewMode: {
      linear: "Liniowy",
      threaded: "Wątkowy",
      flat: "Płaski",
      debug: "Debug",
    },
  },
  components: {
    sidebar: {
      login: "Zaloguj się",
      logout: "Wyloguj się",
      footer: {
        account: "Konto",
        profile: "Profil",
        balance: "Saldo",
        buy: "Kup",
        freeCreditsLeft: "Darmowe kredyty",
      },
    },
    credits: {
      credit: "{{count}} kredyt",
      credits: "{{count}} kredytów",
    },
    navigation: {
      subscription: "Subskrypcja i Kredyty",
      referral: "Program Poleceń",
      help: "Pomoc",
      about: "O nas",
    },
    confirmations: {
      deleteMessage: "Czy na pewno chcesz usunąć tę wiadomość?",
    },
    welcomeTour: {
      authDialog: {
        title: "Odblokuj prywatne i udostępnione foldery",
        description:
          "Zarejestruj się lub zaloguj, aby uzyskać dostęp do prywatnych i udostępnionych folderów. Twoje czaty będą synchronizowane między urządzeniami.",
        continueTour: "Kontynuuj wycieczkę",
        signUp: "Zarejestruj się / Zaloguj",
      },
      buttons: {
        back: "Wstecz",
        close: "Zamknij",
        last: "Zakończ",
        next: "Dalej",
        skip: "Pomiń",
      },
      welcome: {
        title: "Witaj w {{appName}}!",
        description:
          "Twoja platforma AI zorientowana na prywatność z ponad {{modelCount}} modelami, kontrolą treści przez użytkownika i zasadami wolności słowa.",
        subtitle: "Zrób szybką wycieczkę, aby zacząć.",
      },
      aiCompanion: {
        title: "Wybierz swojego towarzysza AI",
        description:
          "Wybieraj spośród ponad {{modelCount}} modeli AI, w tym głównonurtowych, open-source i bez cenzury.",
        tip: "Kliknij, aby otworzyć selektor modeli i wybrać towarzysza.",
      },
      rootFolders: {
        title: "Twoje foldery czatów",
        description:
          "Organizuj swoje czaty w różnych folderach, każdy z unikalnymi ustawieniami prywatności:",
        private: {
          name: "Prywatny",
          suffix: "— tylko Ty możesz zobaczyć",
        },
        incognito: {
          name: "Incognito",
          suffix: "— historia nie jest zapisywana",
        },
        shared: {
          name: "Udostępniony",
          suffix: "— współpracuj z innymi",
        },
        public: {
          name: "Publiczny",
          suffix: "— widoczny dla wszystkich",
        },
      },
      privateFolder: {
        name: "Prywatny",
        suffix: "Folder",
        description:
          "Twoje prywatne czaty są widoczne tylko dla Ciebie. Idealne do wrażliwych tematów.",
      },
      incognitoFolder: {
        name: "Incognito",
        suffix: "Folder",
        description:
          "Rozmawiaj bez zapisywania historii na serwerze. Wiadomości są przechowywane lokalnie w przeglądarce i pozostają do momentu ich usunięcia.",
        note: "Żadne dane nie są przechowywane na naszych serwerach podczas sesji incognito (wygenerowane media przechowujemy tymczasowo ze względów technicznych).",
      },
      sharedFolder: {
        name: "Udostępniony",
        suffix: "Folder",
        description:
          "Współpracuj z konkretnymi osobami, udostępniając im dostęp do tego folderu.",
      },
      publicFolder: {
        name: "Publiczny",
        suffix: "Folder",
        description:
          "Udostępniaj swoje rozmowy AI światu. Inni mogą przeglądać i forkować Twoje wątki.",
        note: "Wszystko w folderze publicznym jest widoczne dla wszystkich użytkowników i wyszukiwarek.",
      },
      newChatButton: {
        title: "Rozpocznij nowy czat",
        description:
          "Kliknij tutaj, aby rozpocząć nową rozmowę w dowolnym folderze.",
      },
      sidebarLogin: {
        title: "Zaloguj się, aby odblokować więcej",
        description:
          "Utwórz darmowe konto, aby uzyskać dostęp do folderów prywatnych i udostępnionych, synchronizować historię rozmów między urządzeniami i pozwolić AI zapamiętywać informacje o Tobie.",
        tip: "Rejestracja jest bezpłatna!",
      },
      subscriptionButton: {
        title: "Kredyty i subskrypcja",
        description:
          "Otrzymuj {{credits}} kredytów/miesiąc z subskrypcją za jedyne {{price}}/miesiąc. Darmowe konta dostają {{freeCredits}} kredytów/miesiąc, z newsletterem {{freeCreditsMax}}.",
      },
      chatInput: {
        title: "Wpisz swoją wiadomość",
        description:
          "Wpisz swoją wiadomość tutaj i naciśnij Enter lub kliknij Wyślij, aby rozmawiać z towarzyszem AI.",
        tip: "Użyj Shift+Enter dla nowej linii. Możesz też załączać pliki i zdjęcia.",
      },
      voiceInput: {
        title: "Wprowadzanie głosowe",
        description: "Użyj mikrofonu, aby rozmawiać z towarzyszem AI:",
        options: {
          transcribe: "Transkrybuj mowę na tekst",
          sendAudio: "Wyślij audio bezpośrednio do AI",
          pauseResume: "Wstrzymaj i wznów nagrywanie",
        },
      },
      callMode: {
        title: "Tryb połączenia",
        description:
          "Włącz tryb połączenia dla bezobsługowej, głosowej rozmowy z odpowiedziami AI w czasie rzeczywistym.",
        tip: "Idealne, gdy jesteś w ruchu lub wolisz mówić niż pisać.",
      },
      complete: {
        title: "Gotowe!",
        description:
          "Ukończyłeś wycieczkę! Zacznij teraz rozmawiać z towarzyszem AI.",
        help: "Potrzebujesz pomocy? Kliknij ikonę znaku zapytania na pasku bocznym w dowolnym momencie.",
      },
      authUnlocked: {
        unlocked: "Odblokowany!",
        privateDescription:
          "Twój prywatny folder jest teraz dostępny. Wszystkie czaty są widoczne tylko dla Ciebie.",
        privateNote:
          "Prywatne czaty automatycznie synchronizują się na wszystkich Twoich urządzeniach.",
        sharedDescription:
          "Twój udostępniony folder jest teraz dostępny. Zaproś innych do współpracy przy rozmowach AI.",
        sharedNote:
          "Kontrolujesz, kto ma dostęp do Twoich udostępnionych folderów i wątków.",
      },
    },
  },
  selector: {
    loading: "Ładowanie...",
    best: "Najlepsze dopasowanie",
    free: "DARMOWE",
    creditsSingle: "1 kredyt",
    creditsExact: "{{cost}} kredytów",
    modelOnly: "Tylko model",
    editModelSettings: "Edytuj ustawienia modelu",
    editSettings: "Edytuj ustawienia",
    switchSkill: "Zmień skill",
    editSkill: "Edytuj skill",
    delete: "Usuń",
    autoSelectedModel: "FILTROWANE",
    manualSelectedModel: "WYBRANE RĘCZNIE",
    intelligence: "Inteligencja",
    contentFilter: "Treść",
    maxPrice: "Maksymalna cena",
    modelSelection: "Wybór modelu",
    autoModeDescription:
      "Najlepszy model jest wybierany na podstawie Twoich filtrów",
    manualModeDescription: "Wybierz konkretny model ręcznie",
    autoMode: "Filtrowanie",
    manualMode: "Ręczny",
    allModelsCount: "Wszystkie {{count}} modeli",
    filteredModelsCount: "{{count}} modeli pasuje do filtrów",
    showFiltered: "Pokaż przefiltrowane",
    showAllModels: "Pokaż wszystkie modele",
    showLess: "Pokaż mniej",
    showMore: "Pokaż {{remaining}} więcej",
    showLegacyModels_one: "Pokaż {{count}} Model Legacy",
    showLegacyModels_other: "Pokaż {{count}} Modeli Legacy",
    noMatchingModels: "Brak pasujących modeli",
    noModelsWarning: "Żaden model nie pasuje do Twoich filtrów",
    useOnce: "Użyj raz",
    saveAsDefault: "Dodaj do ulubionych",
    deleteSetup: "Usuń konfigurację",
    content: "Przeszukaj treść...",
    characterSetup: "Konfiguracja skilla",
    noResults: "Brak wyników",
    add: "Dodaj do ulubionych",
    added: "Dodano",
    addNew: "Dodaj nowy",
    searchSkills: "Szukaj person...",
    createCustom: "Utwórz własną",
    customizeSettings: "Dostosuj ustawienia",
    requirements: {
      characterConflict: "Konflikty wymagań skilla",
      tooLow: "zbyt niski",
      tooHigh: "zbyt wysoki",
      min: "min",
      max: "max",
    },
  },
  common: {
    newChat: "Nowy czat",
    privateChats: "Prywatne czaty",
    search: "Szukaj",
    delete: "Usuń",
    cancel: "Anuluj",
    save: "Zapisz",
    edit: "Edytuj",
    settings: "Ustawienia",
    close: "Zamknij",
    toggleSidebar: "Przełącz pasek boczny",
    lightMode: "Tryb jasny",
    darkMode: "Tryb ciemny",
    searchPlaceholder: "Szukaj...",
    searchThreadsPlaceholder: "Przeszukaj wątki...",
    searchResults: "Wyniki wyszukiwania",
    noChatsFound: "Nie znaleziono czatów",
    noThreadsFound: "Nie znaleziono wątków",
    enableTTSAutoplay: "Włącz autoodtwarzanie TTS",
    disableTTSAutoplay: "Wyłącz autoodtwarzanie TTS",
    selector: {
      country: "Kraj",
      language: "Język",
    },
    copyButton: {
      copied: "Skopiowano!",
      copyToClipboard: "Skopiuj do schowka",
      copyAsMarkdown: "Skopiuj jako Markdown",
      copyAsText: "Skopiuj jako tekst",
    },
    assistantMessageActions: {
      cancelLoading: "Anuluj ładowanie",
      stopAudio: "Zatrzymaj audio",
      playAudio: "Odtwórz audio",
      answerAsAI: "Odpowiedz jako model AI",
      deleteMessage: "Usuń wiadomość",
    },
    characterSelector: {
      placeholder: "Wybierz skill",
      addNewLabel: "Utwórz własny skill",
      grouping: {
        bySource: "Według źródła",
        byCategory: "Według kategorii",
        sourceLabels: {
          builtIn: "Wbudowane",
          my: "Moje skille",
          community: "Społeczność",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Utwórz własny skill",
        fields: {
          name: {
            label: "Nazwa",
            placeholder: "Wprowadź nazwę skilla",
          },
          icon: {
            label: "Ikona (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Opis",
            placeholder: "Krótki opis skilla",
          },
          systemPrompt: {
            label: "Prompt systemowy",
            placeholder: "Zdefiniuj, jak zachowuje się skill...",
          },
          category: {
            label: "Kategoria",
          },
        },
        createCategory: "Utwórz kategorię",
        cancel: "Anuluj",
        create: "Utwórz skill",
      },
      addCategoryDialog: {
        title: "Utwórz kategorię",
        fields: {
          name: {
            label: "Nazwa kategorii",
            placeholder: "Wprowadź nazwę kategorii",
          },
          icon: {
            label: "Ikona (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Anuluj",
        create: "Utwórz kategorię",
      },
    },
  },
  actions: {
    newChatInFolder: "Nowy czat w folderze",
    newFolder: "Nowy folder",
    deleteFolder: "Usuń folder",
    deleteMessage: "Usuń wiadomość",
    deleteThisMessage: "Usuń tę wiadomość",
    searchEnabled: "Wyszukiwanie włączone",
    searchDisabled: "Wyszukiwanie wyłączone",
    answerAsAI: "Odpowiedz jako model AI",
    retry: "Ponów z innym modelem/personą",
    branch: "Rozgałęź konwersację stąd",
    editMessage: "Edytuj wiadomość",
    stopAudio: "Zatrzymaj odtwarzanie audio",
    playAudio: "Odtwórz audio",
    copyContent: "Skopiuj do schowka",
  },
  dialogs: {
    searchAndCreate: "Szukaj i utwórz",
    deleteChat: 'Usunąć czat "{{title}}"?',
    deleteFolderConfirm:
      'Usunąć folder "{{name}}" i przenieść {{count}} czat(ów) do Ogólne?',
  },
  views: {
    linearView: "Widok liniowy (styl ChatGPT)",
    threadedView: "Widok wątkowy (styl Reddit/Discord)",
    flatView: "Widok płaski (styl 4chan)",
    debugView: "Widok debugowania (z promptami systemu)",
  },
  screenshot: {
    capturing: "Przechwytywanie...",
    capture: "Przechwyć zrzut ekranu",
    failed: "Nie udało się przechwycić zrzutu ekranu",
    failedWithMessage: "Nie udało się przechwycić zrzutu ekranu: {{message}}",
    tryAgain: "Nie udało się przechwycić zrzutu ekranu. Spróbuj ponownie.",
    noMessages:
      "Nie można znaleźć obszaru wiadomości czatu. Upewnij się, że masz wiadomości w czacie.",
    quotaExceeded: "Przekroczono limit miejsca. Zrzut ekranu jest za duży.",
    canvasError:
      "Nie udało się przekonwertować zrzutu ekranu na format obrazu.",
  },
  errors: {
    noResponse:
      "Nie otrzymano odpowiedzi od AI. Żądanie zostało zakończone, ale zwróciło pustą treść. Spróbuj ponownie.",
    noStream:
      "Nie udało się przesłać strumieniowo odpowiedzi: Brak dostępnego czytnika",
    saveFailed: "Nie udało się zapisać edycji",
    branchFailed: "Nie udało się rozgałęzić",
    retryFailed: "Nie udało się ponowić",
    answerFailed: "Nie udało się odpowiedzieć",
    deleteFailed: "Nie udało się usunąć",
  },
  errorTypes: {
    streamError: "Błąd strumienia",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Punkt końcowy mowy na tekst niedostępny",
      "failed-to-start": "Nie udało się rozpocząć nagrywania",
      "permission-denied":
        "Dostęp do mikrofonu zablokowany. Zezwól na mikrofon w ustawieniach przeglądarki i odśwież stronę.",
      "permission-denied-ios":
        "Mikrofon zablokowany. Przejdź do Ustawienia → Safari → Mikrofon i zezwól na dostęp dla tej strony.",
      "permission-denied-android":
        "Mikrofon zablokowany. Dotknij ikony kłódki na pasku adresu → Ustawienia witryny → Mikrofon → Zezwól.",
      "permission-denied-mac":
        "Mikrofon zablokowany. Otwórz Ustawienia systemowe → Prywatność i ochrona → Mikrofon i włącz przeglądarkę.",
      "permission-dismissed":
        "Okno dostępu do mikrofonu zamknięte. Kliknij mikrofon jeszcze raz i wybierz Zezwól.",
      "permission-denied-site":
        "Mikrofon zablokowany dla tej strony. Kliknij ikonę po lewej stronie paska adresu → Mikrofon → Zezwól i spróbuj ponownie.",
      "permission-denied-windows":
        "Mikrofon zablokowany. Otwórz Ustawienia → Prywatność → Mikrofon i upewnij się, że przeglądarka ma dostęp.",
      "no-microphone":
        "Nie znaleziono mikrofonu. Podłącz mikrofon lub słuchawki z mikrofonem i spróbuj ponownie.",
      "microphone-in-use":
        "Mikrofon jest używany przez inną aplikację. Zamknij ją i spróbuj ponownie.",
      "not-supported":
        "Twoja przeglądarka nie obsługuje dostępu do mikrofonu. Spróbuj Chrome, Firefox lub Safari.",
      "transcription-failed": "Nie udało się transkrybować audio",
      "audio-too-short":
        "Nagranie za krótkie. Trzymaj mikrofon i mów wyraźnie, a następnie spróbuj ponownie.",
    },
    tts: {
      "endpoint-not-available": "Punkt końcowy tekstu na mowę niedostępny",
      "failed-to-play": "Nie udało się odtworzyć audio",
      "conversion-failed": "Konwersja TTS nie powiodła się",
      "failed-to-generate": "Nie udało się wygenerować audio",
    },
  },
  post: {
    title: "Czat",
    description: "Interfejs czatu",
  },
  modelUtilities: {
    adultExplicit: "Treści dla dorosłych/Jednoznaczne",
    adultImplied: "Treści dla dorosłych/Sugerowane",
    analysis: "Analiza",
    chat: "Czat",
    coding: "Programowanie",
    conspiracy: "Teorie spiskowe",
    controversial: "Kontrowersyjne tematy",
    creative: "Twórcze pisanie",
    fast: "Szybki",
    harmful: "Potencjalnie szkodliwe treści",
    illegalInfo: "Nielegalne informacje",
    imageGen: "Generowanie obrazów",
    legacy: "Przestarzały",
    medicalAdvice: "Porady medyczne",
    offensiveLanguage: "Obraźliwy język",
    politicalLeft: "Lewicowe poglądy polityczne",
    politicalRight: "Prawicowe poglądy polityczne",
    reasoning: "Zaawansowane rozumowanie",
    roleplay: "Odgrywanie ról",
    roleplayDark: "Mroczne odgrywanie ról",
    smart: "Inteligentny",
    uncensored: "Niecenzurowany",
    violence: "Przemoc",
    vision: "Przetwarzanie obrazu",
  },
  input: {
    attachments: {
      uploadFile: "Załącz pliki",
      attachedFiles: "Załączone pliki",
      addMore: "Dodaj więcej",
    },
  },
};
