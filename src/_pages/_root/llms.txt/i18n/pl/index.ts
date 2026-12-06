import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "W katalogu {{appName}} jest {{modelCountClaim}} modeli do czatu od {{providerCount}} zespołów: popularne, otwarte i bez cenzury. Poziom filtrowania ustawiasz osobno w każdej rozmowie. Za użycie płacisz kredytami. Kod jest otwarty, więc możesz uruchomić platformę na własnym serwerze.",
  intro:
    "Modele czatu, obrazu, wideo, muzyki, głosu i transkrypcji na jednym saldzie kredytów. Działają w przeglądarce, w wierszu poleceń, jako serwer MCP i przez API zgodne z OpenAI i Anthropic. Zbudowane na next-vibe, otwartym frameworku TypeScript: jedna definicja endpointu staje się interfejsem webowym, komendą CLI, narzędziem AI i narzędziem MCP.",
  facts: {
    heading: "Szczegóły",
    models:
      "Modele: {{modelCount}} modeli czatu ({{currentCount}} aktualnych: {{mainstream}} mainstreamowych, {{open}} otwartych, {{uncensored}} bez cenzury; plus {{legacyCount}} starszych) od {{providerCount}} laboratoriów, plus {{mediaCount}} modeli do obrazu, wideo, muzyki, mowy i transkrypcji.",
    free: "Darmowe kredyty co miesiąc: {{guest}} bez konta, {{signedIn}} z darmowym kontem, {{max}} z darmowym kontem i potwierdzoną subskrypcją newslettera. Karta niepotrzebna.",
    paid: "Płatne plany: {{plans}}. Każdy plan także rocznie w cenie {{yearMonths}} miesięcy (Starter: {{subYearPrice}} za rok). Subskrybenci mogą dokupić jednorazowy pakiet za {{packPrice}} z {{packCredits}} kredytami. Kredyty z pakietu nigdy nie wygasają.",
    planItem: "{{name}} {{price}} miesięcznie za {{credits}} kredytów",
    credit:
      "1 kredyt = {{creditValue}}. Każda strona modelu podaje cenę za wiadomość.",
    api: "API: OpenAI Chat Completions, OpenAI Responses i Anthropic Messages pod jednym adresem bazowym ({{apiBaseUrl}}). Ten sam klucz wywołuje {{mediaCount}} modeli multimedialnych przez endpointy w formacie OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (wideo i muzyka działają jako zadania asynchroniczne). Embeddingi tekstu do wyszukiwania i RAG: /v1/embeddings. Wymaga płatnego konta: dowolnego planu, od {{subPrice}} miesięcznie. Darmowe konta dostają HTTP 402. Brak sztywnego limitu zapytań: rozliczenie za każde wywołanie z kredytów, z wysoką ochroną przed nadużyciami.",
    uncensored:
      "Poziom bez cenzury: dwa rodzaje modeli. Modele abliterowane to modele mainstreamowe z odmowami wyciętymi z wag, więc odpowiadają zamiast się wykręcać. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne. Poziom bez cenzury wymaga jednorazowego potwierdzenia 18+.",
    consent:
      "Potwierdzenie 18+ i filtry: przy pierwszym modelu bez cenzury {{appName}} pyta raz, czy użytkownik ma ukończone 18 lat i akceptuje, że te modele mogą pisać treści obraźliwe lub nieprawdziwe. Odpowiedź trafia na konto (u gościa do sesji, dopóki nie założy konta) i obowiązuje w czacie, przy generowaniu obrazów i w API. Popularne i otwarte modele nie wymagają potwierdzenia. {{appName}} nie nakłada na modele bez cenzury własnej warstwy odmów ani filtra treści.",
    uncensoredLineup:
      "Modele bez cenzury dostępne teraz ({{count}}, od najtańszego): {{models}}.",
    lineupItem: "{{name}} ({{credits}} kredytów za wiadomość)",
    selfHost:
      "Własny hosting: sklonuj repozytorium, zainstaluj przez Bun i uruchom. Konfiguracja odbywa się w przeglądarce. Poradnik: {{url}}",
    openSource:
      "Open source: kod aplikacji na licencji MIT, rdzeń frameworka next-vibe na GPL-3.0. Kod źródłowy: {{repoUrl}}",
    referral:
      "Program poleceń: {{direct}}% stałej prowizji od płatności poleconych osób, plus pula {{upline}}% dzielona na {{levels}} poziomów wyżej. Wypłata w kredytach albo w BTC/USDC, minimalna wypłata {{minPayout}}.",
    languages:
      "Serwis jest dostępny w języku angielskim ({{en}}), niemieckim ({{de}}), polskim ({{pl}}), francuskim ({{fr}}), włoskim ({{it}}), hiszpańskim ({{es}}), słowackim ({{sk}}), hindi ({{hi}}), portugalskim ({{pt}}) i indonezyjskim ({{id}}).",
    founded:
      "Rok założenia: {{foundedYear}}. Zbudowane na otwartym frameworku next-vibe.",
  },
  languages: {
    heading: "Języki i strony lokalne",
    uncensoredHub: "AI bez cenzury",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Angielski",
      de: "Niemiecki",
      pl: "Polski",
      fr: "Francuski",
      it: "Włoski",
      es: "Hiszpański",
      sk: "Słowacki",
      hi: "Hindi",
      pt: "Portugalski",
      id: "Indonezyjski",
    },
  },
  pages: {
    heading: "Główne strony",
    home: "Strona główna",
    homeDesc:
      "czat AI bez cenzury: modele mainstreamowe, otwarte i bez cenzury w jednym saldzie kredytów",
    models: "Modele",
    modelsDesc:
      "każdy model z ceną za wiadomość, oknem kontekstu, poziomem treści i porównaniami",
    modelsCompare: "Porównania modeli",
    modelsCompareDesc:
      "zestawienie cen, okna kontekstu i poziomu treści dla dowolnych dwóch modeli czatu",
    modelsChangelog: "Changelog modeli",
    modelsChangelogDesc:
      "datowany wykaz nowych, wycofanych i zmienionych cenowo modeli AI",
    pricing: "Cennik",
    pricingDesc:
      "darmowe kredyty, plany ({{planCount}}) i pakiet kredytów do doładowania",
    api: "Dokumentacja API",
    apiDesc:
      "adres bazowy, uwierzytelnianie, endpointy czatu i multimediów, przykłady kodu",
    blog: "Blog",
    blogDesc: "poradniki, porównania modeli i notatki z budowy",
    partners: "Partnerzy",
    partnersDesc: "program dla twórców, newsletterów i katalogów",
    earn: "Program poleceń",
    earnDesc: "jak działa prowizja i wypłaty",
    selfHost: "Własny hosting",
    selfHostDesc: "własna instancja na własnym sprzęcie",
    framework: "Framework next-vibe",
    frameworkDesc: "otwarty stack, na którym działa {{appName}}",
    refusalIndex: "Indeks odmów",
    refusalIndexDesc:
      "co tydzień te same pytania do każdego modelu: kto odpowiada, kto się wykręca, kto odmawia",
    skills: "Skille",
    skillsDesc:
      "gotowi specjaliści i postacie, każdy z własnym promptem, modelem i narzędziami",
    help: "Pomoc",
    helpDesc: "FAQ i kontakt",
  },
  answers: {
    heading: "Szybkie odpowiedzi",
    intro:
      "Krótkie odpowiedzi na pytania, które ludzie zadają o AI bez cenzury. Każda prowadzi do pełnej odpowiedzi z tabelami i źródłami.",
    more: "Pełna odpowiedź",
  },
  compare: {
    heading: "Porównania",
  },
  blog: {
    heading: "Wpisy na blogu",
  },
  optional: {
    heading: "Opcjonalnie",
    full: "Pełna wersja",
    fullDesc: "ten plik plus pełna lista modeli",
    sitemap: "Mapa strony",
    sitemapDesc: "każda publiczna strona w każdym języku",
    about: "O nas",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    imprint: "Nota prawna",
  },
  full: {
    chatHeading: "Modele czatu",
    chatIntro:
      "Aktualne modele czatu. Cena za wiadomość dotyczy zwykłej tury czatu ({{inputTokens}} tokenów wejścia, {{outputTokens}} tokenów wyjścia) u najtańszego dostawcy.",
    chatLine:
      "{{lab}}, {{tier}}, kontekst {{context}} tokenów, około {{credits}} kredytów za wiadomość",
    legacyHeading: "Starsze modele czatu, nadal dostępne",
    legacySuccessor: "następca: {{successor}}",
    mediaHeading: "Modele mediów",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "generowanie obrazów",
      video: "generowanie wideo",
      audio: "generowanie muzyki",
      tts: "zamiana tekstu na mowę",
      stt: "zamiana mowy na tekst",
    },
  },
};
