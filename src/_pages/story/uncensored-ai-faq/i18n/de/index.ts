import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Unzensierte KI FAQ: Modelle, Preise & API | {{appName}}",
    description:
      "Unzensierte KI klar erklärt: beste Modelle, abliteriert vs. feingetunt, Gratis-Credits ohne Anmeldung, echte Preise, Privatsphäre, API und Self-Hosting.",
    category: "FAQ",
    imageAlt: "Fragen zu unzensierter KI, klar beantwortet",
    keywords:
      "unzensierte KI FAQ, beste unzensierte KI, bester unzensierter KI-Chat, unzensierter Chatbot, KI ohne Zensur, ChatGPT ohne Einschränkungen, ChatGPT ohne Zensur, abliteriert vs unzensiert, was ist abliteriert, unzensierte KI kostenlos, unzensierte KI API, unzensierte KI selbst hosten, UncensoredLM, uncensored AI, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Beste unzensierte KI, ChatGPT ohne Einschränkungen, abliteriert oder unzensiert, Preise und API. Jede Frage in einem Satz beantwortet.",
  linkLabel: "FAQ zu unzensierter KI: klare Antworten",
  footerLabel: "FAQ unzensierte KI",
  back: "Unzensierte KI",
  hero: {
    category: "FAQ",
    readTime: "5 Min. Lesezeit",
    updated: "Aktualisiert am {{date}}",
    title: "Unzensierte KI: klare Antworten",
    subtitle:
      "Die häufigsten Fragen zu unzensiertem KI-Chat, beantwortet im ersten Satz. Jede Zahl auf dieser Seite kommt live aus unserem Modellkatalog und unserer Preisliste.",
  },
  lead: "{{appName}} ist eine Plattform für unzensierten KI-Chat mit {{modelCount}} Chat-Modellen von {{labCount}} Laboren, {{uncensored}} davon in der unzensierten Stufe. Gäste bekommen ohne Konto {{guestCredits}} Gratis-Credits im Monat. Bezahlte Tarife starten bei {{subPrice}} im Monat.",
  disclosure:
    "Offenlegung: Das ist unsere eigene Seite. Wo eine andere Plattform für eine Aufgabe besser passt, sagen wir das. Die Plattformfakten stammen aus unserem Vergleich mit Quellenangaben.",
  toc: "Auf dieser Seite",
  readMore: "Weiterlesen",
  best: {
    q: "Was ist die beste unzensierte KI?",
    a: "Kommt auf die Aufgabe an. Für viele unzensierte und Mainstream-Modelle in einem Browser-Chat, mit Gratis-Credits und ohne Anmeldung: {{appName}}. Für eine Datenschutz-App mit eigenen unzensierten Modellen: Venice.ai. Für Abrechnung pro Nutzung über einen riesigen Katalog: NanoGPT. Für Charakter-Rollenspiel: Janitor AI oder SillyTavern. Für volle Privatsphäre auf eigener Hardware: Ollama oder LM Studio.",
    tableIntro:
      "Die meistverglichenen Plattformen, mit Preisen und Filtern von ihren eigenen Seiten. Der vollständige Vergleich umfasst {{platformCount}}.",
    link: "Vollständiger Vergleich: {{platformCount}} Plattformen für unzensierte KI, mit Quellen",
  },
  different: {
    q: "Was macht {{appName}} anders?",
    a: "Mainstream-, abliterierte und echt unzensierte Modelle in einem Konto, und du bestimmst den Filter pro Chat. {{modelCount}} Chat-Modelle von {{labCount}} Laboren, dieselben Modelle über eine OpenAI- und Anthropic-kompatible API, und die ganze Plattform ist Open Source und selbst hostbar.",
    link: "So schlägt sich {{appName}} gegen {{platformCount}} andere Plattformen",
  },
  chatgpt: {
    q: "Gibt es ein ChatGPT ohne Einschränkungen?",
    a: "Nein. OpenAI behält dasselbe Sicherheitstraining in jedem GPT-Modell, in ChatGPT, über die API und auf {{appName}}. Jailbreak-Prompts funktionieren nach dem nächsten Update nicht mehr. Was funktioniert, ist ein anderes Modell: ein abliteriertes Modell, also ein Mainstream-Modell ohne Verweigerungen, oder ein echt unzensiertes Modell wie UncensoredLM.",
    tableIntro: "Was sich ändert, wenn du von GPT wechselst.",
    colOption: "Option",
    colRefusals: "Verweigerungen",
    colWorldview: "Weltbild",
    colExamples: "Auf {{appName}} testen",
    gpt: {
      name: "ChatGPT / GPT-Modelle",
      refusals: "Verweigert oder weicht bei heiklen Themen aus",
      worldview: "Mainstream",
    },
    abliterated: {
      name: "Abliterierte Modelle",
      refusals: "Verweigerungen aus den Gewichten entfernt",
      worldview: "Wie beim Basismodell",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Darauf trainiert, zu antworten",
      worldview: "Politische Gegenpositionen",
    },
    gptExamples: "Alle GPT-Modelle, Filter inklusive",
    link: "ChatGPT ohne Einschränkungen: die Alternativen, die funktionieren",
    jailbreakLink: "Warum ChatGPT-Jailbreaks immer wieder brechen",
  },
  abliterated: {
    q: "Abliteriert oder unzensiert: Was ist der Unterschied?",
    a: "Abliteriert ist ein Weg, ein Modell unzensiert zu machen. Abliteration verändert die Gewichte eines Mainstream-Modells und entfernt die Richtung, die Verweigerungen auslöst. Wissen, Stil und Weltbild bleiben gleich. Unzensiert ist der Oberbegriff: Er umfasst auch Fine-Tunes, die auf freie Antworten trainiert sind, und Modelle, die mit anderem Material trainiert wurden. UncensoredLM ist mit Büchern und Dokumenten trainiert, die aus dem Mainstream-Internet verbannt wurden, und vertritt deshalb politische Gegenpositionen.",
    tableIntro:
      "Drei Wege, wie ein Modell unzensiert wird, vom kleinsten bis zum größten Eingriff.",
    colMethod: "Methode",
    colChanges: "Was sich ändert",
    colStays: "Was bleibt",
    colExamples: "Beispiele auf {{appName}}",
    rows: {
      abliterated: {
        method: "Abliteriert",
        changes: "Verweigerungen aus den Gewichten herausgeschnitten",
        stays: "Wissen, Schreibstil, Weltbild",
      },
      fineTuned: {
        method: "Nachtrainiert",
        changes: "Verweigerungen und oft die Stimme",
        stays: "Der Großteil des Wissens aus dem Basismodell",
      },
      ownWorldview: {
        method: "Eigenes Weltbild",
        changes: "Das Trainingsmaterial und die Antworten selbst",
        stays: "Nichts vom Framing eines Mainstream-Modells",
      },
    },
    none: "Gerade keines live",
    link: "Abliterierte und unzensierte Modelle, ausführlich erklärt",
    hubLink: "Abliterierte Modelle im Chat testen",
  },
  models: {
    q: "Welche unzensierten Modelle kann ich nutzen?",
    a: "Gerade sind {{count}} unzensierte Chat-Modelle live, ab {{cheapestCredits}} Credits pro Nachricht. Jedes verlinkt auf seine Seite mit Kontextfenster, Preis und der Methode dahinter.",
    empty: "Auf dieser Instanz ist gerade kein unzensiertes Chat-Modell live.",
    colModel: "Modell",
    colKind: "Art",
    colContext: "Kontext",
    colCredits: "Credits pro Nachricht",
    footnote:
      "Credits pro Nachricht gelten für {{input}} Eingabe- und {{output}} Ausgabe-Tokens auf der günstigsten Route. 1 Credit = {{creditValue}}.",
    link: "Alle unzensierten Modelle mit Live-Chat",
  },
  free: {
    q: "Gibt es eine kostenlose unzensierte KI?",
    a: "Ja. Gäste bekommen {{guestCredits}} Gratis-Credits im Monat, ohne Konto und ohne Karte. Ein kostenloses Konto mit bestätigter E-Mail bekommt bis zu {{freeCredits}} Credits im Monat, mit Newsletter {{maxCredits}}. Das günstigste unzensierte Modell kostet {{cheapestCredits}} Credits pro Nachricht.",
    link: "Kostenlose unzensierte KI: was jede Plattform wirklich bietet",
    noSignUpLink: "Unzensierter KI-Chat ohne Anmeldung: Gast-Credits",
  },
  noSignUp: {
    q: "Kann ich unzensierte KI ohne Anmeldung nutzen?",
    a: "Ja. Öffne {{appName}} als Gast im Browser: Du bekommst {{guestCredits}} Gratis-Credits im Monat, ganz ohne Konto, E-Mail oder Karte. Bestätige einmalig, dass du mindestens 18 bist, wähl ein unzensiertes Modell und schreib direkt los.",
  },
  price: {
    q: "Was kostet unzensierter KI-Chat?",
    a: "Tarife starten bei {{subPrice}} im Monat: {{planList}}. 1 Credit ist {{creditValue}} wert, und jede Modellseite zeigt ihren Preis pro Nachricht. Abonnenten stocken mit Credit-Paketen auf ({{packPrice}} für {{packCredits}} Credits), die nie verfallen.",
    colPlan: "Tarif",
    colPrice: "Preis",
    colCredits: "Credits",
    link: "Preise und Tarife",
  },
  payment: {
    q: "Wie kann ich bezahlen?",
    a: "Aktuell möglich: {{payment}}. Tarife laufen monatlich oder jährlich. Credit-Pakete stocken einen aktiven Tarif auf und verfallen nie.",
    link: "Tarife und Bezahlung",
  },
  api: {
    q: "Gibt es eine unzensierte KI-API?",
    a: "Ja. Dieselben unzensierten Modelle antworten über OpenAI- und Anthropic-kompatible Endpunkte unter {{apiBaseUrl}}. API-Schlüssel werden mit jedem Kauf freigeschaltet, ab {{apiSubPrice}}. Gratis-Credits schalten die API nicht frei.",
    link: "Unzensierte LLM-API: Modell-IDs, Preise und Code",
    docsLink: "API-Dokumentation",
  },
  selfHost: {
    q: "Kann ich es selbst hosten?",
    a: "Ja. {{appName}} ist Open Source: Der App-Code steht unter MIT-Lizenz, der Kern des next-vibe-Frameworks unter GPL-3.0. Repository klonen, mit Bun installieren, starten. Die Einrichtung läuft im Browser.",
    link: "Anleitung zum Selbsthosten",
    repoLink: "Quellcode auf GitHub",
  },
  privacy: {
    q: "Sind unzensierte KI-Chats privat?",
    a: "Konten, Chats und Dateien liegen auf unseren eigenen Servern in Deutschland. Inkognito-Chats bleiben in deinem Browser, nicht auf unseren Servern. Der KI-Anbieter erhält jeden Prompt, um ihn zu beantworten. Keine Tracker von Dritten, keine Werbepixel. Mit Konto exportierst du deine Daten oder löschst das Konto in den Einstellungen.",
    link: "Datenschutzerklärung",
  },
  legal: {
    q: "Ist unzensierte KI legal? Muss ich 18 sein?",
    a: "Ein Modell zu nutzen, das seltener verweigert, ist legal. Was du mit den Antworten machst, unterliegt denselben Gesetzen wie jeder andere Text. Vor deinem ersten unzensierten Modell bestätigst du einmal, dass du mindestens 18 Jahre alt bist.",
  },
  nsfw: {
    q: "Kann eine unzensierte KI Erotik und düstere Geschichten schreiben?",
    a: "Ja, nach der einmaligen 18+-Bestätigung. Modelle der unzensierten Stufe schreiben Gewalt, Schurken und Erwachsenenszenen, die Mainstream-Modelle abschwächen oder verweigern. Für lange Geschichten nimm ein Modell mit großem Kontextfenster.",
    link: "Unzensierte KI zum Schreiben: Modelle und Workflow für Fiktion",
    roleplayLink: "KI-Rollenspiel mit unzensierten Modellen",
    imageLink: "Unzensierter KI-Bildgenerator: Live-Modelle und Preise",
    videoLink: "Unzensierter KI-Videogenerator? Alle Videomodelle im Vergleich",
  },
  gpu: {
    q: "Brauche ich eine GPU für unzensierte Modelle?",
    a: "Nein. Jedes Modell läuft im Browser auf Desktop oder Handy, ohne Installation. Eine GPU zählt nur, wenn du ein Modell komplett auf eigener Hardware betreiben willst.",
    link: "Unzensiertes LLM online, ohne GPU",
  },
  cta: {
    title: "Stell deine eigene Frage",
    subtitle:
      "{{guestCredits}} Gratis-Credits, ohne Anmeldung. Bestätige einmal, dass du mindestens 18 bist, und wähl ein Modell aus der unzensierten Stufe.",
    try: "Unzensierten Chat starten",
    models: "Unzensierte Modelle vergleichen",
  },
};
