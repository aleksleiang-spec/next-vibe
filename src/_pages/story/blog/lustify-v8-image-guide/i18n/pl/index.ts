import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8: ustawienia, cena, limity | {{appName}}",
    description:
      "Czym jest Lustify v8, które ustawienia działają na {{appName}}, workflow portretu, cena za obraz i kiedy lepiej sprawdzi się Chroma lub Qwen Edit Uncensored.",
    category: "Przewodnik po modelu",
    imageAlt: "{{appName}}: przewodnik po modelu obrazów Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, model obrazów bez cenzury, SDXL bez cenzury, Lustify vs Chroma, prompt Lustify, ustawienia Lustify, fotorealistyczny portret AI, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelu",
    readTime: "7 min czytania",
    title: "Lustify v8: czym jest i jak z niego dobrze korzystać",
    subtitle:
      "Model obrazów SDXL bez cenzury, udostępniany przez Venice.ai, u nas {{price}} za obraz. Ustawienia, które działają, workflow portretu i chwila, w której lepiej wybrać inny model.",
  },
  intro: {
    lead: "Lustify v8 to wersja 8 LUSTIFY!, społecznościowego checkpointu SDXL opublikowanego na Civitai i stworzonego do fotorealistycznych obrazów dla dorosłych bez cenzury. Na {{appName}} działa przez Venice.ai w naszym poziomie bez cenzury: bez rozmycia i bez warstwy odmów z naszej strony, {{credits}} kredytów ({{price}}) za obraz.",
    p2: "Ten przewodnik nie dotyczy treści explicit. Pokazuje, czym jest model, jakie ustawienia masz tu naprawdę, czysty workflow portretu, ograniczenia i jak wypada na tle innych modeli obrazów bez cenzury na tym samym saldzie.",
    unavailable:
      "Lustify v8 nie jest teraz dostępny na tej instancji. Fakty poniżej opisują model, a porównanie pokazuje tylko dostępne modele.",
  },
  identity: {
    title: "Wizytówka modelu: same fakty",
    intro:
      "Sprawdzone 3 grudnia 2026 w aktualnej liście modeli Venice, na stronie modelu w Civitai i w naszym rejestrze modeli.",
    base: "Baza: Stable Diffusion XL 1.0. Civitai podaje v8 pod nazwą APEX, opublikowaną w kwietniu 2026. Venice ma też Lustify SDXL i Lustify v7 jako osobne modele; {{appName}} udostępnia tylko v8.",
    provider:
      "Dostawca: Venice.ai. Lista modeli Venice oznacza Lustify v8 jako model bez cenzury i nadaje mu cechę most_uncensored.",
    input: "Wejście: tylko tekst. Jeden obraz na zapytanie, w formacie WebP.",
    prompt:
      "Prompt: do 1500 znaków. Ten limit ustala Venice. Dłuższy prompt zostaje odrzucony, zanim cokolwiek zostanie pobrane.",
    steps:
      "Kroki: Venice domyślnie robi 30, maksymalnie 50. Na {{appName}} nie da się ich zmienić.",
    price:
      "Cena: {{credits}} kredytów ({{price}}) za obraz, czyli tyle, ile płacimy Venice, plus nasza marża. 1 kredyt = {{creditValue}}.",
    tier: "Poziom: bez cenzury. Odblokowuje go jednorazowe potwierdzenie, że masz 18 lat.",
    modelPage: "Strona modelu Lustify v8: dane i cena",
  },
  controls: {
    title: "Ustawienia, które naprawdę trafiają do modelu",
    intro:
      "Strona generatora obrazów pokazuje pola używane przez inne modele. Przy Lustify v8 dociera tylko to.",
    colControl: "Ustawienie",
    colStatus: "Status",
    colEffect: "Co się dzieje",
    status: {
      works: "Działa",
      noEffect: "Bez efektu",
      notAvailable: "Niedostępne",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Wszystko, co widzi model. Do 1500 znaków.",
      },
      aspect: {
        name: "Proporcje",
        effect:
          "Dopasowuje się do najbliższego z pięciu rozmiarów: {{sizes}}. Działa też w czacie: napisz „pionowo” albo „2:3”.",
      },
      quality: {
        name: "Jakość",
        effect:
          "Przy tym modelu nie trafia do Venice. Obraz i cena się nie zmieniają.",
      },
      reference: {
        name: "Obraz referencyjny",
        effect:
          "Lustify przyjmuje tylko tekst. Dołączony obraz zostaje odrzucony z jasnym komunikatem, nigdy po cichu pominięty.",
      },
      negative: {
        name: "Negatywny prompt",
        effect:
          "Generator obrazów nie ma takiego pola. Opisz, co chcesz zobaczyć, a nie czego ma nie być.",
      },
      seed: {
        name: "Seed, kroki, CFG, sampler",
        effect:
          "Ustawione na stałe przez dostawcę. Ten sam prompt dwa razy daje dwa różne obrazy.",
      },
      upscale: {
        name: "Powiększanie",
        effect:
          "Venice wycenia powiększenie 2x i 4x we własnym API. {{appName}} nie oferuje go dla tego modelu.",
      },
    },
  },
  workflow: {
    title: "Workflow: kreatywny portret bez treści explicit",
    intro:
      "Przykładowe zlecenie: portret na okładkę opowiadania. Nic dosłownego. Poniżej jest to, co wpisujesz. Wynik przy każdym uruchomieniu wygląda inaczej, więc oceń go sam.",
    steps: {
      open: {
        title: "Otwórz generator z Lustify v8",
        body: "Link poniżej otwiera generator obrazów z wybranym już Lustify v8. W dowolnym czacie wystarczy „użyj Lustify v8”.",
      },
      prompt: {
        title: "Pisz prompt w stałej kolejności",
        body: "Postać, ubranie, miejsce, światło, kamera. Jedna myśl na frazę, przecinki pomiędzy. Krótkie opisowe frazy pasują do checkpointów SDXL lepiej niż długie zdania.",
      },
      ratio: {
        title: "Na okładkę wybierz 2:3",
        body: "2:3 daje 1024×1536 pikseli. Tapeta na telefon: 9:16, czyli 1024×1792. Baner: 16:9, czyli 1792×1024.",
      },
      iterate: {
        title: "Zmieniaj jedną rzecz na raz",
        body: "Bez seeda każde uruchomienie to nowy obraz. Zmieniaj po jednej frazie (światło, obiektyw, kolory), wtedy wiesz, co przesunęło wynik. {{runs}} uruchomień kosztuje {{tenRuns}} kredytów ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Najlepszy obraz popraw modelem do edycji",
        body: "Lustify nie przyjmie z powrotem Twojego obrazu. Żeby zmienić ubranie albo tło w wybranym obrazie, dołącz go w czacie i wskaż Qwen Edit Uncensored lub FireRed Image Edit.",
      },
    },
    exampleLabel: "Przykładowy prompt (Twoje wejście, nie wynik modelu)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Około 230 znaków, daleko poniżej limitu 1500. Proporcje 2:3. Prompt celowo zostaje po angielsku.",
    generatorLink: "Otwórz generator obrazów z Lustify v8",
  },
  decide: {
    title: "Kiedy Lustify v8 pasuje, a kiedy nie",
    intro: "Wybieraj według zadania, nie etykiety.",
    useTitle: "Lustify v8 bierz do",
    use: {
      people:
        "Fotorealistycznych ludzi: twarze, skóra, ciała, naturalne światło. Dla dorosłych czy nie, bez warstwy odmów i bez rozmycia z naszej strony.",
      volume:
        "Wielu wariantów przy małym budżecie: przy {{credits}} kredytach za obraz {{runs}} prób kosztuje {{tenRuns}} kredytów.",
    },
    skipTitle: "Inny model bierz do",
    skip: {
      styles:
        "Ilustracji, malarstwa, anime: Chroma obejmuje więcej stylów, a Venice przyjmuje dla niej prompty do 7500 znaków.",
      edit: "Zmian w obrazie, który już masz: Qwen Edit Uncensored i FireRed Image Edit przyjmują obraz na wejściu.",
      text: "Napisów, logo, plakatów: nasze notatki o modelu oceniają Lustify jako słaby w tekście na obrazie. Modele otwarte i mainstreamowe radzą sobie lepiej.",
      scenes:
        "Gęstych scen z wieloma osobami: złożone sceny też są w naszych notatkach słabą stroną. Trzymaj się jednej lub dwóch postaci na prompt.",
    },
  },
  compare: {
    title: "Modele obrazów bez cenzury na tym samym saldzie",
    intro:
      "Na żywo z naszego rejestru, od najtańszego. Ceny z naszą marżą {{markup}}%. 1 kredyt = {{creditValue}}.",
    colModel: "Model",
    colInput: "Wejście",
    colCredits: "Kredyty za obraz",
    colBestFor: "Najlepszy do",
    inputText: "Tekst",
    inputEdit: "Tekst lub obraz",
    bestFor: {
      lustify: "Fotorealistyczni ludzie",
      chroma: "Style artystyczne, długie prompty",
      qwenEdit: "Edycja własnych obrazów bez cenzury",
      fireRed: "Precyzyjne zmiany, reszta obrazu bez zmian",
      other: "Zobacz stronę modelu",
    },
    allLink: "Wszystkie modele obrazów z poziomem filtra i ceną",
  },
  limits: {
    title: "Ograniczenia, bez owijania",
    intro: "Poznaj je, zanim wydasz kredyty.",
    textOnly:
      "Tekst na wejściu, obraz na wyjściu. Bez obrazu referencyjnego, bez inpaintingu, bez blokady twarzy.",
    noSeed:
      "Brak kontroli seeda. Nie odtworzysz dokładnie tego samego obrazu, więc zapisuj udane.",
    prompt: "1500 znaków na prompt. Najpierw tnij przymiotniki, nie postać.",
    weak: "Nasze notatki o modelu oceniają go jako słaby w tekście na obrazie, złożonych scenach i stylach artystycznych.",
    commercial:
      "Użycie komercyjne: nasz katalog oznacza je jako ograniczone licencją społecznościową, a strona w Civitai podaje własne warunki licencji autora. Przeczytaj oba, zanim sprzedasz cokolwiek, co z nim zrobisz.",
    law: "Brak cenzury oznacza, że za zgodność z prawem odpowiadasz Ty. Seksualne wizerunki nieletnich są wszędzie nielegalne. W wielu krajach także seksualne obrazy prawdziwej osoby bez jej zgody.",
    callout:
      "Bez cenzury znaczy, że nie dodajemy filtra. Nie znaczy, że model umie wszystko. Używaj go tam, gdzie jest mocny.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Czym jest Lustify v8?",
      a: "To wersja 8 checkpointu LUSTIFY!, na Civitai nazwana APEX: społecznościowy fine-tune Stable Diffusion XL do fotorealistycznych obrazów dla dorosłych. Na {{appName}} działa przez Venice.ai za {{credits}} kredytów za obraz.",
    },
    free: {
      q: "Czy mogę wypróbować Lustify v8 za darmo?",
      a: "Tak, w ramach darmowych kredytów. {{guestCredits}} kredytów miesięcznie bez konta wystarcza na {{freeImages}} obrazów z Lustify v8. Potem plany od {{subPrice}} miesięcznie.",
    },
    chroma: {
      q: "Lustify v8 czy Chroma?",
      a: "Lustify v8 do fotorealistycznych ludzi. Chroma do szerokiej palety: ilustracja, malarstwo, fantasy i prompty do 7500 znaków. Chroma kosztuje tu {{chromaCredits}} kredytów za obraz, więc puść jeden prompt na obu.",
    },
    reference: {
      q: "Czy Lustify v8 użyje zdjęcia referencyjnego albo zachowa tę samą twarz?",
      a: "Nie. Przyjmuje tylko tekst. Do pracy na własnym obrazie użyj Qwen Edit Uncensored lub FireRed Image Edit.",
    },
    negative: {
      q: "Czy Lustify v8 obsługuje negatywne prompty lub seedy?",
      a: "Nie na {{appName}}. Seed, kroki, sampler i CFG ustala dostawca. Ty sterujesz promptem i proporcjami.",
    },
    versions: {
      q: "Czy Lustify v8 to to samo co Lustify SDXL lub v7?",
      a: "Nie. Venice ma Lustify SDXL, Lustify v7 i Lustify v8 jako osobne modele. {{appName}} udostępnia tylko v8.",
    },
    commercial: {
      q: "Czy mogę sprzedawać obrazy zrobione w Lustify v8?",
      a: "Najpierw sprawdź dwie rzeczy: nasz katalog oznacza użycie jako ograniczone licencją społecznościową, a strona w Civitai podaje warunki licencji autora. W razie wątpliwości nie sprzedawaj.",
    },
    roleplayLink:
      "Postacie do Twoich historii: przewodnik po roleplay bez cenzury",
    abliteratedLink: "Modele abliterowane a bez cenzury: różnica",
    faqLink: "FAQ o AI bez cenzury: konkretne odpowiedzi",
    pricingLink: "Zobacz plany i pakiety kredytów",
  },
  sources: {
    title: "Źródła",
    intro: "Źródła pierwotne, sprawdzone 3 grudnia 2026.",
    items: {
      veniceModels:
        "API Venice, aktualna lista modeli obrazów: dane Lustify v8, limit promptu, kroki, cena.",
      civitai:
        "Civitai, strona modelu LUSTIFY!: wersje, model bazowy, warunki licencji.",
      registry:
        "Nasz rejestr modeli (open source): poziom, wejścia, cena dostawcy.",
      integration:
        "Nasza integracja z Venice (open source): rozmiary w pikselach, kontrola limitu promptu, co jest wysyłane.",
    },
  },
  cta: {
    title: "Napisz prompt. Uruchom.",
    subtitle:
      "Lustify v8 jest już wybrany. {{credits}} kredytów za obraz, bez rozmycia z naszej strony.",
    generate: "Otwórz Lustify v8",
    models: "Porównaj modele obrazów",
  },
};
