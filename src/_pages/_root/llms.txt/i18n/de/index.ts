import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "Bei {{appName}} stehen {{modelCountClaim}} Chat-Modelle von {{providerCount}} Entwicklerteams zur Wahl: Mainstream, offen oder unzensiert. Die Filterstufe legst du für jeden Chat fest. Du zahlst mit Credits nach Verbrauch. Der Quellcode ist offen, und du kannst die Plattform selbst betreiben.",
  intro:
    "Chat-, Bild-, Video-, Musik-, Stimm- und Transkriptionsmodelle auf einem Credit-Guthaben. Nutzbar im Browser, über die Kommandozeile, als MCP-Server oder über eine OpenAI- und Anthropic-kompatible API. Gebaut auf next-vibe, einem Open-Source-TypeScript-Framework: Eine Endpoint-Definition wird zur Web-Oberfläche, zum CLI-Befehl, zum KI-Tool und zum MCP-Tool.",
  facts: {
    heading: "Details",
    models:
      "Modelle: {{modelCount}} Chat-Modelle ({{currentCount}} aktuell: {{mainstream}} Mainstream, {{open}} offen, {{uncensored}} unzensiert; dazu {{legacyCount}} ältere) von {{providerCount}} Laboren, dazu {{mediaCount}} Modelle für Bild, Video, Musik, Sprachausgabe und Transkription.",
    free: "Gratis-Credits jeden Monat: {{guest}} ohne Konto, {{signedIn}} mit kostenlosem Konto, {{max}} mit kostenlosem Konto und bestätigtem Newsletter-Abo. Keine Karte nötig.",
    paid: "Bezahlte Tarife: {{plans}}. Jeder Plan geht auch jährlich zum Preis von {{yearMonths}} Monaten (Starter: {{subYearPrice}} im Jahr). Abonnenten stocken mit einem einmaligen Credit-Paket für {{packPrice}} um {{packCredits}} Credits auf. Paket-Credits verfallen nie.",
    planItem: "{{name}} {{price}} im Monat für {{credits}} Credits",
    credit:
      "1 Credit = {{creditValue}}. Jede Modellseite nennt den Preis pro Nachricht.",
    api: "API: OpenAI Chat Completions, OpenAI Responses und Anthropic Messages auf einer Basis-URL ({{apiBaseUrl}}). Derselbe Schlüssel ruft {{mediaCount}} Medienmodelle über Endpunkte im OpenAI-Format auf: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (Video und Musik laufen als asynchrone Jobs). Text-Embeddings für Suche und RAG: /v1/embeddings. Voraussetzung ist ein bezahltes Konto: ein beliebiger Tarif, ab {{subPrice}} im Monat. Kostenlose Konten erhalten HTTP 402. Kein festes Ratenlimit: Die Nutzung wird pro Anfrage aus dem Guthaben abgerechnet, mit großzügigem Missbrauchsschutz.",
    uncensored:
      "Unzensierte Stufe: zwei Arten von Modellen. Abliterierte Modelle sind Mainstream-Modelle, deren Verweigerungen aus den Gewichten herausgeschnitten wurden: Sie antworten, statt auszuweichen. UncensoredLM ist mit Büchern und Dokumenten trainiert, die aus dem Mainstream-Internet verbannt wurden, und vertritt deshalb politische Gegenpositionen. Die unzensierte Stufe erfordert eine einmalige 18+-Bestätigung.",
    consent:
      "18+-Bestätigung und Filter: Beim ersten unzensierten Modell fragt {{appName}} einmal, ob die Person mindestens 18 ist und akzeptiert, dass diese Modelle anstößige oder falsche Inhalte schreiben können. Die Antwort wird im Konto gespeichert (als Gast in der Sitzung bis zur Registrierung) und gilt für Chat, Bildgenerierung und die API. Gängige und offene Modelle brauchen keine Bestätigung. {{appName}} legt über die unzensierten Modelle weder eine eigene Ablehnungsschicht noch einen Inhaltsfilter.",
    uncensoredLineup:
      "Unzensierte Modelle, gerade live ({{count}}, günstigste zuerst): {{models}}.",
    lineupItem: "{{name}} ({{credits}} Credits pro Nachricht)",
    selfHost:
      "Selbst hosten: Repository klonen, mit Bun installieren und starten. Die Einrichtung läuft im Browser. Anleitung: {{url}}",
    openSource:
      "Open Source: Der App-Code steht unter MIT-Lizenz, der Kern des next-vibe-Frameworks unter GPL-3.0. Quellcode: {{repoUrl}}",
    referral:
      "Empfehlungsprogramm: {{direct}} % wiederkehrende Provision auf vermittelte Zahlungen, dazu ein Pool von {{upline}} % über {{levels}} Upline-Ebenen. Auszahlung als Credits oder in BTC/USDC, Mindestauszahlung {{minPayout}}.",
    languages:
      "Sprachen der Website: Englisch ({{en}}), Deutsch ({{de}}), Polnisch ({{pl}}), Französisch ({{fr}}), Italienisch ({{it}}), Spanisch ({{es}}), Slowakisch ({{sk}}), Hindi ({{hi}}), Portugiesisch ({{pt}}) und Indonesisch ({{id}}).",
    founded:
      "Gegründet: {{foundedYear}}. Aufgebaut auf dem Open-Source-Framework next-vibe.",
  },
  languages: {
    heading: "Sprachen & lokalisierte Übersichten",
    uncensoredHub: "Unzensierte KI",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Englisch",
      de: "Deutsch",
      pl: "Polnisch",
      fr: "Französisch",
      it: "Italienisch",
      es: "Spanisch",
      sk: "Slowakisch",
      hi: "Hindi",
      pt: "Portugiesisch",
      id: "Indonesisch",
    },
  },
  pages: {
    heading: "Wichtige Seiten",
    home: "Startseite",
    homeDesc:
      "Überblick über den unzensierten KI-Chat: Mainstream-, Open- und unzensierte Modelle auf einem Credit-Konto",
    models: "Modelle",
    modelsDesc:
      "jedes Modell mit Preis pro Nachricht, Kontextfenster, Inhaltsstufe und Direktvergleichen",
    modelsCompare: "Modellvergleiche",
    modelsCompareDesc:
      "Preis, Kontextfenster und Inhaltsstufe beliebiger Chatmodelle direkt im Vergleich",
    modelsChangelog: "Modell-Changelog",
    modelsChangelogDesc:
      "datierte Liste neuer, abgelöster und neu bepreister Modelle sowie Stufenwechsel",
    pricing: "Preise",
    pricingDesc:
      "Gratis-Credits, die {{planCount}} Tarife und das Credit-Paket zum Aufstocken",
    api: "API-Dokumentation",
    apiDesc:
      "Basis-URL, Authentifizierung, Chat- und Medienendpunkte, Codebeispiele",
    blog: "Blog",
    blogDesc: "Anleitungen, Modellvergleiche und Entwicklungsnotizen",
    partners: "Partner",
    partnersDesc: "Programm für Creator, Newsletter und Verzeichnisse",
    earn: "Empfehlungsprogramm",
    earnDesc: "so funktionieren Provision und Auszahlung",
    selfHost: "Selbst hosten",
    selfHostDesc: "eigene Instanz auf eigener Hardware betreiben",
    framework: "next-vibe-Framework",
    frameworkDesc: "der Open-Source-Stack hinter {{appName}}",
    refusalIndex: "Verweigerungsindex",
    refusalIndexDesc:
      "jede Woche dieselben Fragen an jedes Modell: wer antwortet, wer ausweicht, wer verweigert",
    skills: "Skills",
    skillsDesc:
      "fertige Spezialisten und Charaktere, jeder mit eigenem Prompt, Modell und Tools",
    help: "Hilfe",
    helpDesc: "FAQ und Kontakt",
  },
  answers: {
    heading: "Kurze Antworten",
    intro:
      "Kurze Antworten auf die häufigsten Fragen zu unzensierter KI. Jede verlinkt auf die vollständige Antwort mit Tabellen und Quellen.",
    more: "Vollständige Antwort",
  },
  compare: {
    heading: "Vergleiche",
  },
  blog: {
    heading: "Blogartikel",
  },
  optional: {
    heading: "Optional",
    full: "Vollversion",
    fullDesc: "diese Datei plus die komplette Modellliste",
    sitemap: "Sitemap",
    sitemapDesc: "jede öffentliche Seite in jeder Sprache",
    about: "Über uns",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    imprint: "Impressum",
  },
  full: {
    chatHeading: "Chat-Modelle",
    chatIntro:
      "Aktuelle Chat-Modelle. Der Preis pro Nachricht gilt für einen normalen Chat-Schritt ({{inputTokens}} Eingabe-Tokens, {{outputTokens}} Ausgabe-Tokens) beim günstigsten Anbieter.",
    chatLine:
      "{{lab}}, {{tier}}, {{context}} Tokens Kontext, etwa {{credits}} Credits pro Nachricht",
    legacyHeading: "Ältere Chat-Modelle, weiterhin verfügbar",
    legacySuccessor: "Nachfolger: {{successor}}",
    mediaHeading: "Medienmodelle",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "Bildgenerierung",
      video: "Videogenerierung",
      audio: "Musikgenerierung",
      tts: "Sprachausgabe",
      stt: "Transkription",
    },
  },
};
