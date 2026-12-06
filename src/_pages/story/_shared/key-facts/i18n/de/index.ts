import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} in {{count}} Fakten",
  intro:
    "Die Kurzfassung. Jede Zahl kommt live aus unserem Modellkatalog und unserer Preisliste.",
  facts: {
    what: "{{appName}} ist eine Plattform für unzensierten KI-Chat: {{modelCount}} Chat-Modelle von {{labCount}} Laboren in einem Konto ({{currentCount}} aktuell: {{mainstream}} Mainstream, {{open}} offen, {{uncensored}} unzensiert), dazu {{mediaCount}} Modelle für Bild, Video, Musik und Stimme auf denselben Credits.",
    filter:
      "Du bestimmst den Filter: Modell pro Chat wählen, sogar pro Nachricht. Unzensierte Modelle werden nach einer einmaligen 18+-Bestätigung freigeschaltet, ohne eigene Verweigerungsschicht von uns obendrauf. Mainstream-Modelle behalten die Filter ihres Herstellers.",
    kinds:
      "Zwei Arten von unzensiert. {{refusalsRemoved}} Modelle sind Mainstream- oder offene Modelle ohne Verweigerungen (abliteriert oder feinjustiert): gleiches Training, sie antworten einfach. UncensoredLM ist mit Büchern und Dokumenten trainiert, die aus dem Mainstream-Internet verbannt wurden, und vertritt deshalb politische Gegenpositionen.",
    kindsRefusalsOnly:
      "Unzensiert heißt hier: Mainstream- oder offene Modelle ohne Verweigerungen (abliteriert oder feinjustiert). Gleiches Training, sie antworten einfach.",
    free: "Jeden Monat gratis, ohne Karte: {{guestCredits}} Credits ohne Konto, {{freeCredits}} mit kostenlosem Konto, {{maxCredits}} mit kostenlosem Konto und bestätigtem Newsletter-Abo.",
    plans:
      "Tarife: {{planList}} im Monat, ab {{subCredits}} Credits. 1 Credit = {{creditValue}}, und jede Modellseite zeigt den Preis pro Nachricht.",
    packs:
      "Credit-Pakete ({{packPrice}} für {{packCredits}} Credits) stocken ein aktives Abo auf und verfallen nie.",
    api: "API: OpenAI- und Anthropic-kompatible Endpunkte für Chat, Bilder, Video, Sprache und Musik unter {{apiBaseUrl}}. Jeder Tarif schaltet sie frei, ab {{apiSubPrice}} im Monat. Gratis-Credits nicht.",
    payment: "Bezahlung: {{payment}}.",
    privacy:
      "Datenschutz: Konten, Chats und Dateien liegen auf unseren eigenen Servern in Deutschland. Inkognito-Chats bleiben in deinem Browser. Keine Tracker von Dritten, keine Werbepixel.",
    openSource:
      "Gegründet {{foundedYear}}. Open Source: MIT für die App, GPL-3.0 für den Kern des next-vibe-Frameworks. Selbst hosten mit git clone, bun install und vibe dev. Die Einrichtung läuft im Browser.",
  },
  payment: {
    stripe: "Karte über Stripe",
    whop: "Karte über Whop",
    nowpayments: "Krypto über NOWPayments",
    nowpaymentsCards: "Krypto und Karte über NOWPayments",
  },
};
