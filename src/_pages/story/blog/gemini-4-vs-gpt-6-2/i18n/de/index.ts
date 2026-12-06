import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 oder GPT-6.2? Hydrogen, Argon, Carbon, Sol",
    description:
      "Gemini 4 Hydrogen, Argon und Carbon gegen GPT-6.2 Sol und Astra: Live-Preise pro Million Tokens, Eingaben, Kontext und welches Modell zu welcher Aufgabe passt.",
    category: "Vergleich",
    imageAlt:
      "Gemini-4- und GPT-6.2-Modelle im Vergleich nach Preis und Eingaben",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, Gemini 4 Argon Preis, Gemini 4 Argon Kosten, GPT-6.2 Astra Preis, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Vergleich",
    readTime: "8 Min. Lesezeit",
    title: "Gemini 4 vs. GPT-6.2: welches Modell für welche Aufgabe",
    subtitle:
      "Hydrogen, Argon und Carbon gegen Sol und Astra. Preise live aus unserem Katalog; Listenpreise der Anbieter geprüft am {{checked}}.",
  },
  intro: {
    lead: "Google verkauft drei Gemini-4-Modelle, OpenAI zwei GPT-6.2-Modelle, und die Namen verraten nichts über Preis oder Stärke. Diese Seite stellt alle fünf in eine Tabelle und sagt dir, welches du für welche Aufgabe öffnest.",
    p2: "Alle fünf sind Mainstream-Modelle mit den Sicherheitsfiltern der großen Labore. Wenn eines davon ablehnt, hat {{appName}} {{uncensored}} unzensierte Modelle im selben Chat, eine 18+-Bestätigung entfernt.",
  },
  answer: {
    title: "Die Kurzfassung",
    cheap:
      "Alltags-Chat und Code: {{hydrogen}} oder {{sol}}. Das günstigste der fünf ist gerade {{cheapestName}}.",
    media:
      "Video oder Audio im Prompt: Gemini 4. Alle drei Gemini-4-Modelle lesen Video und Audio; GPT-6.2 nimmt Text und Bilder.",
    hard: "Das härteste Reasoning, Code und Agenten-Arbeit: {{carbon}} oder {{astra}}. {{priciestName}} ist das teuerste der fünf.",
    refuse:
      "Abgelehnt oder verwässert: Frag ein unzensiertes Modell wie {{kimi}}, statt den Prompt fünfmal umzuformulieren.",
  },
  models: {
    title: "Alle fünf mit Live-Preisen",
    intro:
      "Live aus unserem Modellkatalog, sobald die Seite lädt. Token-Preise inklusive unseres Aufschlags; pro Nachricht heißt eine Referenznachricht.",
    colModel: "Modell",
    colInputs: "Liest",
    colContext: "Kontext",
    colTokens: "Pro 1M Tokens",
    colMessage: "Pro Nachricht",
    tokensValue: "{{input}} Eingabe / {{output}} Ausgabe",
    modality: {
      text: "Text",
      image: "Bilder",
      video: "Video",
      audio: "Audio",
    },
    footnote:
      "Die Modellnamen führen zur vollständigen Datenseite. Wenn die Labore ihre Preise ändern, zieht diese Tabelle nach.",
    longPrompt:
      "Lange Prompts kosten bei GPT-6.2 mehr: Ab {{longPrompt}} Prompt-Tokens gilt ein höherer Token-Preis. Gemini 4 bleibt über den ganzen Kontext beim selben Preis.",
  },
  families: {
    title: "Was die Namen bedeuten",
    intro: "Kurz gefasst, wie jedes Labor seine Modelle positioniert.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: das Arbeitspferd. Schnell bei Code und Analyse, liest jede Medienart, etwa {{hydrogenPrice}} pro Nachricht.",
    argon:
      "{{argon}}: Googles Flaggschiff mit Spitzen-Reasoning, etwa {{argonPrice}} pro Nachricht.",
    carbon:
      "{{carbon}}: Googles stärkstes Gemini für den härtesten Code, Agenten und Reasoning, etwa {{carbonPrice}} pro Nachricht.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: liest Text und Bilder, schreibt Code und ruft Tools auf. Etwa {{solPrice}} pro Nachricht.",
    astra:
      "{{astra}}: gebaut für komplexes Engineering und Analyse. Etwa {{astraPrice}} pro Nachricht, die Spitze der OpenAI-Reihe.",
  },
  jobs: {
    title: "Welches für welche Aufgabe",
    intro:
      "Fang mit dem günstigeren Modell an. Steig nur um, wenn die Antwort nicht reicht.",
    colJob: "Aufgabe",
    colPick: "Wahl",
    colWhy: "Warum",
    rows: {
      everyday: {
        job: "Alltags-Chat, E-Mails, Zusammenfassungen",
        pick: "{{hydrogen}} oder {{sol}}",
        why: "Die günstigsten starken Modelle jedes Labors. Mehr Leistung ändert hier selten die Antwort.",
      },
      media: {
        job: "Video, Sprachnachrichten, Aufnahmen",
        pick: "{{hydrogen}}",
        why: "Gemini 4 liest Video und Audio direkt. GPT-6.2 nimmt nur Text und Bilder.",
      },
      hardest: {
        job: "Harter Code, Agenten, mehrstufiges Reasoning",
        pick: "{{carbon}} oder {{astra}}",
        why: "Das Spitzenmodell jedes Labors. Lohnt sich, wenn günstigere Modelle hängen bleiben.",
      },
      longDocs: {
        job: "Sehr lange Dokumente",
        pick: "{{hydrogen}} oder {{argon}}",
        why: "Gemini 4 hält einen Token-Preis über den vollen Kontext; GPT-6.2 verlangt für lange Prompts mehr.",
      },
      budget: {
        job: "Knappes Budget, viele Anfragen",
        pick: "{{cheapestName}}",
        why: "Pro Nachricht gerade das günstigste der fünf.",
      },
      refused: {
        job: "Das Modell hat abgelehnt oder herumgedruckst",
        pick: "{{kimi}}",
        why: "Ein abliteriertes Reasoning-Modell: ähnlich leistungsfähig, ohne Verweigerungen.",
      },
    },
  },
  refusals: {
    title: "Wenn Gemini oder GPT Nein sagt",
    intro:
      "Beide Labore filtern: Medikamentendosen, Sicherheitsforschung, Fiktion für Erwachsene, politische Grenzfälle.",
    p1: "Du brauchst keinen Jailbreak. Wechsle das Modell im selben Chat. {{kimi}} ist ein Reasoning-Modell ohne Verweigerungen, etwa {{kimiPrice}} pro Nachricht. {{glm}} ist der größere GLM-Build mit derselben Behandlung.",
    p2: "Du willst ein anderes Weltbild, nicht nur weniger Ablehnungen? UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, vertritt deshalb politische Gegenpositionen.",
    chatLink: "{{model}} fragen ({{price}} pro Nachricht)",
    indexLink: "Welches Modell was ablehnt: der Verweigerungsindex",
    callout:
      "Wir zensieren die unzensierten Modelle nicht zusätzlich. Sie verlangen nur eine einmalige 18+-Bestätigung.",
  },
  price: {
    title: "Was es auf {{appName}} kostet",
    intro:
      "Ein Credit-Guthaben bezahlt alle fünf und jedes andere Modell. Kein eigenes Google- oder OpenAI-Abo.",
    guest:
      "Ohne Konto: {{guestCredits}} Gratis-Credits im Monat, genug, um die günstigeren Modelle ein paar Mal zu testen.",
    free: "Kostenloses Konto: {{freeCredits}} Credits im Monat, {{maxCredits}} mit Newsletter.",
    plans: "Pläne: {{planList}} im Monat. Jeder Plan enthält jedes Modell.",
    api: "Jeder Kauf schaltet API-Schlüssel frei: dieselben Modelle über einen OpenAI-kompatiblen Endpunkt.",
    pricingLink: "Pläne und Credit-Preise ansehen",
    compareLink: "{{a}} vs. {{b}}: direkt verglichen",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Ist Gemini 4 oder GPT-6.2 besser?",
      a: "Keines gewinnt jede Aufgabe. Gemini 4 liest Video und Audio und hält einen Preis auch bei langen Prompts. GPT-6.2 ist stark bei Code und Tool-Aufrufen. Für harte Probleme vergleich {{carbon}} und {{astra}} mit deinem eigenen Prompt.",
    },
    argonCarbon: {
      q: "Was ist der Unterschied zwischen Gemini 4 Argon und Carbon?",
      a: "Google positioniert {{argon}} als Flaggschiff mit Spitzen-Reasoning und {{carbon}} als stärkstes Modell für den härtesten Code und Agenten-Arbeit. Aktuell kosten sie etwa {{argonPrice}} und {{carbonPrice}} pro Nachricht.",
    },
    solAstra: {
      q: "GPT-6.2 Sol oder Astra?",
      a: "{{sol}} für Alltags-Code, Analyse und Tool-Aufrufe für etwa {{solPrice}} pro Nachricht. {{astra}} für komplexes Engineering für etwa {{astraPrice}}. Probier zuerst Sol.",
    },
    price: {
      q: "Was kostet Gemini 4 Argon?",
      a: "Hier etwa {{argonPrice}} pro Referenznachricht, die Token-Preise stehen in der Tabelle oben. Du bezahlst aus denselben Credits wie jedes andere Modell.",
    },
    video: {
      q: "Welches Modell kann ein Video anschauen?",
      a: "Die Gemini-4-Modelle: {{hydrogen}}, {{argon}} und {{carbon}} lesen Video und Audio. GPT-6.2 liest Text und Bilder.",
    },
    refuse: {
      q: "Was tun, wenn Gemini oder GPT ablehnt?",
      a: "Wechsle im selben Chat auf ein unzensiertes Modell, zum Beispiel {{kimi}}. Nach einer einmaligen 18+-Bestätigung antwortet es ohne Ablehnung.",
    },
    chatgptLink: "Unzensierte ChatGPT-Alternativen, die funktionieren",
    claudeLink: "Claude-Alternativen: Mainstream und unzensiert",
    bestLink: "Die besten unzensierten LLMs nach Aufgabe und Preis",
  },
  sources: {
    title: "Quellen",
    intro:
      "Listenpreise der Anbieter gelesen am {{checked}}. Unsere Preise, Eingaben und Kontext kommen aus dem Modellkatalog, wenn diese Seite rendert.",
    openrouter:
      "OpenRouter-Modell-API: Listenpreise, Eingaben und Kontext der Gemini-4- und GPT-6.2-Modelle.",
    registry:
      "Unser Modellkatalog (Open Source): Routen, Eingaben, Preisstufen für lange Prompts und Positionierung jedes Modells.",
  },
  cta: {
    title: "Alle fünf in einem Chat testen",
    subtitle:
      "{{guestCredits}} Gratis-Credits im Monat, ohne Konto. Wechsle mitten im Gespräch das Modell und vergleich.",
    start: "Mit {{hydrogen}} starten",
    models: "Alle Modelle vergleichen",
  },
};
