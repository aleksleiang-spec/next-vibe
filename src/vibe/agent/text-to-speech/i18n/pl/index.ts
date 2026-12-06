// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/pl";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  tags: {
    speech: "Mowa",
    tts: "Tekst na mowę",
    ai: "AI",
  },

  post: {
    title: "Tekst na mowę",
    titleShort: "Tekst na mowę",
    dynamicTitle: "Mowa: {{text}}",
    description:
      "Zamień tekst na mowę. Jeśli pominiesz voiceId, usłyszysz głos wybrany w ustawieniach. Listę głosów i stawki za znak znajdziesz w narzędziu models (modelType=audio). Link do nagrania otrzymasz w audioUrl.",
    form: {
      title: "Konwersja tekstu na mowę",
      description:
        "Wpisz tekst do zamiany na mowę. Płacisz za każdy znak według stawki wybranego głosu",
    },
    text: {
      label: "Tekst",
      description: "Tekst do przekształcenia na mowę",
      placeholder: "Wprowadź tekst, który chcesz przekształcić na mowę...",
    },
    language: {
      label: "Język nagrania głosowego",
      description: "Wybierz język i akcent lektora. Wpisz tekst w tym języku.",
      defaultOption: "Użyj języka interfejsu",
    },
    voice: {
      label: "Głos",
      description: "Model głosu do syntezy mowy",
    },
    customVoice: {
      label: "Twój głos",
      description:
        "ID jednego z Twoich sklonowanych głosów (narzędzie voices). Jeśli je podasz, zastępuje voiceId i tekst brzmi tym głosem.",
      group: "Twoje głosy",
      cloned: "Sklonowany głos",
    },
    download: "Pobierz",
    response: {
      title: "Wynik audio",
      description: "Wygenerowane audio mowy",
      success: "Sukces",
      audioUrl: "URL audio",
      creditCost: "Zużyte kredyty",
      clonedVoiceId: "Użyty sklonowany głos",
    },
    submitButton: {
      label: "Przeczytaj",
      loadingText: "Generuję głos...",
    },
    errors: {
      validation_failed: {
        title: "Błąd walidacji",
        description: "Podany tekst lub parametry są nieprawidłowe",
      },
      network_error: {
        title: "Błąd sieci",
        description: "Nie udało się połączyć z serwerem",
      },
      unauthorized: {
        title: "Brak autoryzacji",
        description: "Musisz być zalogowany, aby korzystać z tekstu na mowę",
      },
      forbidden: {
        title: "Zabronione",
        description: "Nie masz uprawnień do korzystania z tekstu na mowę",
      },
      not_found: {
        title: "Nie znaleziono",
        description: "Żądany zasób nie został znaleziony",
      },
      server_error: {
        title: "Błąd serwera",
        description: "Wystąpił błąd podczas konwersji tekstu na mowę",
      },
      unknown_error: {
        title: "Nieznany błąd",
        description: "Wystąpił nieoczekiwany błąd",
      },
      unsaved_changes: {
        title: "Niezapisane zmiany",
        description: "Masz niezapisane zmiany",
      },
      conflict: {
        title: "Konflikt",
        description: "Wystąpił konflikt",
      },
      noTtsProviderConfigured:
        "Nie skonfigurowano żadnego dostawcy syntezy mowy. Dodaj OPENAI_API_KEY, EDEN_AI_API_KEY albo ELEVENLABS_API_KEY. Możesz też podłączyć systemowego dostawcę inferencji.",
      notConfigured:
        "Klucz API {{label}} nie jest skonfigurowany. Dodaj {{envKey}}=<twój-klucz> do pliku .env. Pobierz klucz na {{url}}",
      conversionFailed: "Synteza mowy nie powiodła się: {{error}}",
      unsupportedLanguage: "Żaden dostępny głos nie obsługuje tego języka.",
      providerUnavailable:
        "Dostawca głosu jest chwilowo niedostępny. Kredyty nie zostały pobrane. Spróbuj ponownie za chwilę lub wybierz inny głos.",
      noText: "Nie podano tekstu",
      noAudioUrl: "Nie otrzymano URL audio od dostawcy",
      providerError: "Błąd dostawcy: {{error}}",
      internalError: "Wewnętrzny błąd serwera",
      unsupportedProvider: "Nieobsługiwany dostawca TTS dla głosu: {{voiceId}}",
      creditsFailed: "Nie udało się odjąć kredytów: {{error}}",
      audioFetchFailed: "Nie można utworzyć pliku audio. Spróbuj ponownie",
      balanceCheckFailed:
        "Nie można sprawdzić salda kredytów. Spróbuj ponownie",
      insufficientCredits:
        "Za mało kredytów na tę konwersję. Saldo: {{balance}}, wymagane minimum: {{minimum}}. Doładuj, aby kontynuować",
    },
    success: {
      title: "Sukces",
      description: "Tekst pomyślnie przekształcony na mowę",
      conversionComplete: "Synteza mowy zakończona pomyślnie",
    },
  },
  languages: {
    en: "Angielski",
    de: "Niemiecki",
    pl: "Polski",
    es: "Hiszpański",
    sk: "Słowacki",
    hi: "Hindi",
    pt: "Portugalski",
    id: "Indonezyjski",
    fr: "Francuski",
    it: "Włoski",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan czyta na głos w 10 językach, w tym po niemiecku, za pomocą otwartego modelu Qwen3.",
      orpheusTara:
        "Tara czyta po angielsku z wyrazistą intonacją i efektami głosowymi.",
      openaiAlloy:
        "OpenAI Alloy - Zrównoważony, neutralny głos do profesjonalnych treści",
      openaiNova: "OpenAI Nova - Ciepły, przyjazny głos, idealny do rozmów",
      openaiOnyx: "OpenAI Onyx - Głęboki, stanowczy głos do formalnych treści",
      openaiEcho: "OpenAI Echo - Wyraźny głos o naturalnym rytmie",
      openaiShimmer:
        "OpenAI Shimmer - Ekspresyjny, dynamiczny głos do angażujących treści",
      openaiFable: "OpenAI Fable - Ekspresyjny głos do opowiadania historii",
      elevenlabsRachel:
        "ElevenLabs Rachel - Naturalny głos kobiecy z szeroką skalą emocji",
      elevenlabsJosh: "ElevenLabs Josh - Naturalny głos męski w tonie rozmowy",
      elevenlabsBella:
        "ElevenLabs Bella - Ciepły głos kobiecy o łagodnym brzmieniu",
      elevenlabsAdam:
        "ElevenLabs Adam - Profesjonalny głos męski do tworzenia treści",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo - Ten sam głos na v4 Turbo. Połowa ceny, odpowiedź niemal od razu.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo - Ten sam głos na v4 Turbo. Połowa ceny, odpowiedź niemal od razu.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo - Ten sam głos na v4 Turbo. Połowa ceny, odpowiedź niemal od razu.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo - Ten sam głos na v4 Turbo. Połowa ceny, odpowiedź niemal od razu.",
      kokoroBella:
        "Kokoro Bella - Otwarty model 82M, ciepły amerykański głos kobiecy. Bez cenzury.",
      kokoroSarah:
        "Kokoro Sarah - Otwarty model 82M, wyraźny amerykański głos kobiecy. Bez cenzury.",
      kokoroNicole:
        "Kokoro Nicole - Otwarty model 82M, miękki, stonowany głos kobiecy. Bez cenzury.",
      kokoroAdam:
        "Kokoro Adam - Otwarty model 82M, spokojny amerykański głos męski. Bez cenzury.",
      kokoroMichael:
        "Kokoro Michael - Otwarty model 82M, pewny siebie amerykański głos męski. Bez cenzury.",
      kokoroEmma:
        "Kokoro Emma - Otwarty model 82M, brytyjski głos kobiecy. Bez cenzury.",
      kokoroGeorge:
        "Kokoro George - Otwarty model 82M, brytyjski głos męski. Bez cenzury.",
      voxtralPaul:
        "Voxtral Mini czyta angielski tekst neutralnym głosem Paula.",
      pollyInes:
        "Naturalny głos Amazon Polly mówiący po portugalsku z Portugalii.",
      pollyCamila:
        "Naturalny głos Amazon Polly mówiący po portugalsku z Brazylii.",
      inworldMaite:
        "Brazylijski głos do narracji i zwykłych wypowiedzi po portugalsku.",
      inworldAshley:
        "Inworld Ashley - Szybki, tani głos kobiecy o żywej narracji.",
      inworldCraig: "Inworld Craig - Szybki, tani brytyjski głos męski.",
      xaiEve:
        "xAI Eve - Ekspresyjny głos kobiecy ze sterowaniem emocjami w tekście.",
      geminiZephyr:
        "Gemini Zephyr - Jasny głos kobiecy, ponad 100 języków, sterowanie intonacją.",
      geminiPuck:
        "Gemini Puck - Energiczny głos męski, ponad 100 języków, sterowanie intonacją.",
      elevenlabsV4Voice:
        "Głos ElevenLabs v4. Studyjna jakość, naturalny oddech i emocje w ponad 70 językach.",
      elevenlabsV4TurboVoice:
        "Głos ElevenLabs v4 Turbo. Brzmi naturalnie jak v4, odpowiada szybciej i kosztuje połowę.",
      elevenlabsV3Voice:
        "Głos ElevenLabs v3 do czytania opowieści. Tagi audio jak [whispers], [sighs] czy [laughs] sterują emocjami w ponad 70 językach.",
      minimaxSpeechVoice:
        "Głos postaci MiniMax Speech 2.8 HD. Wyrazista interpretacja do narracji, audiobooków i roleplayu.",
      maiVoice:
        "Głos rodzimego lektora z Microsoft MAI-Voice 2.1. Jakość studyjna, równy także przy długich tekstach, czyta we własnym języku.",
      geminiVoice:
        "Głos Gemini. Czyta w ponad 100 językach i słucha wskazówek co do interpretacji.",
      openaiMiniVoice:
        "Głos OpenAI GPT-4o mini TTS. Naturalne brzmienie, wiele języków, niska cena za znak.",
      kokoroVoice:
        "Głos Kokoro. Otwarty model 82M z najniższą ceną za znak. Bez cenzury.",
      xaiVoice:
        "Głos xAI. Wyrazista mowa w ponad 20 językach, emocjami sterujesz tagami w tekście.",
      orpheusVoice:
        "Głos Orpheus. Otwarty model 3B z naturalnym angielskim tempem i efektami jak śmiech czy westchnienie.",
      qwen3Voice:
        "Głos Qwen3 TTS. Otwarty model, który czyta w 10 językach, m.in. po angielsku, niemiecku i hiszpańsku.",
      deepgramAuraVoice:
        "Głos Deepgram Aura-2. Wyraźna mowa i szybka odpowiedź, stworzony do rozmów na żywo. Czyta we własnym języku.",
      inworldMaxVoice:
        "Głos Inworld TTS 1.5 Max. Najlepszy model Inworld: naturalna, wyrazista intonacja we własnym języku głosu.",
      voxtralVoice:
        "Głos Mistral Voxtral z jednym stałym nastrojem, podanym w nazwie. Neutralny do długich tekstów, pozostałe do scen i dialogów.",
    },
    names: modelTranslations.names,
  },
};

export default translations;
