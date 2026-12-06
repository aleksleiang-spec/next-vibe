import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI bez ograniczeń: co naprawdę istnieje w 2026 roku",
    description:
      "AI bez ograniczeń istnieje: modele bez cenzury odpowiadają tam, gdzie ChatGPT odmawia. Co znika, co zostaje i gdzie spróbujesz za darmo, bez konta.",
    category: "AI bez cenzury",
    imageAlt: "Czat AI bez ograniczeń tematycznych",
    keywords:
      "AI bez ograniczeń, sztuczna inteligencja bez ograniczeń, AI bez limitów, nieograniczona AI, aplikacja AI bez ograniczeń, AI bez cenzury, alternatywa dla ChatGPT bez ograniczeń, AI z najmniejszymi ograniczeniami, AI with no restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Wróć do bloga",
    category: "AI bez cenzury",
    readTime: "7 min czytania",
    title: "AI bez ograniczeń: które modele naprawdę odpowiadają",
    subtitle:
      "Modele bez cenzury: {{uncensored}}. Bez konta, z jednym potwierdzeniem 18+. Co znika po zmianie modelu, a co zostaje zawsze.",
  },
  intro: {
    lead: "Tak, AI bez ograniczeń istnieje: modele bez cenzury odpowiadają na pytania, na które popularne chatboty odmawiają odpowiedzi, i to bez pogadanki. W {{appName}} korzystasz z {{uncensored}} takich modeli w przeglądarce, z {{guestCredits}} darmowymi kredytami miesięcznie i bez konta.",
    p2: "Są dwa rodzaje. Modele abliterowane to modele z głównego nurtu, lekko zmienione tak, żeby się nie wykręcały: ta sama wiedza, zero odmów. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
  },
  answer: {
    title: "W skrócie",
    exists:
      "Bez zakazanych tematów: wybierz model bez cenzury, np. {{fastName}} albo {{deepName}}. Nie dokładamy żadnego filtra treści.",
    mainstream:
      "ChatGPT, Gemini i Claude wszędzie trzymają się zasad swoich dostawców: w swoich aplikacjach, w API i w każdym innym czacie, który je oferuje.",
    where:
      "Bez wymagań sprzętowych: modele w chmurze działają w karcie przeglądarki. Lokalne modele potrzebują mocnej karty graficznej, a te duże więcej pamięci, niż ma domowy komputer.",
  },
  restrictions: {
    title: "Które ograniczenia znikają, a które zostają",
    intro:
      "„Bez ograniczeń” może znaczyć różne rzeczy. Oto każde z nich, uczciwie.",
    colLimit: "Ograniczenie",
    colMainstream: "Popularny chatbot",
    colUncensored: "Model bez cenzury w {{appName}}",
    rows: {
      topics: {
        limit: "Zakazane tematy",
        mainstream:
          "Narkotyki, broń, seks, bezpieczeństwo IT, polityka: często odmowa.",
        uncensored: "Odpowiada. Odruch odmowy jest usunięty z modelu.",
      },
      lectures: {
        limit: "Ostrzeżenia i pogadanki",
        mainstream: "Zastrzeżenia przed odpowiedzią albo zamiast niej.",
        uncensored:
          "Prosta odpowiedź. Zastrzeżenia dostaniesz, jeśli poprosisz.",
      },
      platform: {
        limit: "Dodatkowy filtr platformy",
        mainstream: "Warstwy moderacji nad modelem.",
        uncensored:
          "Brak. Twój prompt trafia do modelu dokładnie tak, jak go napisałeś.",
      },
      account: {
        limit: "Konto i numer telefonu",
        mainstream: "Wiele funkcji dopiero po rejestracji.",
        uncensored:
          "Bez konta: {{guestCredits}} darmowych kredytów miesięcznie, czaty zostają w twojej przeglądarce.",
      },
      usage: {
        limit: "Limity użycia",
        mainstream: "Limit wiadomości na dzień albo na godzinę.",
        uncensored:
          "Kredyty zamiast blokad. Darmowe kredyty odnawiają się co miesiąc, plany od {{subPrice}} dają więcej.",
      },
      law: {
        limit: "Prawo",
        mainstream: "Obowiązuje.",
        uncensored:
          "Nadal obowiązuje. Za to, co zrobisz z odpowiedzią, odpowiadasz ty.",
      },
    },
  },
  models: {
    title: "Modele bez zakazanych tematów",
    intro:
      "Na żywo z naszego rejestru modeli. Wybierz pod zadanie, model zmienisz w tym samym czacie.",
    colModel: "Model",
    colStrengths: "Mocne strony",
    colContext: "Kontekst",
    colPrice: "Za wiadomość",
    colChat: "Wypróbuj",
    chatLink: "Czatuj z {{model}}",
    footnote:
      "Wybrane: {{count}} z {{uncensored}} modeli bez cenzury. {{fastName}} kosztuje około {{fastPrice}} za wiadomość, {{deepName}} około {{deepPrice}}.",
    bestLink: "Najlepsza AI bez cenzury do każdego zadania",
    allLink: "Wszystkie modele ({{modelCount}}) z cenami",
  },
  ways: {
    title: "Trzy sposoby na AI bez ograniczeń",
    intro: "Od najmniejszego do największego wysiłku.",
    hosted:
      "W chmurze, w przeglądarce: otwórz czat w {{appName}}, raz potwierdź 18+, wybierz model bez cenzury. Nic nie instalujesz.",
    local:
      "Lokalnie, na własnym komputerze: Ollama albo LM Studio z pobranym modelem abliterowanym. Pełna prywatność, ale małe modele są słabsze, a duże wymagają poważnego sprzętu.",
    api: "Przez API: te same modele bez cenzury przez endpointy zgodne z OpenAI i Anthropic, do twoich aplikacji i narzędzi. Klucze API dostajesz przy każdym zakupie.",
    noGpuLink: "LLM bez cenzury online, bez karty graficznej",
    ollamaLink: "Modele bez cenzury w Ollamie: co pobrać",
    apiLink: "API LLM bez cenzury: ID modeli i kod",
  },
  chatgpt: {
    title: "Czy istnieje ChatGPT bez ograniczeń?",
    intro: "Nie. A prompty jailbreak tego nie naprawią.",
    p1: "Modele GPT trzymają się zasad OpenAI w każdej aplikacji i w API. Jailbreaki przestają działać przy następnej aktualizacji. Działa za to inny model: w {{appName}} GPT i modele bez cenzury są w tym samym czacie, więc zmieniasz model, a nie aplikację.",
    altLink: "Alternatywy dla ChatGPT bez cenzury w porównaniu",
    jailbreakLink: "Dlaczego jailbreaki się psują i co działa zamiast nich",
  },
  limits: {
    title: "Czego „bez ograniczeń” nie oznacza",
    intro: "Usunięcie odmów zmienia to, co model powie. Nic poza tym.",
    wrong:
      "Może się mylić. Model, który nigdy nie odmawia, rzadko mówi też „nie wiem”. Sprawdzaj fakty, które mają znaczenie.",
    cutoff:
      "Zna swoje dane treningowe. Po wiadomości z tego tygodnia sięgnij do serwisu informacyjnego albo wyszukiwarki.",
    cost: "Nie jest bez limitu. Darmowe kredyty starczą na dziesiątki wiadomości z {{fastName}} miesięcznie. Przy intensywnym użyciu potrzebny jest plan.",
    law: "Nie zmienia prawa. Nie cenzurujemy odpowiedzi, a odpowiedzialność za ich użycie spoczywa na tobie.",
    callout:
      "Nad modelami bez cenzury nie dokładamy żadnego filtra treści, warstwy bezpieczeństwa ani kroku odmowy.",
    refusalLink: "Indeks odmów: która AI na co odpowiada",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Czy istnieje AI bez ograniczeń?",
      a: "Tak. Modele bez cenzury odpowiadają na tematy, których popularne chatboty unikają. {{appName}} udostępnia {{uncensored}} takich modeli, bez dodatkowego filtra treści.",
    },
    free: {
      q: "Czy istnieje darmowa AI bez ograniczeń?",
      a: "Tak, w ramach miesięcznej puli: {{guestCredits}} darmowych kredytów bez konta, {{freeCredits}} z darmowym kontem i {{maxCredits}} z newsletterem. Każdy model bez cenzury jest w cenie.",
    },
    chatgpt: {
      q: "Czy da się zdjąć ograniczenia z ChatGPT?",
      a: "Nie w sposób niezawodny. GPT trzyma się zasad OpenAI wszędzie, gdzie działa, a jailbreaki są łatane. Przejdź zamiast tego na model bez cenzury. W {{appName}} to jedno kliknięcie w tym samym czacie.",
    },
    account: {
      q: "Czy potrzebuję konta albo numeru telefonu?",
      a: "Nie. Otwórz czat incognito, raz potwierdź, że masz 18 lat, i pytaj. Konto daje tylko więcej kredytów i synchronizuje czaty między urządzeniami.",
    },
    legal: {
      q: "Czy korzystanie z AI bez ograniczeń jest legalne?",
      a: "Samo pytanie rzadko jest problemem. Problemem może być to, co zrobisz z odpowiedzią. Tu obowiązuje prawo kraju, w którym mieszkasz, jak przy każdej książce czy stronie internetowej. To nie jest porada prawna.",
    },
    api: {
      q: "Czy mogę użyć tych modeli we własnej aplikacji?",
      a: "Tak. Każdy zakup daje klucze API do endpointów zgodnych z OpenAI i Anthropic, z tymi samymi modelami bez cenzury.",
    },
    hubLink: "Czat AI bez cenzury: modele, ceny, start",
    modelsGuideLink: "Modele AI bez cenzury: do czego nadaje się każdy",
    freeLink: "AI bez cenzury za darmo: każdy darmowy plan sprawdzony",
    faqLink: "FAQ o AI bez cenzury: krótkie odpowiedzi",
  },
  cta: {
    title: "Zapytaj o to, czego inne AI odmawiają",
    subtitle:
      "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Modele bez cenzury: {{uncensored}}. Jedno potwierdzenie 18+.",
    start: "Zacznij czat bez cenzury",
    models: "Porównaj wszystkie modele",
  },
};
