import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW? Was geht und was du stattdessen nimmst",
    description:
      "Ist Seedream unzensiert? Wie Seedream 4.5 und 5.5 mit NSFW-Prompts umgehen, warum wir sie als Offen führen und welche unzensierten Bildmodelle explizit können.",
    category: "Bildmodelle",
    imageAlt: "Seedream-Bildmodelle neben unzensierten Bildmodellen",
    keywords:
      "Seedream 4.5 NSFW, Seedream unzensiert, Seedream uncensored, unzensiertes Seedream, Seedream 5.5, Seedream v4.5, Seedream NSFW, Seedream Alternative NSFW, unzensierter KI-Bildgenerator, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Bildmodelle",
    readTime: "6 Min. Lesezeit",
    title:
      "Seedream unzensiert? Was 4.5 und 5.5 erlauben und was du stattdessen nimmst",
    subtitle:
      "Seedream ist ein starker Bildeditor, kein unzensiertes Modell. Live-Stufen und Preise pro Bild, dazu die Modelle, die explizite Prompts annehmen.",
  },
  intro: {
    lead: "Seedream ist nicht unzensiert. {{newName}} und {{oldName}} sind Bildmodelle von ByteDance mit leichten Filtern; für explizite Bilder hat {{appName}} unzensierte Bildmodelle in derselben App.",
    p2: "Für Creator von Inhalten für Erwachsene ist Seedream deshalb nicht nutzlos. Es ist sehr gut bei Bearbeitungen, Gesichtern und dem Kombinieren mehrerer Referenzbilder. Nutz es für seine Stärken und wechsle für den Rest das Modell.",
  },
  answer: {
    title: "Die Kurzfassung",
    tier: "Beide Seedream-Modelle stehen bei uns in der Stufe Offen: weniger Einschränkungen als Mainstream-Modelle, aber nicht unzensiert. Explizite Prompts können beim Anbieter abgelehnt werden.",
    instead:
      "Für NSFW-Bilder nimm {{lustifyName}} (etwa {{lustifyPrice}} pro Bild) oder {{chromaName}} (etwa {{chromaPrice}}). Beide stehen in der Stufe Unzensiert.",
    edit: "Um ein vorhandenes Bild unzensiert zu bearbeiten, nimm {{editName}}. Es nimmt dein Bild als Eingabe.",
  },
  models: {
    title: "Die Modelle mit Live-Preisen",
    intro:
      "Stufe, Bearbeitungsfunktion und Preis pro Bild live aus unserem Medienkatalog, sobald die Seite lädt.",
    colModel: "Modell",
    colTier: "Stufe",
    colEdits: "Nimmt Bilder",
    colPrice: "Pro Bild",
    colTry: "Testen",
    yes: "Ja",
    no: "Nein",
    legacy: "Veraltet: durch ein neueres Modell ersetzt",
    tryLink: "In Create öffnen",
    footnote:
      "Die Modellnamen führen zur vollständigen Datenseite. Preise gelten pro erzeugtem Bild in Standardgröße.",
  },
  seedream: {
    title: "Wo Seedream glänzt",
    intro:
      "Setz Seedream da ein, wo es stark ist: {{newName}} kostet etwa {{newPrice}} pro Bild.",
    edit: "Bearbeitungen, bei denen das Motiv gleich bleibt: Hintergrund, Licht oder Outfit ändern, ohne dass sich das Gesicht ändert.",
    refs: "{{newName}} nimmt mehrere Referenzbilder auf einmal und setzt sie zu einem Bild zusammen: ein Produkt, ein Model und ein Ort.",
    old: "{{oldName}} ist die ältere Version. Wir behalten sie für bestehende Workflows; {{newName}} hat sie ersetzt und kostet weniger.",
    weak: "Wo es aufhört: explizite Nacktheit und sexuelle Inhalte. Solche Prompts können abgelehnt zurückkommen.",
  },
  tiers: {
    title: "Offen vs. Unzensiert: was die Stufen bedeuten",
    intro:
      "Jedes Modell in unserem Katalog trägt eine von drei Stufen. Seedream und die NSFW-Modelle stehen in verschiedenen.",
    openTitle: "Offen (Seedream)",
    open: "Leichte Filter. Geht auf die meisten heiklen Themen ein, aber ByteDance und der Host, über den wir routen, behalten ihre eigenen Inhaltsregeln. Wir legen nichts obendrauf und können ihre Regeln nicht abschalten.",
    uncensoredTitle:
      "Unzensiert ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Keine Inhaltsbeschränkungen auf Modellseite. Diese Modelle sind für Inhalte für Erwachsene trainiert oder abgestimmt und nehmen explizite Prompts so, wie sie geschrieben sind, nach einer einmaligen 18+-Bestätigung.",
    callout:
      "Wir legen nie einen Inhaltsfilter oder eine Ablehnungsschicht darüber. Wenn ein Modell der Stufe Offen ablehnt, liegt das am Modell oder am Host, nicht an uns. Wechsle auf ein unzensiertes Modell, statt umzuformulieren.",
  },
  workflow: {
    title: "Ein Workflow mit beiden",
    intro:
      "Viele Creator kombinieren einen starken Editor mit einem unzensierten Generator. Vier Schritte.",
    oneTitle: "Die Szene erzeugen",
    one: "Nimm {{lustifyName}} oder {{chromaName}} für das explizite Bild. Beschreib Pose, Licht und Stil in einfachen Worten.",
    twoTitle: "Details unzensiert korrigieren",
    two: "Soll sich an dem Bild etwas ändern? Schick es an {{editName}}: Es bearbeitet dein Bild, statt bei null anzufangen.",
    threeTitle: "Seedream für die jugendfreien Teile",
    three:
      "Produktfotos, Cover, Teaser und alles, was auf Mainstream-Plattformen durchgehen muss: {{newName}} ist günstig und hält Gesichter konsistent.",
    fourTitle: "Pro Durchlauf eine Sache ändern",
    four: "Bildmodelle arbeiten mit Zufall. Behalte den Prompt, änder ein Detail, vergleich. Das schlägt jedes Komplett-Umschreiben.",
    createLink: "{{lustifyName}} in Create öffnen",
    chatLink: "Oder Bilder direkt im Chat anfordern",
  },
  price: {
    title: "Was es kostet",
    intro:
      "Bilder zahlst du aus denselben Credits wie den Chat. {{newName}} kostet etwa {{newPrice}}, {{lustifyName}} etwa {{lustifyPrice}} pro Bild.",
    guest:
      "Ohne Konto: {{guestCredits}} Gratis-Credits im Monat, genug für ein paar Testbilder.",
    free: "Kostenloses Konto: {{freeCredits}} Credits im Monat, {{maxCredits}} mit Newsletter.",
    plans: "Pläne: {{planList}} im Monat. Jeder Plan enthält jedes Bildmodell.",
    consent:
      "Unzensierte Modelle verlangen vor der ersten Nutzung eine einmalige 18+-Bestätigung.",
    pricingLink: "Pläne und Credit-Preise ansehen",
    modelLink: "{{model}}: Daten und Live-Preis",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Kann Seedream 4.5 NSFW-Bilder erzeugen?",
      a: "Nicht zuverlässig. Wir führen {{oldName}} und {{newName}} in der Stufe Offen: leichte Filter, und Modell und Host behalten ihre eigenen Inhaltsregeln. Für explizite Bilder nimm {{lustifyName}} oder {{chromaName}}.",
    },
    filter: {
      q: "Legt {{appName}} einen Filter über Seedream?",
      a: "Nein. Wir legen über kein Modell einen Inhaltsfilter. Ablehnungen bei Seedream kommen vom Modell oder vom Host dahinter.",
    },
    which: {
      q: "Welches Bildmodell ist unzensiert?",
      a: "{{lustifyName}} und {{chromaName}} für neue Bilder, {{editName}} für Bearbeitungen. Alle drei stehen bei uns in der Stufe Unzensiert.",
    },
    legacy: {
      q: "Seedream 4.5 oder 5.5?",
      a: "{{newName}}. Es hat {{oldName}} ersetzt, nimmt mehrere Referenzbilder und kostet pro Bild weniger.",
    },
    edit: {
      q: "Kann ich mein eigenes Foto unzensiert bearbeiten?",
      a: "Ja, mit {{editName}}. Bild hochladen, sagen, was sich ändern soll. Vorher fragt es einmalig die 18+-Bestätigung ab.",
    },
    free: {
      q: "Kann ich es kostenlos testen?",
      a: "Ja. {{guestCredits}} Gratis-Credits im Monat ohne Konto, {{freeCredits}} mit Konto. Das reicht für mehrere Testbilder mit den günstigeren Modellen.",
    },
    lustifyLink: "Lustify v8 im Überblick: Steuerung, Preis, Grenzen",
    imageLink: "Unzensierte KI-Bildgeneratoren mit Preisen",
    videoLink: "Seedance 2.5 vs. Wan 3.0 für Video",
  },
  sources: {
    title: "Quellen",
    intro:
      "Woher die Fakten auf dieser Seite stammen. Stufen und Preise kommen live aus unserem Katalog.",
    registry:
      "Unser Bildmodell-Katalog (Open Source): Stufen, Veraltet-Status, Limits für Referenzbilder und Routen.",
    openrouter:
      "OpenRouter-Modell-API: die Seedream-Modelle und ihre Listenpreise pro Bild.",
    veniceModels:
      "Venice-Liste der Bildmodelle: Lustify v8, Chroma und das unzensierte Bearbeitungsmodell.",
  },
  cta: {
    title: "Mach das Bild, das Seedream ablehnt",
    subtitle:
      "{{lustifyName}} und {{chromaName}} nehmen explizite Prompts an. {{guestCredits}} Gratis-Credits im Monat, kein Konto nötig.",
    start: "{{lustifyName}} öffnen",
    chat: "Chat starten",
  },
};
