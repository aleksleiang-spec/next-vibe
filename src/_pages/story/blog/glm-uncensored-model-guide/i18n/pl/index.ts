import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Uncensored: Flash czy pełny? | {{appName}}",
    description:
      "GLM 5.3 Uncensored kontra GLM 5.3 Flash Uncensored: szybkość, cena za wiadomość, kontekst i obrazy na wejściu, plus sprawdzone ID modeli do czatu i API.",
    category: "Przewodnik po modelach",
    imageAlt:
      "GLM 5.3 Flash Uncensored i GLM 5.3 Uncensored porównane: szybkość, koszt, kontekst",
    keywords:
      "GLM 5.3 bez cenzury, GLM 5.3 uncensored, GLM 5.3 Flash uncensored, abliterowany GLM 5.3, GLM 5.3 abliterated, glm-5.3-uncensored, glm-5.3-flash-uncensored, nieocenzurowany GLM, GLM 5.3 uncensored API, ID modelu GLM 5.3, Z.ai GLM 5.3, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelach",
    readTime: "7 min czytania",
    title: "GLM 5.3 bez cenzury: Flash czy pełny model?",
    subtitle:
      "{{count}} nieocenzurowane buildy GLM 5.3. Jeden szybki i tani, drugi to ciężka artyleria. Wybierz po szybkości, cenie i kontekście, a potem wywołaj właściwym ID.",
  },
  intro: {
    lead: "GLM 5.3 to model rozumujący od Z.ai, a jego nieocenzurowane buildy odpowiadają na to, czego oryginał odmawia. Są dwa i rozwiązują różne problemy.",
    p2: "GLM 5.3 Flash Uncensored to wybór na co dzień: {{flashPrice}} za wiadomość referencyjną i czyta obrazy. GLM 5.3 Uncensored to pełny model za {{fullPrice}}: tylko tekst, wolniejszy, mocniejszy w trudnej pracy. Poniżej liczby na żywo, tabela decyzyjna, przykład krok po kroku i identyfikatory, które naprawdę działają w Z.ai, na Hugging Face i w {{appName}}.",
  },
  models: {
    title: "Modele GLM 5.3 w {{appName}}",
    intro:
      "Najpierw nieocenzurowane buildy, potem oryginały, z których pochodzą. Na żywo z naszego katalogu.",
    colModel: "Model",
    colId: "ID modelu",
    colParams: "Parametry",
    colContext: "Kontekst",
    colTools: "Wywołania narzędzi",
    colPrice: "Za wiadomość",
    colChat: "Wypróbuj",
    chatLink: "Czatuj z {{model}}",
    yes: "Tak",
    no: "Nie",
    unknown: "Brak w katalogu",
    paramsValue: "{{count}} mld",
    footnote:
      "Cena jednej wiadomości referencyjnej z naszą marżą {{markup}}%. Etykieta pod nazwą pokazuje, jak build pozbawiono cenzury. Parametry to wszystkie wagi; Flash używa na token tylko ich części.",
  },
  decide: {
    title: "Który: szybkość, koszt, kontekst",
    intro:
      "Sześć kryteriów. Większość zostaje przy Flash i przełącza się przy trudnych zadaniach.",
    colCriterion: "Kryterium",
    speed: {
      label: "Szybkość",
      flash:
        "Szybszy. GLM-5.3-Flash od Z.ai ma 320 mld wag, ale na token aktywuje 18 mld.",
      full: "Wolniejszy. Z.ai nie podaje, ile parametrów pełny model aktywuje na token.",
    },
    cost: {
      label: "Koszt",
      flash: "{{flashPrice}} za wiadomość referencyjną.",
      full: "{{fullPrice}} za wiadomość referencyjną.",
    },
    context: {
      label: "Kontekst",
      flash: "1M tokenów. Z.ai podaje do 128K wyjścia dla modelu bazowego.",
      full: "1M tokenów. Z.ai podaje do 128K wyjścia dla modelu bazowego.",
    },
    images: {
      label: "Obrazy",
      flash: "Czyta obrazy.",
      full: "Tylko tekst.",
    },
    reasoning: {
      label: "Rozumowanie",
      flash:
        "Zawsze włączone. Z.ai oferuje poziomy low, high i max; myślenia nie da się wyłączyć.",
      full: "Zawsze włączone, te same poziomy. Licz się z dłuższą pauzą przed odpowiedzią.",
    },
    bestFor: {
      label: "Najlepszy do",
      flash:
        "Codziennego czatu, dużej liczby zapytań, zrzutów ekranu, pętli narzędzi, szkiców.",
      full: "Trudnego kodu, długich analiz i tekstów, gdzie jakość liczy się bardziej niż tempo.",
    },
    callout:
      "Nie publikowaliśmy pomiarów opóźnień. Zmierz oba na własnym prompcie: to samo wejście, oba ID, porównaj czas i wynik.",
  },
  example: {
    title: "Przykład: po jednym zadaniu",
    intro:
      "Dwa przykładowe zadania. Pokazują, który wariant pasuje, a nie co model odpowie.",
    flashTitle: "Zrzut ekranu i konfiguracja: {{flashName}}",
    flashTask:
      "Przykładowe wejście: zrzut ekranu z komunikatem błędu i wklejony docker-compose.yml z pytaniem „Która linia powoduje ten błąd i jak go naprawić?”",
    flashWhy:
      "Zadanie wymaga obrazu na wejściu, a pełny model czyta tylko tekst. Flash odpowiada też szybciej i kosztuje {{flashPrice}} za wiadomość referencyjną.",
    fullTitle: "Trzy długie umowy: {{fullName}}",
    fullTask:
      "Przykładowe wejście: trzy wklejone umowy z dostawcami, razem około 150 stron, z poleceniem „Wypisz każdą klauzulę, w której te umowy sobie przeczą, z numerami punktów.”",
    fullWhy:
      "Czysty tekst, długi i wymagający: zadanie dla pełnego modelu. Oba czytają 1M tokenów, ale długą, staranną analizę lepiej powierzyć większemu modelowi.",
    chatLink: "Czatuj z {{model}}",
    apiTitle: "Uruchom oba przez API",
    apiIntro:
      "Ten sam prompt do obu ID, potem porównaj odpowiedź i zużycie tokenów. Pierwszy zakup odblokowuje klucze API, plany od {{apiSubPrice}} miesięcznie.",
    apiPrompt:
      "Wyjaśnij w pięciu punktach, jak resolver DNS znajduje adres IP dla domeny, a potem podaj jeden częsty błąd konfiguracji.",
    docsLink: "Dokumentacja API: endpointy, klucze, parametry",
  },
  identifiers: {
    title: "Sprawdzone identyfikatory",
    intro:
      "Trzy miejsca, trzy schematy nazw. Każde ID poniżej sprawdziliśmy u źródła.",
    colVariant: "Wariant",
    colZai: "API Z.ai (oryginał)",
    colHf: "Hugging Face (oryginalne wagi)",
    colOurs: "{{appName}} (bez cenzury)",
    flash: "GLM 5.3 Flash",
    full: "GLM 5.3",
    none: "Niedostępny",
    base: "ID z Z.ai i repozytoria na Hugging Face to oryginalne modele, razem z odmowami. Strona Flash w Z.ai wymienia też glm-5.3-flashx i glm-5.3-flashx-legal; to również oryginały. Hugging Face podaje dla wag Flash licencję MIT.",
    local:
      "Uruchomienie u siebie: na Hugging Face są społecznościowe abliterowane buildy GGUF obu modeli, np. od huihui-ai. Sam Flash potrzebuje przy 4 bitach około {{flashQ4}} GB na wagi, daleko poza możliwości komputera do gier.",
    noGpuLink: "Nieocenzurowany LLM online, bez GPU",
  },
  builds: {
    title: "Jedna nazwa, różne buildy",
    intro:
      "„GLM 5.3 Uncensored” to nie jeden plik. Każdy dostawca serwuje własny build.",
    venice:
      "Venice opisuje swój GLM 5.3 Flash Uncensored jako abliterowany wariant GLM-5.3 Flash, który czyta obrazy i tekst.",
    nano: "NanoGPT opisuje swoją ofertę Flash jako nieocenzurowany fine-tune, a pełny GLM 5.3 Uncensored nazywa eksperymentalnym, z możliwym nietypowym zachowaniem i nierówną jakością.",
    ours: "{{appName}} może serwować jedno ID modelu przez więcej niż jednego dostawcę. Nasz katalog oznacza oba ID jako abliterowane.",
    callout:
      "Maksymalna długość odpowiedzi zależy od dostawcy, który obsługuje zapytanie. Okno kontekstu zostaje na 1M tokenów.",
    explainerLink: "Modele abliterowane a nieocenzurowane: wyjaśnienie",
  },
  compare: {
    title: "Obok siebie",
    intro: "Flash kontra pełny model i każdy kontra swój oryginał.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Czego nieocenzurowany GLM nie naprawi",
    intro: "Odmowy znikają. Reszta zostaje po staremu.",
    experimental:
      "Pełny build jest eksperymentalny. Czasem trafi się dziwna odpowiedź; wtedy wyślij prompt jeszcze raz.",
    thinking:
      "Myślenia nie da się wyłączyć. Nawet krótkie pytania dostają najpierw pauzę na rozumowanie.",
    worldview:
      "Światopogląd zostaje. Abliteracja usuwa odmowy, nie skrzywienie danych treningowych. Jeśli chcesz innego spojrzenia: {{ownModel}} jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, przez co ma przeciwne poglądy polityczne.",
    facts:
      "Fakty mogą być błędne. Zdjęcie odmów nie dodaje wiedzy. Sprawdzaj to, co ważne.",
    callout:
      "Modele nieocenzurowane odblokowujesz jednorazowym potwierdzeniem 18+. Co zrobisz z odpowiedziami, to twoja decyzja.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Który nieocenzurowany wariant GLM 5.3 wybrać?",
      a: "Zacznij od {{flashName}}: szybszy, tańszy, czyta obrazy. Przejdź na {{fullName}} przy długiej, wymagającej pracy z tekstem, jak przegląd kodu czy analiza umów.",
    },
    ids: {
      q: "Jakie są ID modeli GLM 5.3 bez cenzury?",
      a: "W {{appName}}: {{flashId}} i {{fullId}}, na czacie i przez API. ID z Z.ai, czyli glm-5.3-flash i glm-5.3, to oryginały z odmowami.",
    },
    abliterated: {
      q: "Czy GLM 5.3 Uncensored jest abliterowany?",
      a: "Nasz katalog oznacza oba buildy jako abliterowane. Dostawcy opisują swoje buildy różnie: Venice nazywa swój build Flash abliterowanym, NanoGPT swoją ofertę Flash fine-tunem.",
    },
    local: {
      q: "Czy mogę uruchomić nieocenzurowany GLM 5.3 lokalnie?",
      a: "Na Hugging Face są społecznościowe abliterowane buildy GGUF, ale sam Flash potrzebuje przy 4 bitach około {{flashQ4}} GB wag. Buildy w chmurze oszczędzają ci sprzętu.",
    },
    api: {
      q: "Czy jest API do GLM 5.3 bez cenzury?",
      a: "Tak. Oba ID działają w {{appName}} na endpointach zgodnych z OpenAI i Anthropic. Pierwszy zakup odblokowuje klucze API, plany od {{apiSubPrice}} miesięcznie.",
    },
    free: {
      q: "Czy mogę wypróbować go za darmo?",
      a: "Tak. {{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z darmowym kontem, {{maxCredits}} z newsletterem.",
    },
    directoryLink: "Wszystkie modele abliterowane z kontekstem i ceną",
    apiLink: "Nieocenzurowane API LLM: modele, klucze, kod",
    deepseekLink: "DeepSeek bez cenzury: buildy w porównaniu",
  },
  sources: {
    title: "Źródła",
    intro:
      "Źródła pierwotne, sprawdzone {{checked}}. Ceny i ID w {{appName}} pochodzą z naszego katalogu na żywo.",
    zaiFull: "Dokumentacja Z.ai: GLM-5.3 (kontekst, wyjście, rozumowanie)",
    zaiFlash: "Dokumentacja Z.ai: GLM-5.3-Flash (parametry, wejścia, ID)",
    hfFull: "Hugging Face: wagi zai-org/GLM-5.3",
    hfFlash: "Hugging Face: wagi i licencja zai-org/GLM-5.3-Flash",
    veniceFlash: "Venice.ai: strona modelu GLM 5.3 Flash Uncensored",
    nanoFull: "NanoGPT: wpis GLM 5.3 Uncensored",
    nanoFlash: "NanoGPT: wpis GLM 5.3 Flash Uncensored",
    hfSearch: "Hugging Face: społecznościowe abliterowane buildy GLM 5.3",
  },
  cta: {
    title: "GLM 5.3. Bez odmów.",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zacznij od {{flashName}}.",
    start: "Czatuj z GLM 5.3 Flash Uncensored",
    models: "Porównaj wszystkie modele",
  },
};
