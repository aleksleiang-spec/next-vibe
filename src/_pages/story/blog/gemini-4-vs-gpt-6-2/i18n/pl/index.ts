import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 czy GPT-6.2? Hydrogen, Argon, Carbon, Sol",
    description:
      "Gemini 4 Hydrogen, Argon i Carbon kontra GPT-6.2 Sol i Astra: ceny za milion tokenów na żywo, typy wejścia, kontekst i który model do jakiego zadania.",
    category: "Porównanie",
    imageAlt: "Modele Gemini 4 i GPT-6.2 porównane pod kątem ceny i wejścia",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, Gemini 4 Argon cena, Gemini 4 Argon koszt, GPT-6.2 Astra cena, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "Porównanie",
    readTime: "8 min czytania",
    title: "Gemini 4 czy GPT-6.2: który model do jakiej roboty",
    subtitle:
      "Hydrogen, Argon i Carbon kontra Sol i Astra. Ceny na żywo z naszego katalogu; cenniki dostawców sprawdzone {{checked}}.",
  },
  intro: {
    lead: "Google sprzedaje trzy modele Gemini 4, OpenAI dwa modele GPT-6.2, a nazwy nic nie mówią o cenie ani sile. Ta strona zbiera całą piątkę w jednej tabeli i mówi, który otworzyć do jakiego zadania.",
    p2: "Cała piątka to modele z głównego nurtu z filtrami bezpieczeństwa dużych laboratoriów. Gdy któryś odmówi, {{appName}} ma w tym samym czacie modele bez cenzury ({{uncensored}}), jedno potwierdzenie 18+ dalej.",
  },
  answer: {
    title: "W skrócie",
    cheap:
      "Codzienny czat i kod: {{hydrogen}} albo {{sol}}. Najtańszy z piątki to teraz {{cheapestName}}.",
    media:
      "Wideo albo audio w prompcie: Gemini 4. Wszystkie trzy modele Gemini 4 czytają wideo i audio; GPT-6.2 przyjmuje tekst i obrazy.",
    hard: "Najtrudniejsze rozumowanie, kod i praca agentów: {{carbon}} albo {{astra}}. {{priciestName}} to najdroższy z piątki.",
    refuse:
      "Odmowa albo rozwodniona odpowiedź: zapytaj model bez cenzury, np. {{kimi}}, zamiast przerabiać prompt pięć razy.",
  },
  models: {
    title: "Cała piątka z cenami na żywo",
    intro:
      "Odczytane z naszego katalogu modeli przy ładowaniu strony. Ceny tokenów zawierają naszą marżę; za wiadomość to jedna wiadomość referencyjna.",
    colModel: "Model",
    colInputs: "Czyta",
    colContext: "Kontekst",
    colTokens: "Za 1M tokenów",
    colMessage: "Za wiadomość",
    tokensValue: "{{input}} wejście / {{output}} wyjście",
    modality: {
      text: "tekst",
      image: "obrazy",
      video: "wideo",
      audio: "audio",
    },
    footnote:
      "Nazwy modeli prowadzą do pełnej strony z parametrami. Gdy laboratoria zmieniają ceny, ta tabela idzie za nimi.",
    longPrompt:
      "Długie prompty kosztują więcej w GPT-6.2: powyżej {{longPrompt}} tokenów promptu obowiązuje wyższa stawka. Gemini 4 trzyma jedną stawkę w całym kontekście.",
  },
  families: {
    title: "Co znaczą nazwy",
    intro: "W skrócie: jak każde laboratorium ustawia swoje modele.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: koń roboczy. Szybki w kodzie i analizie, czyta każdy typ mediów, około {{hydrogenPrice}} za wiadomość.",
    argon:
      "{{argon}}: flagowiec Google z rozumowaniem z najwyższej półki, około {{argonPrice}} za wiadomość.",
    carbon:
      "{{carbon}}: najmocniejsze Gemini od Google do najtrudniejszego kodu, agentów i rozumowania, około {{carbonPrice}} za wiadomość.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: czyta tekst i obrazy, pisze kod i wywołuje narzędzia. Około {{solPrice}} za wiadomość.",
    astra:
      "{{astra}}: zbudowany do złożonej inżynierii i analizy. Około {{astraPrice}} za wiadomość, szczyt oferty OpenAI.",
  },
  jobs: {
    title: "Który do jakiego zadania",
    intro:
      "Zacznij od tańszego modelu. Idź wyżej tylko wtedy, gdy odpowiedź nie wystarcza.",
    colJob: "Zadanie",
    colPick: "Wybór",
    colWhy: "Dlaczego",
    rows: {
      everyday: {
        job: "Codzienny czat, maile, streszczenia",
        pick: "{{hydrogen}} albo {{sol}}",
        why: "Najtańsze mocne modele każdego laboratorium. Więcej mocy rzadko zmienia tu odpowiedź.",
      },
      media: {
        job: "Wideo, notatki głosowe, nagrania",
        pick: "{{hydrogen}}",
        why: "Gemini 4 czyta wideo i audio bezpośrednio. GPT-6.2 przyjmuje tylko tekst i obrazy.",
      },
      hardest: {
        job: "Trudny kod, agenci, wieloetapowe rozumowanie",
        pick: "{{carbon}} albo {{astra}}",
        why: "Topowy model każdego laboratorium. Wart swojej ceny, gdy tańsze modele utkną.",
      },
      longDocs: {
        job: "Bardzo długie dokumenty",
        pick: "{{hydrogen}} albo {{argon}}",
        why: "Gemini 4 trzyma jedną stawkę za tokeny w pełnym kontekście; GPT-6.2 bierze więcej za długie prompty.",
      },
      budget: {
        job: "Napięty budżet, duży wolumen",
        pick: "{{cheapestName}}",
        why: "Teraz najtańszy z piątki w przeliczeniu na wiadomość.",
      },
      refused: {
        job: "Model odmówił albo kluczył",
        pick: "{{kimi}}",
        why: "Abliterowany model rozumujący: podobne możliwości, bez odmów.",
      },
    },
  },
  refusals: {
    title: "Gdy Gemini albo GPT mówi „nie”",
    intro:
      "Oba laboratoria filtrują: dawki leków, badania bezpieczeństwa, fikcję dla dorosłych, polityczne przypadki graniczne.",
    p1: "Nie potrzebujesz jailbreaku. Zmień model w tym samym czacie. {{kimi}} to model rozumujący bez odmów, około {{kimiPrice}} za wiadomość. {{glm}} to większy build GLM po tej samej obróbce.",
    p2: "Chcesz innego światopoglądu, a nie tylko mniej odmów? UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
    chatLink: "Zapytaj {{model}} ({{price}} za wiadomość)",
    indexLink: "Który model czego odmawia: indeks odmów",
    callout:
      "Nie dokładamy filtra do modeli bez cenzury. Modele bez cenzury proszą o jednorazowe potwierdzenie 18+.",
  },
  price: {
    title: "Ile to kosztuje w {{appName}}",
    intro:
      "Jedno saldo kredytów płaci za całą piątkę i każdy inny model. Bez osobnej subskrypcji Google czy OpenAI.",
    guest:
      "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie, wystarczy, żeby kilka razy przetestować tańsze modele.",
    free: "Darmowe konto: {{freeCredits}} kredytów miesięcznie, {{maxCredits}} z newsletterem.",
    plans: "Plany: {{planList}} miesięcznie. Każdy plan obejmuje każdy model.",
    api: "Każdy zakup odblokowuje klucze API: te same modele przez endpoint zgodny z OpenAI.",
    pricingLink: "Zobacz plany i ceny kredytów",
    compareLink: "{{a}} vs {{b}}: obok siebie",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Co jest lepsze, Gemini 4 czy GPT-6.2?",
      a: "Żaden nie wygrywa w każdym zadaniu. Gemini 4 czyta wideo i audio i trzyma jedną cenę przy długich promptach. GPT-6.2 jest mocny w kodzie i wywołaniach narzędzi. Przy trudnych problemach porównaj {{carbon}} i {{astra}} na własnym prompcie.",
    },
    argonCarbon: {
      q: "Czym różni się Gemini 4 Argon od Carbon?",
      a: "Google ustawia {{argon}} jako flagowca z rozumowaniem z najwyższej półki, a {{carbon}} jako najmocniejszy model do najtrudniejszego kodu i pracy agentów. Teraz kosztują około {{argonPrice}} i {{carbonPrice}} za wiadomość.",
    },
    solAstra: {
      q: "GPT-6.2 Sol czy Astra?",
      a: "{{sol}} do codziennego kodu, analizy i wywołań narzędzi za około {{solPrice}} za wiadomość. {{astra}} do złożonej inżynierii za około {{astraPrice}}. Zacznij od Sol.",
    },
    price: {
      q: "Ile kosztuje Gemini 4 Argon?",
      a: "U nas około {{argonPrice}} za wiadomość referencyjną, ceny za tokeny są w tabeli powyżej. Płacisz z tych samych kredytów co za każdy inny model.",
    },
    video: {
      q: "Który model obejrzy wideo?",
      a: "Modele Gemini 4: {{hydrogen}}, {{argon}} i {{carbon}} czytają wideo i audio. GPT-6.2 czyta tekst i obrazy.",
    },
    refuse: {
      q: "Co zrobić, gdy Gemini albo GPT odmawia?",
      a: "Przełącz się w tym samym czacie na model bez cenzury, np. {{kimi}}. Po jednorazowym potwierdzeniu 18+ odpowiada bez odmowy.",
    },
    chatgptLink: "Alternatywy dla ChatGPT bez cenzury, które działają",
    claudeLink: "Alternatywy dla Claude: mainstreamowe i bez cenzury",
    bestLink: "Najlepsze LLM bez cenzury według zadania i ceny",
  },
  sources: {
    title: "Źródła",
    intro:
      "Cenniki dostawców sprawdzone {{checked}}. Nasze ceny, typy wejścia i kontekst pochodzą z katalogu modeli przy renderowaniu tej strony.",
    openrouter:
      "API modeli OpenRouter: cenniki, typy wejścia i kontekst modeli Gemini 4 i GPT-6.2.",
    registry:
      "Nasz katalog modeli (open source): trasy, typy wejścia, progi cenowe dla długich promptów i pozycjonowanie każdego modelu.",
  },
  cta: {
    title: "Wypróbuj całą piątkę w jednym czacie",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zmieniaj model w trakcie rozmowy i porównuj.",
    start: "Zacznij od {{hydrogen}}",
    models: "Porównaj wszystkie modele",
  },
};
