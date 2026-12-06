import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0: wejścia, koszty, limity | {{appName}}",
    description:
      "Wan 3.0 na {{appName}}: od storyboardu do klipu, które wejścia działają, koszt za sekundę i za klip oraz dlaczego filtr zależy od dostawcy modelu.",
    category: "Przewodnik po modelu",
    imageAlt: "{{appName}}: przewodnik po modelu wideo Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 bez cenzury, Wan 3 uncensored, Wan wideo, Alibaba Wan 3.0, Wan 3.0 obraz do wideo, Wan 3.0 cena, Wan 3.0 długość, Wan 3.0 pierwsza i ostatnia klatka, storyboard do wideo AI, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelu",
    readTime: "8 min czytania",
    title: "Wan 3.0: od storyboardu do wideo",
    subtitle:
      "Model wideo Alibaby na jednym saldzie: co przyjmuje na wejściu, ile kosztuje klip i dlaczego pytanie o filtr zależy od tego, kto go uruchamia.",
  },
  intro: {
    lead: "Wan 3.0 to model wideo od Alibaby. Na {{appName}} działa przez {{provider}} w naszym poziomie otwartym: tekst albo obraz startowy na wejściu, {{minSeconds}} do {{maxSeconds}} sekund na wyjściu, {{resolutions}}, z własnym dźwiękiem. Od {{lowRate}} kredytów za sekundę.",
    p2: "Prosta odpowiedź na wyszukiwanie, które sprowadza tu najwięcej osób: na {{appName}} Wan 3.0 nie jest bez cenzury. Ten sam model różni dostawcy udostępniają na różnych zasadach. Poniżej: te zasady, bezpieczny storyboard krok po kroku zamieniony w klipy, każde wejście, prawdziwe koszty i ograniczenia.",
    unavailable:
      "Wan 3.0 nie jest teraz dostępny na tej instancji. Fakty o zasadach dostawców nadal obowiązują; ceny pokazujemy tylko dla dostępnych modeli.",
  },
  policy: {
    title: "Czy Wan 3.0 jest bez cenzury? Zależy od dostawcy",
    intro:
      "Wagi modelu to jedno. Zasady usługi, która je uruchamia, to drugie. Sprawdzone 3 grudnia 2026:",
    ours: "Na {{appName}}: Wan 3.0 działa przez {{provider}} i jest w naszym poziomie otwartym. Nie dodajemy własnego filtra, ale obowiązuje moderacja dostawcy. Odrzucone zadanie nic Cię nie kosztuje.",
    openrouter:
      "OpenRouter: regulamin wymaga przestrzegania warunków modelu i dostawcy, z których korzystasz, i pozwala OpenRouter sprawdzać dane wejściowe. Dla Wan 3.0 OpenRouter podaje Alibabę jako dostawcę.",
    venice:
      "Venice.ai: publiczna lista modeli oznacza własne warianty Wan 3.0 jako bez cenzury. {{appName}} nie kieruje dziś Wan 3.0 przez Venice, więc to oznaczenie tu nie obowiązuje.",
    takeaway:
      "„Wan 3.0 bez cenzury” to więc cecha usługi, a nie nazwy modelu. Sprawdź, kto naprawdę wykonuje Twoje zadanie.",
    uncensoredHere:
      "Potrzebujesz dziś wyników bez cenzury na {{appName}}? Użyj modeli obrazów bez cenzury (Lustify v8, Chroma) i modeli czatu bez cenzury. Wideo explicit nie oferujemy.",
    lustifyLink:
      "Przewodnik po Lustify v8: fotorealistyczne obrazy bez cenzury",
  },
  inputs: {
    title: "Wejścia i ustawienia po kolei",
    intro:
      "Co generator wideo przekazuje do Wan 3.0 na tej ścieżce. W czacie AI może przekazać prompt, model i obrazy; długość, rozdzielczość i proporcje zostają domyślne.",
    colInput: "Wejście",
    colStatus: "Status",
    colNote: "Co warto wiedzieć",
    status: {
      works: "Działa",
      notAvailable: "Niedostępne",
      generatorOnly: "Tylko w generatorze wideo",
      notForwarded: "Nie jest przekazywane",
      notCovered: "Poza zakresem",
      alwaysOn: "Zawsze włączone",
      off: "Wyłączone",
    },
    rows: {
      prompt: {
        name: "Prompt tekstowy",
        note: "Do 2000 znaków. Postać, akcja, kamera, światło, dźwięk.",
      },
      firstFrame: {
        name: "Obraz startowy",
        note: "Staje się pierwszą klatką. To jest obraz do wideo.",
      },
      lastFrame: {
        name: "Obraz końcowy",
        note: "Ustala ostatnią klatkę. Model animuje od startu do końca.",
      },
      references: {
        name: "Wideo lub audio referencyjne",
        note: "OpenRouter podaje dla Wan 3.0 wejścia wideo i audio. Na tej ścieżce ich nie sprawdziliśmy, więc ten przewodnik na nich nie polega.",
      },
      negative: {
        name: "Negatywny prompt",
        note: "Pole jest w generatorze wideo, ale na tej ścieżce nie trafia dalej. Lepiej opisz, co chcesz zobaczyć.",
      },
      duration: {
        name: "Długość",
        note: "{{minSeconds}} do {{maxSeconds}} sekund. Czat prosi o {{chatSeconds}} sekund.",
      },
      resolution: {
        name: "Rozdzielczość",
        note: "{{resolutions}}. Wyższa kosztuje więcej za sekundę.",
      },
      aspect: {
        name: "Proporcje",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Dźwięk",
        note: "Na tej ścieżce każdy klip dostaje własny dźwięk generowany razem z obrazem.",
      },
    },
  },
  workflow: {
    title: "Workflow: bezpieczny storyboard zamienia się w trzy klipy",
    intro:
      "Przykładowy projekt: otwarcie z trzech ujęć do krótkiego filmu o latarniku. Nic drastycznego. Lista ujęć poniżej to przykładowe wejście; wyniku nie pokazujemy, bo każde uruchomienie jest inne.",
    storyboardLabel: "Przykładowy storyboard (Twoje wejście)",
    shots: {
      one: "Ujęcie 1, plan ogólny: biała latarnia na skalistym cyplu o zmierzchu, fale w dole, powolny najazd kamery, wiatr i mewy.",
      two: "Ujęcie 2, zbliżenie: spracowane dłonie zapalają zapałkę i lampę naftową, ciepłe migotanie, syk płomienia.",
      three:
        "Ujęcie 3, plan ogólny: snop światła przesuwa się po ciemnym morzu, statyczna kamera, niski szum i daleki przybój.",
    },
    steps: {
      write: {
        title: "Jedno ujęcie, jeden prompt",
        body: "Opisz każde ujęcie jako osobny klip: postać, akcja, ruch kamery, światło, dźwięk. Wan 3.0 robi dźwięk, więc nazwij dźwięk, którego chcesz.",
      },
      frames: {
        title: "Opcjonalnie: obraz startowy dla każdego ujęcia",
        body: "Zrób kadr do każdego ujęcia modelem obrazów i dołącz go jako obraz startowy. Ta sama kolorystyka w każdym kadrze trzyma ujęcia razem. Obraz końcowy dodaj, gdy ostatnia klatka musi trafić dokładnie.",
      },
      draft: {
        title: "Szkicuj tanio",
        body: "Najpierw puść wszystkie trzy ujęcia w {{lowRes}} i {{draftSeconds}} sekund. Cały zestaw kosztuje {{draftTotal}} kredytów ({{draftTotalPrice}}). Poprawiaj prompty tutaj, nie w finalnym renderze.",
      },
      final: {
        title: "Wyrenderuj najlepsze",
        body: "Zatwierdzone prompty puść ponownie w generatorze wideo w {{finalRes}} i {{finalSeconds}} sekund: {{finalTotal}} kredytów ({{finalTotalPrice}}) za trzy ujęcia.",
      },
      edit: {
        title: "Zmontuj w swoim programie",
        body: "Pobierz klipy i zmontuj je w dowolnym edytorze wideo. {{appName}} nie skleja klipów.",
      },
    },
    generatorLink: "Otwórz generator wideo z Wan 3.0",
  },
  cost: {
    title: "Ile kosztuje tu Wan 3.0",
    intro:
      "Kredyty za sekundę razy sekundy. Stawki poniżej zawierają naszą marżę {{markup}}%. 1 kredyt = {{creditValue}}.",
    colResolution: "Rozdzielczość",
    colRate: "Kredyty za sekundę",
    colChat: "Klip {{chatSeconds}} s",
    colLong: "Klip {{maxSeconds}} s",
    defaultResolution: "Domyślna dostawcy",
    reported:
      "Wan 3.0 działa przez OpenRouter, który podaje faktyczny koszt dostawcy za każde zadanie. Naliczamy ten koszt plus naszą marżę, więc końcowa kwota może być niższa albo wyższa od tych stawek.",
    failed:
      "Kredyty schodzą dopiero po dostarczeniu klipu. Nieudane zadanie, odrzucony prompt, przekroczony czas: nic nie płacisz.",
    plans:
      "Plany od {{subPrice}} miesięcznie. Pakiety kredytów doładowują każdy plan.",
    pricingLink: "Zobacz plany i pakiety kredytów",
  },
  decide: {
    title: "Wan 3.0 czy inny model wideo?",
    intro: "Wybieraj według potrzebnych parametrów, nie szumu.",
    use: "Wan 3.0 bierz do długich ujęć do {{maxSeconds}} sekund, obrazu startowego i końcowego, dźwięku w tym samym przebiegu i {{highRes}} jako górnej granicy.",
    compare:
      "Porównujesz go z Seedance 2.5? Bezpośrednie zestawienie pokazuje oba obok siebie z tymi samymi zadaniami wycenionymi.",
    compareLink: "Seedance czy Wan: przewodnik wyboru",
    allLink: "Wszystkie modele wideo w porównaniu, z cenami",
  },
  limits: {
    title: "Ograniczenia, bez owijania",
    intro: "Poznaj je, zanim wydasz kredyty.",
    filter:
      "Poziom otwarty: sami nie wprowadzamy cenzury, ale obowiązuje moderacja dostawcy. Treści explicit mogą zostać odrzucone u źródła.",
    chat: "W czacie długość, rozdzielczość i proporcje zostają domyślne. Pełną kontrolę daje generator wideo.",
    time: "Klip powstaje od około minuty do kilku minut.",
    references:
      "Opisujemy tu tylko obraz startowy i końcowy. Inne wejścia referencyjne podawane przez dostawców nie są sprawdzone na tej ścieżce.",
    legacy:
      "Starsze wersje Wan ({{legacyNames}}) są oznaczone jako wycofane i pominięte w tym przewodniku.",
    stitch: "Jeden klip na zapytanie. Filmy z wielu ujęć montujesz sam.",
    callout:
      "Brak cenzury to nasza obietnica dla czatu i dla dedykowanych modeli obrazów bez cenzury. Wideo na {{appName}} działa na modelach dużych laboratoriów, z filtrami ich dostawców.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Czy Wan 3.0 jest bez cenzury?",
      a: "Nie na {{appName}}. Tutaj działa przez {{provider}} w naszym poziomie otwartym, z moderacją dostawcy. Venice.ai oznacza własne warianty Wan 3.0 jako bez cenzury, ale {{appName}} nie korzysta z tej ścieżki. Po wyniki bez cenzury sięgnij tu po modele obrazów i czatu bez cenzury.",
    },
    length: {
      q: "Jak długi może być klip z Wan 3.0?",
      a: "{{minSeconds}} do {{maxSeconds}} sekund na klip na tej ścieżce. Zapytanie z czatu prosi o {{chatSeconds}} sekund; dłuższy klip ustawisz w generatorze wideo.",
    },
    cost: {
      q: "Ile kosztuje Wan 3.0?",
      a: "Od {{lowRate}} kredytów za sekundę w {{lowRes}} do {{highRate}} w {{highRes}}, z marżą. Klip {{chatSeconds}} s w {{lowRes}} kosztuje {{chatLowCredits}} kredytów ({{chatLowPrice}}).",
    },
    image: {
      q: "Czy Wan 3.0 ożywi mój obraz?",
      a: "Tak. Dołącz obraz w czacie albo ustaw go jako obraz startowy w generatorze wideo. Drugi obraz jako końcowy ustala zakończenie.",
    },
    audio: {
      q: "Czy Wan 3.0 robi dźwięk?",
      a: "Tak. Ta ścieżka generuje własny dźwięk przy każdym klipie. Opisz dźwięk w prompcie.",
    },
    negative: {
      q: "Czy negatywny prompt działa z Wan 3.0?",
      a: "Nie na tej ścieżce: pole nie jest przekazywane. Zamiast tego opisz, co chcesz zobaczyć.",
    },
    older: {
      q: "Co się stało z Wan 2.x?",
      a: "Starsze wersje Wan są na {{appName}} oznaczone jako wycofane. W aktualnej ofercie zastąpił je Wan 3.0.",
    },
    imageLink: "Generator obrazów AI bez cenzury: modele i ceny na żywo",
    faqLink: "FAQ o AI bez cenzury: konkretne odpowiedzi",
  },
  sources: {
    title: "Źródła",
    intro: "Źródła pierwotne, sprawdzone 3 grudnia 2026.",
    items: {
      openrouterModel:
        "OpenRouter, strona modelu Wan 3.0: dostawca, wejścia, długości, rozdzielczości, cena katalogowa.",
      openrouterTerms:
        "Regulamin OpenRouter: obowiązują warunki modelu i dostawcy, sprawdzanie danych wejściowych.",
      veniceModels:
        "API Venice, aktualna lista modeli wideo: oznaczenie uncensored przy własnych wariantach Wan 3.0.",
      registry:
        "Nasz rejestr modeli wideo (open source): ścieżka, poziom, długości, stawki, dźwięk.",
    },
  },
  cta: {
    title: "Najpierw storyboard. Potem render.",
    subtitle:
      "Wan 3.0 jest już wybrany w generatorze wideo. Szkic w {{lowRes}}, finał w {{highRes}}.",
    generate: "Otwórz Wan 3.0",
    compare: "Seedance czy Wan",
  },
};
