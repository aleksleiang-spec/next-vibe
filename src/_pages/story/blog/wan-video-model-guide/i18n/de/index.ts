import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0: Eingaben, Kosten, Grenzen | {{appName}}",
    description:
      "Wan 3.0 auf {{appName}}: vom Storyboard zum Clip, welche Eingaben wirken, Kosten pro Sekunde und Clip und warum der Filter vom Anbieter abhängt.",
    category: "Modell-Guide",
    imageAlt: "{{appName}}: Guide zum Videomodell Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 unzensiert, Wan 3 uncensored, Wan Video, Alibaba Wan 3.0, Wan 3.0 Bild zu Video, Wan 3.0 Preis, Wan 3.0 Länge, Wan 3.0 Start- und Endbild, KI Storyboard zu Video, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modell-Guide",
    readTime: "8 Min. Lesezeit",
    title: "Wan 3.0: vom Storyboard zum Video",
    subtitle:
      "Alibabas Videomodell auf einem Guthaben: welche Eingaben es nimmt, was ein Clip kostet und warum die Filterfrage davon abhängt, wer es betreibt.",
  },
  intro: {
    lead: "Wan 3.0 ist das Videomodell von Alibaba. Auf {{appName}} läuft es über {{provider}} in unserer offenen Stufe: Text oder ein Startbild rein, {{minSeconds}} bis {{maxSeconds}} Sekunden raus, {{resolutions}}, mit eigenem Ton. Ab {{lowRate}} Credits pro Sekunde.",
    p2: "Klare Antwort auf die Suche, die die meisten herführt: Wan 3.0 ist auf {{appName}} nicht unzensiert. Denselben Modellnamen betreiben verschiedene Anbieter nach verschiedenen Regeln. Unten: diese Regeln, ein harmloses Storyboard Schritt für Schritt zu Clips, jede Eingabe, echte Kosten und die Grenzen.",
    unavailable:
      "Wan 3.0 ist auf dieser Instanz gerade nicht verfügbar. Die Fakten zu den Anbieterregeln gelten trotzdem; Preise erscheinen nur für verfügbare Modelle.",
  },
  policy: {
    title: "Ist Wan 3.0 unzensiert? Kommt auf den Anbieter an",
    intro:
      "Die Gewichte eines Modells sind das eine. Die Regeln des Dienstes, der sie ausführt, das andere. Geprüft am 3. Dezember 2026:",
    ours: "Auf {{appName}}: Wan 3.0 läuft über {{provider}} und liegt in unserer offenen Stufe. Wir setzen keinen eigenen Filter, aber die Moderation des Anbieters greift. Ein abgelehnter Auftrag kostet dich nichts.",
    openrouter:
      "OpenRouter: Die Nutzungsbedingungen verlangen, dass du die Bedingungen des jeweiligen Modells und Anbieters einhältst, und erlauben OpenRouter, Eingaben zu prüfen. Für Wan 3.0 nennt OpenRouter Alibaba als Anbieter.",
    venice:
      "Venice.ai: Die öffentliche Modellliste markiert die eigenen Wan-3.0-Varianten als unzensiert. {{appName}} leitet Wan 3.0 derzeit nicht über Venice, die Markierung gilt hier also nicht.",
    takeaway:
      "„Wan 3.0 unzensiert“ ist also eine Eigenschaft des Dienstes, nicht des Modellnamens. Prüf, wer deinen Auftrag tatsächlich ausführt.",
    uncensoredHere:
      "Du brauchst heute unzensierte Ergebnisse auf {{appName}}? Nimm die unzensierten Bildmodelle (Lustify v8, Chroma) und die unzensierten Chatmodelle. Explizite Videos gibt es nicht.",
    lustifyLink: "Guide zu Lustify v8: unzensierte, fotorealistische Bilder",
  },
  inputs: {
    title: "Eingaben und Einstellungen im Einzelnen",
    intro:
      "Was der Videogenerator auf dieser Route an Wan 3.0 übergibt. Im Chat kann die KI Prompt, Modell und Bilder übergeben; Länge, Auflösung und Seitenverhältnis bleiben auf Standard.",
    colInput: "Eingabe",
    colStatus: "Status",
    colNote: "Gut zu wissen",
    status: {
      works: "Wirkt",
      notAvailable: "Nicht verfügbar",
      generatorOnly: "Nur im Videogenerator",
      notForwarded: "Wird nicht übergeben",
      notCovered: "Hier nicht abgedeckt",
      alwaysOn: "Immer an",
      off: "Aus",
    },
    rows: {
      prompt: {
        name: "Text-Prompt",
        note: "Bis 2.000 Zeichen. Motiv, Handlung, Kamera, Licht, Ton.",
      },
      firstFrame: {
        name: "Startbild",
        note: "Wird zum ersten Frame. Das ist Bild zu Video.",
      },
      lastFrame: {
        name: "Endbild",
        note: "Legt den letzten Frame fest. Das Modell animiert vom Start zum Ende.",
      },
      references: {
        name: "Referenzvideo oder -audio",
        note: "OpenRouter listet Video- und Audioeingaben für Wan 3.0. Auf dieser Route haben wir sie nicht geprüft, daher baut dieser Guide nicht darauf.",
      },
      negative: {
        name: "Negativ-Prompt",
        note: "Das Feld gibt es im Videogenerator, auf dieser Route wird es aber nicht übergeben. Formulier lieber, was du sehen willst.",
      },
      duration: {
        name: "Länge",
        note: "{{minSeconds}} bis {{maxSeconds}} Sekunden. Der Chat fragt {{chatSeconds}} Sekunden an.",
      },
      resolution: {
        name: "Auflösung",
        note: "{{resolutions}}. Höher kostet mehr pro Sekunde.",
      },
      aspect: {
        name: "Seitenverhältnis",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Ton",
        note: "Auf dieser Route entsteht bei jedem Clip eigener Ton zusammen mit dem Bild.",
      },
    },
  },
  workflow: {
    title: "Workflow: Aus einem harmlosen Storyboard werden drei Clips",
    intro:
      "Beispielprojekt: ein Auftakt aus drei Einstellungen für einen Kurzfilm über einen Leuchtturmwärter. Nichts Drastisches. Die Shotliste unten ist eine Beispieleingabe; ein Ergebnis zeigen wir nicht, weil jeder Durchlauf anders ausfällt.",
    storyboardLabel: "Beispiel-Storyboard (deine Eingabe)",
    shots: {
      one: "Einstellung 1, Totale: ein weißer Leuchtturm auf einer Felsspitze in der Dämmerung, Wellen darunter, langsame Fahrt nach vorn, Wind und Möwen.",
      two: "Einstellung 2, Nah: wettergegerbte Hände reißen ein Streichholz an und entzünden eine Öllampe, warmes Flackern, das Zischen der Flamme.",
      three:
        "Einstellung 3, Totale: der Lichtkegel streicht über die dunkle See, statische Kamera, leises Brummen und ferne Brandung.",
    },
    steps: {
      write: {
        title: "Eine Einstellung, ein Prompt",
        body: "Schreib jede Einstellung als eigenen Clip: Motiv, Handlung, Kamerabewegung, Licht, Ton. Wan 3.0 erzeugt Ton, also nenn den Ton, den du willst.",
      },
      frames: {
        title: "Optional: jede Einstellung mit Startbild",
        body: "Erstell pro Einstellung ein Standbild mit einem Bildmodell und häng es als Startbild an. Dieselbe Farbwelt in jedem Standbild hält die Einstellungen zusammen. Ein Endbild nimmst du, wenn der letzte Frame genau sitzen muss.",
      },
      draft: {
        title: "Günstig skizzieren",
        body: "Lass alle drei Einstellungen zuerst in {{lowRes}} und {{draftSeconds}} Sekunden laufen. Das kostet {{draftTotal}} Credits ({{draftTotalPrice}}) für alle drei. Prompts hier korrigieren, nicht im finalen Render.",
      },
      final: {
        title: "Die guten final rendern",
        body: "Lass die abgenommenen Prompts im Videogenerator in {{finalRes}} und {{finalSeconds}} Sekunden noch einmal laufen: {{finalTotal}} Credits ({{finalTotalPrice}}) für drei Einstellungen.",
      },
      edit: {
        title: "Im Schnittprogramm zusammensetzen",
        body: "Lad die Clips herunter und schneide sie in einem beliebigen Videoschnittprogramm zusammen. {{appName}} fügt keine Clips zusammen.",
      },
    },
    generatorLink: "Videogenerator mit Wan 3.0 öffnen",
  },
  cost: {
    title: "Was Wan 3.0 hier kostet",
    intro:
      "Credits pro Sekunde mal Sekunden. Die Sätze unten enthalten unsere Marge von {{markup}} %. 1 Credit = {{creditValue}}.",
    colResolution: "Auflösung",
    colRate: "Credits pro Sekunde",
    colChat: "Clip mit {{chatSeconds}} s",
    colLong: "Clip mit {{maxSeconds}} s",
    defaultResolution: "Standard des Anbieters",
    reported:
      "Wan 3.0 läuft über OpenRouter, das pro Auftrag die tatsächlichen Anbieterkosten meldet. Wir berechnen diese Kosten plus unsere Marge, die Endabrechnung kann also unter oder über diesen Listenpreisen liegen.",
    failed:
      "Credits werden erst abgebucht, wenn ein Clip geliefert ist. Fehlgeschlagener Auftrag, abgelehnter Prompt, Zeitüberschreitung: keine Kosten.",
    plans:
      "Abos ab {{subPrice}} im Monat. Credit-Pakete stocken jedes Abo auf.",
    pricingLink: "Abos und Credit-Pakete ansehen",
  },
  decide: {
    title: "Wan 3.0 oder ein anderes Videomodell?",
    intro: "Entscheide nach den Daten, die du brauchst, nicht nach dem Hype.",
    use: "Wan 3.0 nimmst du für lange Einstellungen bis {{maxSeconds}} Sekunden, Start- und Endbild, Ton im selben Durchgang und {{highRes}} als Obergrenze.",
    compare:
      "Du wägst es gegen Seedance 2.5 ab? Der direkte Vergleich stellt beide nebeneinander und rechnet dieselben Aufgaben durch.",
    compareLink: "Seedance vs Wan: der Entscheidungs-Guide",
    allLink: "Alle Videomodelle im Vergleich, mit Preisen",
  },
  limits: {
    title: "Die Grenzen, ohne Umschweife",
    intro: "Kenn sie, bevor du Credits ausgibst.",
    filter:
      "Offene Stufe: wir zensieren selbst nicht, aber die Moderation des Anbieters greift. Explizite Inhalte können vorher abgelehnt werden.",
    chat: "Im Chat bleiben Länge, Auflösung und Seitenverhältnis auf Standard. Volle Kontrolle hast du im Videogenerator.",
    time: "Ein Clip braucht etwa eine bis mehrere Minuten.",
    references:
      "Hier sind nur Start- und Endbild abgedeckt. Weitere Referenzeingaben, die Anbieter listen, sind auf dieser Route nicht geprüft.",
    legacy:
      "Ältere Wan-Versionen ({{legacyNames}}) sind als veraltet markiert und fehlen in diesem Guide.",
    stitch:
      "Ein Clip pro Anfrage. Filme aus mehreren Einstellungen schneidest du selbst.",
    callout:
      "Unzensiert ist unser Versprechen für Chat und für die eigens unzensierten Bildmodelle. Video läuft auf {{appName}} mit Modellen großer Labs und den Filtern ihrer Anbieter.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Ist Wan 3.0 unzensiert?",
      a: "Nicht auf {{appName}}. Hier läuft es über {{provider}} in unserer offenen Stufe, mit der Moderation des Anbieters. Venice.ai markiert die eigenen Wan-3.0-Varianten als unzensiert, aber {{appName}} nutzt diese Route nicht. Für unzensierte Ergebnisse nimm hier die unzensierten Bild- und Chatmodelle.",
    },
    length: {
      q: "Wie lang kann ein Clip mit Wan 3.0 sein?",
      a: "{{minSeconds}} bis {{maxSeconds}} Sekunden pro Clip auf dieser Route. Eine Chat-Anfrage nimmt {{chatSeconds}} Sekunden; längere Clips stellst du im Videogenerator ein.",
    },
    cost: {
      q: "Was kostet Wan 3.0?",
      a: "Von {{lowRate}} Credits pro Sekunde in {{lowRes}} bis {{highRate}} in {{highRes}}, Marge inklusive. Ein Clip mit {{chatSeconds}} Sekunden in {{lowRes}} kostet {{chatLowCredits}} Credits ({{chatLowPrice}}).",
    },
    image: {
      q: "Kann Wan 3.0 mein Bild animieren?",
      a: "Ja. Häng das Bild im Chat an oder setz es im Videogenerator als Startbild. Ein zweites Bild als Endbild legt das Ende fest.",
    },
    audio: {
      q: "Macht Wan 3.0 Ton?",
      a: "Ja. Diese Route erzeugt bei jedem Clip eigenen Ton. Beschreib den Ton im Prompt.",
    },
    negative: {
      q: "Funktioniert der Negativ-Prompt mit Wan 3.0?",
      a: "Auf dieser Route nicht: Das Feld wird nicht übergeben. Beschreib stattdessen, was du sehen willst.",
    },
    older: {
      q: "Was ist mit Wan 2.x?",
      a: "Ältere Wan-Versionen sind auf {{appName}} als veraltet markiert. Im aktuellen Angebot hat Wan 3.0 sie ersetzt.",
    },
    imageLink: "Unzensierter KI-Bildgenerator: Modelle und Preise live",
    faqLink: "FAQ zu unzensierter KI: klare Antworten",
  },
  sources: {
    title: "Quellen",
    intro: "Primärquellen, geprüft am 3. Dezember 2026.",
    items: {
      openrouterModel:
        "OpenRouter, Modellseite Wan 3.0: Anbieter, Eingaben, Längen, Auflösungen, Listenpreis.",
      openrouterTerms:
        "OpenRouter-Nutzungsbedingungen: Modell- und Anbieterbedingungen gelten, Prüfung von Eingaben.",
      veniceModels:
        "Venice-API, Live-Liste der Videomodelle: Markierung „uncensored“ bei den eigenen Wan-3.0-Varianten.",
      registry:
        "Unsere Videomodell-Registry (Open Source): Route, Stufe, Längen, Sätze, Ton.",
    },
  },
  cta: {
    title: "Erst das Storyboard. Dann rendern.",
    subtitle:
      "Wan 3.0 ist im Videogenerator schon ausgewählt. Skizzieren in {{lowRes}}, fertigstellen in {{highRes}}.",
    generate: "Wan 3.0 öffnen",
    compare: "Seedance vs Wan",
  },
};
