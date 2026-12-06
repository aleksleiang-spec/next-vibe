import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generator obrazów AI bez cenzury: zero rozmycia, test gratis",
    description:
      "Modele obrazów AI bez cenzury ({{uncensoredCount}}) i edycja zdjęć bez cenzury. Zero rozmycia, cena za obraz widoczna od razu, darmowe kredyty na start.",
    category: "Porównanie modeli",
    imageAlt: "{{appName}}: generatory obrazów AI bez cenzury w porównaniu",
    keywords:
      "generator obrazów AI bez cenzury, generator obrazów AI bez ograniczeń, generator obrazów AI bez filtrów, generator zdjęć AI bez cenzury, generator obrazów AI NSFW, edycja zdjęć AI bez filtra, uncensored AI image generator, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, cena za obraz AI, najtańszy generator obrazów AI, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Porównanie modeli",
    readTime: "8 min czytania",
    title: "Generator obrazów AI bez cenzury: zero rozmycia, ceny na żywo",
    subtitle:
      "Modele obrazu z {{labCount}} laboratoriów na jednym saldzie. Łącznie: {{modelCount}}, bez cenzury: {{uncensoredCount}}. Co potrafi każdy, ile kosztuje jeden obraz i gdzie kończą się jego możliwości.",
  },
  intro: {
    lead: "{{appName}} ma {{uncensoredCount}} modeli obrazów AI bez cenzury obok {{openCount}} otwartych i {{mainstreamCount}} mainstreamowych, od {{uncensoredPrice}} za obraz bez cenzury. Bez rozmycia. Wypróbuj je w przeglądarce z {{guestCredits}} darmowymi kredytami gościa miesięcznie, bez rejestracji, albo korzystaj z tych samych modeli przez API obrazów /v1 w dowolnym planie od {{subPrice}} miesięcznie. Na czacie to samo saldo obsługuje modele abliterowane i UncensoredLM, trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
    p2: "Który wybrać? Chroma do obrazów bez cenzury w dowolnym stylu, Lustify do fotorealistycznych ciał, Qwen Edit Uncensored do zmian w zdjęciu, które już masz. Poniżej: wszystkie modele obok siebie z poziomem filtra i realną ceną za obraz, wybór do każdego zadania oraz jak stworzyć lub edytować obraz w czacie albo na stronie generatora obrazów.",
  },
  exists: {
    title: "Czy istnieje generator obrazów AI bez cenzury?",
    intro:
      "Tak. Działają tu modele obrazu bez cenzury ({{uncensoredCount}}), widoczne na naszej stronie z listą modeli na żywo, bez naszego rozmywania. Dwa tworzą obrazy z tekstu, dwa edytują obraz, który im dasz. Poziom filtrowania wybierasz dla każdego obrazu; modele mainstreamowe zachowują własne filtry dostawców.",
    models: {
      lustify:
        "Fotorealistyczne obrazy dla dorosłych. Stworzony do ciał i skóry. Słaby w tekście na obrazie i złożonych scenach.",
      chroma:
        "Otwarte wagi, dotrenowany bez cenzury. Długie prompty, szeroka gama stylów, treści dosłowne też.",
      qwenEdit:
        "Edycja bez cenzury. Daj mu obraz i polecenie: zmień strój, styl, przebuduj scenę.",
      fireRed:
        "Precyzyjna edycja. Zmienia dokładnie to, co opiszesz, resztę obrazu zostawia w spokoju.",
      other:
        "Model obrazu bez cenzury. Na stronie modelu sprawdzisz, w czym jest najlepszy.",
    },
    consent:
      "Modele bez cenzury są dla dorosłych. Za pierwszym razem potwierdzasz, że masz ukończone 18 lat. Raz. Potem to ty decydujesz, co tworzysz, a nie korporacja.",
  },
  levels: {
    title: "Co oznaczają poziomy filtra przy obrazach",
    intro: "Każdy model obrazu ma jeden z trzech poziomów.",
    mainstream:
      "Mainstream (modele: {{mainstreamCount}}): OpenAI i Recraft. Ostre filtry. Świetne do tekstu i projektowania, bezużyteczne przy wszystkim, co zatrzymałby dział zgodności.",
    open: "Otwarte (modele: {{openCount}}): FLUX, Seedream, Qwen, Grok Imagine, Wan i inne. Łagodniejsze filtry, dobre do mrocznej sztuki i dojrzałych tematów, ale nie do treści dosłownych.",
    uncensored:
      "Bez cenzury (modele: {{uncensoredCount}}): bez żadnej warstwy cenzury z naszej strony. Dedykowane modele obrazu bez cenzury z naszej listy modeli na żywo, stworzone do treści dosłownych, gdy wybierzesz ten poziom.",
    p1: "Poziom wybierasz dla każdego obrazu, nie dla konta. Czyste zdjęcie produktu? Model otwarty. Scena, której naprawdę potrzebuje twoja historia? Model bez cenzury. To samo saldo, ten sam czat.",
  },
  table: {
    title: "Wszystkie modele obrazu ({{modelCount}}) obok siebie",
    intro:
      "Najpierw bez cenzury, potem otwarte, potem mainstream. W każdym poziomie od najtańszego. Ceny zawierają naszą marżę {{markup}}%. 1 kredyt = {{creditValue}}.",
    colModel: "Model",
    colFilter: "Poziom filtra",
    colInput: "Wejście",
    colCredits: "Kredyty / obraz",
    colPrice: "Cena / obraz",
    inputText: "Tekst",
    inputEdit: "Tekst lub obraz",
    perUnit: "obrazy za {{unit}}: {{perUnit}}",
    footnote:
      "„Tekst lub obraz” oznacza, że model przyjmuje obraz referencyjny: edycja, obraz na obraz, spójne postacie. Cena dotyczy domyślnego rozmiaru, kilka modeli liczy więcej za większe formaty. Modele rozliczane za tokeny, a nie za obraz, znajdziesz na pełnej liście modeli.",
    allModels: "Zobacz wszystkie modele z pełną specyfikacją",
  },
  picks: {
    title: "Najlepszy generator obrazów AI do każdego zadania",
    intro:
      "Żaden model nie wygrywa wszędzie. Sześć zadań, pasujące modele i twarde fakty o każdym.",
    factLine:
      "kredyty: {{credits}} ({{price}}) · obrazy za {{unit}}: {{perUnit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Bez cenzury: dosłownie i bez tabu",
      body: "Z tekstu, nic rozmytego. Chroma do różnorodności: ilustracja, malarstwo, fantasy, długie szczegółowe prompty. Lustify do fotorealistycznych ciał. Oba należą do najtańszych modeli na platformie.",
    },
    uncensoredEdit: {
      title: "Bez cenzury: edytuj własny obraz",
      body: "Wgraj obraz, opisz zmianę. Qwen Edit Uncensored to ten oznaczony do treści dosłownych. FireRed jest precyzyjniejszy. Przy trudnej edycji wypróbuj oba.",
    },
    cheap: {
      title: "Najtaniej: szkice i duże ilości",
      body: "Miniatury, moodboardy, test promptu przed właściwym renderem. {{cheapestName}}: kredyty za obraz: {{cheapestCredits}}, obrazy za {{unit}}: {{cheapestPerUnit}}.",
    },
    quality: {
      title: "Najwięcej detali: finalny render",
      body: "Kiedy obraz jest gotowym produktem. Ostrzejsze detale, wierniejsze trzymanie się promptu. Szkic na tanim modelu, finał tutaj.",
    },
    text: {
      title: "Tekst na obrazie: plakaty, logo, reklamy",
      body: "Większość modeli kaleczy litery. Te nie. Recraft jest stworzony do projektowania. GPT Image trzyma w ryzach gęste układy. Qwen Image 3 Pro to opcja otwarta. Wszystkie są filtrowane.",
    },
    references: {
      title: "Obrazy referencyjne i spójne postacie",
      body: "Ta sama twarz, ten sam produkt, obraz po obrazie. Te modele przyjmują jeden lub więcej obrazów referencyjnych. Modele, które przyjmują tu obraz na wejściu: {{editCount}}.",
    },
  },
  chat: {
    title: "Twórz obrazy w dowolnym czacie",
    intro:
      "Bez osobnej aplikacji. Poproś w dowolnym czacie na {{appName}}, a AI samo uruchomi generator obrazów.",
    steps: {
      ask: {
        title: "Opisz obraz",
        body: "Temat, styl, światło, kadr. Zwykłymi słowami. Prompt do generowania napisze AI.",
      },
      model: {
        title: "Zostaw domyślny model albo wskaż inny",
        body: "Ustawienie obrazu w twoim skillu wybiera model: {{defaultModel}}, dopóki tego nie zmienisz. Chcesz inny? Napisz: „użyj FLUX.3”.",
      },
      edit: {
        title: "Dołącz obraz, żeby go edytować",
        body: "Wrzuć obraz i napisz, co ma się zmienić. Potrzebny jest model, który przyjmuje obrazy, np. Qwen Edit Uncensored albo Seedream. Modele tylko tekstowe nie widzą twojego obrazu.",
      },
      result: {
        title: "Zobacz, zachowaj",
        body: "Obraz pojawia się w czacie po kilku sekundach i zapisuje w twoim miejscu na pliki. Pisz dalej, żeby go dopracować.",
      },
    },
    toolPage:
      "Chcesz pełnej kontroli? Na stronie generatora obrazów ustawisz bezpośrednio model, rozmiar, proporcje i jakość.",
    toolLink: "Otwórz generator obrazów",
    roleplayLink:
      "Grafiki postaci do twojego roleplayu: poradnik roleplayu AI bez cenzury",
  },
  pricing: {
    title: "Ile kosztuje tu obraz AI",
    intro: "Kredyty za obraz. Jedno saldo na wszystkie modele.",
    perImage:
      "Każdy model ma cenę za obraz: tyle, ile płacimy dostawcy, plus nasza marża, zaokrąglona w górę do dziesiątej części kredytu. 1 kredyt = {{creditValue}}.",
    range:
      "Teraz najtańszy: {{cheapestName}} za {{cheapestPrice}}. Najtańszy bez cenzury: {{uncensoredName}} za {{uncensoredPrice}}. Najdroższy: {{priciestName}} za {{priciestPrice}}.",
    failed:
      "Kredyty schodzą dopiero po dostarczeniu obrazu. Nieudane zadanie albo odmowa dostawcy: nie płacisz nic.",
    free: "Za darmo co miesiąc: kredyty bez konta: {{guestCredits}}, z darmowym kontem: {{freeCredits}}, {{maxCredits}} z newsletterem. Na {{uncensoredName}} wystarczy to na tyle obrazów miesięcznie: {{freeUncensoredImages}}, bez płacenia.",
    sub: "Plany miesięczne: cztery rozmiary, od {{subCredits}} kredytów za {{subPrice}}.",
    pack: "Pakiety kredytów: doładowanie dla subskrybentów, {{packCredits}} kredytów za {{packPrice}}. Nigdy nie wygasają. Obecnie płacisz {{payment}}.",
    link: "Zobacz plany i pakiety kredytów",
  },
  limits: {
    title: "Ograniczenia, bez owijania",
    intro: "Poznaj słabe strony, zanim wydasz kredyty.",
    textOnly:
      "Oba generatory bez cenzury przyjmują tylko tekst. Żeby edytować istniejący obraz bez cenzury, przełącz się na niecenzurowany model edycji.",
    specialists:
      "Modele bez cenzury to specjaliści. Do typografii, logo i czystych zdjęć produktów lepsze są modele otwarte i mainstream.",
    upstream:
      "Modele otwarte i mainstream działają za moderacją swoich dostawców. Odmowa nic nie kosztuje. Zamiast przeformułowywać prompt, zmień model na taki bez cenzury.",
    video:
      "Z wideo jest inaczej. Każdy model wideo pochodzi tu od dużego laboratorium, z filtrami dostawcy. Bez cenzury kończy się na obrazach statycznych.",
    law: "Brak cenzury to brak siatki asekuracyjnej. Za to, co tworzysz i publikujesz, odpowiadasz ty, a prawo twojego kraju nadal obowiązuje. Seksualne obrazy nieletnich są nielegalne wszędzie. W wielu krajach także seksualne obrazy prawdziwej osoby stworzone bez jej zgody.",
    callout:
      "Dorośli sami decydują, na co patrzą. My dajemy narzędzia i fakty, nie kazania.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Czy jest generator obrazów AI bez ograniczeń?",
      a: "Tak. {{appName}} udostępnia modele obrazu bez cenzury (obecnie: {{uncensoredCount}}) na naszej stronie z listą modeli na żywo: Chroma i Lustify tworzą z tekstu, a Qwen Edit Uncensored i FireRed edytują twoje własne obrazy. Poziom filtrowania wybierasz dla każdego obrazu; modele mainstreamowe zachowują własne filtry. Poziom bez cenzury odblokowuje jednorazowe potwierdzenie pełnoletności.",
    },
    best: {
      q: "Jaki jest najlepszy model obrazów bez cenzury?",
      a: "Zależy od obrazu. Chroma obsłuży najwięcej stylów i radzi sobie z długimi promptami. Lustify powstał z myślą o fotorealistycznych ciałach. Do edycji własnego zdjęcia Qwen Edit Uncensored, a do precyzyjnych poprawek FireRed. Najtańszy model bez cenzury to teraz {{uncensoredName}}: {{uncensoredPrice}} za obraz.",
    },
    free: {
      q: "Czy jest darmowy generator obrazów AI bez cenzury?",
      a: "Zaczniesz za darmo. Kredyty co miesiąc bez konta: {{guestCredits}}, z darmowym kontem: {{freeCredits}}, {{maxCredits}} z newsletterem. {{uncensoredName}} kosztuje za obraz tyle kredytów: {{uncensoredCredits}}. Potem: plan, od {{subPrice}} miesięcznie.",
    },
    cheapest: {
      q: "Jaki generator obrazów AI jest najtańszy?",
      a: "Teraz {{cheapestName}}: kredyty za obraz: {{cheapestCredits}} ({{cheapestPrice}}). Ceny wszystkich {{modelCount}} modeli są w tabeli powyżej, na żywo z naszego rejestru modeli.",
    },
    edit: {
      q: "Czy mogę edytować zdjęcie modelem bez cenzury?",
      a: "Tak. Dołącz zdjęcie w czacie, opisz zmianę i wskaż Qwen Edit Uncensored albo FireRed. Otwarte i mainstreamowe modele edycji stosują filtry swoich dostawców.",
    },
    consent: {
      q: "Dlaczego muszę potwierdzić, że mam 18 lat?",
      a: "Modele bez cenzury mogą tworzyć treści dosłowne. Raz potwierdzasz, że jesteś pełnoletni, i tyle. Bez wysyłania dowodu, bez powtarzanych ostrzeżeń.",
    },
    watermark: {
      q: "Czy obrazy mają znak wodny?",
      a: "Nie od nas. Bez logo, bez nakładek. Niektóre laboratoria same osadzają niewidoczne dane o pochodzeniu, to pochodzi od nich.",
    },
    api: {
      q: "Czy mogę generować obrazy przez API?",
      a: "Tak. API zgodne z OpenAI obsługuje te same modele obrazów przez POST /v1/images/generations i POST /v1/images/edits, także modele bez cenzury po jednorazowym potwierdzeniu 18+. Klucze API odblokowuje dowolny zakup, plany od {{subPrice}} miesięcznie.",
    },
    videoLink: "Generator wideo AI bez cenzury? Porównanie wszystkich modeli",
    abliteratedLink: "Abliterowane modele online: przetestuj je w przeglądarce",
    noSignUpLink: "Czat AI bez cenzury i bez rejestracji: kredyty gościa",
    apiLink: "API AI bez cenzury: zgodne z OpenAI i Anthropic",
    faqLink: "FAQ o AI bez cenzury: konkretne odpowiedzi",
    chatLink: "Przeczytaj przewodnik po wszystkich modelach czatu bez cenzury",
  },
  partners: {
    body: "Prowadzisz kanał albo społeczność o sztuce AI? Program partnerski {{appName}} płaci ci stały udział w każdej płatności, którą polecisz.",
    link: "Zobacz program partnerski",
  },
  cta: {
    title: "Wybierz model. Stwórz obraz.",
    subtitle:
      "Darmowe kredyty co miesiąc, bez konta: {{guestCredits}}. Bez cenzury, otwarte albo mainstream, dla każdego obrazu osobno.",
    generate: "Wygeneruj obraz",
    models: "Przeglądaj wszystkie modele",
  },
};
