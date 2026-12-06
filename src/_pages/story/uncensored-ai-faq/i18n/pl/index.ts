import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI bez cenzury FAQ: modele, limity i API | {{appName}}",
    description:
      "AI bez cenzury bez owijania w bawełnę: najlepsze modele, abliteracja vs fine-tuning, darmowe kredyty, realne ceny, prywatność, klucze API i self-hosting.",
    category: "FAQ",
    imageAlt: "Pytania o AI bez cenzury z konkretnymi odpowiedziami",
    keywords:
      "AI bez cenzury FAQ, najlepsze AI bez cenzury, najlepszy czat AI bez cenzury, chatbot bez cenzury, niecenzurowane AI, ChatGPT bez ograniczeń, ChatGPT bez cenzury, abliterowany a bez cenzury, co to jest abliteracja, darmowe AI bez cenzury, API AI bez cenzury, AI bez cenzury na własnym serwerze, UncensoredLM, uncensored AI, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Najlepsze AI bez cenzury, ChatGPT bez ograniczeń, abliteracja a brak cenzury, ceny i API. Każda odpowiedź w jednym zdaniu.",
  linkLabel: "FAQ o AI bez cenzury: konkretne odpowiedzi",
  footerLabel: "FAQ: AI bez cenzury",
  back: "AI bez cenzury",
  hero: {
    category: "FAQ",
    readTime: "5 min czytania",
    updated: "Aktualizacja: {{date}}",
    title: "AI bez cenzury: konkretne odpowiedzi",
    subtitle:
      "Pytania, które ludzie zadają o czat AI bez cenzury, z odpowiedzią w pierwszym zdaniu. Każda liczba na tej stronie pochodzi na żywo z naszego katalogu modeli i cennika.",
  },
  lead: "{{appName}} to platforma czatu AI bez cenzury: {{modelCount}} modeli czatu od {{labCount}} laboratoriów, w tym {{uncensored}} na poziomie bez cenzury. Goście dostają {{guestCredits}} darmowych kredytów miesięcznie bez zakładania konta. Płatne plany zaczynają się od {{subPrice}} miesięcznie.",
  disclosure:
    "Jawnie: to nasza własna strona. Jeśli inna platforma lepiej pasuje do zadania, mówimy to wprost. Dane o platformach pochodzą z naszego porównania ze źródłami.",
  toc: "Na tej stronie",
  readMore: "Czytaj dalej",
  best: {
    q: "Jakie jest najlepsze AI bez cenzury?",
    a: "To zależy od zadania. Wiele modeli bez cenzury i mainstreamowych w jednym czacie w przeglądarce, z darmowymi kredytami i bez rejestracji: {{appName}}. Aplikacja stawiająca na prywatność, z własnymi modelami bez cenzury: Venice.ai. Płatność za użycie w ogromnym katalogu: NanoGPT. Roleplay z postaciami: Janitor AI albo SillyTavern. Pełna prywatność na własnym sprzęcie: Ollama albo LM Studio.",
    tableIntro:
      "Platformy porównywane najczęściej, z cenami i filtrami z ich własnych stron. Pełne porównanie obejmuje {{platformCount}}.",
    link: "Pełne porównanie: {{platformCount}} platform AI bez cenzury, ze źródłami",
  },
  different: {
    q: "Czym wyróżnia się {{appName}}?",
    a: "Modele mainstreamowe, abliterowane i naprawdę bez cenzury na jednym koncie, a poziom filtra wybierasz przy każdym czacie. {{modelCount}} modeli czatu od {{labCount}} laboratoriów, te same modele przez API zgodne z OpenAI i Anthropic, a cała platforma jest open source i do postawienia u siebie.",
    link: "{{appName}} na tle {{platformCount}} innych platform",
  },
  chatgpt: {
    q: "Czy istnieje ChatGPT bez ograniczeń?",
    a: "Nie. OpenAI zostawia ten sam trening bezpieczeństwa w każdym modelu GPT: w ChatGPT, w API i w {{appName}}. Prompty jailbreak przestają działać po kolejnej aktualizacji. Działa za to inny model: model abliterowany, czyli mainstreamowy model z wyciętymi odmowami, albo model naprawdę bez cenzury, taki jak UncensoredLM.",
    tableIntro: "Co się zmienia, gdy odchodzisz od GPT.",
    colOption: "Opcja",
    colRefusals: "Odmowy",
    colWorldview: "Światopogląd",
    colExamples: "Wypróbuj w {{appName}}",
    gpt: {
      name: "ChatGPT / modele GPT",
      refusals: "Odmawia albo się wykręca przy drażliwych tematach",
      worldview: "Mainstreamowy",
    },
    abliterated: {
      name: "Modele abliterowane",
      refusals: "Odmowy usunięte z wag",
      worldview: "Taki sam jak w modelu bazowym",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Wytrenowany, by odpowiadać",
      worldview: "Przeciwne poglądy polityczne",
    },
    gptExamples: "Wszystkie modele GPT, razem z filtrami",
    link: "ChatGPT bez ograniczeń: alternatywy, które działają",
    jailbreakLink: "Dlaczego jailbreaki ChatGPT ciągle przestają działać",
  },
  abliterated: {
    q: "Model abliterowany a bez cenzury: czym się różnią?",
    a: "Abliteracja to jeden ze sposobów, by model był bez cenzury. Zmienia wagi mainstreamowego modelu i usuwa kierunek odpowiedzialny za odmowy, więc wiedza, styl i światopogląd zostają te same. „Bez cenzury” to pojęcie nadrzędne: obejmuje też fine-tune’y wytrenowane do swobodnych odpowiedzi i modele trenowane na innym materiale. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w głównym nurcie internetu, dlatego ma przeciwne poglądy polityczne.",
    tableIntro:
      "Trzy drogi, którymi model staje się modelem bez cenzury, od najmniejszej zmiany do największej.",
    colMethod: "Metoda",
    colChanges: "Co się zmienia",
    colStays: "Co zostaje",
    colExamples: "Przykłady w {{appName}}",
    rows: {
      abliterated: {
        method: "Abliteracja",
        changes: "Odmowy wycięte z wag",
        stays: "Wiedza, styl pisania, światopogląd",
      },
      fineTuned: {
        method: "Fine-tuning",
        changes: "Odmowy i często sposób mówienia",
        stays: "Większość wiedzy modelu bazowego",
      },
      ownWorldview: {
        method: "Własny światopogląd",
        changes: "Materiał treningowy i same odpowiedzi",
        stays: "Nic z ramy mainstreamowego modelu",
      },
    },
    none: "Obecnie brak aktywnych",
    link: "Modele abliterowane a modele bez cenzury: szczegółowe wyjaśnienie",
    hubLink: "Wypróbuj modele abliterowane w czacie",
  },
  models: {
    q: "Z jakich modeli bez cenzury mogę korzystać?",
    a: "Teraz działa {{count}} modeli czatu bez cenzury, od {{cheapestCredits}} kredytów za wiadomość. Każdy prowadzi do swojej strony z oknem kontekstu, ceną i metodą, która za nim stoi.",
    empty: "Na tej instancji nie działa teraz żaden model czatu bez cenzury.",
    colModel: "Model",
    colKind: "Rodzaj",
    colContext: "Kontekst",
    colCredits: "Kredyty za wiadomość",
    footnote:
      "Kredyty za wiadomość obejmują {{input}} tokenów wejścia i {{output}} tokenów wyjścia na najtańszej trasie. 1 kredyt = {{creditValue}}.",
    link: "Wszystkie modele bez cenzury z czatem na żywo",
  },
  free: {
    q: "Czy jest darmowe AI bez cenzury?",
    a: "Tak. Goście dostają {{guestCredits}} darmowych kredytów miesięcznie, bez konta i bez karty. Darmowe konto z potwierdzonym e-mailem dostaje do {{freeCredits}} kredytów miesięcznie, a z newsletterem {{maxCredits}}. Najtańszy model bez cenzury kosztuje {{cheapestCredits}} kredytów za wiadomość.",
    link: "Darmowe AI bez cenzury: co naprawdę daje każda platforma",
    noSignUpLink: "Czat AI bez cenzury i bez rejestracji: kredyty gościa",
  },
  noSignUp: {
    q: "Czy mogę korzystać z AI bez cenzury bez rejestracji?",
    a: "Tak. Otwórz {{appName}} w przeglądarce jako gość: dostajesz {{guestCredits}} darmowych kredytów miesięcznie, bez konta, e-maila i karty. Raz potwierdzasz ukończenie 18 lat, wybierasz model bez cenzury i od razu piszesz.",
  },
  price: {
    q: "Ile kosztuje czat AI bez cenzury?",
    a: "Plany zaczynają się od {{subPrice}} miesięcznie: {{planList}}. 1 kredyt jest wart {{creditValue}}, a każda strona modelu podaje cenę za wiadomość. Subskrybenci mogą dokupić pakiety kredytów ({{packPrice}} za {{packCredits}} kredytów), które nigdy nie wygasają.",
    colPlan: "Plan",
    colPrice: "Cena",
    colCredits: "Kredyty",
    link: "Cennik i plany",
  },
  payment: {
    q: "Jak mogę zapłacić?",
    a: "Obecnie płacisz {{payment}}. Plany są rozliczane miesięcznie albo rocznie. Pakiety kredytów doładowują aktywny plan i nigdy nie wygasają.",
    link: "Plany i płatność",
  },
  api: {
    q: "Czy jest API AI bez cenzury?",
    a: "Tak. Te same modele bez cenzury odpowiadają przez endpointy zgodne z OpenAI i Anthropic pod adresem {{apiBaseUrl}}. Klucze API odblokowuje każdy zakup, od {{apiSubPrice}}. Darmowe kredyty nie odblokowują API.",
    link: "API LLM bez cenzury: identyfikatory modeli, ceny i kod",
    docsLink: "Dokumentacja API",
  },
  selfHost: {
    q: "Czy mogę hostować to u siebie?",
    a: "Tak. {{appName}} jest open source: kod aplikacji na licencji MIT, rdzeń frameworka next-vibe na GPL-3.0. Sklonuj repozytorium, zainstaluj przez Bun i uruchom. Konfiguracja odbywa się w przeglądarce.",
    link: "Poradnik własnego hostingu",
    repoLink: "Kod źródłowy na GitHubie",
  },
  privacy: {
    q: "Czy czaty z AI bez cenzury są prywatne?",
    a: "Konta, czaty i pliki są przechowywane na naszych własnych serwerach w Niemczech. Czaty incognito zostają w Twojej przeglądarce, nie na naszych serwerach. Dostawca AI otrzymuje każdy prompt, żeby na niego odpowiedzieć. Żadnych trackerów firm trzecich, żadnych pikseli reklamowych. Z kontem wyeksportujesz dane albo usuniesz konto w ustawieniach.",
    link: "Polityka prywatności",
  },
  legal: {
    q: "Czy AI bez cenzury jest legalne? Czy muszę mieć 18 lat?",
    a: "Korzystanie z modelu, który rzadziej odmawia, jest legalne. To, co robisz z odpowiedziami, podlega tym samym przepisom co każdy inny tekst. Przed pierwszym modelem bez cenzury raz potwierdzasz, że masz ukończone 18 lat.",
  },
  nsfw: {
    q: "Czy AI bez cenzury napisze treści dla dorosłych i mroczne historie?",
    a: "Tak, po jednorazowym potwierdzeniu 18+. Modele z poziomu bez cenzury piszą przemoc, złoczyńców i sceny dla dorosłych, które modele mainstreamowe łagodzą albo odrzucają. Do długich historii wybierz model z dużym oknem kontekstu.",
    link: "AI do pisania bez cenzury: modele i sposób pracy nad fikcją",
    roleplayLink: "Roleplay AI na modelach bez cenzury",
    imageLink: "Generator obrazów AI bez cenzury: modele i ceny",
    videoLink: "Generator wideo AI bez cenzury? Porównanie wszystkich modeli",
  },
  gpu: {
    q: "Czy potrzebuję GPU, żeby używać modeli bez cenzury?",
    a: "Nie. Każdy model działa w przeglądarce na komputerze albo telefonie, bez instalacji. GPU ma znaczenie tylko wtedy, gdy chcesz uruchomić model w całości na własnym sprzęcie.",
    link: "LLM bez cenzury online, bez GPU",
  },
  cta: {
    title: "Zadaj własne pytanie",
    subtitle:
      "{{guestCredits}} darmowych kredytów, bez rejestracji. Raz potwierdź, że masz 18 lat, i wybierz model z poziomu bez cenzury.",
    try: "Zacznij czat bez cenzury",
    models: "Porównaj modele bez cenzury",
  },
};
