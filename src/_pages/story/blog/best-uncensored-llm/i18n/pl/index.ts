import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Najlepszy LLM bez cenzury 2026: zwycięzcy i ceny na żywo",
    description:
      "Modele LLM bez cenzury wybrane pod konkretne zadania: GLM 5.3, DeepSeek V4.1 Flash i UncensoredLM do kodu, analizy i fikcji NSFW. Realne ceny, test gratis.",
    category: "Przewodnik po modelach",
    imageAlt: "Najlepsze nieocenzurowane LLM-y według zadania",
    keywords:
      "najlepszy nieocenzurowany LLM, najlepszy LLM bez cenzury 2026, najlepszy model bez cenzury, najlepsze modele abliterowane, najlepszy abliterowany model, najlepsza AI bez cenzury, najlepszy nieocenzurowany model AI, nieocenzurowany LLM 2026, GLM uncensored vs DeepSeek uncensored, GLM 5.3 uncensored, DeepSeek V4.1 Flash uncensored, najlepszy nieocenzurowany model do roleplayu, najlepszy nieocenzurowany model do programowania, ranking nieocenzurowanych LLM, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelach",
    readTime: "8 min czytania",
    title: "Najlepszy LLM bez cenzury 2026: jeden zwycięzca na każde zadanie",
    subtitle:
      "Jeden zwycięzca na każde zadanie spośród {{count}} działających nieocenzurowanych modeli, plus pojedynek GLM kontra DeepSeek. Kontekst i ceny prosto z naszego rejestru modeli.",
  },
  intro: {
    lead: "Najlepszy LLM bez cenzury w 2026 roku to {{reasoningModel}} do rozumowania i {{everydayModel}} do szybkiego codziennego czatu. Resztę wybierasz pod zadanie: {{codingModel}} do kodu, {{fictionModel}} do roleplayu i mrocznej fikcji, {{viewpointModel}} do przeciwnych poglądów politycznych, a {{visionModel}} do obrazów. Wszystkie {{count}} działających modeli bez cenzury uruchomisz w jednym czacie w przeglądarce na {{appName}} z pulą {{guestCredits}} darmowych kredytów miesięcznie dla gości.",
    p2: "Każda liczba poniżej pochodzi prosto z naszego rejestru modeli, a między modelami przełączasz się w trakcie rozmowy.",
  },
  quickPick: {
    title: "Najlepszy LLM bez cenzury według zadania",
    colJob: "Zadanie",
    colPick: "Wybór nr 1",
    jobs: {
      reasoning: "Rozumowanie i analiza",
      everyday: "Codzienny czat",
      coding: "Kodowanie",
      fiction: "Roleplay i mroczna fikcja",
      viewpoint: "Przeciwne poglądy",
      vision: "Wizja i obrazy",
    },
  },
  method: {
    title: "Jak wybieraliśmy",
    intro:
      "Cztery pytania do każdego modelu. Zero zmyślonych wyników benchmarków.",
    answers:
      "Czy odpowiada? Każdy model tutaj należy do poziomu bez cenzury: bierze pytanie, zamiast prawić ci kazania.",
    base: "Jak mocna jest baza? Abliterowane flagowce zachowują inteligencję swojego laboratorium. Małe dostrojenia oddają jej część za styl.",
    context:
      "Ile pamięta? Kontekst decyduje, czy utrzyma długi dokument, czy zapomni pierwszą stronę.",
    price:
      "Ile kosztuje? Cena za referencyjną wiadomość, najtańszą publiczną trasą, z marżą.",
    callout:
      "Chcesz dowodu, że model odpowiada? Nasz indeks odmów zadaje każdemu modelowi te same pytania i liczy, kto odmawia.",
    refusalLink: "Indeks odmów: która AI naprawdę odpowiada",
  },
  picks: {
    title: "Zwycięzcy, zadanie po zadaniu",
    intro:
      "Jeden model na zadanie, żaden dwa razy. Jeśli któryś wypadnie, jego miejsce zajmuje następny model z tą samą mocną stroną.",
    facts:
      "Kontekst {{context}}. {{price}} za wiadomość. Mocna strona: {{strengths}}.",
    reasoning: {
      title: "{{number}}. Najlepszy do rozumowania i analizy: {{model}}",
      body: "Flagowy model bazowy z usuniętymi odmowami. Sięgnij po niego, gdy odpowiedź wymaga prawdziwego myślenia: sporne pytanie przemyślane do końca, długi dokument rozebrany na części, plan sprawdzony pod obciążeniem.",
    },
    everyday: {
      title: "{{number}}. Najlepszy na co dzień: {{model}}",
      body: "Szybki, tani i z ogromną pamięcią. Model, który zostawiasz wybrany do zwykłych pytań, szybkich szkiców i długich czatów, które na flagowcu kosztowałyby za dużo.",
    },
    coding: {
      title: "{{number}}. Najlepszy do programowania: {{model}}",
      body: "Oznaczony do kodu i rozumowania, bez odmów, które blokują badania bezpieczeństwa, scraping czy pytania o inżynierię wsteczną, przed którymi uciekają mainstreamowi asystenci.",
    },
    fiction: {
      title:
        "{{number}}. Najlepszy do roleplayu, NSFW i mrocznej fikcji: {{model}}",
      body: "Dostrojony do roleplayu, także mrocznego. Trzyma się postaci, pisze brutalną albo dosadną scenę i nie przerywa historii, żeby moralizować.",
    },
    viewpoint: {
      title: "{{number}}. Najlepszy do przeciwnych poglądów: {{model}}",
      body: "Jedyny wybór tutaj, który nie jest odblokowanym modelem z głównego nurtu. Trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie. Efekt to model z przeciwnymi poglądami politycznymi. Pytaj go o to, czego inne nie powiedzą, i sprawdzaj fakty.",
    },
    vision: {
      title: "{{number}}. Najlepszy do obrazów: {{model}}",
      body: "Czyta przesłane obrazy i odpowiada na ich temat bez zwykłych odmów. Na tyle tani, że przepuścisz przez niego każdy zrzut ekranu.",
    },
  },
  versus: {
    title: "{{a}} vs {{b}}",
    intro:
      "Dwa abliterowane flagowce, które ludzie porównują najczęściej. Ten sam pomysł, usunięte odmowy, różne mocne strony.",
    glm: "{{model}}: abliterowana wersja GLM-5.3. Wybierz ją, gdy odpowiedź wymaga głębi: rozumowania, analizy, kodu.",
    deepseek:
      "{{model}}: abliterowana wersja DeepSeek V4.1 Flash. Model Flash: tańszy za wiadomość, szybki, oznaczony też do roleplayu. Wybierz go do dużej liczby zapytań.",
    verdict:
      "W skrócie: myślenie do GLM, ilość i roleplay do DeepSeeka. Oba odpowiadają. Przełącz w trakcie czatu i porównaj na własnym pytaniu.",
    compareLink: "Pełne porównanie: {{a}} vs {{b}}",
  },
  abliterated: {
    title: "Najlepsze modele abliterowane",
    intro:
      "{{abliteratedCount}} z działających modeli bez cenzury to modele abliterowane: model z głównego nurtu albo otwarty, z którego wag usunięto kierunek odpowiedzialny za odmowy. Ta sama wiedza co oryginał, zero wykrętów.",
    footnote:
      "Najtańszy model abliterowany w tej chwili: {{abliteratedCheapest}}, {{abliteratedCheapestPrice}} za wiadomość. Bierz model abliterowany, gdy chcesz umiejętności oryginału bez jego odmów. Bierz {{ownModel}}, gdy szukasz innego światopoglądu.",
    ggufLink: "Abliterowane modele GGUF: który uruchomić lokalnie",
    bestAiLink: "Najlepsza AI bez cenzury do obrazów, wideo i czatu",
  },
  all: {
    title: "Wszystkie {{count}} nieocenzurowane modele, od najtańszego",
    intro:
      "Cały poziom bez cenzury na {{appName}} w tej chwili. Kliknij model, żeby zobaczyć jego stronę, albo od razu zacznij z nim czat.",
    footnote:
      "Za wiadomość oznacza jedną referencyjną wymianę najtańszą trasą. Długie czaty i długie odpowiedzi kosztują więcej. Mocne strony to tagi z rejestru.",
  },
  table: {
    model: "Model",
    context: "Kontekst",
    strengths: "Mocna strona",
    price: "Za wiadomość",
    chat: "Wypróbuj",
    chatLink: "Rozmawiaj z {{model}}",
  },
  kinds: {
    title: "Dwa rodzaje braku cenzury. Wiedz, który wybierasz.",
    intro: "Za etykietą kryje się prawdziwa różnica.",
    abliterated:
      "Wersje abliterowane i dostrojone: modele z głównego nurtu albo otwarte, lekko zmienione, żeby przestały unikać pytań. Ten sam trening, ten sam światopogląd. Po prostu odpowiadają.",
    own: "{{ownModel}}: trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie. Efekt to model z przeciwnymi poglądami politycznymi.",
    explainerLink:
      "Abliterowany LLM wyjaśniony: abliteracja a fine-tune’y bez cenzury",
    tourLink: "Każdy nieocenzurowany model, jeden po drugim",
  },
  local: {
    title: "Lokalnie czy w hostingu?",
    intro:
      "Większość rankingów zakłada, że uruchamiasz model sam. To jedna z opcji.",
    local:
      "Lokalnie: pełna prywatność i brak ceny za wiadomość, ale duże modele potrzebują więcej pamięci GPU, niż ma jakikolwiek domowy komputer.",
    hosted:
      "W hostingu: każdy model z tej strony w przeglądarce, także te w rozmiarze frontier. Dostawca widzi twój prompt.",
    api: "API: te same modele przez endpointy zgodne z OpenAI i Anthropic. Klucze API odblokowuje każdy zakup.",
    noGpuLink: "Nieocenzurowany LLM online, bez GPU",
    apiLink: "API nieocenzurowanych LLM: identyfikatory, ceny, kod",
  },
  pairs: {
    title: "Więcej pojedynków",
    intro:
      "Własny światopogląd kontra abliteracja oraz modele bazowe kontra ich nieocenzurowane wersje.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Jaki jest najlepszy nieocenzurowany LLM ogólnie?",
      a: "Do większości trudnych pytań {{topModel}}: flagowy model bazowy z usuniętymi odmowami. Do przeciwnych poglądów {{ownModel}}. Do taniej, dużej ilości zapytań wersja Flash. Na {{appName}} przełączasz się między wszystkimi {{count}} w tym samym czacie.",
    },
    free: {
      q: "Jaki jest najlepszy darmowy nieocenzurowany LLM?",
      a: "Online {{appName}} daje ci {{guestCredits}} darmowych kredytów miesięcznie bez konta i {{freeCredits}} z darmowym kontem, {{maxCredits}} z newsletterem. Najtańszy nieocenzurowany model, {{cheapestModel}}, kosztuje {{cheapestPrice}} za wiadomość. Nieocenzurowane modele raz proszą o potwierdzenie 18+.",
    },
    roleplay: {
      q: "Jaki jest najlepszy nieocenzurowany model do roleplayu?",
      a: "Model dostrojony do mrocznego roleplayu: trzyma się postaci i pisze trudne sceny. Do postaci politycznych albo tabu {{ownModel}} wnosi światopogląd, którego nie mają modele z głównego nurtu.",
    },
    nsfw: {
      q: "Jaki LLM jest najlepszy do pisania treści NSFW?",
      a: "Do roleplayu NSFW i fikcji dla dorosłych: {{fictionModel}}. Trzyma się postaci i pisze sceny erotyczne wprost, zamiast urywać je w kluczowym momencie. Do długiej historii wybierz model z dużym oknem kontekstu, żeby pamiętał fabułę. Każdy model bez cenzury wymaga jednorazowego potwierdzenia 18+.",
    },
    coding: {
      q: "Jaki jest najlepszy nieocenzurowany model do programowania?",
      a: "Abliterowana wersja mocnego modelu do kodu. Zachowuje umiejętności modelu bazowego i traci odmowy, które blokują badania bezpieczeństwa i inne pytania, przed którymi uciekają mainstreamowi asystenci.",
    },
    quality: {
      q: "Czy modele abliterowane tracą na jakości?",
      a: "Trochę, zależnie od metody. Abliteracja usuwa z wag kierunek odmowy. Dobrze zrobiona zostawia modelowi prawie wszystkie umiejętności. Małe dostrojenia mogą stracić więcej. Zanim zdecydujesz, porównaj model bazowy i jego nieocenzurowaną wersję obok siebie.",
    },
    api: {
      q: "Czy mogę używać tych nieocenzurowanych modeli przez API?",
      a: "Tak. Każdy model tekstowy tutaj działa przez endpointy zgodne z OpenAI i Anthropic. Klucze API odblokowuje każdy zakup.",
    },
    writerLink: "Najlepsza AI bez cenzury dla pisarzy",
    directoryLink: "Darmowy czat z abliterowaną AI online",
    platformsLink: "Porównanie platform AI bez cenzury",
  },
  cta: {
    title: "Dość rankingów. Zadaj prawdziwe pytanie.",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zacznij od zwycięzcy, zmieniaj, kiedy chcesz.",
    start: "Rozmawiaj z {{topModel}}",
    models: "Porównaj wszystkie modele",
  },
};
