import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Strona główna" },
  meta: {
    defaultTitle: "Czat AI bez cenzury | unbottled.ai",
    category: "Platforma czatu AI",
    description:
      "Czat AI bez cenzury z {{modelCount}} modelami mainstreamowymi, otwartymi i abliterowanymi na unbottled.ai. Poziom filtru wybierasz sam. Darmowe kredyty na start.",
    imageAlt: "unbottled.ai: Niecenzurowana platforma czatu AI",
    keywords:
      "niecenzurowana AI, czat AI, GPT-4, Claude, Gemini, modele AI, bez filtrów, szczera AI, rozmowy AI",
  },
  structuredData: {
    app: {
      description:
        "Czat AI z {{modelCount}} modelami od {{providerCount}} laboratoriów: mainstreamowymi, otwartymi i bez cenzury. Ty wybierasz poziom filtrów w każdym czacie. Płacisz za użycie, kredytami. Open source, możesz hostować sam.",
      freeOffer:
        "{{guest}} darmowych kredytów miesięcznie bez konta, {{signedIn}} z darmowym kontem, {{max}} z darmowym kontem i newsletterem. Karta niepotrzebna.",
      yearlyName: "{{plan}} (płatność roczna)",
      yearlyDescription: "{{subCredits}} kredytów miesięcznie, płatność roczna",
      features: {
        models:
          "Modele AI mainstreamowe, abliterowane i bez cenzury na jednym koncie",
        filter:
          "Poziom filtra wybiera użytkownik w każdym czacie; modele bez cenzury po jednorazowym potwierdzeniu 18+",
        media:
          "Modele obrazu, wideo, muzyki, mowy i transkrypcji na tych samych kredytach",
        api: "API zgodne z OpenAI i Anthropic",
        openSource:
          "Open source (MIT dla aplikacji, GPL-3.0 dla rdzenia frameworka) z możliwością własnego hostingu",
        privacy:
          "Dane na naszych własnych serwerach w Niemczech; czaty incognito zostają w przeglądarce",
      },
    },
    pricing: {
      name: "{{appName}}: plany i kredyty",
      description:
        "Darmowe kredyty co miesiąc, plany miesięczne ({{planCount}}) i pakiety kredytów do doładowania. Jedno saldo na {{modelCount}} modeli czatu plus modele obrazu, wideo, muzyki i głosu.",
    },
    organization: {
      types: {
        organization: "Organizacja",
        contactPoint: "Punkt kontaktowy",
      },
      contactPoint: {
        contactType: "Obsługa klienta",
      },
    },
  },
  constants: {
    languages: {
      it: "Włoski",
      es: "Hiszpański",
      sk: "Słowacki",
      hi: "Hindi",
      pt: "Portugalski",
      id: "Indonezyjski",
      en: "Angielski",
      de: "Niemiecki",
      pl: "Polski",
      fr: "Francuski",
    },
  },
};
