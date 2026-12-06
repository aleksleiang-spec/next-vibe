// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/pl";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    settings: "Ustawienia",
  },
  voices: {
    MALE: "Męski głos",
    FEMALE: "Damski głos",
  },
  enums: {
    viewMode: {
      linear: "Liniowy",
      threaded: "Wątkowy",
      flat: "Płaski",
      debug: "Debug",
    },
    detailsDisplay: {
      auto: "Automatycznie (rozwinięte, gdy AI pracuje)",
      compact: "Kompaktowo (beta)",
      expanded: "Zawsze rozwinięte",
      collapsed: "Zawsze zwinięte",
      hidden: "Ukryte (tylko pytania i odpowiedzi)",
    },
    provider: {
      AUTO: "Automatyczny",
      BRAVE: "Brave",
      MOJEEK: "Mojeek",
      YEP: "Yep",
      KAGI: "Kagi",
    },
  },
  get: {
    automationTitle: "Automatyzacja w tle",
    fields: {
      section: {
        label: "Sekcja",
      },
    },
    title: "Ustawienia",
    titleShort: "Ustawienia chatu",
    description: "Pobierz ustawienia i preferencje użytkownika",
    errors: {
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe parametry żądania",
      },
      network: {
        title: "Błąd sieci",
        description: "Nie udało się połączyć z serwerem",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Musisz być zalogowany, aby uzyskać dostęp do ustawień",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do tego zasobu",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Ustawienia nie znalezione",
      },
      server: {
        title: "Błąd serwera",
        description: "Wystąpił błąd podczas pobierania ustawień",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Wystąpił nieoczekiwany błąd",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Masz niezapisane zmiany",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt z bieżącym stanem",
      },
    },
    success: {
      title: "Sukces",
      description: "Ustawienia pobrane pomyślnie",
    },
  },
  post: {
    title: "Zapisz ustawienia",
    titleShort: "Ustawienia",
    description: "Aktualizuj ustawienia i preferencje użytkownika",
    container: {
      title: "Ustawienia czatu",
    },
    selectedModel: {
      label: "Wybrany model",
    },
    selectedSkill: {
      label: "Wybrany charakter",
    },
    activeFavoriteId: {
      label: "Aktywny ulubiony",
    },
    ttsLanguage: "Język nagrania głosowego",
    sttLanguage: "Język transkrypcji",
    ttsAutoplay: {
      label: "Automatyczne odtwarzanie TTS",
    },
    viewMode: {
      label: "Tryb widoku",
    },
    contextMemory: {
      title: "Budżet pamięci kontekstu",
      description:
        "Jak daleko wstecz AI pamięta rozmowę, zanim zacznie streszczać starsze wiadomości.",
      costNote: "Mniej = taniej",
      costExplain:
        "(do pewnego stopnia) – zamieniasz trochę pamięci na niższy koszt wiadomości.",
      tooltipTitle: "Ile historii rozmowy zachowuje AI",
      tooltipBody:
        "Gdy rozmowa przekroczy ten limit, starsze wiadomości są automatycznie streszczane. AI pozostaje spójne, ale zużywa mniej tokenów – obniżając koszty.",
      tooltipModelCap: "Aktualny model obsługuje do {cap} tokenów.",
      default: "domyślny",
      tokens: "tokeny",
      modelMax: "maks. modelu",
      resetToDefault: "Przywróć domyślne ({value})",
      cheaper: "taniej",
      moreMemory: "więcej pamięci",
      barCheap: "Niższy koszt · krótsza pamięć",
      barBalanced: "Zrównoważony koszt i pamięć",
      barRich: "Bogatsza pamięć · wyższy koszt",
      barMax: "Maksymalna pamięć · najwyższy koszt",
      tools: "Narzędzia",
      toolsInherited: "odziedziczone",
    },
    detailsDisplay: {
      label: "Rozumowanie i narzędzia",
      description:
        "Jak w czacie pokazują się kroki rozumowania i wywołania narzędzi. Opcja „Kompaktowo” zbiera wszystkie kroki w jednej linijce nad odpowiedzią.",
      compactName: "Kompaktowo",
      beta: "Beta",
    },
    turnStepLimit: {
      save: "Zapisz",
      label: "Kroki na odpowiedź",
      description:
        "Wybierz, po ilu rundach wywołań narzędzi AI ma się zatrzymać. Zakres: od 5 do 500.",
    },
    turnCreditLimit: {
      label: "Kredyty na odpowiedź",
      description:
        "Ile kredytów może zużyć jedna odpowiedź razem z wywołaniami narzędzi, zanim AI zrobi przerwę. 0 oznacza brak limitu.",
      save: "Zapisz",
      noLimit: "Bez limitu",
    },
    searchProvider: {
      label: "Dostawca wyszukiwania",
      description:
        "Preferowana wyszukiwarka. Auto próbuje Brave, potem Mojeek, Yep i Kagi i bierze pierwszego skonfigurowanego dostawcę, który zwróci wyniki.",
    },
    codingAgent: {
      label: "Agent kodowania",
      description:
        "Który CLI agenta kodowania używać, gdy AI wywołuje narzędzie agenta kodowania. Tylko dla adminów.",
      options: {
        claudeCode: "Claude Code (domyślny)",
        openCode: "OpenCode",
        nextVibeCoder: "Next Vibe Coder",
      },
    },
    dreaming: {
      title: "Śnienie",
      description:
        "AI porządkuje twoją głowę podczas snu - scala wspomnienia, sprząta dokumenty, wyciąga to, co ważne.",
      toggle: {
        label: "Włącz śnienie",
      },
      schedule: {
        label: "Harmonogram",
        options: {
          nightlyAt2: "2:00 każdej nocy",
          weekdaysAt2: "2:00 w dni robocze",
          weekdaysAt8: "8:00 w dni robocze",
          every6h: "Co 6 godzin",
          every12h: "Co 12 godzin",
        },
      },
      favoriteId: {
        label: "Slot ulubiony",
        defaultOption: "Domyślny (Thea)",
      },
      prompt: {
        label: "Komunikat sesji",
        placeholder:
          "Na czym ma się skupić Thea w tej sesji? Pozostaw puste, aby użyć domyślnego.",
        defaultPrompt:
          "Uruchom sesję śnienia. Zreorganizuj i scal korteks - wspomnienia, dokumenty, wątki. Zostaw wszystko czystsze i lepiej uporządkowane.",
      },
      lastRun: "Ostatnie uruchomienie:",
      neverRun: "Nigdy nie uruchomiono",
      folderLink: "Otwórz folder Śnienia",
      sessionCost:
        "Na sesję: maks. {{steps}} kroków. Zatrzymuje się po przekroczeniu {{cap}} kredytów.",
      runNow: "Uruchom teraz",
    },
    autopilot: {
      title: "Autopilot",
      description:
        "AI pracuje nad twoją kolejką, gdy cię nie ma - kolejne kroki, projekty w toku, zaległe zadania.",
      toggle: {
        label: "Włącz autopilota",
      },
      schedule: {
        label: "Harmonogram",
        options: {
          nightlyAt2: "2:00 każdej nocy",
          weekdaysAt2: "2:00 w dni robocze",
          weekdaysAt8: "8:00 w dni robocze",
          every6h: "Co 6 godzin",
          every12h: "Co 12 godzin",
        },
      },
      favoriteId: {
        label: "Slot ulubiony",
        defaultOption: "Domyślny (Thea)",
      },
      prompt: {
        label: "Komunikat sesji",
        placeholder:
          "Na czym ma się skupić Hermes w tej sesji? Pozostaw puste, aby użyć domyślnego.",
        defaultPrompt:
          "Uruchom sesję autopilota. Kontynuuj aktywne projekty - realizuj kolejne kroki, obsługuj zaległą pracę, nie zatrzymuj się.",
      },
      lastRun: "Ostatnie uruchomienie:",
      neverRun: "Nigdy nie uruchomiono",
      folderLink: "Otwórz folder Autopilota",
      sessionCost:
        "Na sesję: maks. {{steps}} kroków. Zatrzymuje się po przekroczeniu {{cap}} kredytów.",
      runNow: "Uruchom teraz",
    },
    mama: {
      title: "Tętno platformy",
      description:
        "Thea monitoruje twoją instancję produkcyjną - sprawdza stan, posuwa funkcje do przodu, zajmuje się marketingiem, wysyła nowości. Jeden wspólny slot dla wszystkich adminów.",
      toggle: {
        label: "Włącz tryb Mama",
      },
      schedule: {
        label: "Harmonogram",
        options: {
          every4h: "Co 4 godziny",
          every6h: "Co 6 godzin",
          every12h: "Co 12 godzin",
          daily: "Codziennie o północy",
        },
      },
      prompt: {
        label: "Prompt sesji",
        placeholder:
          "Na czym ma skupić się Thea? Pozostaw puste dla domyślnego.",
        defaultPrompt:
          "Uruchom sesję mamy. Sprawdź stan platformy, przejrzyj logi błędów, posuń do przodu oczekujące prace nad funkcjami i przygotuj potrzebne ogłoszenia. Zostaw podsumowanie w /documents/mama/log/.",
      },
      lastRun: "Ostatnie uruchomienie:",
      neverRun: "Nigdy nie uruchomiono",
      runNow: "Uruchom teraz",
    },
    webPinnedTools: {
      label: "Przypięte narzędzia w panelu bocznym",
    },
    errors: {
      validation: {
        title: "Błąd walidacji",
        description: "Nieprawidłowe ustawienia",
      },
      network: {
        title: "Błąd sieci",
        description: "Nie udało się zapisać ustawień",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Musisz być zalogowany, aby aktualizować ustawienia",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do aktualizacji ustawień",
      },
      notFound: {
        title: "Nie znaleziono",
        description: "Ustawienia nie znalezione",
      },
      server: {
        title: "Błąd serwera",
        description: "Nie udało się zapisać ustawień",
      },
      unknown: {
        title: "Nieznany błąd",
        description: "Wystąpił nieoczekiwany błąd",
      },
      unsavedChanges: {
        title: "Niezapisane zmiany",
        description: "Masz niezapisane zmiany",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt ustawień",
      },
    },
    success: {
      title: "Ustawienia zapisane",
      description: "Twoje ustawienia zostały pomyślnie zapisane",
    },
  },
  patch: {
    chatModel: {
      label: "Model czatu",
      placeholder: "Domyślny systemowy",
    },
  },
  models: { names: modelTranslations.names },
};
