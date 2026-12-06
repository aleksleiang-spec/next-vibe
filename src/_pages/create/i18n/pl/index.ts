import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Generowanie AI",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Studio multimediów",
  navName: "Studio",
  hub: {
    metaTitle: "Studio AI bez cenzury: obrazy, wideo, głos i muzyka",
    metaDescription:
      "Twórz obrazy AI, wideo, muzykę, efekty dźwiękowe, lektora i transkrypcje w jednym studiu. Porównuj modele bez cenzury i mainstreamowe, płacąc tylko za gotowy wynik.",
    keywords:
      "studio mediów AI, nieocenzurowany generator obrazów AI, generator wideo AI, generator muzyki AI, tekst na mowę, mowa na tekst",
    title: "Studio mediów",
    subtitle:
      "Narzędzia: {{count}}. Wszystkie ważne modele, także nieocenzurowane. Płacisz za wynik, a wszystko, co stworzysz, zostaje u Ciebie.",
    from: "Od {{price}}",
    free: "Za darmo",
    models: "Modele: {{count}}",
    voices: "Głosy: {{count}}",
    open: "Otwórz",
  },
  asyncProgress:
    "Trwa generowanie. Wideo, muzyka i efekty dźwiękowe zwykle zajmują od jednej do trzech minut. Postęp widać też w Twojej historii.",
  ooc: {
    title: "Za mało darmowych kredytów",
    need: "To uruchomienie kosztuje {{amount}} kredytów.",
    description:
      "Darmowe konto dostaje {{signedIn}} kredytów miesięcznie, {{max}} z newsletterem. Po rejestracji wrócisz tutaj z tymi samymi ustawieniami.",
    signUp: "Załóż darmowe konto",
    defaults: "Tańsze ustawienia",
    haveAccount: "Masz już konto?",
    logIn: "Zaloguj się",
  },
  moreOptions: "Więcej opcji",
  modelDefault: "Auto",
  model: "Model",
  voice: "Głos",
  estimate: "Szacowany koszt",
  credits: "{{amount}} kred.",
  failed: "Nie udało się ukończyć pracy",
  historyError: "Nie można otworzyć historii studia. Spróbuj ponownie.",
  unavailable: "Żaden model dla tego formatu nie jest teraz dostępny.",
  file: "Plik audio",
  language: "Język nagrania",
  languageAuto: "Wykryj automatycznie",
  needsImage: "Wymaga obrazu wejściowego",
  commercialUse: {
    compare: "Wszystkie modele według licencji",
    title: "Użycie komercyjne według modelu",
    intro:
      "Licencja modelu decyduje, co możesz zrobić z wynikiem, na przykład w reklamie albo projekcie dla klienta. Sprawdź status, zanim opublikujesz.",
    showAll:
      "Wszystkie modele według licencji: {{count}} (komercyjnie: {{allowed}})",
  },
  referenceAudio: "Adres nagrania wzorcowego",
  durationSeconds: "Długość nagrania w sekundach",
  duration: "Długość",
  ratio: "Proporcje",
  size: "Rozmiar",
  quality: "Jakość",
  reference: "Adres obrazu referencyjnego",
  startImageRequired:
    "Ten model animuje obraz. Dodaj obraz startowy, aby generować.",
  lastFrame: "Adres ostatniej klatki",
  creating: "Tworzenie · {{seconds}} s",
  submitImage: "Utwórz obraz",
  submitVideo: "Utwórz wideo",
  submitMusic: "Utwórz muzykę",
  submitSound: "Utwórz dźwięk",
  submitEdit: "Edytuj obraz",
  submitUpscale: "Powiększ obraz",
  imageModes: {
    label: "Narzędzia obrazu",
    generate: "Twórz",
    edit: "Edytuj",
    upscale: "Powiększ",
  },
  editSource: "Obraz do edycji",
  upscaleSource: "Obraz do powiększenia",
  sourceHint:
    "Wklej bezpośredni link do pliku PNG, JPEG lub WebP albo otwórz wynik w historii i stuknij Edytuj lub Powiększ.",
  noEditModels: "Żaden model do edycji obrazów nie jest teraz dostępny.",
  submitSpeech: "Utwórz nagranie",
  submitTranscribe: "Transkrybuj nagranie",
  meteredCost: "Ostateczny koszt zależy od zużycia podanego przez dostawcę.",
  estimatePending: "Dodaj nagranie, aby oszacować koszt.",
  needsCredits: "Wymaga {{amount}} kredytów",
  units: {
    image: "{{amount}} kred. / obraz",
    video: "{{amount}} kred. / s",
    music: "{{amount}} kred. / utwór",
    sound: "{{amount}} kred. / s",
    speech: "{{amount}} kred. / 1000 znaków",
    transcribe: "{{amount}} kred. / min",
    tokenImage: "≈ {{amount}} kred. / obraz",
  },
  kinds: {
    image: {
      label: "Obraz",
      tab: "Obraz",
      pitch:
        "Tekst na obraz, edycja zdjęcia albo powiększenie 4x. Fotorealizm, anime, sztuka, cokolwiek opiszesz.",
      title: "Stwórz obraz",
      metaTitle: "Generator obrazów AI bez cenzury | {{appName}}",
      metaDescription:
        "Twórz obrazy z tekstu albo edytuj zdjęcia. Modele bez cenzury, otwarte i mainstreamowe na jednym saldzie. Płacisz za obraz, na start darmowe kredyty.",
      description:
        "Twórz obrazy z tekstu, edytuj zdjęcia albo je powiększaj. Modele bez cenzury, otwarte i mainstreamowe, wszystkie na jednym saldzie kredytów.",
      keywords: "generator obrazów AI bez cenzury, grafika AI, tekst na obraz",
    },
    video: {
      label: "Wideo",
      tab: "Wideo",
      pitch:
        "Z tekstu lub pierwszej klatki powstaje klip. Ty wybierasz długość, proporcje i rozdzielczość.",
      title: "Stwórz wideo",
      metaTitle: "Generator wideo AI: modele na żywo | {{appName}}",
      metaDescription:
        "Zamień prompt albo pierwszą klatkę w klip wideo w czołowych modelach, bez znaku wodnego od nas. Ty wybierasz długość, proporcje i rozdzielczość.",
      description:
        "Zamień opis albo pierwszą klatkę w klip wideo. Długość, proporcje i rozdzielczość ustawiasz sam.",
      keywords:
        "generator wideo AI, generator wideo AI bez cenzury, tekst na wideo, obraz na wideo",
    },
    music: {
      label: "Muzyka",
      tab: "Muzyka",
      pitch:
        "Cały utwór z jednego promptu: nastrój, gatunek, instrumenty, długość.",
      title: "Skomponuj muzykę",
      metaTitle: "Generator muzyki AI: {{appName}}",
      metaDescription:
        "Cały utwór z jednego promptu: nastrój, gatunek, instrumenty i długość. Kilka modeli muzycznych w jednym studiu. Płacisz za wynik.",
      description: "Dobierz nastrój, instrumenty i długość utworu.",
      keywords: "generator muzyki AI, tekst na muzykę, piosenka AI",
    },
    sound: {
      label: "Dźwięk",
      tab: "Dźwięk",
      pitch:
        "Kroki, deszcz, wybuchy, kliknięcia w interfejsie. Opisz dźwięk, a dostaniesz gotowy klip.",
      title: "Stwórz efekt dźwiękowy",
      metaTitle: "Generator efektów dźwiękowych AI | {{appName}}",
      metaDescription:
        "Opisz dźwięk, a klip dostaniesz w kilka sekund: foley, tła, uderzenia, kliknięcia w interfejsie. ElevenLabs i otwarte modele obok siebie. Płacisz za sekundę audio.",
      description: "Opisz dźwięk, wybierz długość, pobierz klip.",
      keywords:
        "generator efektów dźwiękowych AI, tekst na efekt dźwiękowy, generator SFX, foley",
    },
    speech: {
      label: "Głos",
      tab: "Głos",
      pitch: "Twój tekst czytany naturalnymi głosami w wielu językach.",
      title: "Nadaj tekstowi głos",
      metaTitle: "Zamiana tekstu na mowę AI: {{appName}}",
      metaDescription:
        "Wklej tekst, wybierz głos i pobierz gotowe nagranie audio. Naturalne głosy AI w wielu językach od różnych dostawców. Płacisz za wynik.",
      description: "Wybierz głos, który przeczyta Twój tekst.",
      keywords: "tekst na mowę, głos AI, TTS",
    },
    transcribe: {
      label: "Transkrypcja",
      tab: "Tekst",
      pitch: "Wgraj nagranie, odbierz czysty tekst. Pobierz go jako plik.",
      title: "Przepisz nagranie",
      metaTitle: "Transkrypcja audio AI online: mowa na tekst | {{appName}}",
      metaDescription:
        "Wgraj nagranie i zamień mowę na czysty tekst do pobrania w kilkudziesięciu językach. Porównaj modele Whisper i Deepgram online, płać tylko za wynik.",
      description: "Zamień nagranie w tekst gotowy do pobrania.",
      keywords: "mowa na tekst, transkrypcja AI, audio na tekst",
    },
  },
  answer: {
    faqTitle: "Częste pytania",
    table: {
      colModel: "Model",
      colTier: "Poziom filtra",
      colInput: "Wejście",
      colCost: "Cena",
      imageRequired: "Wymagany obraz",
      textOrImage: "Prompt tekstowy",
    },
    links: {
      abliterated: "Abliterowane modele online: przetestuj je w przeglądarce",
      noSignUp: "Czat AI bez cenzury i bez rejestracji: kredyty gościa",
      api: "API AI bez cenzury: zgodne z OpenAI i Anthropic",
      faq: "FAQ o AI bez cenzury: konkretne odpowiedzi",
    },
    image: {
      heading: "Generator obrazów AI bez cenzury: modele, poziomy i ceny",
      lead: "{{appName}} ma {{uncensoredCount}} modeli obrazów AI bez cenzury obok modeli otwartych i mainstreamowych, łącznie {{modelCount}}, od {{uncensoredPrice}} za obraz bez cenzury. Bez rozmycia. Zacznij jako gość z {{guestCredits}} darmowymi kredytami miesięcznie, bez rejestracji, albo korzystaj z tych samych modeli przez API obrazów /v1 w dowolnym planie od {{subPrice}} miesięcznie. Czat na tym samym saldzie to modele abliterowane i UncensoredLM, trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
      tableTitle: "Wszystkie {{modelCount}} modeli obrazów na żywo",
      guideLink:
        "Pełny poradnik: generator obrazów AI bez cenzury i modele do każdego zadania",
      faq: {
        uncensored: {
          q: "Które modele obrazów są naprawdę bez cenzury?",
          a: "Te {{uncensoredCount}} modeli, które w tabeli powyżej mają oznaczenie bez cenzury. Najtańszy jest {{uncensoredName}}: {{uncensoredPrice}} za obraz. Odblokowujesz je jednorazowym potwierdzeniem 18+.",
        },
        free: {
          q: "Czy mogę używać generatora obrazów bez cenzury bez rejestracji?",
          a: "Tak. Goście dostają co miesiąc {{guestCredits}} darmowych kredytów, bez konta. Darmowe konto daje do {{freeCredits}} kredytów miesięcznie, z newsletterem {{maxCredits}}.",
        },
        api: {
          q: "Czy te modele obrazów są dostępne przez API?",
          a: "Tak. Te same modele obrazów działają na naszych endpointach /v1/images/generations i /v1/images/edits zgodnych z OpenAI. Klucze API odblokowuje dowolny zakup, plany od {{subPrice}} miesięcznie.",
        },
      },
    },
    video: {
      heading: "Czy jest tu generator wideo AI bez cenzury?",
      lead: "Tak, jeśli chodzi o nagość i zmysłowe sceny. Seedance 2.5 Uncensored i jego szybsza wersja Flash pokazują to, czego popularne modele wideo odmawiają, po jednorazowym potwierdzeniu, że masz 18 lat. Dosadny seks nadal wychodzi złagodzony. Wszystkie pozostałe modele wideo działają za filtrami swoich laboratoriów i dostawców. Wideo kosztuje od {{cheapestPrice}} za sekundę w {{cheapestName}}, bez naszego znaku wodnego. Do w pełni dosadnych treści na tym samym saldzie użyj modeli obrazów bez cenzury albo czatu bez cenzury: modeli abliterowanych i UncensoredLM, który jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
      tableTitle: "Wszystkie {{modelCount}} modeli wideo na żywo",
      guideLink:
        "Pełne porównanie generatorów wideo AI: długość klipów, dźwięk i klatki",
      faq: {
        uncensored: {
          q: "Czy na {{appName}} jest generator wideo AI bez cenzury?",
          a: "Tak. Seedance 2.5 Uncensored i Seedance 2.5 Flash Uncensored pokazują nagość i zmysłowe sceny po jednorazowym potwierdzeniu, że masz 18 lat. Dosadny seks wychodzi złagodzony. Każdy inny model wideo działa za filtrami swojego dostawcy, a odrzucone zadania nic nie kosztują.",
        },
        free: {
          q: "Czy mogę przetestować generowanie wideo AI bez konta?",
          a: "Tak. Goście dostają {{guestCredits}} darmowych kredytów miesięcznie, na darmowym koncie {{freeCredits}}, z newsletterem {{maxCredits}}. Najtańszy model to teraz {{cheapestName}}: {{cheapestCredits}} kredytów za sekundę.",
        },
        api: {
          q: "Czy mogę generować wideo przez API?",
          a: "Tak. Te same modele wideo działają asynchronicznie przez POST /v1/videos, rozliczane z tego samego salda. Klucze API odblokowuje dowolny zakup, plany od {{subPrice}} miesięcznie.",
        },
      },
    },
  },
};
