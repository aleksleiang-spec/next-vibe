import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 2026: Lohnt es noch? Die Nachfolger",
    description:
      "DeepSeek R1 läuft noch, ist aber nicht mehr DeepSeeks bestes Modell. Was R1 ist, was V4 Pro und V4.1 Flash ändern und welche unzensierten Builds du nimmst.",
    category: "Modell-Guide",
    imageAlt: "DeepSeek R1 neben den aktuellen DeepSeek-V4-Modellen",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 unzensiert, DeepSeek R1 uncensored, DeepSeek R1 Alternative, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek ohne Einschränkungen, DeepSeek abliteriert, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modell-Guide",
    readTime: "6 Min. Lesezeit",
    title: "DeepSeek R1 2026: lohnt es sich noch, oder ist ein Wechsel fällig?",
    subtitle:
      "Was R1 ist, wo es heute in unserem Katalog steht und welches DeepSeek-Modell du stattdessen öffnest. Live-Daten und Preise für alle fünf.",
  },
  intro: {
    lead: "DeepSeek R1 hat offene Reasoning-Modelle Anfang 2025 massentauglich gemacht. Es läuft weiter auf {{appName}}, aber wir führen es als veraltet: Neuere DeepSeek-Modelle erledigen denselben Job mit mehr Kontext und zu einem niedrigeren Preis.",
    p2: "Falls du unzensiertes DeepSeek suchst: R1 ist es nicht. Es steht in unserer Stufe Offen, mit weniger Einschränkungen als ChatGPT, aber die antrainierten Ablehnungen sind noch drin. Den unzensierten Builds unten wurden genau diese Ablehnungen entfernt.",
  },
  answer: {
    title: "Die Kurzfassung",
    status:
      "{{r1Name}} funktioniert noch, etwa {{r1Price}} pro Nachricht, {{r1Context}} Tokens Kontext, nur Text. Wir markieren es als veraltet.",
    instead:
      "Für hartes Reasoning nimm {{proName}}. Für günstige Alltagsarbeit {{flashName}} für etwa {{flashPrice}} pro Nachricht.",
    uncensored:
      "Für DeepSeek ohne Ablehnungen nimm {{uncensoredName}} für etwa {{uncensoredPrice}} pro Nachricht, nach einer einmaligen 18+-Bestätigung.",
  },
  what: {
    title: "Was R1 ist",
    intro: "Laut DeepSeeks eigenen Model Cards.",
    release:
      "Im Januar 2025 von DeepSeek als Reasoning-Modell mit offenen Gewichten unter MIT-Lizenz veröffentlicht.",
    size: "Ein Mixture-of-Experts-Modell: 671 Mrd. Parameter insgesamt, etwa 37 Mrd. aktiv pro Token.",
    update:
      "Im Mai 2025 als R1-0528 aktualisiert, die Version, an die wir heute routen.",
    thinking:
      "Es schreibt seine Überlegungen vor der Antwort aus. Das hilft bei Mathe und Logik und kostet bei jeder Antwort zusätzliche Ausgabe-Tokens.",
  },
  models: {
    title: "R1 und die aktuelle DeepSeek-Reihe",
    intro:
      "Stufe, Parameter, Kontext, Bildeingabe und Preis pro Nachricht, live aus unserem Katalog, sobald die Seite lädt.",
    colModel: "Modell",
    colTier: "Stufe",
    colParams: "Parameter",
    colContext: "Kontext",
    colImages: "Liest Bilder",
    colPrice: "Pro Nachricht",
    legacy: "Veraltet: bleibt online, durch neuere Modelle ersetzt",
    reasoning: "Als Reasoning-Modell markiert",
    paramsValue: "{{count}} Mrd.",
    unknown: "Nicht veröffentlicht",
    yes: "Ja",
    no: "Nein",
    footnote:
      "Die Modellnamen führen zur vollständigen Datenseite. Pro Nachricht heißt: eine Referenznachricht über die günstigste Route, die wir anbieten.",
  },
  switch: {
    title: "Worauf du wechselst",
    intro: "Wähl danach, wofür du R1 genutzt hast.",
    reasoning: {
      title: "Hartes Reasoning, Mathe, langer Code: {{proName}}",
      body: "1,6 Billionen Parameter und {{proContext}} Tokens Kontext, gebaut für die Analyse ganzer Codebasen und mehrstufige Arbeit. Etwa {{proPrice}} pro Nachricht.",
    },
    cheap: {
      title: "Alltagsfragen und schneller Code: {{flashName}}",
      body: "Als schnell markiert, liest Bilder, etwa {{flashPrice}} pro Nachricht: für die meisten Chats günstiger als R1.",
    },
    uncensored: {
      title: "Ohne Ablehnungen: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash ohne Ablehnungen. Gleiches Wissen, keine Moralpredigten. {{csfName}} ist ein zweiter abliterierter Build, markiert für Reasoning.",
    },
    keep: {
      title: "Wann R1 noch sinnvoll ist",
      body: "Du hast Prompts, die auf R1 abgestimmt sind, und brauchst exakt dasselbe Verhalten, oder du vergleichst alte Ergebnisse. Sonst: weiterziehen.",
    },
    callout:
      "Eigene Benchmarks zwischen R1 und V4 haben wir nicht gefahren. Die Wechselempfehlung folgt den Katalog-Labels, dem Kontext und dem Preis, nicht einer Rangliste.",
  },
  censorship: {
    title: "Ist DeepSeek R1 zensiert?",
    intro:
      "Ja, auf zwei Ebenen, und nur eine davon hängt davon ab, wo du es nutzt.",
    app: "DeepSeeks eigene App legt eine Moderationsschicht über Themen, die in China heikel sind. Andere Hosts, auch wir, haben diese Schicht nicht.",
    model:
      "Das Modell selbst wurde darauf trainiert, manche Anfragen abzulehnen oder auszuweichen. Deshalb führen wir {{r1Name}} als Offen, nicht als Unzensiert.",
    abliterated:
      "Abliterierte Builds wie {{uncensoredName}} entfernen die antrainierten Ablehnungen aus den Gewichten. Sonst ändert sich nichts.",
    worldview:
      "Abliteration behält das Weltbild des Basismodells. Für politische Gegenpositionen frag {{ownModel}}, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
    deepLink: "Unzensiertes DeepSeek online: beide Ebenen erklärt",
  },
  price: {
    title: "Was es kostet",
    intro:
      "Alle DeepSeek-Modelle zahlst du aus denselben Credits wie jedes andere Modell. {{r1Name}} kostet etwa {{r1Price}} pro Nachricht.",
    guest:
      "Ohne Konto: {{guestCredits}} Gratis-Credits im Monat, genug, um R1 mit seinen Nachfolgern zu vergleichen.",
    free: "Kostenloses Konto: {{freeCredits}} Credits im Monat, {{maxCredits}} mit Newsletter.",
    plans:
      "Pläne: {{planList}} im Monat. Jeder Plan enthält jedes DeepSeek-Modell.",
    consent:
      "Unzensierte Builds verlangen vor der ersten Nachricht eine einmalige 18+-Bestätigung.",
    pricingLink: "Pläne und Credit-Preise ansehen",
    modelLink: "{{model}}: Daten und Live-Preis",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Kann ich DeepSeek R1 noch nutzen?",
      a: "Ja. {{r1Name}} läuft auf {{appName}} für etwa {{r1Price}} pro Nachricht. Wir führen es als veraltet, weil neuere DeepSeek-Modelle es ersetzt haben.",
    },
    replaced: {
      q: "Was hat DeepSeek R1 ersetzt?",
      a: "Unser Katalog nennt {{successor}} als Nachfolger für die Alltagsarbeit. Für das härteste Reasoning {{proName}}. Beide haben weit mehr Kontext als R1.",
    },
    uncensored: {
      q: "Gibt es ein unzensiertes DeepSeek R1?",
      a: "Wir bieten stattdessen unzensierte Builds des neueren DeepSeek V4.1 Flash an: {{uncensoredName}} und {{csfName}}. Sie sind abliteriert, die antrainierten Ablehnungen sind also weg.",
    },
    free: {
      q: "Kann ich DeepSeek kostenlos nutzen?",
      a: "Ja. {{guestCredits}} Gratis-Credits im Monat ohne Konto, {{freeCredits}} mit kostenlosem Konto. Das reicht für viele Nachrichten an {{flashName}}.",
    },
    local: {
      q: "Kann ich R1 auf meinem eigenen Rechner laufen lassen?",
      a: "Das volle Modell hat 671 Mrd. Parameter und braucht Server-Hardware. Kleine destillierte Versionen laufen lokal, sind aber andere, schwächere Modelle. Unser GGUF-Ratgeber erklärt, wie du die passende Downloadgröße wählst.",
    },
    api: {
      q: "Kann ich diese Modelle per API aufrufen?",
      a: "Ja. Jeder Kauf schaltet API-Schlüssel frei, und jedes Modell hier läuft über unseren OpenAI-kompatiblen Endpunkt.",
    },
    apiLink: "DeepSeek unzensiert per API: Schnellstart",
    flashLink: "GLM 5.3 Flash vs. DeepSeek V4.1 Flash, unzensiert",
    ggufLink: "Abliterierte GGUF-Modelle: die richtige Quantisierung",
  },
  sources: {
    title: "Quellen",
    intro:
      "Fakten zur Veröffentlichung gelesen am {{checked}}. Stufen, Daten und Preise kommen aus unserem Katalog, wenn diese Seite rendert.",
    r1Card:
      "Model Card DeepSeek-R1: Veröffentlichung Januar 2025, MIT-Lizenz, 671 Mrd. Parameter gesamt, 37 Mrd. aktiv.",
    r10528Card: "Model Card DeepSeek-R1-0528: das Update vom Mai 2025.",
    deepseekDocs:
      "DeepSeek-API-Doku: die Modelle, die DeepSeek heute unter eigenem Namen anbietet.",
    registry:
      "Unser Modellkatalog (Open Source): die R1-Route, ihr Veraltet-Status und die aktuellen DeepSeek-Modelle.",
  },
  cta: {
    title: "DeepSeek ohne Ablehnungen testen",
    subtitle:
      "{{uncensoredName}} neben R1, im selben Chat. {{guestCredits}} Gratis-Credits im Monat, kein Konto nötig.",
    start: "Mit unzensiertem DeepSeek chatten",
    models: "Alle Modelle vergleichen",
  },
};
