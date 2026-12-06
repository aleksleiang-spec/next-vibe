import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Startseite" },
  meta: {
    defaultTitle: "Unzensierter KI-Chat | unbottled.ai",
    category: "KI-Chat-Plattform",
    description:
      "Unzensierter KI-Chat mit {{modelCount}} Mainstream-, offenen und abliterierten Modellen auf unbottled.ai. Filter pro Chat frei wählbar, Gratis-Credits zum Start.",
    imageAlt: "unbottled.ai: Unzensierte KI-Chat-Plattform",
    keywords:
      "unzensierte KI, KI-Chat, GPT-4, Claude, Gemini, KI-Modelle, keine Filter, ehrliche KI, KI-Gespräche",
  },
  structuredData: {
    app: {
      description:
        "KI-Chat mit {{modelCount}} Modellen von {{providerCount}} Laboren: Mainstream, offen und unzensiert. Du wählst die Filterstufe pro Chat. Bezahlt wird pro Nutzung mit Credits. Open Source und selbst hostbar.",
      freeOffer:
        "{{guest}} Gratis-Credits im Monat ohne Konto, {{signedIn}} mit kostenlosem Konto, {{max}} mit kostenlosem Konto und Newsletter. Keine Karte nötig.",
      yearlyName: "{{plan}} mit Jahreszahlung",
      yearlyDescription:
        "{{subCredits}} Credits pro Monat, jährliche Abrechnung",
      features: {
        models:
          "Mainstream-, abliterierte und unzensierte KI-Modelle in einem Konto",
        filter:
          "Filterstufe wählt der Nutzer pro Chat; unzensierte Modelle nach einmaliger 18+-Bestätigung",
        media:
          "Bild-, Video-, Musik-, Sprach- und Transkriptionsmodelle auf denselben Credits",
        api: "OpenAI- und Anthropic-kompatible API",
        openSource:
          "Open Source (MIT für die App, GPL-3.0 für den Framework-Kern) und selbst hostbar",
        privacy:
          "Daten auf eigenen Servern in Deutschland; Inkognito-Chats bleiben im Browser",
      },
    },
    pricing: {
      name: "{{appName}} Tarife und Credits",
      description:
        "Gratis-Credits jeden Monat, {{planCount}} Monatstarife und Credit-Pakete zum Aufstocken. Ein Guthaben für {{modelCount}} Chat-Modelle plus Bild-, Video-, Musik- und Stimmmodelle.",
    },
    organization: {
      types: {
        organization: "Organisation",
        contactPoint: "Kontaktpunkt",
      },
      contactPoint: {
        contactType: "Kundendienst",
      },
    },
  },
  constants: {
    languages: {
      it: "Italienisch",
      es: "Spanisch",
      sk: "Slowakisch",
      hi: "Hindi",
      pt: "Portugiesisch",
      id: "Indonesisch",
      en: "Englisch",
      de: "Deutsch",
      pl: "Polnisch",
      fr: "Französisch",
    },
  },
};
