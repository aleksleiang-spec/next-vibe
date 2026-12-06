import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 czy Wan 3.0: który model? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash czy Wan 3.0? Te same zadania wycenione obok siebie, długości, rozdzielczości, klatki, zasady dostawców i wybór do ujęcia.",
    category: "Porównanie modeli",
    imageAlt: "{{appName}}: porównanie Seedance 2.5 i Wan 3.0",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 bez cenzury, Wan 3 uncensored, najlepszy model wideo AI dla twórców, cena wideo AI za sekundę, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Porównanie modeli",
    readTime: "8 min czytania",
    title: "Seedance 2.5 czy Wan 3.0: który do Twojego ujęcia",
    subtitle:
      "Dwie rodziny modeli wideo, trzy ścieżki, jedno saldo. Ceny tych samych zadań, parametry ważne dla twórców i to, kto co filtruje.",
  },
  intro: {
    lead: "Krótko. Najtańszy szkic: {{cheapSketch}}. Najwyższa rozdzielczość tutaj: {{hiResPick}}. Ustalona ostatnia klatka: {{endFramePick}}. Wszystkie {{count}} działają w naszym poziomie otwartym z filtrami swoich dostawców, więc żaden nie jest na {{appName}} bez cenzury.",
    p2: "Poniżej: parametry obok siebie z naszego rejestru, te same cztery zadania wycenione na każdym modelu, wybory do typowych zadań twórczych, zasady dostawców stojące za wyszukiwaniami „uncensored” i ograniczenia.",
    unavailable:
      "Część z tych modeli nie jest teraz dostępna na tej instancji. Tabele pokazują tylko dostępne.",
  },
  specs: {
    title: "Obok siebie",
    intro:
      "Na żywo z naszego rejestru modeli. Stawki z naszą marżą {{markup}}%. 1 kredyt = {{creditValue}}.",
    colSpec: "Parametr",
    rows: {
      provider: "Działa przez",
      tier: "Poziom filtra tutaj",
      input: "Wejście",
      frames: "Kontrola klatek",
      length: "Długość",
      resolution: "Rozdzielczość",
      aspect: "Proporcje",
      audio: "Dźwięk",
      negative: "Negatywny prompt",
      rateLow: "Kredyty za sekundę, najniższa rozdzielczość",
      rateHigh: "Kredyty za sekundę, najwyższa rozdzielczość",
    },
    inputText: "Tekst",
    inputImage: "Tekst lub obraz startowy",
    framesBoth: "Pierwsza i ostatnia klatka",
    framesFirst: "Tylko pierwsza klatka",
    framesNone: "Brak",
    seconds: "{{min}} do {{max}} s",
    audioYes: "Własny, w każdym klipie",
    audioNo: "Bez dźwięku",
    negativeYes: "Przekazywany",
    negativeNo: "Nieprzekazywany",
    higherTiers:
      "OpenRouter podaje dla Seedance 2.5 także 1080p i 4K. Nasza ścieżka jeszcze ich nie oferuje, więc nie ma ich w tej tabeli.",
  },
  jobs: {
    title: "Te same cztery zadania, wycenione na każdym modelu",
    intro:
      "Cena katalogowa za klip, z marżą. Długości dopasowują się do tego, co obsługuje dany model.",
    colJob: "Zadanie",
    sketch: "Szkic: {{seconds}} s w {{resolution}}",
    social: "Klip do social mediów: {{seconds}} s w {{resolution}}",
    long: "Długie ujęcie: {{seconds}} s w {{resolution}}",
    top: "Maksimum tej ścieżki: najdłuższy klip, najwyższa rozdzielczość",
    topCell: "{{seconds}} s w {{resolution}}",
    note: "Ścieżki OpenRouter rozliczają faktyczny zgłoszony koszt dostawcy plus naszą marżę; ścieżka Venice rozlicza swoją stawkę katalogową. Końcowa kwota może nieco odbiegać od tych liczb. Nieudane lub odrzucone zadania nic nie kosztują.",
  },
  test: {
    title: "Sprawdź sam, zanim zdecydujesz",
    intro:
      "Parametry nie powiedzą Ci, który wygląd Ci się podoba. Puść jeden prompt na każdym modelu w ustawieniach szkicu i porównaj.",
    label: "Przykładowy prompt testowy (Twoje wejście, nie wynik modelu)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Jeden szkic na każdym z {{count}} modeli kosztuje łącznie {{testTotal}} kredytów ({{testTotalPrice}}).",
    generatorLink: "Otwórz generator wideo",
  },
  picks: {
    title: "Który model do jakiego zadania",
    intro:
      "Reguły zamiast gustu. Każdy wybór wynika z parametrów powyżej, więc zostaje aktualny, gdy zmieni się oferta.",
    pickLine: "Wybór: {{names}}",
    none: "Dziś żaden z tych trzech na naszych ścieżkach.",
    hiRes: {
      title: "Praca do portfolio w najwyższej rozdzielczości",
      body: "Gdy klip jest produktem końcowym i rozdzielczość liczy się najbardziej.",
    },
    endFrame: {
      title: "Ujęcie, które musi skończyć się na konkretnej klatce",
      body: "Pętle, odsłony, przejścia do kolejnego ujęcia. Potrzebujesz kontroli ostatniej klatki.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Kinowy kadr z pasami, bez przycinania później.",
    },
    sketch: {
      title: "Najtańsze szkice",
      body: "Testowanie ruchu i kadru w dużej liczbie przed właściwym renderem.",
    },
    longCheap: {
      title: "Długie ujęcie przy małym budżecie",
      body: "Najniższa cena katalogowa za długie ujęcie w 720p.",
    },
    negative: {
      title: "Polegasz na negatywnym prompcie",
      body: "Tylko ścieżki, które przekazują pole negatywnego promptu do dostawcy.",
    },
  },
  claims: {
    title: "Co obiecują laboratoria, a co udostępniają nasze ścieżki",
    intro:
      "Opisy producentów, sprawdzone 3 grudnia 2026. Opisują modele, a nie to, co dostaniesz w każdej usłudze.",
    seedance:
      "ByteDance Seed opisuje Seedance 2.5 jako model do opowieści w 30 sekundach, z kontrolą referencji, edycją i opcją dwukrotnego przedłużenia klipu.",
    wan: "OpenRouter opisuje Wan 3.0 jako tekst do wideo, obraz do wideo i wideo prowadzone referencjami, 2 do 30 sekund, 480p do 1080p.",
    ours: "Na {{appName}} wszystkie trzy ścieżki przyjmują tekst i obraz startowy; Seedance 2.5 i Wan 3.0 także obraz końcowy. Edycji wideo, przedłużania klipów i wideo referencyjnych tu nie udostępniamy.",
  },
  policy: {
    title: "„Seedance uncensored”, „Wan 3 uncensored”: zasady dostawców",
    intro:
      "O filtrach decyduje usługa, która wykonuje zadanie. Sprawdzone 3 grudnia 2026:",
    ours: "Na {{appName}}: wszystkie {{count}} modele są w naszym poziomie otwartym. Sami nie wprowadzamy cenzury, obowiązuje moderacja dostawcy, a odrzucone zadanie nic nie kosztuje.",
    openrouter:
      "OpenRouter (Seedance 2.5 przez ByteDance Seed, Wan 3.0 przez Alibabę): regulamin wymaga przestrzegania warunków modelu i dostawcy i pozwala sprawdzać dane wejściowe.",
    venice:
      "Venice.ai (nasza ścieżka dla Seedance 2.5 Flash): publiczna lista modeli oznacza własne warianty Wan 3.0 jako bez cenzury, a warianty Seedance nie. Nie kierujemy Wan 3.0 przez Venice, więc na {{appName}} to oznaczenie nie obowiązuje.",
    takeaway:
      "Wyniki bez cenzury na {{appName}} to dziś modele czatu bez cenzury i dedykowane modele obrazów bez cenzury. Wideo explicit nie oferujemy.",
    lustifyLink:
      "Przewodnik po Lustify v8: fotorealistyczne obrazy bez cenzury",
  },
  limits: {
    title: "Ograniczenia, bez owijania",
    intro: "Poznaj je, zanim wydasz kredyty.",
    chat: "W czacie długość, rozdzielczość i proporcje zostają domyślne ({{chatSeconds}} sekund). W generatorze wideo ustawisz wszystko.",
    time: "Klip powstaje od około minuty do kilku minut. Przekroczenie czasu nic nie kosztuje.",
    stitch: "Jeden klip na zapytanie. Dłuższe filmy montujesz sam.",
    taste: "Nie oceniamy jakości obrazu. Puść testowy prompt i oceń sam.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 czy Wan 3.0: co jest lepsze?",
      a: "Zależy od ujęcia. Najwyższa rozdzielczość tutaj: {{hiResPick}}. Ustalona ostatnia klatka: {{endFramePick}}. Najtańszy szkic: {{cheapSketch}}. Puść ten sam prompt na każdym w ustawieniach szkicu, łącznie za {{testTotal}} kredytów, i zdecyduj na oko.",
    },
    uncensored: {
      q: "Czy Seedance 2.5 albo Wan 3.0 jest bez cenzury?",
      a: "Nie na {{appName}}. Wszystkie {{count}} ścieżki są w naszym poziomie otwartym z filtrami swoich dostawców. Venice.ai oznacza własne warianty Wan 3.0 jako bez cenzury, ale {{appName}} nie kieruje Wan 3.0 przez Venice.",
    },
    flash: {
      q: "Czym różni się Seedance 2.5 od Seedance 2.5 Flash?",
      a: "Tutaj Flash działa przez Venice.ai, przyjmuje tylko pierwszą klatkę i przekazuje negatywny prompt. Seedance 2.5 działa przez OpenRouter i przyjmuje pierwszą i ostatnią klatkę. Stawki porównasz w tabeli powyżej.",
    },
    length: {
      q: "Który model robi najdłuższe klipy?",
      a: "Wszystkie trzy osiągają na naszych ścieżkach {{longest}} sekund na klip. Długość ustawisz w generatorze wideo; czat prosi o {{chatSeconds}} sekund.",
    },
    artist: {
      q: "Czy mogę używać klipów komercyjnie?",
      a: "Nasze strony modeli oznaczają użycie komercyjne wszystkich trzech jako niejasne, bo warunki nie są potwierdzone albo ogranicza je host. Przeczytaj warunki dostawców, zanim sprzedasz prace z nich zrobione.",
    },
    wanLink: "Przewodnik po Wan 3.0: od storyboardu do wideo",
    imageLink:
      "Generator obrazów AI bez cenzury: wszystkie modele i ceny za obraz",
    allLink: "Wszystkie modele wideo w porównaniu, z cenami",
    faqLink: "FAQ o AI bez cenzury: konkretne odpowiedzi",
  },
  sources: {
    title: "Źródła",
    intro: "Źródła pierwotne, sprawdzone 3 grudnia 2026.",
    items: {
      seed: "ByteDance Seed, strona Seedance 2.5: opis producenta, klipy 30-sekundowe, przedłużanie.",
      openrouterSeedance:
        "OpenRouter, strona modelu Seedance 2.5: dostawca, wejścia, poziomy rozdzielczości, cena katalogowa.",
      openrouterWan:
        "OpenRouter, strona modelu Wan 3.0: dostawca, wejścia, długości, cena katalogowa.",
      openrouterTerms:
        "Regulamin OpenRouter: obowiązują warunki modelu i dostawcy, sprawdzanie danych wejściowych.",
      veniceModels:
        "API Venice, aktualna lista modeli wideo: dane Seedance 2.5 Flash, oznaczenia uncensored.",
      registry:
        "Nasz rejestr modeli wideo (open source): ścieżki, poziomy, długości, stawki.",
    },
  },
  cta: {
    title: "Najpierw test. Potem wybór.",
    subtitle:
      "Wszystkie trzy modele na jednym saldzie, z pełną kontrolą w generatorze wideo.",
    generate: "Otwórz generator wideo",
    wan: "Przeczytaj przewodnik po Wan 3.0",
  },
};
