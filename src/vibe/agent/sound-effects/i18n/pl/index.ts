import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Efekty dźwiękowe",
    audio: "Audio",
    generation: "Generowanie",
    ai: "AI",
  },
  post: {
    title: "Utwórz efekt dźwiękowy",
    titleShort: "Efekt dźwiękowy",
    dynamicTitle: "Dźwięk: {{prompt}}",
    description:
      "Tworzy krótki efekt dźwiękowy z opisu tekstowego: kroki, deszcz, trzaśnięcie drzwiami, kliknięcie w interfejsie, wybuch, tło. Nie do muzyki ani mowy (do tego służą generate_music i zamiana tekstu na mowę). Podaj durationSeconds (1-30, domyślnie 5) i opcjonalnie model oraz loop. Zwraca audioUrl, durationSeconds i creditCost.",
    form: {
      title: "Efekt dźwiękowy",
      description: "Opisz dźwięk i wybierz długość",
    },
    prompt: {
      label: "Opis dźwięku",
      description:
        "Jak ma brzmieć? Podaj źródło, przestrzeń i nastrój, np. ulewa na blaszanym dachu, odległy grzmot.",
      placeholder: "Ulewa na blaszanym dachu, w oddali przetacza się grzmot...",
    },
    model: {
      label: "Model",
      description:
        "ID modelu efektów dźwiękowych. Zostaw puste, aby użyć ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Długość w sekundach",
      description:
        "Długość klipu w sekundach (1-30). Każdy model ma własny limit; dłuższe żądania zostaną do niego skrócone.",
    },
    loop: {
      label: "Płynna pętla",
      description:
        "Klip kończy się tak, jak się zaczyna, więc można go odtwarzać w kółko bez przerwy. Tylko ElevenLabs.",
    },
    backButton: {
      label: "Wstecz",
    },
    submitButton: {
      label: "Utwórz dźwięk",
      loadingText: "Tworzenie...",
    },
    response: {
      audioUrl: "Plik dźwiękowy",
      creditCost: "Zużyte kredyty",
      generatedSeconds: "Długość w sekundach",
    },
    errors: {
      validation_failed: {
        title: "Sprawdź dane",
        description: "Opisz dźwięk i wybierz długość od 1 do 30 sekund.",
      },
      network_error: {
        title: "Błąd sieci",
        description: "Nie udało się połączyć z usługą efektów dźwiękowych.",
      },
      unauthorized: {
        title: "Wymagane logowanie",
        description: "Zaloguj się, aby tworzyć efekty dźwiękowe.",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Nie masz uprawnień do tego narzędzia.",
      },
      not_found: {
        title: "Nie znaleziono modelu",
        description: "Taki model efektów dźwiękowych nie istnieje.",
      },
      server_error: {
        title: "Błąd serwera",
        description: "Coś poszło nie tak podczas tworzenia dźwięku.",
      },
      unknown_error: {
        title: "Nieznany błąd",
        description: "Nie udało się utworzyć dźwięku.",
      },
      unsaved_changes: {
        title: "Niezapisane zmiany",
        description: "Najpierw zapisz zmiany.",
      },
      conflict: {
        title: "Konflikt",
        description: "Inne żądanie zmieniło to w tym samym czasie.",
      },
      providerUnavailable:
        "{{model}} nie jest teraz dostępny na tym serwerze. Wybierz inny model.",
      promptTooLong:
        "{{model}} przyjmuje maksymalnie {{limit}} znaków. Skróć opis.",
      generationFailed: "Nie udało się utworzyć dźwięku: {{error}}",
      contentRejected:
        "Dostawca odrzucił ten opis. Sformułuj go inaczej i spróbuj ponownie.",
      noAudio: "Dostawca nie zwrócił dźwięku. Nie pobraliśmy kredytów.",
    },
    success: {
      title: "Dźwięk gotowy",
      description: "Twój efekt dźwiękowy możesz już odtworzyć i pobrać.",
    },
  },
  widget: {
    perSecond: "{{amount}} kred. / s",
    seconds: "{{count}} s",
    range: "od {{min}} do {{max}} s",
    download: "Pobierz",
    creating: "Tworzymy Twój dźwięk...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
