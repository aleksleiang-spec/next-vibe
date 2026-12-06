import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  common: {
    category: "Porównanie",
    breadcrumb: "Platformy AI bez cenzury w porównaniu",
    backToBlog: "Wróć do bloga",
    backToHub: "Wszystkie platformy AI bez cenzury",
    updated: "Aktualizacja: {{date}}",
    versusImageAlt: "{{appName}} vs {{name}}: porównanie obok siebie",
    kinds: {
      uncensoredChat: "Czat AI bez cenzury",
      aggregator: "Aplikacja z wieloma modelami + API",
      router: "Router API",
      roleplay: "Roleplay z postaciami",
      frontend: "Frontend do roleplayu (self-hosted)",
      companion: "Aplikacja z towarzyszem AI",
      filteredChat: "Czat z postaciami z filtrem",
      local: "Lokalne uruchamianie modeli",
    },
    period: {
      month: "{{plan}} {{price}}/mies.",
      quarter: "{{plan}} {{price}}/3 mies.",
      year: "{{plan}} {{price}}/rok",
      once: "{{plan}} {{price}} jednorazowo",
    },
    free: {
      yes: "Tak",
      no: "Nie",
      local: "Za darmo na własnym sprzęcie",
    },
    paid: {
      from: "Od {{price}}",
      payg: "Płacisz za użycie",
      none: "Brak płatnego planu",
    },
    availability: {
      yes: "Tak",
      no: "Nie",
      partial: "Ograniczone",
    },
    media: {
      image: "Obrazy",
      video: "Wideo",
      voice: "Głos",
      partial: "{{name}} (dodatki)",
      none: "Tylko tekst",
    },
    openSource: {
      yes: "Open source",
      yesSelfHost: "Open source, self-hosting",
      closedLocal: "Zamknięta aplikacja, działa lokalnie",
      partial: "Tylko starsza aplikacja desktopowa",
      no: "Nie",
    },
    sourceKinds: {
      home: "Strona główna: {{name}}",
      pricing: "Cennik: {{name}}",
      features: "Funkcje: {{name}}",
      models: "Lista modeli: {{name}}",
      privacy: "Polityka prywatności: {{name}}",
      terms: "Regulamin: {{name}}",
      guidelines: "Zasady społeczności: {{name}}",
      api: "Dokumentacja API: {{name}}",
      docs: "Dokumentacja: {{name}}",
      help: "Centrum pomocy: {{name}}",
      repo: "Kod źródłowy: {{name}}",
      blog: "Wpis na blogu: {{name}}",
      appStore: "Sklep z aplikacjami: {{name}}",
      paper: "Publikacja naukowa: {{name}}",
    },
    table: {
      platform: "Platforma",
      kind: "Typ",
      free: "Darmowy plan",
      paid: "Płatnie",
      filter: "Filtr i zgoda",
      privacy: "Prywatność",
      api: "API",
      media: "Media",
      open: "Open source",
      usLink: "Zobacz plany",
      versusLink: "Pełne porównanie",
    },
    versus: {
      shortTitle: "Krótka odpowiedź",
      tableTitle: "{{appName}} vs {{name}} obok siebie",
      tableIntro:
        "Dane o {{name}} z oficjalnych stron platformy, sprawdzone {{date}}. Dane o {{appName}} czytamy na żywo z naszej konfiguracji.",
      tableFootnote:
        "Ceny to ceny katalogowe w USD z oficjalnych stron platformy {{name}}. Nasze to ceny, które płacisz u nas przy zakupie. Plany się zmieniają: przed zakupem sprawdź źródła poniżej.",
      colAspect: "",
      rows: {
        price: "Cena",
        free: "Darmowy plan",
        models: "Modele",
        filter: "Filtr i zgoda",
        privacy: "Prywatność",
        api: "API",
        media: "Obrazy, wideo, głos",
        open: "Open source",
        forWho: "Dla kogo",
      },
      priceCell: "{{plans}}. {{note}}",
      apiCell: "{{short}}. {{text}}",
      themTitle: "{{name}}: uczciwe plusy i minusy",
      usTitle: "{{appName}}: uczciwe plusy i minusy",
      wins: "W czym {{name}} wygrywa",
      short: "Gdzie {{name}} odpada",
      chooseTitle: "Co wybrać?",
      chooseThem: "Wybierz {{name}}, jeśli",
      chooseUs: "Wybierz {{appName}}, jeśli",
      faqTitle: "FAQ",
      sourcesTitle: "Źródła",
      sourcesIntro:
        "Każdy fakt o {{name}} na tej stronie pochodzi z tych stron, sprawdzonych {{date}}. Widzisz coś nieaktualnego? Napisz, poprawimy.",
      ourSources:
        "Nasze liczby pochodzą z tej samej konfiguracji, która Cię rozlicza. Sprawdź sam:",
      modelsLink: "Wszystkie modele w {{appName}} z cenami na żywo",
      pricingLink: "Plany i pakiety kredytów",
      privacyLink: "Nasza polityka prywatności",
      modelTitle: "{{model}} w {{appName}}",
      modelIntro:
        "Własny model {{name}} działa w naszym wyborze modeli. Na jego stronie znajdziesz aktualną cenę za wiadomość, okno kontekstu i ID w API.",
      modelPageLink: "{{model}}: cena, kontekst i API",
      modelCompareLink: "{{model}} vs {{other}}: bezpośrednie starcie",
      moreTitle: "Więcej porównań",
      ctaSubtitle:
        "{{guestCredits}} darmowych kredytów miesięcznie. Bez konta, bez karty. Mainstream, open czy bez cenzury: zmieniasz przy każdej wiadomości.",
      ctaTry: "Zacznij czat incognito",
      ctaModels: "Przeglądaj wszystkie modele",
      differTitle: "Czym {{appName}} się wyróżnia",
      differ: {
        models:
          "Modele mainstreamowe, abliterowane i naprawdę bez cenzury na jednym koncie: {{modelCount}} modeli czatu ({{currentCount}} aktualnych: {{mainstream}} mainstreamowych, {{open}} otwartych, {{uncensored}} bez cenzury), do zmiany przy każdej wiadomości.",
        filter:
          "Poziom filtra ustawiasz Ty, nie my. Modele bez cenzury odblokowuje jednorazowe potwierdzenie 18+, bez naszej warstwy odmów na wierzchu.",
        api: "Te same modele przez API zgodne z OpenAI i Anthropic, odblokowane każdym planem od {{apiSubPrice}} miesięcznie.",
        selfHost:
          "Open source (MIT dla aplikacji, GPL-3.0 dla rdzenia frameworka): całą platformę postawisz na własnym sprzęcie.",
      },
    },
  },
  us: {
    kind: "Czat z wieloma modelami: mainstream, open i bez cenzury",
    free: "Tak: {{guestCredits}} kredytów miesięcznie bez konta, {{freeCredits}} z kontem, {{maxCredits}} z newsletterem",
    paid: "Od {{subPrice}}/mies.",
    filterShort:
      "Sam ustawiasz poziom dla każdego czatu. Bez cenzury po jednorazowym potwierdzeniu 18+",
    privacyShort:
      "Czaty incognito zostają w Twojej przeglądarce. Prywatne czaty zapisujemy na Twoim koncie",
    apiShort: "Tak, zgodne z OpenAI i Anthropic (po zakupie)",
    mediaShort: "Obrazy, wideo, muzyka, głos",
    openShort: "Open source, self-hosting",
    price:
      "Plany: {{planList}} miesięcznie. Pakiety kredytów ({{packCredits}} kredytów za {{packPrice}}) doładowują aktywny plan i nigdy nie wygasają. Płatność: {{payment}}.",
    models:
      "{{modelCount}} modeli czatu od {{labCount}} laboratoriów ({{currentCount}} aktualnych: {{mainstream}} mainstream, {{open}} open, {{uncensored}} bez cenzury). {{refusalsRemoved}} modeli bez cenzury to modele mainstream lub open z wyciętymi odmowami. {{ownModel}} ma własny światopogląd: trenowano go na książkach i dokumentach usuniętych z mainstreamowego internetu.",
    filter:
      "Trzy poziomy: mainstream, open, bez cenzury. Model wybierasz przy każdej wiadomości. Modele bez cenzury odblokowujesz jednorazowym potwierdzeniem 18+. Żadnej dodatkowej warstwy odmów. Modele mainstream zachowują filtry swoich producentów.",
    privacy:
      "Czaty incognito są w pamięci lokalnej Twojej przeglądarki, nie na naszych serwerach, i działają bez konta. Prywatne czaty zapisujemy na Twoim koncie. Wygenerowane media trzymamy na naszych serwerach. Każda wiadomość przechodzi przez nas do dostawcy modelu, który na nią odpowiada.",
    api: "API /v1 zgodne z OpenAI i Anthropic: czat, obrazy, wideo i mowa. Odblokowuje się po dowolnym planie (od {{apiSubPrice}} miesięcznie) albo zakupie kredytów. Darmowe konta dostają HTTP 402.",
    media:
      "{{imageModels}} modeli obrazu, {{videoModels}} wideo, {{musicModels}} muzyki i {{voiceModels}} głosu na tym samym saldzie kredytów, dostępne z każdego czatu.",
    open: "Cała platforma jest open source na GitHubie. Postaw ją na własnym sprzęcie.",
    forWho:
      "Dla tych, którzy chcą modeli mainstream, open i bez cenzury oraz mediów w jednym czacie i na jednym saldzie, a filtr chcą ustawiać sami.",
  },
  links: {
    hub: "Najlepsze platformy AI bez cenzury: uczciwe porównanie",
    hubDesc:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT, lokalne modele i więcej: ceny, filtry, prywatność i API, ze źródłami",
    versus: "{{appName}} vs {{name}}",
    sectionTitle: "Platformy AI bez cenzury w porównaniu",
    sectionIntro:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT i więcej: ceny, filtry i prywatność prosto z ich własnych stron.",
  },
  platforms: {
    venice: {
      what: "Aplikacja AI stawiająca na prywatność, z dużym katalogiem modeli, własnymi fine-tunami bez cenzury, generowaniem obrazów, wideo, głosu i muzyki, API zgodnym z OpenAI oraz warstwą tokenów krypto (VVV i DIEM).",
      pricingNote:
        "Za darmo: 10 promptów tekstowych i 15 obrazowych dziennie, tylko modele bazowe. 100 kredytów = 1 USD. Pro Plus i Max zawierają wydatki na API. Wideo, muzyka i modele frontier kosztują dodatkowe kredyty. USDC działa przy kredytach, krypto przy dłuższych okresach Pro.",
      models:
        "Katalog API ma 145 modeli tekstowych, 52 obrazowe, 160 wideo, 11 głosowych i 19 muzycznych. Bez cenzury są własne fine-tuny Venice Uncensored 1.2 i Venice Role Play Uncensored oraz abliterowane wersje GLM, DeepSeek, Gemma i Qwen.",
      filterShort: "Mature Filter domyślnie włączony, Pro może go wyłączyć",
      filter:
        "Filtr treści dla dorosłych jest domyślnie włączony. Użytkownicy Pro mogą go wyłączyć w ustawieniach. Regulamin wymaga zgody rodzica dla osób w wieku od 13 do 17 lat. Te osoby muszą zostawić filtr włączony.",
      privacyShort: "Historia domyślnie zostaje na urządzeniu",
      privacy:
        "Venice domyślnie trzyma historię czatu na Twoim urządzeniu. Tryb Private nazywa opartym na zaufaniu, a w trybie Anonymized każe zakładać, że dostawca modelu przechowuje Twoje treści. Wybrane modele działają w enklawach sprzętowych (przez NEAR AI Cloud i Phala) lub z szyfrowaniem end-to-end.",
      apiShort: "",
      api: "API zgodne z OpenAI z endpointem Responses, rozliczane za token w kredytach USD. Brak natywnego API Anthropic Messages: własny poradnik Claude Code uruchamia lokalne proxy tłumaczące. Przez x402 płacisz za zapytanie z portfela USDC, bez konta.",
      forWho:
        "Dla dbających o prywatność, którzy chcą czatu i mediów bez cenzury w jednej aplikacji, oraz dla deweloperów i posiadaczy krypto.",
      pro1: "Własne fine-tuny bez cenzury i abliterowane wersje przy niskich cenach API za token.",
      pro2: "Historia domyślnie zostaje na Twoim urządzeniu.",
      con1: "Ciasny darmowy plan: 10 promptów tekstowych dziennie na modelach bazowych.",
      con2: "Wyłączenie filtra dla dorosłych wymaga Pro. Wideo, muzyka i modele premium zużywają kredyty.",
    },
    uncensoredAi: {
      what: "Czat bez cenzury z jednym modelem, forum społeczności i archiwami dokumentów. Web, iOS i Android.",
      pricingNote:
        "Za darmo: dzienny limit, domyślnie 3 odpowiedzi. Ceny Pro są zablokowane na całe życie. Karty, Cash App, Apple Pay i Bitcoin. Kredyty API sprzedawane osobno: 0,05 USD za zapytanie, kupowane od 5 USD.",
      models:
        "Jeden model: UncensoredAI v1.2, kontekst 32K, trenowany na książkach i dokumentach usuniętych z mainstreamowego internetu. Jego poglądy polityczne idą pod prąd mainstreamu.",
      filterShort: "Brak opisanego filtra, 18+ w regulaminie",
      filter:
        "Nazywa się platformą AI bez ograniczeń. Regulamin wymaga ukończonych 18 lat i zakazuje treści mających krzywdzić, nękać lub narażać innych.",
      privacyShort:
        "Według jego stron nigdy nie sprzedaje danych, do modelu trafia sam tekst",
      privacy:
        "Według jego stron Twoje dane nigdy nie są sprzedawane, wynajmowane ani wymieniane, a zapytania AI niosą tylko Twój tekst, nigdy imię ani mail. Wiadomości między użytkownikami są szyfrowane end-to-end. Okresu przechowywania nie podano.",
      apiShort: "",
      api: "Treść zapytania w stylu OpenAI na własnym endpoincie, rozliczana za zapytanie po 0,05 USD. Streaming, narzędzia i format Anthropic nie są udokumentowane.",
      forWho:
        "Dla tych, którzy nie ufają mainstreamowym narracjom i chcą dosadnych odpowiedzi na sporne tematy.",
      pro1: "Najtańszy płatny plan na tej liście, cena zablokowana dożywotnio.",
      pro2: "Dane nigdy nie są sprzedawane, wynajmowane ani wymieniane, jak twierdzi dostawca.",
      con1: "Jeden model, kontekst 32K, bez generowania obrazów, wideo i muzyki.",
      con2: "Darmowy plan to 3 odpowiedzi dziennie; głos, foldery i archiwa wymagają Pro.",
    },
    nanoGpt: {
      what: "Aplikacja webowa i API w modelu płatności za użycie: modele tekstowe, obrazowe, wideo i audio. Subskrypcja niepotrzebna, opcjonalny plan na modele open.",
      pricingNote:
        "Pierwsza wpłata od 0,10 USD w krypto (Bitcoin, Monero i inne) lub 1 USD kartą, kolejne kartą od 5 USD. W przeglądarce jest jeden darmowy model. PRO (do maja 2026 kosztował 8 USD) obejmuje 60 mln tokenów wejściowych tygodniowo, z darmowym wyjściem na wliczonych modelach tekstowych open source. Claude, GPT, Gemini i Grok pobierają z Twojego salda.",
      models:
        "Publiczne API modeli zwróciło 610 wpisów, w tym 54 fine-tuny abliterowane, bez cenzury, Heretic, derestricted i podobne. Przykłady: GLM 5.3 Uncensored, DeepSeek V4.1 Flash Uncensored, Qwen 3.8 27B Uncensored i abliterowane wersje Kimi K3.1 Pro. Brak własnego modelu.",
      filterShort: "Brak ogólnego zakazu NSFW, 18+",
      filter:
        "Musisz mieć co najmniej 18 lat i móc zawrzeć umowę zgodnie z lokalnym prawem. Regulamin zabrania materiałów przedstawiających wykorzystywanie seksualne dzieci oraz intymnych lub seksualnych treści z rozpoznawalnymi osobami bez ich zgody, w tym deepfake’ów. Dostawcy mogą stosować własne ograniczenia.",
      privacyShort: "Historia domyślnie zostaje w przeglądarce",
      privacy:
        "Historia domyślnie zostaje w Twojej przeglądarce. NanoGPT twierdzi, że przy zwykłej inferencji nie loguje ani nie przechowuje promptów i odpowiedzi. Logowanie API jest opcjonalne, na 1 do 30 dni. Private Mode wysyła zapytania do szyfrowanej enklawy za 5 % dopłaty. W listopadzie 2026 NanoGPT ujawnił, że prompty były widoczne u kilku dostawców upstream, i usunął te trasy.",
      apiShort: "",
      api: "OpenAI chat completions, Responses i Anthropic Messages na jednym kluczu, plus obrazy i wideo. Płatność za zapytanie bez konta przez Lightning (L402). Płatności x402 usunięto 2026-11-20.",
      forWho:
        "Dla płacących za użycie i deweloperów, którzy chcą każdego modelu, płatności krypto i zero subskrypcji.",
      pro1: "Ogromna lista modeli, w większości po cenach katalogowych, start od dziesięciu centów.",
      pro2: "Darmowy model w przeglądarce działa bez konta. Historia domyślnie zostaje w przeglądarce.",
      con1: "Darmowy plan to jeden model w przeglądarce.",
      con2: "Prywatność zależy od wybranej ścieżki dostawcy.",
    },
    openRouter: {
      what: "API dla deweloperów: jeden klucz do setek modeli od wielu dostawców, rozliczane za tokeny z przedpłaconych kredytów.",
      pricingNote:
        "Bez subskrypcji i bez narzutu na inferencję: ceny dostawców plus 5,5 % opłaty przy zakupie kredytów kartą, 5 % przy krypto. Własne klucze dostawców za darmo do 25 000 USD miesięcznie. Darmowe modele: 50 zapytań dziennie, 1000 po zakupie kredytów za 10 USD.",
      models:
        "477 modeli, 11 darmowych. Opcji bez cenzury jest mało: 17 pasuje nazwą lub opisem do roleplayu albo braku cenzury, np. Venice Uncensored (Dolphin Mistral 24B), Hermes 4 405B, Magnum i Euryale. Żadne ID modelu nie zawiera słów „abliterated” ani „uncensored”.",
      filterShort: "Zasady dostawcy obowiązują per model",
      filter:
        "Regulamin wymaga 18+. OpenRouter filtruje wejścia pod kątem znanych CSAM i malware. Nie ma osobnej reguły dla treści seksualnych: obowiązuje regulamin każdego modelu, więc to, czy zapytanie przejdzie, zależy od modelu i dostawcy.",
      privacyShort: "Domyślnie bez logowania promptów, routing ZDR",
      privacy:
        "OpenRouter twierdzi, że nie loguje promptów ani odpowiedzi bez Twojej zgody, a zgoda daje 1 % zniżki. Możesz blokować dostawców trenujących na Twoich danych i kierować ruch tylko do endpointów bez retencji danych (zero data retention), per konto lub per zapytanie.",
      apiShort: "",
      api: "OpenAI chat completions i Responses API ze streamingiem i narzędziami. To jest cały produkt.",
      forWho:
        "Dla deweloperów, którzy chcą jednego klucza API do wielu modeli z przełączaniem dostawców.",
      pro1: "Ogromny katalog w cenach dostawców, bez narzutu na inferencję.",
      pro2: "Routing bez retencji danych i darmowe własne klucze.",
      con1: "Mało modeli bez cenzury, żadnych abliterowanych.",
      con2: "Nie celuje w czat dla zwykłych użytkowników: interfejs dostarczasz sam.",
    },
    freedomGpt: {
      what: "Aplikacja AI wszystko w jednym na przeglądarkę, iPhone'a i Androida: modele mainstream obok opcji bez cenzury, z generowaniem obrazów i wideo. Do tego API i starsza aplikacja desktopowa open source dla modeli offline.",
      pricingNote:
        "Start bez karty i bez konta. Pro zawiera 2200 kredytów miesięcznie. FreedomGPT szacuje 10 kredytów na odpowiedź premium, 25 na obraz i 400 na 5-sekundowe wideo. Nowe rejestracje przez Google, Apple lub X dostają 100 kredytów bonusu.",
      models:
        "Chwali się ponad 400 modelami w jednej subskrypcji: ChatGPT, Claude, Gemini, Grok, Kimi, GLM, DeepSeek, Qwen, Llama i inne. Obiecuje opcje bez cenzury, ale nie podaje żadnej. API domyślnie używa modelu o nazwie Liberty.",
      filterShort: "Tylko zgodne z prawem i etyczne użycie",
      filter:
        "Regulamin dopuszcza użycie tylko w celach zgodnych z prawem i etycznych i nie podaje niczego bardziej konkretnego. Nie podano minimalnego wieku.",
      privacyShort: "Według polityki brak oczekiwania prywatności",
      privacy:
        "Strona główna radzi nie zakładać anonimowości ani zerowej retencji. Polityka prywatności mówi, że FreedomGPT może zbierać i przechowywać wszystko, co podasz, że użytkownicy nie mogą oczekiwać prywatności, a wiadomości trafiają do dostawców AI wyłącznie po to, by wygenerować odpowiedzi. Okresu przechowywania nie podano.",
      apiShort: "",
      api: "API pod chat.freedomgpt.com/api/v1 z endpointami czatu, obrazu, połączeń telefonicznych i wideo. Odpowiedzi przychodzą we własnym formacie FreedomGPT, nie w schemacie OpenAI. Cen za token nie opublikowano.",
      forWho:
        "Dla tych, którzy chcą jednej subskrypcji na wiele modeli, także bez cenzury.",
      pro1: "Darmowy start bez konta i karty.",
      pro2: "Obrazy i wideo w tej samej aplikacji.",
      con1: "Jego modele bez cenzury pozostają bez nazwy, a regulamin dokłada regułę etyczną ponad prawo.",
      con2: "Aplikacja desktopowa open source nie była aktualizowana od czerwca 2024.",
    },
    gabAi: {
      what: "Platforma AI z wieloma modelami od Gab: 214 modeli, własny model Arya, tryb agenta, generowanie obrazów, wideo i muzyki oraz aplikacje desktopowe. Otwarcie prawicowe, chrześcijańskie pozycjonowanie.",
      pricingNote:
        "Za darmo: 250 kredytów po potwierdzeniu maila. Pakiety kredytów od 10 USD za 700 kredytów do 250 USD za 31 250, nigdy nie wygasają. Miejsca biznesowe kosztują 20 lub 99 USD. Płatność przez Whop.",
      models:
        "214 modeli na jednym koncie: GPT, Claude, Gemini, DeepSeek, Qwen, Kimi i inne. Arya to własny model Gab, zbudowany wokół wartości chrześcijańskich i zasad konserwatywnych.",
      filterShort: "Bez cenzury w poglądach, zakaz treści seksualnych",
      filter:
        "Regulamin wymaga 18+ i zakazuje treści obscenicznych, seksualnie dosłownych i pornograficznych. Automatyczne systemy mogą skanować treści pod kątem zgodności. Swoboda w polityce, nie w treściach dla dorosłych.",
      privacyShort: "Czaty zapisywane, służą do ulepszania modeli",
      privacy:
        "Gab przechowuje Twoje prompty, odpowiedzi i historię tak długo, jak uzna za potrzebne, i wymienia ulepszanie swoich modeli jako cel. Zapytania trafiają do dostawców modeli przez własne konta Gaba; jego polityka mówi, że to nie czyni zapytania anonimowym.",
      apiShort: "",
      api: "Chat completions w stylu OpenAI SDK pod gab.ai/v1, z przykładami formatów Responses i Anthropic Messages oraz bramą dla Claude Code. Wymaga planu Plus.",
      forWho:
        "Dla konserwatywnych i chrześcijańskich użytkowników, którzy chcą AI zbudowanego poza Big Tech.",
      pro1: "Duży katalog, tryb agenta i aplikacje desktopowe.",
      pro2: "Pakiety kredytów nigdy nie wygasają.",
      con1: "Zakaz treści seksualnych: nie pomoże przy fikcji dla dorosłych.",
      con2: "Prompty zapisywane i używane do ulepszania modeli.",
    },
    janitorAi: {
      what: "Społecznościowa strona z postaciami: miliony botów od użytkowników, darmowy wbudowany model (JLLM) i opcja podpięcia własnego modelu przez proxy API.",
      pricingNote:
        "Amerykański App Store podaje dla janitor+ 12,99 USD miesięcznie i 99 USD rocznie. Centrum pomocy potwierdza darmowy czat bez limitu na standardowych modelach z kontekstem około 9 tys. tokenów. janitor+ daje pięć razy więcej kontekstu, szybsze odpowiedzi i miesięczną pulę ponowień na modelach premium.",
      models:
        "JLLM, własny darmowy model (model bazowy nieujawniony). Albo dowolny model podpięty przez proxy: oficjalny poradnik używa OpenRouter.",
      filterShort: "Boty NSFW dozwolone z tagiem, 18+ na słowo",
      filter:
        "Tylko dla dorosłych, 18+ na podstawie oświadczenia. Boty mają tag Limited (bez treści seksualnych) albo Limitless (NSFW dozwolone). Aplikacja mobilna startuje w Safe Mode, dopóki nie włączysz NSFW w wersji webowej. Zakazane: wszystko seksualne z udziałem nieletnich, przemoc seksualna, gore, zoofilia, mowa nienawiści.",
      privacyShort: "Czaty zapisywane, służą do badań i rozwoju",
      privacy:
        "Czaty zapisuje jako treści użytkownika, a polityka wymienia badania i rozwój w celu ulepszania jego systemów AI. Z proxy Twoje wiadomości trafiają też do tamtego dostawcy, na jego zasadach.",
      apiShort: "Własny klucz",
      api: "Brak API dla deweloperów. Janitor sam korzysta z API: możesz podpiąć własny klucz przez proxy.",
      forWho:
        "Dla fanów roleplayu, którzy chcą ogromnej darmowej biblioteki postaci od społeczności.",
      pro1: "Darmowy, nielimitowany czat z milionami botów społeczności.",
      pro2: "Własny model przez proxy.",
      con1: "Darmowy kontekst to około 9K tokenów: długie historie zapominają początkowe sceny.",
      con2: "Tylko tekst: bez generowania obrazów, wideo i głosu.",
    },
    sillyTavern: {
      what: "Darmowy frontend czatu open source (AGPL-3.0), który instalujesz sam. Karty postaci, lorebooki, rozszerzenia. Nie zawiera modelu: podpinasz własny.",
      pricingNote:
        "Aplikacja jest darmowa na zawsze. Płacisz za podpięte API albo nic, jeśli model działa lokalnie.",
      models:
        "SillyTavern nie zawiera modelu. Łączy się z lokalnymi silnikami KoboldCpp, llama.cpp, Ollama i Oobabooga TextGeneration WebUI oraz z API w chmurze, np. OpenAI, Anthropic i OpenRouter.",
      filterShort: "Brak własnego: decyduje model",
      filter:
        "Brak własnego filtra. Granice wyznacza podpięty model lub dostawca.",
      privacyShort: "Czaty zapisują się na twoim urządzeniu",
      privacy:
        "SillyTavern zapisuje czaty w katalogu danych lokalnej instalacji. Podłączone API lub rozszerzenie w chmurze otrzymuje wysyłane do niego dane i stosuje własne zasady.",
      apiShort: "Łączy się z API",
      api: "Klient, nie dostawca. Rozmawia z API, które skonfigurujesz.",
      forWho:
        "Dla zaawansowanych, którzy przyjmą stromą krzywą nauki w zamian za pełną kontrolę nad promptami i postaciami.",
      pro1: "Maksimum kontroli: dowolny backend, dowolny prompt, bogate rozszerzenia.",
      pro2: "Darmowy, open source, nic nie opuszcza Twojego komputera poza tym, co wyślesz do API.",
      con1: "Sam instalujesz i utrzymujesz go (Node.js 20 lub nowszy), sam dostarczasz model, a na iPhone'a nie ma instalacji.",
      con2: "Stroma krzywa nauki, jak przyznaje sam projekt.",
    },
    characterAi: {
      what: "Największa mainstreamowa platforma czatu z postaciami, ponad 10 mln postaci na własnych modelach, ze ścisłymi zasadami treści. Jest tu jako kontrast z filtrem.",
      pricingNote:
        "Za darmo: wiadomości bez limitu z reklamami. c.ai lite ogranicza reklamy i daje dzienny limit rozmów premium. c.ai+ usuwa reklamy, znosi limit rozmów premium i daje pełne funkcje pamięci. Ceny zależą od kraju.",
      models:
        "Character.AI oferuje własne style czatu. PipSqueak 3 i ShortSqueak są darmowe. DeepSqueak i LongSqueak to style premium. Nie można podłączyć zewnętrznego klucza do modelu.",
      filterShort: "Z filtrem, pornografia nigdy",
      filter:
        "Treści pornograficzne łamią regulamin i, jak sam pisze, nie będą wspierane nigdy w przyszłości. Każdy użytkownik przechodzi weryfikację wieku przez Persona. Zweryfikowani poniżej 18 lat dostają tylko tryb czytania, bez czatu.",
      privacyShort: "Czaty mogą trenować modele i targetować reklamy",
      privacy:
        "Character.AI może używać treści czatów do trenowania modeli. Centrum pomocy opisuje, jak użytkownicy z EOG i Wielkiej Brytanii mogą wyłączyć użycie treści nowych czatów.",
      apiShort: "",
      api: "Brak publicznego API dla deweloperów.",
      forWho:
        "Rozrywkowy czat bez treści dla dorosłych z gigantyczną biblioteką postaci.",
      pro1: "Ogromna biblioteka postaci i nielimitowane darmowe wiadomości.",
      pro2: "Tani start z lite, rozmowy głosowe z postaciami.",
      con1: "Zero treści dla dorosłych, nigdy. Mroczne sceny są łagodzone lub odrzucane.",
      con2: "Czaty mogą służyć do treningu i reklam. Brak wyboru modelu.",
    },
    kindroid: {
      what: "Aplikacja z towarzyszem AI: jeden stały przyjaciel lub partner z długą pamięcią, rozmowami głosowymi i wideo, selfie i czatami grupowymi.",
      pricingNote:
        "Jednorazowa próbka 50 wiadomości, w niektórych regionach 15. Potem konto przechodzi w tryb odczytu. Osobny 3-dniowy okres próbny wymaga metody płatności i bez anulowania zmienia się w subskrypcję. Ultra i MAX to miesięczne dodatki. Ceny z amerykańskiego App Store.",
      models:
        "Za darmo i w okresie próbnym działa Ember. Subskrybenci mogą wybrać Polaris oraz inne własne modele, w tym Reverie. Kindroid ma też własne modele do selfie.",
      filterShort: "Deklaruje brak filtra, czerwone linie na poziomie konta",
      filter:
        "Nazywa się naprawdę bez filtra i nie nakłada filtra na samo AI, ale skanuje wiadomości pod kątem kilku czerwonych linii, jak bezpośrednie ryzyko samookaleczenia lub krzywdy innych. 18+: płatna subskrypcja liczy się jako weryfikacja wieku, alternatywą jest Yoti.",
      privacyShort: "Szyfrowanie w spoczynku, nie end-to-end",
      privacy:
        "Czaty są szyfrowane w spoczynku i w transmisji, ale nie end-to-end: jego systemy przetwarzają treść, a automatyczne systemy bezpieczeństwa ją przeglądają. Deklaruje, że danych nigdy nie sprzedaje.",
      apiShort: "Osobiste API do Twoich towarzyszy",
      api: "Osobiste klucze API do rozmów z Twoimi Kindroidami, nie ogólne API modeli.",
      forWho:
        "Dla dorosłych, którzy chcą jednego długoterminowego towarzysza AI z głosem, wideo i zdjęciami.",
      pro1: "Pełen pakiet towarzysza: pamięć, selfie, głos i rozmowy wideo na żywo.",
      pro2: "Podejście bez filtra, skierowane do dorosłych.",
      con1: "Po wykorzystaniu darmowej próbki potrzebujesz okresu próbnego lub subskrypcji, żeby pisać dalej.",
      con2: "Najwyższe poziomy pamięci się sumują: Ultra i MAX na wierzch planu bazowego.",
    },
    nomi: {
      what: "Towarzysz AI z pamięcią długoterminową, selfie, głosem, czatami grupowymi i filmami tworzonymi z obrazów.",
      pricingNote:
        "Za darmo: 50 wiadomości dziennie. Standard daje wiadomości bez limitu i głos. Ceny z amerykańskiego App Store. Dawny Launch był jednorazową ofertą w fazie beta.",
      models:
        "Własne modele towarzyszy, w tym Cambrian 6 i Solstice. Bez zewnętrznych kluczy do modeli.",
      filterShort: "Tekst bez filtra, filtr nagości na obrazach",
      filter:
        "Strona mówi, że rozmów nie ograniczają arbitralne filtry treści. Obrazy mają filtr nagości ze względu na sklepy z aplikacjami i operatorów płatności. Osoby poniżej 18 lat nie mogą z niego korzystać.",
      privacyShort: "Nie sprzedaje danych. Usunięcie konta ma wyjątki.",
      privacy:
        "Nomi deklaruje, że nie sprzedaje ani nie wynajmuje danych osobowych. Po usunięciu konta zazwyczaj znikają one w około 28 dni. Wyjątki dotyczą archiwów treningu, korespondencji i spraw prawnych. Zachowane dane treningowe nie są już przypisane do użytkownika.",
      apiShort: "Osobiste API do Twoich towarzyszy",
      api: "REST API do czatu z Twoimi Nomi, nie ogólne API modeli.",
      forWho:
        "Dla tych, którzy chcą emocjonalnego, długoterminowego towarzysza, który pamięta.",
      pro1: "Pamięć zbudowana pod długie relacje.",
      pro2: "Darmowy plan i jasne stanowisko: dane nie są na sprzedaż.",
      con1: "Filtr nagości na obrazach.",
      con2: "Głos wymaga abonamentu. Darmowy plan pozwala wysłać 50 wiadomości dziennie.",
    },
    crushOn: {
      what: "Strona z czatem NSFW z postaciami, z przełącznikiem Unfiltered i dostępem do zewnętrznych modeli rozliczanym w kredytach.",
      pricingNote:
        "Darmowo: rozmowy bez limitu na darmowych modelach z kolejką i 100 kredytów miesięcznie na modele Pro, bez modeli Ultra. Płatne plany dają od 2000 do 125 000 kredytów miesięcznie, a rozliczenie roczne jest tańsze. Nielimitowany czat na modelach Pro to osobny Chat Package.",
      models:
        "Modele i limity kontekstu zależą od planu. Publiczna lista modeli CrushOn.AI wymienia w Ultra Claude Opus 4.7 i 5.5, Claude Sonnet 4.6 oraz GLM od 5.1 do 5.3.",
      filterShort: "Przełącznik Unfiltered po weryfikacji wieku",
      filter:
        "Przełącznik Unfiltered odblokowuje tekst dla dorosłych po weryfikacji wieku: selfie lub dokument przez Didit, AgeGo albo płatność 0,99 USD. Zasady nadal zakazują dosłownych obrazów seksualnych, realistycznych obrazów prawdziwych osób, nieletnich i postaci „postarzonych”.",
      privacyShort: "Czaty mogą trenować modele",
      privacy:
        "Polityka mówi, że treść czatów może służyć do trenowania jego modeli, bez powiązania z konkretnymi użytkownikami. Jego strona SFW twierdzi coś odwrotnego. Ciasteczka służą do retargetingu reklam.",
      apiShort: "",
      api: "Brak publicznego API dla deweloperów.",
      forWho:
        "Dla dorosłych, którzy chcą pikantnego czatu z postaciami w gotowej aplikacji.",
      pro1: "Roleplay dla dorosłych w dopracowanej aplikacji, darmowy start.",
      pro2: "Weryfikacja wieku, przy której według CrushOn serwis nigdy nie widzi Twojego zdjęcia ani dokumentu.",
      con1: "Sześć poziomów kredytów, do 199,99 USD miesięcznie: trudno przewidzieć koszt.",
      con2: "Darmowa historia kasowana po 7 dniach nieaktywności; czaty mogą trenować modele.",
    },
    ollama: {
      what: "Narzędzie na licencji MIT do uruchamiania otwartych modeli na własnym komputerze. Ma lokalne API i oficjalną aplikację do czatu na macOS i Windows. Oferuje też płatne modele w chmurze.",
      pricingNote:
        "Uruchamianie modeli na własnym sprzęcie jest darmowe i bez limitów. Płatne plany dotyczą tylko modeli w chmurze.",
      models:
        "Dowolny model open z jego biblioteki, w tym Dolphin 3 i abliterowane wersje od społeczności, jak Qwen 3.8 abliterated. Ollama nie weryfikuje wgrań społeczności.",
      filterShort: "Zależy od wczytanego modelu",
      filter:
        "Lokalnie odpowiedź zależy od załadowanego modelu. Modele społeczności poddane ablacji mają rzadziej odmawiać. Usługa w chmurze ma własny regulamin.",
      privacyShort: "W pełni lokalnie, prompty nie opuszczają komputera",
      privacy:
        "Ollama deklaruje, że nie widzi zapytań ani odpowiedzi przetwarzanych lokalnie. Możesz wyłączyć chmurę. Polityka prywatności mówi, że chmura przetwarza zapytania i odpowiedzi tymczasowo i nie używa ich do treningu. Ollama zbiera ograniczone metadane.",
      apiShort: "",
      api: "Serwer zgodny z OpenAI na localhost:11434 plus API w chmurze dla hostowanych modeli.",
      forWho:
        "Dla deweloperów i technicznych użytkowników z mocnym komputerem, często w parze z frontendem czatu.",
      pro1: "Pełna prywatność i zero kosztów za wiadomość.",
      pro2: "Ogromna biblioteka, lokalne API zgodne z OpenAI.",
      con1: "Sprzęt ogranicza jakość: model 70B to 43 GB do pobrania, zanim doliczysz kontekst.",
      con2: "Oficjalna aplikacja do czatu działa na macOS i Windows. Na Linuksie możesz używać CLI, API lub innego interfejsu.",
    },
    lmStudio: {
      what: "Aplikacja desktopowa z dopracowanym interfejsem do pobierania i uruchamiania lokalnych modeli (GGUF i MLX), plus lokalny serwer API.",
      pricingNote:
        "Modele lokalne są darmowe do użytku prywatnego i w pracy. Bionic+ i Pro dodają modele w chmurze, wyszukiwanie w sieci i wyższe limity urządzeń. Darmowy plan obejmuje transkrypcję offline i LM Link na maksymalnie pięć urządzeń.",
      models:
        "Lokalnie uruchomisz modele GGUF lub MLX z Hugging Face, w tym Dolphin i warianty społeczności z ograniczonymi odmowami. Katalog chmury zawiera Kimi K3.1 Pro, DeepSeek V4 Pro i GLM-5.3.",
      filterShort: "Zależy od wczytanego modelu",
      filter:
        "Brak własnego filtra dla modeli lokalnych. Odmawia tylko model, który wybierzesz.",
      privacyShort: "Lokalna inferencja zostaje na Twoim urządzeniu",
      privacy:
        "Lokalne modele działają na Twoim urządzeniu. Usługi hostowane deklarują zerową retencję danych.",
      apiShort: "",
      api: "Serwer zgodny z OpenAI na localhost:1234.",
      forWho:
        "Dla nie-programistów, którzy chcą lokalnych modeli bez wiersza poleceń: Mac z Apple Silicon, Windows lub Linux.",
      pro1: "Najprostszy sposób na lokalne modele bez cenzury.",
      pro2: "Darmowa, także do użytku komercyjnego.",
      con1: "Sama aplikacja ma zamknięty kod. Nie działa na Macach z Intelem.",
      con2: "Ten sam sufit sprzętowy co w każdej lokalnej konfiguracji.",
    },
  },
  hub: {
    meta: {
      title: "AI bez cenzury: {{appName}} vs NanoGPT (porównanie 2026)",
      category: "Porównanie",
      description:
        "AI bez cenzury: {{appName}} vs NanoGPT. Płatność za użycie kontra plany, modele abliterowane, prywatność, API i media. Zobacz, gdzie wygrywa każda strona.",
      imageAlt: "Platformy AI bez cenzury porównane obok siebie",
      keywords:
        "AI bez cenzury, najlepsze AI bez cenzury, czat AI bez cenzury, AI bez filtrów, sztuczna inteligencja bez cenzury, chatbot bez cenzury, NSFW AI czat, alternatywa dla Character AI, Venice AI alternatywa, Venice AI opinie, NanoGPT, Janitor AI po polsku, Janitor AI alternatywa, FreedomGPT, Gab AI, uncensored.ai, Kindroid, Nomi, CrushOn AI, SillyTavern, Ollama bez cenzury, LM Studio bez cenzury, modele abliterowane, best uncensored AI, uncensored AI chat, {{appName}}",
    },
    hero: {
      category: "Porównanie",
      readTime: "14 min czytania",
      title: "Najlepsze platformy AI bez cenzury 2026: uczciwe porównanie",
      subtitle:
        "{{count}} platform, plus my. Prawdziwe ceny z ich własnych cenników, jak każda filtruje, co dzieje się z Twoimi czatami i dla kogo jest. Każdy fakt ma źródło.",
    },
    intro: {
      lead: "Najlepsza platforma AI bez cenzury zależy od zadania. Wiele modeli bez cenzury i mainstreamowych plus multimedia w jednym czacie: {{appName}}. Czat nastawiony na prywatność: Venice albo NanoGPT. Roleplay ze społecznością: Janitor AI albo SillyTavern. Towarzysz AI: Kindroid albo Nomi. Pełna prywatność: lokalny model z Ollama albo LM Studio.",
      p2: "Każda strona z AI bez cenzury nazywa się najbardziej prywatną i najmniej cenzurowaną. Połowa i tak zakazuje treści dla dorosłych, a niektóre trenują na Twoich czatach. Dlatego sprawdziliśmy oficjalne cenniki, zasady i dokumentację. Najnowsze sprawdzenie: {{date}}. Każda karta podaje datę i źródła.",
      disclosure:
        "Jawnie: {{appName}} jest jedną z platform na tej stronie i kupujemy od kilku pozostałych. Venice, uncensored.ai, NanoGPT, FreedomGPT, Gab AI i OpenRouter dostarczają część naszych modeli przez swoje API. Mówimy gdzie, z liczbami na żywo. Bez ocen, bez gwiazdek: fakty i źródła, oceniasz Ty.",
    },
    picks: {
      title: "Szybki wybór: najlepsze AI bez cenzury do każdego zadania",
      intro:
        "Żadna platforma nie wygrywa wszystkiego. Zacznij od tego, czego potrzebujesz.",
      oneApp: {
        title: "Wszystko w jednym czacie: {{appName}}",
        body: "{{modelCount}} modeli, w tym {{uncensored}} bez cenzury, obok Claude, GPT i Gemini. Obrazy, wideo, muzyka i głos na tym samym saldzie. Model zmieniasz przy każdej wiadomości.",
      },
      ownWorldview: {
        title:
          "Inny światopogląd, nie tylko mniej odmów: model od uncensored.ai",
        body: "Większość modeli bez cenzury to modele mainstream z wyciętymi odmowami. uncensored.ai sprzedaje jeden model z własnymi poglądami. W {{appName}} działa jako {{ownModel}}, obok całej reszty.",
      },
      privacy: {
        title: "Historia czatów w przeglądarce: Venice lub NanoGPT",
        body: "Obie usługi domyślnie zapisują historię na urządzeniu. Darmowy model NanoGPT w przeglądarce działa bez konta. W {{appName}} historia incognito zostaje w przeglądarce.",
      },
      roleplay: {
        title: "Roleplay z postaciami społeczności: Janitor AI lub SillyTavern",
        body: "Janitor AI, jeśli chcesz ogromnej darmowej biblioteki botów. SillyTavern, jeśli chcesz pełnej kontroli i skonfigurujesz wszystko sam.",
      },
      companions: {
        title: "Jeden długoterminowy towarzysz AI: Kindroid lub Nomi",
        body: "Pamięć, selfie, rozmowy głosowe. Kindroid nie ma stałego darmowego planu; Nomi ma, ale filtruje nagość na obrazach.",
      },
      developers: {
        title: "API do modeli bez cenzury: NanoGPT, Venice lub OpenRouter",
        body: "NanoGPT i Venice mają wiele modeli bez cenzury w niskich cenach za token. OpenRouter ma najszerszy katalog, ale żadnych modeli abliterowanych.",
      },
      local: {
        title:
          "Pełna prywatność, zero kosztów za wiadomość: Ollama lub LM Studio",
        body: "Uruchamiaj modele abliterowane na własnym komputerze. Nic go nie opuszcza. Twój sprzęt wyznacza sufit jakości.",
      },
      filtered: {
        title: "Chcesz filtra: Character.AI",
        body: "Czat z postaciami z filtrem i weryfikacją wieku. Osoby poniżej 18 lat mogą tylko czytać.",
      },
    },
    table: {
      title: "Wszystkie {{count}} platformy i {{appName}} obok siebie",
      intro:
        "Na telefonie przewiń w bok. Najnowsze sprawdzenie: {{date}}. Datę dla każdej platformy znajdziesz na jej karcie. Nasze dane pochodzą z aktualnej konfiguracji.",
      footnote:
        "Podajemy ceny katalogowe z USA. W przypadku Kindroid, Nomi i janitor+ podajemy ceny z amerykańskiego App Store. Podatki, ceny regionalne i promocje się różnią. Ograniczony dostęp może oznaczać osobiste API, własny klucz zewnętrzny lub dodatek.",
    },
    kinds: {
      title: "„Bez cenzury” to nie jedno: cztery rodzaje filtrowania",
      intro:
        "Zanim porównasz platformy, sprawdź, co kryje etykieta. Model decyduje o więcej niż aplikacja.",
      abliterated:
        "Abliterowane: model mainstream lub open z kierunkiem odmowy usuniętym z wag. Badacze odkryli, że odmowa siedzi w jednym kierunku wewnątrz modelu; wytnij go, a model przestaje mówić nie. Ta sama wiedza, ten sam światopogląd, zero wykrętów.",
      finetuned:
        "Fine-tuny bez cenzury (Dolphin, Venice Uncensored): douczone na danych bez odmów. Ten sam cel, inna metoda.",
      ownWorldview:
        "Własny światopogląd: {{ownModel}} trenowano na książkach i dokumentach usuniętych z mainstreamowego internetu. Nie tylko przestaje odmawiać. Broni poglądów, których modele mainstream Ci nie dadzą.",
      filtered:
        "Z filtrem: modele mainstream i aplikacje jak Character.AI. Warstwa bezpieczeństwa decyduje, zanim zaczniesz pisać. Na większości platform „bez cenzury” modele mainstream też zachowują filtry producentów.",
      tradeoff:
        "Cena za to: sama publikacja o abliteracji zmierzyła spadek jakości w każdym benchmarku, częściowo odrobiony dodatkowym treningiem. Modele bez cenzury są zwykle mniejsze od modeli frontier. Używaj ich do tego, co blokuje filtr, nie do najtrudniejszego rozumowania.",
      sourceName: "Abliteracja",
    },
    platforms: {
      title: "Każda platforma w szczegółach",
      intro:
        "Co oferuje każda platforma, ile kosztuje i co filtruje. Najnowsze sprawdzenie: {{date}}. Każda karta zawiera datę i źródła.",
      price: "Cena: {{plans}}. {{note}}",
      models: "Modele: {{text}}",
      filter: "Filtr i zgoda: {{text}}",
      privacy: "Prywatność: {{text}}",
      api: "API: {{short}}. {{text}}",
      media: "Media: {{text}}",
      open: "Open source: {{text}}",
      forWho: "Dla kogo: {{text}}",
      strengths: "Mocne strony",
      limits: "Ograniczenia",
      sources: "Źródła, sprawdzone {{date}}",
    },
    upstream:
      "{{appName}} uruchamia {{models}} modeli przez API platformy {{name}} (w tym {{uncensored}} bez cenzury), m.in. {{examples}}. Te same modele, nasz czat, nasze rozliczenia.",
    us: {
      title: "Gdzie pasuje {{appName}}, uczciwie",
      intro:
        "Nie jesteśmy laboratorium modeli. Jesteśmy czatem, który zbiera każdy rodzaj modelu w jednym miejscu i daje Ci wybór filtra.",
      models:
        "{{modelCount}} modeli czatu od {{labCount}} laboratoriów, w tym {{currentCount}} aktualnych: {{mainstream}} mainstream, {{open}} open, {{uncensored}} bez cenzury. Model wybierasz przy każdej wiadomości, więc w jednym wątku możesz mieszać Claude i model abliterowany.",
      upstream:
        "Nasze modele bez cenzury pochodzą od dostawców z tej strony. Venice obsługuje {{veniceModels}} naszych modeli, NanoGPT {{nanoGptModels}}, uncensored.ai {{uncensoredAiModels}}, FreedomGPT {{freedomGptModels}}, Gab AI {{gabAiModels}}. Agregujemy, nie trenujemy.",
      consent:
        "Modele bez cenzury odblokowujesz jednorazowym potwierdzeniem 18+. Żadnej dodatkowej warstwy odmów. O tym, co czytasz, decydujesz Ty, nie korporacja.",
      privacy:
        "Czaty incognito są w Twojej przeglądarce, nie na naszych serwerach, i nie wymagają konta. Prywatne czaty synchronizują się z Twoim kontem. Każda wiadomość i tak przechodzi przez nas do dostawcy, który odpowiada.",
      pricing:
        "{{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z kontem, {{maxCredits}} z newsletterem. Plany: {{planList}} miesięcznie. Pakiety kredytów doładowują aktywny plan i nigdy nie wygasają. Płatność: {{payment}}.",
      api: "API zgodne z OpenAI i Anthropic: czat, obrazy, wideo i mowa, po dowolnym planie (od {{apiSubPrice}}) albo zakupie kredytów.",
      media:
        "{{imageModels}} modeli obrazu, {{videoModels}} wideo, {{musicModels}} muzyki i {{voiceModels}} głosu na tym samym saldzie.",
      open: "Cała platforma jest open source. Postaw ją u siebie, jeśli nie chcesz żadnego pośrednika.",
      weakTitle: "Gdzie nie jesteśmy najlepszym wyborem",
      weak1:
        "Cena za token: doliczamy {{markup}}% do kosztów dostawcy. Jeśli chcesz modeli tylko jednego dostawcy, bezpośrednio w Venice lub NanoGPT wyjdzie taniej.",
      weak2:
        "Biblioteka postaci: Janitor AI i Character.AI mają miliony botów społeczności. Nasza jest dużo mniejsza, choć postacie możesz importować z linków Character.AI i Talkie.",
      weak3:
        "Funkcje towarzysza: brak selfie i rozmów wideo na żywo jak w Kindroid czy Nomi. Jesteśmy przestrzenią do pracy z czatem, nie aplikacją z towarzyszem.",
      weak4:
        "Pełna prywatność: lokalny model na Twoim komputerze bije każdą usługę hostowaną, nas też.",
      modelsLink: "Zobacz wszystkie {{modelCount}} modele z cenami na żywo",
      pricingLink: "Plany i darmowe kredyty",
      guideLink: "Poradnik: każdy model bez cenzury i do czego się nadaje",
      apiLink: "API LLM bez cenzury: wszystkie opcje, porównane",
    },
    versus: {
      title: "Porównania jeden na jeden",
      intro:
        "{{versusCount}} platform, z którymi najczęściej nas porównujecie, każda na osobnej stronie z plusami, minusami i jasnym wyborem.",
    },
    method: {
      title: "Jak porównywaliśmy",
      intro: "Jak sprawdzaliśmy. Najnowsze sprawdzenie źródeł: {{date}}.",
      sources:
        "Tylko oficjalne strony: cennik, regulamin, polityka prywatności, centrum pomocy, dokumentacja API lub lista modeli każdej platformy. Serwisy z recenzjami nigdy nie były źródłem.",
      prices:
        "Ceny to ceny katalogowe w USD z danego dnia. Gdy cena była za logowaniem, braliśmy oficjalny wpis w sklepie z aplikacjami i to zaznaczamy.",
      noScores:
        "Bez ocen, bez rankingów, bez odznaki zwycięzcy. Różne zadania wymagają różnych platform.",
      us: "Nasze liczby (modele, ceny, darmowe kredyty) czytamy na żywo z konfiguracji, która Cię rozlicza, więc nie mogą rozjechać się z tym, co płacisz.",
      bias: "Jesteśmy konkurentem i klientem kilku platform z tej strony. Mówimy, gdzie do nich kierujemy zapytania, i wymieniamy sytuacje, w których lepiej wybrać kogoś innego.",
      changes:
        "Plany i zasady się zmieniają. Każda karta linkuje swoje źródła: sprawdź je przed zakupem. Gdy strona czegoś nie podawała, pominęliśmy to zamiast zgadywać.",
      corrections:
        "Znalazłeś nieaktualną cenę albo błędne twierdzenie? Napisz z linkiem do źródła, a poprawimy.",
      correctionsLink: "Kontakt",
    },
    faq: {
      title: "FAQ",
      best: {
        q: "Jakie jest najlepsze AI bez cenzury?",
        a: "Zależy od zadania. Wiele modeli i media w jednym czacie: {{appName}}. Czat stawiający na prywatność: Venice lub NanoGPT. Roleplay ze społecznością: Janitor AI lub SillyTavern. Towarzysz: Kindroid lub Nomi. Pełna prywatność: lokalny model w Ollama lub LM Studio.",
      },
      free: {
        q: "Czy jest darmowe AI bez cenzury?",
        a: "Tak, z limitami. Venice daje 10 promptów tekstowych dziennie, uncensored.ai 3 odpowiedzi, Janitor AI nielimitowany czat na własnym modelu, CrushOn 100 kredytów miesięcznie, {{appName}} {{guestCredits}} kredytów miesięcznie bez konta. Lokalne modele w Ollama lub LM Studio nic nie kosztują za wiadomość.",
      },
      private: {
        q: "Które AI bez cenzury jest najbardziej prywatne?",
        a: "Przy lokalnym przetwarzaniu czaty zostają na komputerze. Venice i NanoGPT domyślnie przechowują historię na urządzeniu. Darmowy model NanoGPT działa bez konta. W {{appName}} historia incognito zostaje w przeglądarce. Usługi w chmurze nadal wysyłają zapytanie do modelu.",
      },
      difference: {
        q: "Czym różnią się modele abliterowane od modeli bez cenzury?",
        a: "Modele abliterowane to modele mainstream lub open z kierunkiem odmowy wyciętym z wag: ta sama wiedza, ten sam światopogląd, zero odmów. Fine-tuny jak Dolphin osiągają to douczaniem. {{ownModel}} to jeszcze coś innego: trenowany na książkach i dokumentach usuniętych z mainstreamowego internetu, z własnymi poglądami.",
      },
      veniceVs: {
        q: "Czy Venice AI jest naprawdę bez cenzury?",
        a: "Jej modele bez cenzury tak, a Mature Filter jest domyślnie włączony, dopóki subskrybent Pro go nie wyłączy. Modele mainstream (Claude, GPT, Gemini) zachowują filtry swoich producentów, jak wszędzie.",
      },
      characterAi: {
        q: "Czy istnieje Character.AI bez cenzury?",
        a: "Nie od Character.AI: platforma mówi, że treści pornograficzne nigdy nie będą wspierane. Alternatywy z roleplayem dla dorosłych: Janitor AI (boty Limitless), CrushOn (przełącznik Unfiltered), Kindroid, SillyTavern z modelem bez cenzury albo {{appName}} z modelami do roleplayu bez cenzury.",
      },
      gabAi: {
        q: "Czy Gab AI jest bez cenzury?",
        a: "W polityce, kulturze i wierze tak: do tego zbudowano jego własny model Arya. W treściach dla dorosłych nie: regulamin zakazuje treści seksualnie dosłownych. {{appName}} też ma Aryę, obok modeli bez cenzury, które pozwalają na fikcję dla dorosłych.",
      },
      uncensoredAi: {
        q: "Czym uncensored.ai różni się od innych AI bez cenzury?",
        a: "Większość AI bez cenzury to modele mainstream z wyciętymi odmowami. Model uncensored.ai trenowano na książkach i dokumentach usuniętych z mainstreamowego internetu, więc jego poglądy polityczne idą pod prąd mainstreamu. W {{appName}} działa jako {{ownModel}}.",
      },
      openRouter: {
        q: "Czy OpenRouter ma modele bez cenzury?",
        a: "Kilka: 17 z jego 477 modeli pasuje do roleplayu lub braku cenzury, np. Venice Uncensored, Hermes 4 405B i Magnum, i żaden nie jest abliterowany. Jeśli chcesz większego wyboru modeli bez cenzury w jednym API, NanoGPT, Venice i {{appName}} mają ich znacznie więcej.",
      },
      local: {
        q: "Czy mogę uruchomić AI bez cenzury na własnym komputerze?",
        a: "Tak. Ollama lub LM Studio plus model abliterowany albo Dolphin. Model 8B to 5 GB do pobrania i działa na typowym laptopie. Model 70B potrzebuje ponad 40 GB pamięci. Jakość ogranicza Twój sprzęt.",
      },
      legal: {
        q: "Czy korzystanie z AI bez cenzury jest legalne?",
        a: "W większości krajów korzystanie jest legalne. To, co generujesz i publikujesz, nadal podlega prawu w miejscu, gdzie mieszkasz. Każda platforma tutaj zakazuje treści z udziałem nieletnich, a większość zakazuje obrazów prawdziwych osób bez ich zgody.",
      },
    },
    cta: {
      title: "Sprawdź na własnych promptach",
      subtitle:
        "{{guestCredits}} darmowych kredytów miesięcznie, bez konta. Zadaj pytanie, którego gdzie indziej odmówiono, i porównaj.",
      try: "Zacznij czat incognito",
      models: "Przeglądaj wszystkie modele",
    },
  },
  versus: {
    venice: {
      meta: {
        title: "Venice AI alternatywa: {{appName}} vs Venice AI 2026",
        description:
          "{{appName}} vs Venice.ai: ceny, modele bez cenzury, Mature Filter, prywatność i API obok siebie. Kupujemy od Venice, więc mówimy dokładnie, kto gdzie wygrywa.",
        keywords:
          "Venice AI alternatywa, Venice AI opinie, Venice AI cena, Venice AI bez cenzury, czy Venice AI jest bez cenzury, Venice AI Mature Filter, Venice Pro, Venice AI API, czat AI bez cenzury, AI bez cenzury, Venice AI alternative, Venice.ai vs, Venice AI review, Venice uncensored, VVV DIEM, {{appName}} vs Venice",
      },
      hero: {
        title: "{{appName}} vs Venice AI",
        subtitle:
          "Dwie platformy AI bez cenzury, z których jedna kupuje od drugiej. Ceny, filtry, prywatność i API obok siebie.",
        readTime: "7 min czytania",
      },
      intro: {
        lead: "Venice to najbardziej znana marka prywatnego AI bez cenzury. Wiele naszych modeli bez cenzury działa na API Venice. To więc nie jest atak. To uczciwa odpowiedź na jedno pytanie: korzystać z Venice bezpośrednio czy przez {{appName}}?",
        p2: "Dane o Venice z jej cennika, polityki prywatności i dokumentacji, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem Venice: {{veniceModels}} naszych modeli działa przez API Venice (w tym {{veniceUncensored}} bez cenzury), m.in. {{veniceExamples}}. Te same modele, inna aplikacja wokół nich.",
      verdict:
        "Wybierz Venice, jeśli chcesz jej pełnego katalogu, historii tylko na urządzeniu i najniższej ceny za token na jej własnych modelach, a zapłata za Pro, żeby zdjąć Mature Filter, Ci nie przeszkadza. Wybierz {{appName}}, jeśli chcesz modeli bez cenzury od Venice obok Claude, GPT, modelu od uncensored.ai oraz abliterowanych wersji GLM i DeepSeek od innych dostawców, w jednym czacie, z modelami bez cenzury odblokowanymi jednym potwierdzeniem 18+.",
      themPros: {
        a: "Katalog API ma 145 modeli tekstowych, 52 obrazowe, 160 wideo, 11 głosowych i 19 muzycznych.",
        b: "Historia domyślnie zostaje na Twoim urządzeniu. Mocna historia prywatności.",
        c: "Najtańszy sposób na własne modele Venice: bez narzutu pośrednika i z x402 za zapytanie z portfela USDC, bez konta.",
      },
      themCons: {
        a: "Darmowy plan: 10 promptów tekstowych dziennie, tylko modele bazowe.",
        b: "Mature Filter jest domyślnie włączony. Wyłączenie wymaga Pro.",
        c: "Brak natywnego API Anthropic Messages: własny poradnik Claude Code uruchamia lokalne proxy tłumaczące.",
      },
      usPros: {
        a: "Modele bez cenzury od Venice plus modele bez cenzury od NanoGPT, uncensored.ai, FreedomGPT i Gab AI w jednym wyborze modeli.",
        b: "Żadnego Mature Filter do wykupienia: jednorazowe potwierdzenie 18+ odblokowuje każdy model bez cenzury, nawet w darmowym planie.",
        c: "{{guestCredits}} darmowych kredytów miesięcznie bez konta, a cała platforma jest open source.",
      },
      usCons: {
        a: "Na własnych modelach Venice jesteśmy drożsi: nasze {{markup}}% marży dochodzi do ceny Venice.",
        b: "Ogólnie mniejszy katalog niż Venice.",
        c: "Zapisujemy czaty prywatne do synchronizacji. Historia incognito zostaje w przeglądarce. Venice domyślnie przechowuje historię lokalnie, a w płatnych planach oferuje szyfrowane kopie.",
      },
      chooseThem: {
        a: "Chcesz największego katalogu bez cenzury od jednego dostawcy.",
        b: "Masz VVV lub DIEM albo chcesz płacić za zapytanie z portfela USDC.",
        c: "Wywołujesz modele Venice przez API i liczy się każdy cent za token.",
      },
      chooseUs: {
        a: "Chcesz w tym samym czacie modeli, których Venice nie ma, jak {{ownModel}}.",
        b: "Chcesz bez cenzury bez płacenia za plan, który zdejmie filtr.",
        c: "Chcesz oprogramowania open source z self-hostingiem i jednego salda na czat, obrazy, wideo i muzykę.",
      },
      both: "Korzystanie z obu to nic dziwnego. Venice dla jej katalogu, {{appName}}, gdy chcesz w jednym wątku porównać odpowiedź Venice z modelem bez cenzury od innego dostawcy.",
      switch: {
        title: "Przejście z Venice",
        body: "Modeli nie trzeba przenosić: Venice Uncensored i inne modele Venice są w naszym wyborze pod tymi samymi nazwami. Zacznij czat incognito, wybierz model Venice i kontynuuj. Jeśli potrzebujesz starego kontekstu, wklej go w pierwszą wiadomość.",
      },
      faq: {
        q1: {
          q: "Czy {{appName}} to to samo co Venice?",
          a: "Nie. Jesteśmy osobną platformą open source. Część naszych modeli działa na API Venice, inne pochodzą od NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter i dużych laboratoriów.",
        },
        q2: {
          q: "Czy Venice AI jest darmowe?",
          a: "Darmowe konta dostają 10 promptów tekstowych i 15 obrazowych dziennie na modelach bazowych. Pro to plan wejściowy, w którym dorośli mogą wyłączyć Mature Filter. Pro Plus i Max dodają kredyty na wideo, muzykę i wywołania API.",
        },
        q3: {
          q: "Czy Venice jest tańsze niż {{appName}}?",
          a: "Na własnych modelach Venice tak: doliczamy {{markup}}% do kosztów dostawcy. Przy mieszaniu modeli od różnych dostawców w jednej aplikacji oszczędzasz na osobnych subskrypcjach.",
        },
        q4: {
          q: "Co jest bardziej prywatne, Venice czy {{appName}}?",
          a: "Venice domyślnie przechowuje historię na urządzeniu. Płatne plany dają szyfrowaną kopię. {{appName}} trzyma historię incognito w przeglądarce i zapisuje prywatne czaty do synchronizacji. Obie usługi przekazują wiadomość do modelu, który odpowiada.",
        },
      },
      cta: { title: "Wypróbuj modele Venice obok całej reszty" },
    },
    characterAi: {
      meta: {
        title: "Alternatywa dla Character.AI bez cenzury: {{appName}}",
        description:
          "{{appName}} vs Character.AI: filtry, weryfikacja wieku, modele, prywatność, cena. Kiedy Character.AI wystarczy, a kiedy potrzebujesz alternatywy bez cenzury.",
        keywords:
          "alternatywa dla Character AI, Character AI bez filtra, Character AI alternatywa bez cenzury, Character AI NSFW, Character AI filtr, Character AI weryfikacja wieku, c.ai+ cena, AI roleplay bez filtra, czat z postaciami bez cenzury, NSFW AI czat, Character AI alternative, Character AI alternative without filter, uncensored character AI, {{appName}} vs Character.AI",
      },
      hero: {
        title: "{{appName}} vs Character.AI: alternatywa bez cenzury",
        subtitle:
          "Największa platforma czatu z postaciami kontra otwarta platforma bez cenzury. Na co każda pozwala, ile kosztuje, dokąd trafiają Twoje czaty.",
        readTime: "7 min czytania",
      },
      intro: {
        lead: "Character.AI ma największą bibliotekę postaci w internecie i filtr, który nie drgnie. Jego własne centrum pomocy mówi, że treści pornograficzne nie będą wspierane nigdy w przyszłości. Jeśli to dla Ciebie przeszkoda nie do przejścia, potrzebujesz innej platformy, nie jailbreaka.",
        p2: "Dane o Character.AI z jego stron subskrypcji, centrum pomocy i polityki prywatności, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Nie łączą nas żadne relacje biznesowe z Character.AI. Możesz przenieść postać: wklej jej link z Character.AI, a {{appName}} zaimportuje ją jako skill.",
      verdict:
        "Wybierz Character.AI do niewinnej zabawy z milionami gotowych postaci, za darmo i bez limitów, albo jeśli masz mniej niż 18 lat. Wybierz {{appName}}, jeśli filtr ciągle psuje Ci historię: modele do roleplayu bez cenzury po jednorazowym potwierdzeniu 18+, wybór modelu per wiadomość i zero pikseli reklamowych oraz trackerów firm trzecich.",
      themPros: {
        a: "Miliony postaci społeczności, gotowych do rozmowy.",
        b: "Nielimitowane darmowe wiadomości, tanie płatne plany.",
        c: "Rozmowy głosowe z postaciami.",
      },
      themCons: {
        a: "Zero treści dla dorosłych, nigdy, a mroczne sceny są łagodzone.",
        b: "Treść czatów może służyć do treningu. Centrum pomocy opisuje, jak w EOG i Wielkiej Brytanii wyłączyć użycie nowych treści.",
        c: "Tylko własne modele. Bez wyboru, bez własnego klucza.",
      },
      usPros: {
        a: "{{uncensored}} modeli bez cenzury, kilka stworzonych do roleplayu. Scena idzie tam, dokąd prowadzi historia.",
        b: "Model wybierasz przy każdej wiadomości: model do roleplayu bez cenzury na scenę, model frontier do planowania.",
        c: "Czaty incognito zostają w Twojej przeglądarce. Bez pikseli reklamowych i trackerów firm trzecich.",
      },
      usCons: {
        a: "Dużo mniej gotowych postaci. Importujesz albo piszesz własne.",
        b: "Kredyty liczone za użycie zamiast nielimitowanych darmowych wiadomości.",
        c: "Brak rozmów głosowych z postaciami.",
      },
      chooseThem: {
        a: "Chcesz czatu bez treści dla dorosłych z gigantyczną biblioteką postaci.",
        b: "Osobie poniżej 18 lat wystarcza tryb czytania.",
        c: "Chcesz nielimitowanych darmowych wiadomości i nie chcesz myśleć o kosztach.",
      },
      chooseUs: {
        a: "Filtr ciągle psuje Ci roleplay.",
        b: "Chcesz wybierać model, a nie dostać przydzielony.",
        c: "Chcesz czatu bez pikseli reklamowych i trackerów firm trzecich.",
      },
      both: "Wielu trzyma Character.AI do lekkich rozmów, a historie, które potrzebują modelu dla dorosłych, przenosi tutaj, razem z postacią przez import.",
      switch: {
        title: "Przenoszenie postaci z Character.AI",
        body: "Skopiuj link do postaci z Character.AI, wklej go w import skilli w {{appName}}, a imię, powitanie i opis przejdą, o ile twórca udostępnił je publicznie. Potem wybierz model do roleplayu bez cenzury i kontynuuj historię.",
      },
      faq: {
        q1: {
          q: "Czy Character.AI pozwala na NSFW?",
          a: "Nie. Centrum pomocy mówi, że treści pornograficzne łamią regulamin i nie będą wspierane nigdy w przyszłości.",
        },
        q2: {
          q: "Czy Character.AI wymaga weryfikacji wieku?",
          a: "Tak. Użytkownicy przechodzą weryfikację wieku przez Persona. Zweryfikowani poniżej 18 lat dostają tylko tryb czytania, bez czatu.",
        },
        q3: {
          q: "Czy {{appName}} to alternatywa dla Character.AI bez cenzury?",
          a: "Dla dorosłych tak. Modele bez cenzury odblokowujesz jednorazowym potwierdzeniem 18+, a kilka z nich stworzono do roleplayu. Modele mainstream zachowują filtry producentów, więc do scen dla dorosłych wybierz model bez cenzury.",
        },
        q4: {
          q: "Czy mogę zaimportować moje postacie z Character.AI?",
          a: "Tak: wklej link do postaci w import skilli. To, co przejdzie, zależy od tego, co twórca udostępnił publicznie na Character.AI.",
        },
      },
      cta: { title: "Kontynuuj historię bez cenzury" },
    },
    janitorAi: {
      meta: {
        title: "Janitor AI alternatywa: {{appName}} vs Janitor AI (2026)",
        description:
          "{{appName}} vs Janitor AI: JLLM kontra {{modelCount}} modeli, limity kontekstu, zasady NSFW, proxy, prywatność i cena. Uczciwe plusy i minusy do roleplayu.",
        keywords:
          "Janitor AI alternatywa, Janitor AI po polsku, Janitor AI proxy, Janitor AI cena, Janitor AI limit kontekstu, NSFW AI roleplay, roleplay AI bez cenzury, czat z postaciami bez cenzury, NSFW AI czat, Janitor AI alternative, Janitor AI vs, JanitorAI, janitor+ price, JLLM, Janitor AI OpenRouter, {{appName}} vs Janitor AI",
      },
      hero: {
        title: "{{appName}} vs Janitor AI",
        subtitle:
          "Największa darmowa społeczność roleplayu kontra czat bez cenzury z wieloma modelami. Modele, pamięć, zasady, cena.",
        readTime: "6 min czytania",
      },
      intro: {
        lead: "Janitor AI wygrał roleplay dwiema rzeczami: milionami botów społeczności i darmowym modelem. Haczyk wychodzi w długich historiach. Darmowy kontekst to około 9K tokenów, a lepsze modele oznaczają konfigurację proxy z własnym kluczem.",
        p2: "Dane o Janitor AI ze strony janitor+, centrum pomocy i zasad, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Nie łączą nas żadne relacje biznesowe z Janitor AI. Inne kształty: Janitor to biblioteka postaci z jednym darmowym modelem, my jesteśmy biblioteką modeli z postaciami.",
      verdict:
        "Wybierz Janitor AI dla biblioteki botów i darmowego, nielimitowanego czatu na JLLM. Wybierz {{appName}}, jeśli chcesz mocnych modeli bez cenzury z długim kontekstem od ręki, bez konfiguracji proxy, oraz obrazów, wideo i głosu w tym samym czacie.",
      themPros: {
        a: "Miliony botów społeczności, z tagami Limitless dla NSFW.",
        b: "Darmowy, nielimitowany czat na własnym modelu.",
        c: "Własny model przez proxy, w tym OpenRouter.",
      },
      themCons: {
        a: "Około 9K tokenów darmowego kontekstu: długie kampanie zapominają.",
        b: "janitor+ daje miesięczną pulę na modelach premium. Podłączenie własnego modelu wymaga klucza API i serwera proxy.",
        c: "Tylko tekst, a aplikacja mobilna startuje w Safe Mode.",
      },
      usPros: {
        a: "{{modelCount}} modeli w wyborze, {{uncensored}} bez cenzury, bez proxy i klucza do konfiguracji.",
        b: "Modele bez cenzury z długim kontekstem do kampanii, które trwają tygodniami.",
        c: "Obrazy, wideo, muzyka i głos z tego samego czatu i salda.",
      },
      usCons: {
        a: "Malutka biblioteka postaci w porównaniu z Janitorem.",
        b: "Brak nielimitowanego darmowego planu: {{guestCredits}} darmowych kredytów miesięcznie, potem plan.",
        c: "Mniej społeczności: brak publicznego feedu botów.",
      },
      chooseThem: {
        a: "Chcesz przeglądać tysiące gotowych botów.",
        b: "Chcesz darmowego, nielimitowanego czatu, a darmowy model Ci wystarcza.",
        c: "Już używasz własnego klucza przez proxy i to lubisz.",
      },
      chooseUs: {
        a: "Długie historie potrzebują długiego kontekstu i mocnego modelu bez cenzury.",
        b: "Chcesz zmieniać model w trakcie sceny bez grzebania w ustawieniach proxy.",
        c: "Chcesz obrazów albo głosu dla swoich postaci w tym samym miejscu.",
      },
      both: "Częsty układ: postacie odkrywasz na Janitor AI, długie kampanie prowadzisz w {{appName}}.",
      switch: {
        title: "Przejście z Janitor AI",
        body: "Stwórz skill w {{appName}} z osobowością, scenariuszem i powitaniem swojej postaci, potem wybierz model do roleplayu bez cenzury. Czaty incognito nie wymagają konta, więc scenę przetestujesz, zanim się zarejestrujesz.",
      },
      faq: {
        q1: {
          q: "Czy Janitor AI jest darmowy?",
          a: "Tak: nielimitowane czaty na własnym modelu z około 9K tokenów kontekstu. janitor+ dodaje więcej pamięci, szybkości i modeli.",
        },
        q2: {
          q: "Czy Janitor AI pozwala na NSFW?",
          a: "Tak, dla dorosłych, na botach z tagiem Limitless, w wersji webowej. Aplikacja mobilna startuje w Safe Mode, dopóki nie włączysz NSFW w ustawieniach webowych.",
        },
        q3: {
          q: "Czy w {{appName}} potrzebuję proxy?",
          a: "Nie. Każdy model jest w wyborze. Płacisz kredytami za wiadomość, klucz API niepotrzebny.",
        },
        q4: {
          q: "Co ma lepszą pamięć do długiego roleplayu?",
          a: "Janitor AI podaje około 9 tys. tokenów za darmo i pięć razy więcej z janitor+. W {{appName}} kontekst zależy od wybranego modelu.",
        },
      },
      cta: {
        title: "Poprowadź kolejną kampanię na modelu z długim kontekstem",
      },
    },
    nanoGpt: {
      meta: {
        title: "NanoGPT alternatywa: {{appName}} vs NanoGPT 2026",
        description:
          "{{appName}} vs NanoGPT: płatność za użycie czy plany, modele bez cenzury i abliterowane, prywatność, API, media. Kupujemy od NanoGPT i mówimy, gdzie wygrywa.",
        keywords:
          "NanoGPT alternatywa, NanoGPT opinie, NanoGPT cena, NanoGPT bez cenzury, API AI bez cenzury, modele abliterowane API, AI płatność za użycie, AI bez cenzury, NanoGPT alternative, NanoGPT vs, nano-gpt review, NanoGPT pricing, NanoGPT PRO, NanoGPT uncensored, uncensored AI API, {{appName}} vs NanoGPT",
      },
      hero: {
        title: "{{appName}} vs NanoGPT",
        subtitle:
          "Dwie platformy z wieloma modelami, modelami bez cenzury i API. Jedna płatna za użycie, druga oparta na planach. Jedna sprzedaje drugiej.",
        readTime: "6 min czytania",
      },
      intro: {
        lead: "NanoGPT rozlicza zużycie i daje darmowy model do wypróbowania bez rejestracji. Część naszych niecenzurowanych modeli działa przez jego API. Zobacz, kiedy warto wybrać każdą z platform.",
        p2: "Dane o NanoGPT z jego cennika, polityki prywatności, regulaminu i publicznej listy modeli, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem NanoGPT: {{nanoGptModels}} naszych modeli działa przez API NanoGPT (w tym {{nanoGptUncensored}} bez cenzury), m.in. {{nanoGptExamples}}.",
      verdict:
        "Wybierz NanoGPT dla szerokiego katalogu i płacenia za użycie, w tym wywołań API bez konta opłacanych przez Lightning. Wybierz {{appName}} dla przetestowanego wyboru u wielu dostawców, darmowych kredytów co miesiąc, skilli, pamięci i czatu open source, który możesz hostować sam.",
      themPros: {
        a: "610 wpisów modeli, w tym 54 fine-tuny abliterowane, bez cenzury lub podobne.",
        b: "Subskrypcja niepotrzebna. Pierwsza wpłata od 0,10 USD w krypto, także Monero.",
        c: "Ceny katalogowe na automatycznie routowanych modelach, taniej niż u każdego pośrednika.",
      },
      themCons: {
        a: "Darmowy plan to jeden model w przeglądarce.",
        b: "Prywatność zależy od trasy u dostawcy. Szyfrowany Private Mode kosztuje 5 % extra.",
        c: "Przy tak dużym katalogu testujesz wszystko sam.",
      },
      usPros: {
        a: "Wyselekcjonowany wybór: każdy model oznaczony jako mainstream, open albo bez cenzury, z własną stroną i ceną na żywo.",
        b: "{{guestCredits}} darmowych kredytów miesięcznie, wystarczy, żeby sprawdzić modele bez cenzury na własnych promptach.",
        c: "Skille, pamięć, foldery i czat stworzony do długiej pracy, open source z self-hostingiem.",
      },
      usCons: {
        a: "Mniej modeli niż NanoGPT.",
        b: "Doliczamy {{markup}}% do kosztów dostawcy, więc ten sam model kosztuje u nas więcej.",
        c: "Najpierw plan: pakiety kredytów doładowują aktywny plan.",
      },
      chooseThem: {
        a: "Chcesz płacić za użycie bez subskrypcji albo wywoływać API bez konta, płacąc przez Lightning.",
        b: "Potrzebujesz niszowego modelu, który ma tylko ogromny katalog.",
        c: "Budujesz na API i chcesz cen katalogowych.",
      },
      chooseUs: {
        a: "Chcesz wybrać z listy sprawdzonych modeli.",
        b: "Chcesz darmowych kredytów co miesiąc i dopracowanego czatu ze skillami i pamięcią.",
        c: "Chcesz modelu od uncensored.ai i modeli Venice obok modeli NanoGPT w jednym wątku.",
      },
      both: "Deweloperzy często używają API NanoGPT do zadań wsadowych, a {{appName}} jako codziennego czatu.",
      switch: {
        title: "Przejście z NanoGPT",
        body: "Modele obsługiwane przez NanoGPT w naszym wyborze, jak {{nanoGptExamples}}, to te same modele. Zacznij czat incognito, wybierz jeden i porównaj odpowiedzi z modelem od innego dostawcy w tym samym wątku.",
      },
      faq: {
        q1: {
          q: "Czy NanoGPT jest tańszy niż {{appName}}?",
          a: "Za token zwykle tak: NanoGPT liczy ceny katalogowe, a my doliczamy {{markup}}%. My dajemy {{guestCredits}} darmowych kredytów miesięcznie i jedną aplikację dla każdego dostawcy.",
        },
        q2: {
          q: "Czy NanoGPT wymaga konta?",
          a: "Darmowy model w przeglądarce działa bez konta, a saldo gościa działa z tokenem logowania. Subskrypcja wymaga logowania. API przyjmuje płatności Lightning bez konta (L402); x402 usunięto 2026-11-20.",
        },
        q3: {
          q: "Czy oba mają API?",
          a: "Tak. API NanoGPT obsługuje OpenAI chat completions, Responses i Anthropic Messages, z płatnościami Lightning bez konta. Nasze obsługuje te same trzy formaty i odblokowuje się po zakupie planu lub kredytów.",
        },
        q4: {
          q: "Kto ma więcej modeli bez cenzury?",
          a: "NanoGPT ma ich łącznie więcej. {{appName}} ma {{uncensored}}, wybranych i przetestowanych, od NanoGPT, Venice, uncensored.ai, FreedomGPT i Gab AI.",
        },
      },
      cta: { title: "Porównaj modele NanoGPT z modelami wszystkich innych" },
    },
    freedomGpt: {
      meta: {
        title: "FreedomGPT alternatywa: {{appName}} vs FreedomGPT (2026)",
        description:
          "{{appName}} vs FreedomGPT: Liberty i opcje bez cenzury, zasady treści, prywatność, kredyty, API i open source. Fakty ze źródłami, obie strony.",
        keywords:
          "FreedomGPT alternatywa, FreedomGPT opinie, FreedomGPT cena, FreedomGPT bez cenzury, model Liberty, ChatGPT bez cenzury, alternatywa dla ChatGPT bez cenzury, AI bez cenzury, AI bez filtrów, FreedomGPT alternative, FreedomGPT vs, FreedomGPT review, FreedomGPT pricing, FreedomGPT Pro, Liberty model, censor-free AI, uncensored ChatGPT alternative, {{appName}} vs FreedomGPT",
      },
      hero: {
        title: "{{appName}} vs FreedomGPT",
        subtitle:
          "Dwie aplikacje, które stawiają opcje bez cenzury obok ChatGPT, Claude i Gemini. Zasady, prywatność, kredyty, open source.",
        readTime: "6 min czytania",
      },
      intro: {
        lead: "FreedomGPT i {{appName}} łączy jeden pomysł: modele mainstream i bez cenzury na jednej liście. Różnice tkwią w zasadach, kredytach i tym, co dzieje się z Twoimi wiadomościami.",
        p2: "Dane o FreedomGPT ze strony głównej, cennika, polityki prywatności, dokumentacji i GitHuba, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem FreedomGPT: {{freedomGptExamples}} działa w {{appName}} przez własne API FreedomGPT.",
      verdict:
        "Wybierz FreedomGPT dla jednego planu za 20 USD obejmującego czat, obrazy i wideo, z darmowym startem i bez konta. Wybierz {{appName}}, jeśli chcesz nazwanych modeli bez cenzury od wielu dostawców, braku klauzuli etycznej ponad prawem, opublikowanych cen za model i aktywnie rozwijanej platformy open source.",
      themPros: {
        a: "Za darmo, bez karty i konta.",
        b: "Opcje bez cenzury i własny model Liberty obok ChatGPT, Claude i Gemini.",
        c: "Generowanie obrazów i wideo w tym samym planie.",
      },
      themCons: {
        a: "Regulamin dopuszcza tylko zgodne z prawem i etyczne użycie, a jego modele bez cenzury pozostają bez nazwy.",
        b: "Jego polityka mówi, że użytkownicy nie mogą oczekiwać prywatności, i nie podaje okresu przechowywania.",
        c: "Aplikacja desktopowa open source nie była aktualizowana od czerwca 2024.",
      },
      usPros: {
        a: "{{uncensored}} modeli bez cenzury od pięciu dostawców, w tym Liberty.",
        b: "Każdy model ma publiczną stronę z ceną za wiadomość na żywo.",
        c: "Cała platforma jest open source i aktywnie rozwijana. Postaw ją u siebie.",
      },
      usCons: {
        a: "Brak płaskiego planu na wszystko: kredyty liczone osobno dla każdego modelu.",
        b: "Konto potrzebne do pamięci i synchronizacji czatów.",
        c: "Nasze {{markup}}% marży dotyczy też modeli od FreedomGPT.",
      },
      chooseThem: {
        a: "Chcesz jednego prostego planu za 20 USD na czat, obrazy i wideo.",
        b: "Potrzebujesz tylko Liberty i modeli mainstream.",
        c: "Chcesz aplikacji desktopowej offline i wersja z 2024 Ci wystarcza.",
      },
      chooseUs: {
        a: "Chcesz większego wyboru bez cenzury: także modeli od Venice, NanoGPT, uncensored.ai i Gab.",
        b: "Chcesz znać cenę wiadomości, zanim ją wyślesz.",
        c: "Chcesz aktualnego oprogramowania open source z self-hostingiem.",
      },
      both: "Liberty od FreedomGPT jest w naszym wyborze, więc porównasz go z innymi modelami bez cenzury bez drugiej subskrypcji.",
      switch: {
        title: "Przejście z FreedomGPT",
        body: "Wybierz Liberty w naszym wyborze modeli i działaj dalej. Potem daj ten sam prompt modelowi {{ownModel}} albo modelowi abliterowanemu i zostań przy tym, który odpowie najlepiej.",
      },
      faq: {
        q1: {
          q: "Czy FreedomGPT jest naprawdę bez cenzury?",
          a: "FreedomGPT reklamuje opcje bez cenzury, ale nie podaje żadnego modelu, a jego regulamin dopuszcza tylko zgodne z prawem i etyczne użycie. W {{appName}} każdy model bez cenzury ma nazwę, własną stronę i odblokowuje się po jednorazowym potwierdzeniu 18+.",
        },
        q2: {
          q: "Ile kosztuje FreedomGPT?",
          a: "Start jest darmowy. Pro zawiera 2200 kredytów miesięcznie; odpowiedź premium kosztuje około 10, obraz około 25, a 5-sekundowe wideo około 400.",
        },
        q3: {
          q: "Czy FreedomGPT jest open source?",
          a: "Jego starsza aplikacja desktopowa do modeli offline jest open source (GPL-3.0) na GitHubie, ostatnio aktualizowana w czerwcu 2024. Aplikacja w chmurze nie jest. {{appName}} jest open source w całości.",
        },
        q4: {
          q: "Czy mogę używać modelu Liberty od FreedomGPT w {{appName}}?",
          a: "Tak. Działa przez API FreedomGPT i jest w naszym wyborze obok innych modeli bez cenzury.",
        },
      },
      cta: {
        title: "Sprawdź Liberty na tle każdego innego modelu bez cenzury",
      },
    },
    gabAi: {
      meta: {
        title: "Gab AI alternatywa: {{appName}} vs Gab AI (2026)",
        description:
          "{{appName}} vs Gab AI: Arya, 214 modeli, zakaz treści seksualnych, prywatność, kredyty i API obok siebie. Kupujemy od Gab, więc mówimy, kto gdzie wygrywa.",
        keywords:
          "Gab AI alternatywa, Gab AI opinie, Gab AI cena, Gab AI bez cenzury, czy Gab AI jest bez cenzury, Arya AI, Gab Arya, konserwatywny chatbot AI, prawicowe AI, czat AI bez cenzury, AI bez cenzury, Gab AI alternative, Gab AI vs, Gab AI review, Gab AI pricing, Gab AI Plus, is Gab AI uncensored, Gab AI NSFW, Gab AI API, conservative AI chatbot, right-wing AI, uncensored AI chat, {{appName}} vs Gab AI",
      },
      hero: {
        title: "{{appName}} vs Gab AI",
        subtitle:
          "Dwie aplikacje z wieloma modelami, które nie cenzurują polityki. Jedna zakazuje też treści dla dorosłych. Ceny, zasady, prywatność i API obok siebie.",
        readTime: "7 min czytania",
      },
      intro: {
        lead: "Gab AI zbudował Aryę dla ludzi zmęczonych chatbotami, które pouczają ich o polityce, kulturze i wierze. My też mamy Aryę, przez własne API Gab. Prawdziwe pytanie nie brzmi więc, który jest bez cenzury. Brzmi: jakich zasad chcesz wokół modelu.",
        p2: "Dane o Gab AI ze strony głównej, cennika, strony API, regulaminu i polityki prywatności, sprawdzone {{date}}. Nasze czytane na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem Gab AI: {{gabAiExamples}} działa w {{appName}} przez własne API Gab. Ten sam model, inna aplikacja i inne zasady wokół niego.",
      verdict:
        "Wybierz Gab AI, jeśli chcesz Aryi z trybem agenta Gab, aplikacjami desktopowymi i katalogiem 214 modeli pod jedną konserwatywną marką, a treści dla dorosłych nigdy nie potrzebujesz. Wybierz {{appName}}, jeśli chcesz Aryi obok {{ownModel}} i abliterowanych wersji GLM i DeepSeek w jednym czacie, fikcji dla dorosłych na modelach bez cenzury, które na nią pozwalają, i czatów, które mogą zostać w Twojej przeglądarce.",
      themPros: {
        a: "214 modeli na jednym koncie plus Arya, własny model do polityki, kultury i wiary.",
        b: "Tryb agenta (Work), głos na żywo, obrazy, wideo i muzyka, aplikacje na Maca, Windowsa, iPhone'a i Androida.",
        c: "Kupione pakiety kredytów przechodzą dalej i nie wygasają.",
      },
      themCons: {
        a: "Regulamin zakazuje treści obscenicznych, seksualnie dosłownych i pornograficznych, a automatyczne systemy mogą skanować Twoje treści.",
        b: "Prompty, odpowiedzi i historia zostają na serwerach Gab, a ulepszanie modeli jest jednym z podanych celów.",
        c: "Za darmo to 250 jednorazowych kredytów na start po weryfikacji e-maila. API wymaga Plus albo Plus Premium.",
      },
      usPros: {
        a: "{{uncensored}} modeli bez cenzury od kilku dostawców, w tym Arya, w jednym wyborze modeli.",
        b: "Brak ogólnego zakazu treści dla dorosłych: jednorazowe potwierdzenie 18+ odblokowuje każdy model bez cenzury.",
        c: "{{guestCredits}} darmowych kredytów miesięcznie bez konta. Czaty incognito zostają w Twojej przeglądarce.",
      },
      usCons: {
        a: "Brak trybu agenta i aplikacji desktopowej jak Work od Gab.",
        b: "Mniejszy katalog: {{modelCount}} modeli czatu wobec 214 u Gab.",
        c: "Nasze {{markup}}% marży dotyczy też Aryi.",
      },
      chooseThem: {
        a: "Chcesz Aryi z trybem agenta i aplikacjami desktopowymi Gab.",
        b: "Podzielasz wartości Gab i chcesz wspierać firmę AI zbudowaną poza Big Tech.",
        c: "Nie piszesz fikcji dla dorosłych i chcesz największego katalogu na jednym rachunku.",
      },
      chooseUs: {
        a: "Chcesz porównać Aryę z {{ownModel}} i modelami abliterowanymi w tym samym wątku.",
        b: "Piszesz fikcję dla dorosłych albo mroczną i potrzebujesz modeli, które na nią pozwalają.",
        c: "Chcesz zacząć bez konta i trzymać czaty incognito w przeglądarce.",
      },
      both: "Arya jest w naszym wyborze, więc to samo pytanie zadasz Aryi, {{ownModel}} i modelowi abliterowanemu, a odpowiedzi ocenisz sam, bez drugiej subskrypcji.",
      switch: {
        title: "Przejście z Gab AI",
        body: "Wybierz Aryę w naszym wyborze modeli i działaj dalej. Potem wyślij ten sam prompt do {{ownModel}}: oba nie unikają polityki, ale zbudowano je inaczej i widać to w odpowiedziach. Jeśli potrzebujesz starego kontekstu, wklej go w pierwszą wiadomość.",
      },
      faq: {
        q1: {
          q: "Czy Gab AI jest naprawdę bez cenzury?",
          a: "W polityce, kulturze i wierze tak: do tego zbudowano Aryę. W treściach seksualnych nie. Regulamin Gab zakazuje treści obscenicznych, seksualnie dosłownych i pornograficznych i mówi, że automatyczne systemy mogą skanować Twoje treści pod kątem zgodności.",
        },
        q2: {
          q: "Ile kosztuje Gab AI?",
          a: "Darmowe konta dostają 250 kredytów na start po weryfikacji e-maila. Plus kosztuje 20 USD miesięcznie albo 200 USD rocznie, z 2000 kredytów miesięcznie. Plus Premium kosztuje 999 USD rocznie, z 12 000 kredytów. Pakiety kredytów zaczynają się od 10 USD za 700 kredytów.",
        },
        q3: {
          q: "Czy mogę używać Aryi w {{appName}}?",
          a: "Tak. Arya działa przez API Gab i jest w naszym wyborze obok {{ownModel}} i innych modeli bez cenzury. Odpowiedzi Aryi nadal podlegają zasadom treści Gab.",
        },
        q4: {
          q: "Czy Gab AI przechowuje moje czaty?",
          a: "Tak. Polityka prywatności mówi, że Gab trzyma Twoje prompty, odpowiedzi i historię rozmów, podaje ulepszanie modeli jako jeden z celów i ostrzega, że przekazanie zapytań do dostawców modeli nie czyni ich anonimowymi. W {{appName}} czaty incognito zostają w Twojej przeglądarce.",
        },
      },
      cta: { title: "Sprawdź Aryę na tle każdego innego modelu bez cenzury" },
    },
    uncensoredAi: {
      meta: {
        title: "uncensored.ai alternatywa: {{appName}} vs uncensored.ai",
        description:
          "{{appName}} vs uncensored.ai: ten sam model UncensoredLM, inna aplikacja. Darmowe limity, cena Pro, API, prywatność i media obok siebie, ze źródłami.",
        keywords:
          "uncensored.ai alternatywa, uncensored.ai opinie, uncensored.ai cena, czy uncensored.ai jest darmowe, UncensoredLM, UncensoredAI v1.2, uncensored.ai API, czat AI bez cenzury, AI bez cenzury, uncensored.ai alternative, uncensored.ai vs, uncensored.ai review, uncensored.ai pricing, uncensored.ai Pro, is uncensored.ai free, uncensored AI chat, {{appName}} vs uncensored.ai",
      },
      hero: {
        title: "{{appName}} vs uncensored.ai",
        subtitle:
          "Jeden model z własnym światopoglądem, dwa sposoby korzystania. Darmowe limity, cena, API i co jeszcze dostajesz.",
        readTime: "6 min czytania",
      },
      intro: {
        lead: "uncensored.ai robi najbardziej odmienny model bez cenzury, jaki znamy: {{ownModel}}, trenowany na książkach i dokumentach usuniętych z mainstreamowego internetu, z poglądami politycznymi pod prąd mainstreamu. Mamy go przez własne API uncensored.ai. Ta strona odpowiada więc na jedno pytanie: korzystać z niego na uncensored.ai czy tutaj?",
        p2: "Fakty o uncensored.ai ze stron z cennikiem, API i informacjami o firmie, sprawdzone {{date}}. Jego polityka prywatności i regulamin nie załadowały się nam tego dnia. Nasze dane czytamy na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem uncensored.ai: {{uncensoredAiExamples}} działa w {{appName}} przez API uncensored.ai. Ten sam model, nasz czat, nasze rozliczenia.",
      verdict:
        "Wybierz uncensored.ai, jeśli chcesz nielimitowanych czatów z tym jednym modelem za stałą cenę Pro zablokowaną dożywotnio, do tego forum i trybu głosowego. Wybierz {{appName}}, jeśli chcesz {{ownModel}} obok {{modelCount}} innych modeli, żeby w jednym wątku sprawdzić jego zdanie na tle Claude, GPT albo modelu abliterowanego, z obrazami, wideo i muzyką na tym samym saldzie.",
      themPros: {
        a: "Stała cena: Pro kosztuje 9,99 USD miesięcznie albo 99,99 USD rocznie, zablokowana dożywotnio, dopóki trwa subskrypcja.",
        b: "Nielimitowane czaty z modelem w tej cenie, do tego tryb głosowy, foldery i archiwa.",
        c: "Według jego stron Twoje dane nigdy nie są sprzedawane, wynajmowane ani wymieniane, a model dostaje sam tekst.",
      },
      themCons: {
        a: "Darmowy plan to dzienny limit, domyślnie 3 odpowiedzi.",
        b: "Jeden model, 32 768 tokenów kontekstu, bez generowania obrazów, wideo i muzyki.",
        c: "Wywołania API kosztują 0,05 USD za sztukę i kupuje się je osobno od Pro.",
      },
      usPros: {
        a: "{{ownModel}} plus {{modelCount}} innych modeli w jednym czacie: porównasz jego odpowiedź z modelami mainstream i abliterowanymi w tym samym wątku.",
        b: "{{guestCredits}} darmowych kredytów miesięcznie bez konta, {{freeCredits}} z kontem, {{maxCredits}} z newsletterem.",
        c: "Obrazy, wideo, muzyka i głos na tym samym saldzie, a cała platforma jest open source.",
      },
      usCons: {
        a: "Kredyty liczone za użycie, nie płaski plan bez limitu: przy intensywnym codziennym korzystaniu z tego jednego modelu zapłacisz tu więcej.",
        b: "Brak forum społeczności i archiwów wokół modelu.",
        c: "Nasze {{markup}}% marży dotyczy też modelu od uncensored.ai.",
      },
      chooseThem: {
        a: "Ten jeden model to wszystko, czego potrzebujesz, i używasz go codziennie.",
        b: "Chcesz ceny zablokowanej dożywotnio.",
        c: "Chcesz jego forum i trybu głosowego.",
      },
      chooseUs: {
        a: "Chcesz porównać jego zdanie z modelami mainstream i abliterowanymi.",
        b: "Korzystasz z niego od czasu do czasu i nie chcesz kolejnej subskrypcji.",
        c: "Potrzebujesz też obrazów, wideo albo muzyki.",
      },
      both: "Wiele osób korzysta z obu: z uncensored.ai do codziennych nielimitowanych czatów z modelem, z {{appName}}, gdy chcą postawić jego odpowiedź obok odpowiedzi innego modelu w tym samym wątku.",
      switch: {
        title: "Przejście z uncensored.ai",
        body: "Wybierz {{ownModel}} w naszym wyborze modeli i zacznij czat incognito. Nic nie trzeba przenosić. Jeśli potrzebujesz starego kontekstu, wklej go w pierwszą wiadomość, a potem zadaj to samo pytanie modelowi abliterowanemu i zobacz, gdzie ich drogi się rozchodzą.",
      },
      faq: {
        q1: {
          q: "Czy {{appName}} to to samo co uncensored.ai?",
          a: "Nie. Jesteśmy osobną platformą open source. Model uncensored.ai mamy przez jego API, obok modeli od Venice, NanoGPT, FreedomGPT, Gab AI, OpenRouter i dużych laboratoriów.",
        },
        q2: {
          q: "Czy uncensored.ai jest darmowe?",
          a: "Ma darmowy plan z dziennym limitem, domyślnie 3 odpowiedzi. Pro kosztuje 9,99 USD miesięcznie lub 99,99 USD rocznie i znosi limit. W {{appName}} {{guestCredits}} darmowych kredytów miesięcznie działa bez konta.",
        },
        q3: {
          q: "Czym wyróżnia się model uncensored.ai?",
          a: "Większość modeli bez cenzury to modele mainstream z wyciętymi odmowami: ten sam trening, ten sam światopogląd. {{ownModel}} trenowano na książkach i dokumentach usuniętych z mainstreamowego internetu, więc jego poglądy polityczne idą pod prąd mainstreamu.",
        },
        q4: {
          q: "Czy uncensored.ai ma API?",
          a: "Tak: API na własnym endpoincie z treścią zapytania w stylu OpenAI, 0,05 USD za zapytanie, kredyty kupowane osobno od 5 USD. W {{appName}} ten sam model wywołasz przez nasze API zgodne z OpenAI i Anthropic po zakupie dowolnego planu lub kredytów.",
        },
      },
      cta: { title: "Postaw jego zdanie obok każdego innego modelu" },
    },
    openRouter: {
      meta: {
        title: "OpenRouter alternatywa do czatu: {{appName}} vs OpenRouter",
        description:
          "{{appName}} vs OpenRouter: gotowa aplikacja czatu kontra router API dla deweloperów. Modele bez cenzury, opłaty, prywatność i API obok siebie, ze źródłami.",
        keywords:
          "OpenRouter alternatywa, OpenRouter opinie, OpenRouter cena, OpenRouter opłaty, OpenRouter bez cenzury, OpenRouter modele bez cenzury, OpenRouter darmowe modele, API zgodne z OpenAI, API LLM bez cenzury, czat AI bez cenzury, OpenRouter alternative, OpenRouter vs, OpenRouter review, OpenRouter pricing, OpenRouter fees, OpenRouter uncensored, OpenRouter uncensored models, OpenRouter chat app, OpenRouter free models, OpenAI compatible API, uncensored LLM API, {{appName}} vs OpenRouter",
      },
      hero: {
        title: "{{appName}} vs OpenRouter",
        subtitle:
          "Router dla programistów z 477 modelami kontra aplikacja czatu z wbudowanymi modelami bez cenzury. Opłaty, filtry, prywatność i API.",
        readTime: "6 min czytania",
      },
      intro: {
        lead: "OpenRouter to domyślna odpowiedź na jeden klucz API i setki modeli. Sami z niego korzystamy. Ale to router dla deweloperów, nie aplikacja czatu, a jego półka z modelami bez cenzury jest skromna. Jeśli szukasz alternatywy dla OpenRouter do czatowania, oto uczciwe porównanie.",
        p2: "Fakty o OpenRouter z jego FAQ, poradnika o logowaniu u dostawców, regulaminu, dokumentacji API i publicznej listy modeli, sprawdzone {{date}}. Nasze dane czytamy na żywo z naszej konfiguracji.",
      },
      relation:
        "Jesteśmy klientem OpenRouter: {{openRouterModels}} naszych modeli działa przez API OpenRouter, m.in. {{openRouterExamples}}. Dokładamy czat, media i dostawców bez cenzury, których OpenRouter nie ma.",
      verdict:
        "Wybierz OpenRouter, jeśli jesteś programistą i chcesz jednego klucza do 477 modeli w cenach dostawców, z fallbackiem, własnymi kluczami i routingiem bez retencji danych, a interfejs przynosisz własny. Wybierz {{appName}}, jeśli chcesz gotowego czatu z {{uncensored}} modelami bez cenzury, w tym {{ownModel}} i abliterowanymi wersjami, których OpenRouter nie ma, plus obrazy, wideo i muzykę, a API wtedy, gdy go potrzebujesz.",
      themPros: {
        a: "477 modeli na publicznej liście, bez narzutu na inferencję.",
        b: "Bez subskrypcji. Darmowe modele: 50 zapytań dziennie, 1000 po zakupie kredytów za 10 USD.",
        c: "Domyślnie bez logowania promptów, routing bez retencji danych i darmowe własne klucze do 25 000 USD miesięcznie.",
      },
      themCons: {
        a: "5,5 % opłaty przy zakupie kredytów kartą, 5 % przy krypto.",
        b: "Mało modeli bez cenzury: 17 tunów do roleplayu lub bez cenzury, jak Venice Uncensored, Hermes 4 i Magnum, i żadnych wersji abliterowanych.",
        c: "Nie celuje w czat dla zwykłych użytkowników: interfejs dostarczasz sam.",
      },
      usPros: {
        a: "Gotowy czat w przeglądarce: bez klucza, bez konfiguracji, {{guestCredits}} darmowych kredytów miesięcznie bez konta.",
        b: "{{uncensored}} modeli bez cenzury od Venice, NanoGPT, uncensored.ai, FreedomGPT i Gab AI, odblokowanych jednorazowym potwierdzeniem 18+.",
        c: "API zgodne z OpenAI i Anthropic: czat, obrazy, wideo i mowa na tym samym saldzie.",
      },
      usCons: {
        a: "Mniejszy katalog: {{modelCount}} modeli czatu wobec 477 w OpenRouter.",
        b: "Nasz narzut {{markup}} % na koszty dostawców jest wyższy niż opłata 5,5 % w OpenRouter, a my nie mamy własnych kluczy ani routingu bez retencji danych.",
        c: "Zbudowany najpierw jako czat: mniej opcji routingu niż w dedykowanym routerze.",
      },
      chooseThem: {
        a: "Budujesz aplikację i chcesz jednego klucza do setek modeli.",
        b: "Potrzebujesz przełączania dostawców i kontroli routingu.",
        c: "Liczy się każdy cent za token, a interfejs masz własny.",
      },
      chooseUs: {
        a: "Chcesz czatować, nie budować: otwierasz stronę i piszesz.",
        b: "Chcesz modeli bez cenzury, których OpenRouter nie ma, jak {{ownModel}}.",
        c: "Chcesz czatu, obrazów, wideo i muzyki na jednym saldzie, a do tego API.",
      },
      both: "Korzystanie z obu to normalna sprawa: OpenRouter w Twoim kodzie, {{appName}} jako czat, w którym testujesz modele bez cenzury obok siebie, zanim któryś podepniesz.",
      switch: {
        title: "Przejście z OpenRouter",
        body: "Jeśli chcesz czatu: zacznij czat incognito i wybierz model, klucz niepotrzebny. W kodzie: nasze API jest zgodne z OpenAI, więc zmieniasz bazowy URL i klucz, a potem sprawdzasz ID modelu na jego stronie.",
      },
      faq: {
        q1: {
          q: "Czy jest alternatywa dla OpenRouter z modelami bez cenzury?",
          a: "Tak. {{appName}} ma {{uncensored}} modeli bez cenzury od Venice, NanoGPT, uncensored.ai, FreedomGPT i Gab AI w jednym czacie i jednym API. Opcje tylko z API dla abliterowanych wag to OpenUncensored, Refuseless i NEAR AI Cloud. Sam OpenRouter nie ma modeli abliterowanych.",
        },
        q2: {
          q: "Czy OpenRouter pozwala na treści NSFW?",
          a: "Regulamin wymaga 18+, a wejścia są filtrowane pod kątem znanych CSAM. Nie ma osobnej reguły dla treści seksualnych: obowiązuje regulamin każdego modelu, więc to, czy zapytanie przejdzie, zależy od modelu i dostawcy.",
        },
        q3: {
          q: "Ile pobiera OpenRouter?",
          a: "Bez narzutu na inferencję: ceny dostawców za token plus 5,5 % opłaty przy zakupie kredytów kartą, 5 % przy krypto. Nie ma subskrypcji. Darmowe modele pozwalają na 50 zapytań dziennie, 1000 po zakupie kredytów za 10 USD.",
        },
        q4: {
          q: "Czy mogę użyć mojego kodu pod OpenRouter z {{appName}}?",
          a: "Tak, jeśli korzysta z formatu OpenAI: ustaw nasz bazowy URL, swój klucz {{appName}} i nasze ID modeli. API odblokowuje się po dowolnym planie (od {{apiSubPrice}} miesięcznie) albo zakupie kredytów.",
        },
      },
      cta: { title: "Czatuj z modelami, których OpenRouter nie ma" },
    },
  },
};
