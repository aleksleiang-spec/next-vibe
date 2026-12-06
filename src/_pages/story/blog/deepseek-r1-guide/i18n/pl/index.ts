import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 w 2026: czy nadal warto? Co go zastąpiło",
    description:
      "DeepSeek R1 wciąż działa, ale nie jest już najlepszy w ofercie DeepSeek. Czym jest R1, co zmieniły V4 Pro i V4.1 Flash i których buildów bez cenzury użyć.",
    category: "Przewodnik po modelach",
    imageAlt: "DeepSeek R1 obok aktualnych modeli DeepSeek V4",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 bez cenzury, DeepSeek R1 uncensored, DeepSeek R1 alternatywa, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek bez ograniczeń, abliterowany DeepSeek, DeepSeek abliterated, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Przewodnik po modelach",
    readTime: "6 min czytania",
    title: "DeepSeek R1 w 2026: nadal warto, czy czas na zmianę?",
    subtitle:
      "Czym jest R1, gdzie stoi dziś w naszym katalogu i który model DeepSeek otworzyć zamiast niego. Parametry i ceny całej piątki na żywo.",
  },
  intro: {
    lead: "DeepSeek R1 na początku 2025 roku spopularyzował otwarte modele rozumujące. Nadal działa w {{appName}}, ale oznaczamy go jako starszą wersję: nowsze modele DeepSeek robią to samo z większym kontekstem i taniej.",
    p2: "Jeśli szukasz DeepSeek bez cenzury: to nie R1. Ma u nas poziom Otwarte, czyli mniej ograniczeń niż ChatGPT, ale wytrenowane odmowy nadal są na miejscu. Buildy bez cenzury poniżej mają te odmowy usunięte.",
  },
  answer: {
    title: "W skrócie",
    status:
      "{{r1Name}} nadal działa: około {{r1Price}} za wiadomość, {{r1Context}} tokenów kontekstu, tylko tekst. Oznaczamy go jako starszą wersję.",
    instead:
      "Do trudnego rozumowania użyj {{proName}}. Do taniej codziennej pracy {{flashName}} za około {{flashPrice}} za wiadomość.",
    uncensored:
      "Po DeepSeek bez odmów sięgnij po {{uncensoredName}} za około {{uncensoredPrice}} za wiadomość, po jednorazowym potwierdzeniu 18+.",
  },
  what: {
    title: "Czym jest R1",
    intro: "Według kart modeli opublikowanych przez DeepSeek.",
    release:
      "Wydany przez DeepSeek w styczniu 2025 jako model rozumujący z otwartymi wagami na licencji MIT.",
    size: "Model mixture-of-experts: 671 mld parametrów łącznie, około 37 mld aktywnych na token.",
    update:
      "Zaktualizowany w maju 2025 jako R1-0528, to tę wersję dziś obsługujemy.",
    thinking:
      "Przed odpowiedzią wypisuje swoje rozumowanie. Pomaga to w matematyce i logice, ale przy każdej odpowiedzi kosztuje dodatkowe tokeny wyjściowe.",
  },
  models: {
    title: "R1 i obecna linia DeepSeek",
    intro:
      "Poziom, parametry, kontekst, obrazy na wejściu i cena za wiadomość, odczytane na żywo z naszego katalogu przy ładowaniu strony.",
    colModel: "Model",
    colTier: "Poziom",
    colParams: "Parametry",
    colContext: "Kontekst",
    colImages: "Czyta obrazy",
    colPrice: "Za wiadomość",
    legacy: "Starsza wersja: nadal online, zastąpiona nowszymi modelami",
    reasoning: "Oznaczony do rozumowania",
    paramsValue: "{{count}} mld",
    unknown: "Nieopublikowane",
    yes: "Tak",
    no: "Nie",
    footnote:
      "Nazwy modeli prowadzą do pełnej strony z parametrami. Za wiadomość to jedna wiadomość referencyjna na najtańszej trasie, jaką obsługujemy.",
  },
  switch: {
    title: "Na co się przesiąść",
    intro: "Wybierz według tego, do czego używałeś R1.",
    reasoning: {
      title: "Trudne rozumowanie, matematyka, długi kod: {{proName}}",
      body: "1,6 bln parametrów i {{proContext}} tokenów kontekstu, zbudowany do analizy całych repozytoriów i pracy wieloetapowej. Około {{proPrice}} za wiadomość.",
    },
    cheap: {
      title: "Codzienne pytania i szybki kod: {{flashName}}",
      body: "Oznaczony jako szybki, czyta obrazy, około {{flashPrice}} za wiadomość: w większości czatów taniej niż R1.",
    },
    uncensored: {
      title: "Bez odmów: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash z usuniętymi odmowami. Ta sama wiedza, zero pouczania. {{csfName}} to drugi abliterowany build, oznaczony do rozumowania.",
    },
    keep: {
      title: "Kiedy R1 nadal ma sens",
      body: "Masz prompty dopasowane do R1 i potrzebujesz identycznego zachowania albo porównujesz stare wyniki. W innym wypadku idź dalej.",
    },
    callout:
      "Nie robiliśmy własnych benchmarków R1 kontra V4. Rada, na co się przesiąść, opiera się na etykietach z katalogu, kontekście i cenie, a nie na rankingu.",
  },
  censorship: {
    title: "Czy DeepSeek R1 jest ocenzurowany?",
    intro:
      "Tak, na dwóch poziomach, i tylko jeden zależy od tego, gdzie go uruchamiasz.",
    app: "Aplikacja DeepSeek dokłada warstwę moderacji przy tematach drażliwych w Chinach. Inni hostowie, w tym my, tej warstwy nie mają.",
    model:
      "Sam model został wytrenowany tak, żeby odmawiać i wymigiwać się od części próśb. Dlatego {{r1Name}} ma u nas poziom Otwarte, a nie Bez cenzury.",
    abliterated:
      "Abliterowane buildy, takie jak {{uncensoredName}}, usuwają wytrenowane odmowy z wag. Nic innego się nie zmienia.",
    worldview:
      "Abliteracja zachowuje światopogląd modelu bazowego. Po przeciwne poglądy polityczne zapytaj {{ownModel}}, trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie.",
    deepLink: "DeepSeek bez cenzury online: oba poziomy wyjaśnione",
  },
  price: {
    title: "Ile to kosztuje",
    intro:
      "Za wszystkie modele DeepSeek płacisz z tych samych kredytów co za każdy inny model. {{r1Name}} kosztuje około {{r1Price}} za wiadomość.",
    guest:
      "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie, wystarczy, żeby porównać R1 z następcami.",
    free: "Darmowe konto: {{freeCredits}} kredytów miesięcznie, {{maxCredits}} z newsletterem.",
    plans:
      "Plany: {{planList}} miesięcznie. Każdy plan obejmuje każdy model DeepSeek.",
    consent:
      "Buildy bez cenzury proszą o jednorazowe potwierdzenie 18+ przed pierwszą wiadomością.",
    pricingLink: "Zobacz plany i ceny kredytów",
    modelLink: "{{model}}: parametry i cena na żywo",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Czy nadal mogę używać DeepSeek R1?",
      a: "Tak. {{r1Name}} działa w {{appName}} za około {{r1Price}} za wiadomość. Oznaczamy go jako starszą wersję, bo zastąpiły go nowsze modele DeepSeek.",
    },
    replaced: {
      q: "Co zastąpiło DeepSeek R1?",
      a: "Nasz katalog wskazuje {{successor}} jako następcę do codziennej pracy. Do najtrudniejszego rozumowania {{proName}}. Oba mają dużo większy kontekst niż R1.",
    },
    uncensored: {
      q: "Czy jest DeepSeek R1 bez cenzury?",
      a: "Zamiast tego serwujemy buildy bez cenzury nowszego DeepSeek V4.1 Flash: {{uncensoredName}} i {{csfName}}. Są abliterowane, więc wytrenowanych odmów już nie ma.",
    },
    free: {
      q: "Czy mogę używać DeepSeek za darmo?",
      a: "Tak. {{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z darmowym kontem. To wystarczy na wiele wiadomości do {{flashName}}.",
    },
    local: {
      q: "Czy mogę uruchomić R1 na własnym komputerze?",
      a: "Pełny model ma 671 mld parametrów i wymaga sprzętu serwerowego. Małe wersje destylowane działają lokalnie, ale to inne, słabsze modele. Nasz poradnik GGUF wyjaśnia, jak dobrać rozmiar pobieranego pliku.",
    },
    api: {
      q: "Czy mogę wywoływać te modele przez API?",
      a: "Tak. Każdy zakup odblokowuje klucze API, a każdy model tutaj działa przez nasz endpoint zgodny z OpenAI.",
    },
    apiLink: "DeepSeek bez cenzury przez API: szybki start",
    flashLink: "GLM 5.3 Flash czy DeepSeek V4.1 Flash, bez cenzury",
    ggufLink: "Abliterowane modele GGUF: jak wybrać kwantyzację",
  },
  sources: {
    title: "Źródła",
    intro:
      "Fakty o wydaniu sprawdzone {{checked}}. Poziomy, parametry i ceny pochodzą z naszego katalogu przy renderowaniu tej strony.",
    r1Card:
      "Karta modelu DeepSeek-R1: wydanie w styczniu 2025, licencja MIT, 671 mld parametrów łącznie, 37 mld aktywnych.",
    r10528Card: "Karta modelu DeepSeek-R1-0528: aktualizacja z maja 2025.",
    deepseekDocs:
      "Dokumentacja API DeepSeek: modele, które DeepSeek dziś udostępnia pod własnymi nazwami.",
    registry:
      "Nasz katalog modeli (open source): trasa R1, jej status starszej wersji i obecne modele DeepSeek.",
  },
  cta: {
    title: "Wypróbuj DeepSeek bez odmów",
    subtitle:
      "{{uncensoredName}} obok R1, w tym samym czacie. {{guestCredits}} darmowych kredytów miesięcznie, bez konta.",
    start: "Czatuj z DeepSeek bez cenzury",
    models: "Porównaj wszystkie modele",
  },
};
