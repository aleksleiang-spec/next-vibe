import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} w {{count}} faktach",
  intro:
    "Wersja skrócona. Każda liczba pochodzi na żywo z naszego katalogu modeli i cennika.",
  facts: {
    what: "{{appName}} to platforma czatu z AI bez cenzury: {{modelCount}} modeli czatu od {{labCount}} laboratoriów na jednym koncie ({{currentCount}} aktualnych: {{mainstream}} mainstreamowych, {{open}} otwartych, {{uncensored}} bez cenzury), plus {{mediaCount}} modeli do obrazu, wideo, muzyki i głosu na tych samych kredytach.",
    filter:
      "Ty wybierasz poziom filtra: model na czat, a nawet na wiadomość. Modele bez cenzury odblokowuje jednorazowe potwierdzenie 18+, bez naszej warstwy odmów na wierzchu. Modele mainstreamowe zachowują filtry swojego producenta.",
    kinds:
      "Dwa rodzaje braku cenzury. {{refusalsRemoved}} modeli to modele mainstreamowe lub otwarte z usuniętymi odmowami (abliterowane lub dostrojone): ten sam trening, po prostu odpowiadają. UncensoredLM jest trenowany na książkach i dokumentach zakazanych w mainstreamowym internecie, dlatego ma przeciwne poglądy polityczne.",
    kindsRefusalsOnly:
      "Bez cenzury oznacza tu modele mainstreamowe lub otwarte z usuniętymi odmowami (abliterowane lub dostrojone): ten sam trening, po prostu odpowiadają.",
    free: "Co miesiąc za darmo, bez karty: {{guestCredits}} kredytów bez konta, {{freeCredits}} z darmowym kontem, {{maxCredits}} z darmowym kontem i potwierdzonym newsletterem.",
    plans:
      "Plany: {{planList}} miesięcznie, od {{subCredits}} kredytów. 1 kredyt = {{creditValue}}, a każda strona modelu pokazuje cenę za wiadomość.",
    packs:
      "Pakiety kredytów ({{packPrice}} za {{packCredits}} kredytów) doładowują aktywną subskrypcję i nigdy nie wygasają.",
    api: "API: endpointy zgodne z OpenAI i Anthropic dla czatu, obrazów, wideo, mowy i muzyki pod adresem {{apiBaseUrl}}. Odblokowuje je każdy plan, od {{apiSubPrice}} miesięcznie. Darmowe kredyty nie.",
    payment: "Płatność: {{payment}}.",
    privacy:
      "Prywatność: konta, czaty i pliki są na naszych własnych serwerach w Niemczech. Czaty incognito zostają w Twojej przeglądarce. Żadnych trackerów firm trzecich, żadnych pikseli reklamowych.",
    openSource:
      "Założone w {{foundedYear}}. Open source: MIT dla aplikacji, GPL-3.0 dla rdzenia frameworka next-vibe. Własny hosting przez git clone, bun install i vibe dev. Konfiguracja odbywa się w przeglądarce.",
  },
  payment: {
    stripe: "kartą przez Stripe",
    whop: "kartą przez Whop",
    nowpayments: "kryptowalutami przez NOWPayments",
    nowpaymentsCards: "kryptowalutami i kartą przez NOWPayments",
  },
};
