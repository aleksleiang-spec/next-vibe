import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Beste unzensierte KI 2026: Favoriten für Chat und Bilder",
    description:
      "Die beste unzensierte KI für jede Aufgabe: Chat, Code, Rollenspiel, Bilder und Video. Aus einem Live-Katalog mit echten Preisen. Gratis testen, ohne Konto.",
    category: "Unzensierte KI",
    imageAlt: "Die besten unzensierten KI-Modelle, eine Empfehlung pro Aufgabe",
    keywords:
      "beste unzensierte KI, beste unzensierte KI 2026, beste KI ohne Zensur, bester unzensierter KI-Chat, bester unzensierter Bildgenerator, bestes unzensiertes KI-Modell, unzensierte KI-Tools, beste NSFW KI, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Unzensierte KI",
    readTime: "7 Min. Lesezeit",
    title: "Die beste unzensierte KI für das, was du vorhast",
    subtitle:
      "Chat, Code, Geschichten, Bilder, Video: je ein Favorit, mit Live-Preisen. Alles in einem Konto, {{guestCredits}} Gratis-Credits im Monat.",
  },
  intro: {
    lead: "Welche unzensierte KI die beste ist, hängt davon ab, was du vorhast: {{reasoningModel}} für schwierige Fragen, {{everydayModel}} für den Alltagschat, {{fictionModel}} für Rollenspiel und Geschichten, {{imageModel}} für Bilder. Alle laufen auf {{appName}} in einem Konto, zum Start mit {{guestCredits}} Gratis-Credits im Monat und ohne Anmeldung.",
    p2: "Hinter diesen Empfehlungen stehen zwei Arten unzensierter Modelle. Abliterierte Modelle sind Mainstream-Modelle, leicht verändert, damit sie nicht ausweichen. UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, vertritt deshalb politische Gegenpositionen.",
  },
  quick: {
    title: "Beste unzensierte KI nach Aufgabe",
    colJob: "Aufgabe",
    colPick: "Favorit",
    colPrice: "Preis",
    colOpen: "Öffnen",
    open: "{{model}} nutzen",
    perMessage: "{{price}} / Nachricht",
    perImage: "{{price}} / Bild",
    perClip: "{{price}} / {{seconds}}-s-Clip",
    jobs: {
      reasoning: "Schwierige Fragen, Analyse",
      everyday: "Alltagschat",
      coding: "Code und IT-Sicherheit",
      fiction: "Rollenspiel und düstere Fiktion",
      viewpoint: "Politische Gegenpositionen",
      image: "Bilder aus Text",
      edit: "Eigene Fotos bearbeiten",
      video: "Video",
    },
  },
  method: {
    title: "So haben wir ausgewählt",
    intro: "Drei Prüfungen. Keine erfundenen Benchmark-Werte.",
    tier: "Antwortet es? Chat- und Bild-Favoriten stammen aus unserer unzensierten Stufe: Modelle, die die Anfrage annehmen, statt sie abzulehnen.",
    base: "Ist die Basis stark? Ein abliteriertes Flaggschiff behält die Intelligenz seines Labors. Ein kleines Fine-Tune tauscht etwas davon gegen Stil.",
    price:
      "Was kostet es? Die Preise kommen live aus unserem Katalog: pro Nachricht im Chat, pro Bild oder pro Clip bei Medien, Aufschlag inklusive.",
    callout:
      "Du willst den Beweis, dass ein Modell antwortet? Der Verweigerungsindex schickt allen Modellen dieselben Fragen und zählt, wer ablehnt.",
    refusalLink: "Der Verweigerungsindex: welche KI was beantwortet",
  },
  chat: {
    title: "Beste unzensierte KI für den Chat",
    intro:
      "Die Text-Favoriten nebeneinander. Wechsle im selben Chat zwischen ihnen, der Verlauf kommt mit.",
    colModel: "Modell",
    colStrengths: "Stark bei",
    colContext: "Kontext",
    colPrice: "Pro Nachricht",
    colChat: "Testen",
    chatLink: "Mit {{model}} chatten",
    viewpoint:
      "Bei Politik und Geschichte stellst du {{viewpointModel}} und {{reasoningModel}} dieselbe Frage. Sie wurden mit unterschiedlichen Quellen trainiert, und genau der Unterschied zwischen ihren Antworten bringt dich weiter.",
    llmLink: "Komplette Rangliste: das beste unzensierte LLM für jede Aufgabe",
    kindsLink: "Abliteriert oder unzensiert: was die Begriffe bedeuten",
  },
  images: {
    title: "Beste unzensierte KI für Bilder und Video",
    intro:
      "{{uncensoredImageCount}} Bildmodelle in der unzensierten Stufe, abgerechnet pro Bild. Manche erzeugen aus einem Prompt, manche bearbeiten das Foto, das du hochlädst.",
    colModel: "Modell",
    colDoes: "Was es macht",
    colPrice: "Pro Bild",
    colOpen: "Öffnen",
    creates: "Erzeugt Bilder aus Text",
    edits: "Bearbeitet ein hochgeladenes Bild",
    videoUncensored:
      "Video: {{videoModel}} gehört zur unzensierten Stufe und kostet {{videoPrice}} pro {{videoSeconds}}-Sekunden-Clip.",
    videoOpen:
      "Video: Noch gehört hier kein Videomodell zur unzensierten Stufe. Am wenigsten gefiltert ist die offene Stufe: {{videoModel}} kostet {{videoPrice}} pro {{videoSeconds}}-Sekunden-Clip. Wir setzen keinen Filter darauf, aber die Moderation des Anbieters kann explizite Prompts ablehnen.",
    generatorLink: "Unzensierter KI-Bildgenerator: alle Modelle und Preise",
    lustifyLink: "Lustify v8 im Überblick: Prompts, Grenzen, Kosten",
    videoLink: "KI-Videogeneratoren im Vergleich",
  },
  platform: {
    title: "Beste unzensierte KI-Plattform: eine App oder viele?",
    intro:
      "Das Modell ist die halbe Entscheidung. Die andere Hälfte: wo es läuft.",
    one: "Eine App mit Modellwahl: {{appName}} bündelt {{modelCount}} Modelle, davon {{uncensored}} unzensiert, in einem Chat mit einem Guthaben. Du wechselst das Modell, nicht das Konto.",
    single:
      "Dienste mit nur einem Modell: ein Hausmodell, oft günstig. Wenn es ablehnt oder danebenliegt, gibt es im selben Fenster keine zweite Meinung.",
    local:
      "Lokale Apps: volle Privatsphäre und kein Preis pro Nachricht, aber auf eine Heim-Grafikkarte passen nur kleine Modelle.",
    compareLink: "Unzensierte KI-Plattformen im Vergleich",
    alternativesLink: "Alternativen für unzensierte KI, Dienst für Dienst",
    restrictionsLink: "KI ohne Einschränkungen: was wirklich wegfällt",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Was ist insgesamt die beste unzensierte KI?",
      a: "Für schwierige Fragen {{reasoningModel}}: ein Flaggschiff-Modell ohne Verweigerungen. Für günstigen Alltagschat {{everydayModel}}. Für Bilder {{imageModel}}. Auf {{appName}} teilen sich alle ein Konto und ein Guthaben.",
    },
    free: {
      q: "Was ist die beste kostenlose unzensierte KI?",
      a: "{{appName}} gibt dir {{guestCredits}} Gratis-Credits im Monat ohne Konto und {{freeCredits}} mit kostenlosem Konto, für jedes Modell, auch die unzensierten. Unzensierte Modelle verlangen einmalig eine 18+-Bestätigung.",
    },
    images: {
      q: "Was ist der beste unzensierte KI-Bildgenerator?",
      a: "{{imageModel}} für Bilder aus einem Prompt, für {{imagePrice}} pro Bild. Um ein vorhandenes Foto zu verändern, nimm ein Bearbeitungsmodell wie {{editModel}}.",
    },
    video: {
      q: "Gibt es einen unzensierten KI-Videogenerator?",
      a: "Ja: {{videoModel}} gehört zur unzensierten Stufe und kostet {{videoPrice}} pro {{videoSeconds}}-Sekunden-Clip.",
      aOpen:
        "Noch nicht in unserer unzensierten Stufe. {{videoModel}} aus der offenen Stufe kostet {{videoPrice}} pro {{videoSeconds}}-Sekunden-Clip. Wir setzen keinen Filter darauf, aber die Moderation des Anbieters kann explizite Prompts ablehnen. Ein abgelehnter Auftrag kostet nichts.",
    },
    api: {
      q: "Kann ich diese Modelle per API nutzen?",
      a: "Ja. Mit jedem Kauf bekommst du API-Schlüssel, und die Textmodelle antworten über OpenAI- und Anthropic-kompatible Endpunkte.",
    },
    private: {
      q: "Wer sieht, was ich frage?",
      a: "Inkognito-Chats liegen in deinem Browser, nicht in einem Konto. Der Modellanbieter verarbeitet den Prompt trotzdem, um zu antworten, wie bei jeder gehosteten KI.",
    },
    hubLink: "Unzensierter KI-Chat: Modelle, Preise, Start",
    freeLink: "Unzensierte KI kostenlos: jedes Gratis-Angebot geprüft",
    apiLink: "Unzensierte LLM-API: Modell-IDs und Code",
  },
  cta: {
    title: "Teste die Favoriten selbst",
    subtitle:
      "{{guestCredits}} Gratis-Credits im Monat, kein Konto. Einmal 18+ bestätigen, dann jedes unzensierte Modell.",
    start: "Unzensierten Chat starten",
    image: "Bild erstellen",
  },
};
