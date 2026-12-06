import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 vs Wan 3.0: welches Modell? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash oder Wan 3.0? Dieselben Aufgaben durchgerechnet, Längen, Auflösungen, Frames, Anbieterregeln und was zu deiner Szene passt.",
    category: "Modellvergleich",
    imageAlt: "{{appName}}: Seedance 2.5 und Wan 3.0 im Vergleich",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 unzensiert, Wan 3 uncensored, bestes KI-Videomodell für Kreative, KI-Video Preis pro Sekunde, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modellvergleich",
    readTime: "8 Min. Lesezeit",
    title: "Seedance 2.5 vs Wan 3.0: welches Modell für deine Einstellung",
    subtitle:
      "Zwei Videomodell-Familien, drei Routen, ein Guthaben. Preise für dieselben Aufgaben, die Daten, auf die es Kreativen ankommt, und wer was filtert.",
  },
  intro: {
    lead: "Kurz gesagt. Günstigste Skizze: {{cheapSketch}}. Höchste Auflösung hier: {{hiResPick}}. Festes Endbild: {{endFramePick}}. Alle {{count}} laufen in unserer offenen Stufe mit den Filtern ihrer Anbieter, keines ist auf {{appName}} also unzensiert.",
    p2: "Unten: die Daten nebeneinander aus unserer Registry, dieselben vier Aufgaben auf jedem Modell durchgerechnet, Empfehlungen für typische kreative Aufgaben, die Anbieterregeln hinter den Suchen nach „uncensored“ und die Grenzen.",
    unavailable:
      "Einige dieser Modelle sind auf dieser Instanz gerade nicht verfügbar. Die Tabellen zeigen nur verfügbare.",
  },
  specs: {
    title: "Direkt nebeneinander",
    intro:
      "Live aus unserer Modellregistry. Sätze inklusive unserer Marge von {{markup}} %. 1 Credit = {{creditValue}}.",
    colSpec: "Merkmal",
    rows: {
      provider: "Läuft über",
      tier: "Filterstufe hier",
      input: "Eingabe",
      frames: "Frame-Steuerung",
      length: "Länge",
      resolution: "Auflösung",
      aspect: "Seitenverhältnisse",
      audio: "Ton",
      negative: "Negativ-Prompt",
      rateLow: "Credits pro Sekunde, niedrigste Auflösung",
      rateHigh: "Credits pro Sekunde, höchste Auflösung",
    },
    inputText: "Text",
    inputImage: "Text oder Startbild",
    framesBoth: "Start- und Endbild",
    framesFirst: "Nur Startbild",
    framesNone: "Keine",
    seconds: "{{min}} bis {{max}} s",
    audioYes: "Eigener Ton, bei jedem Clip",
    audioNo: "Stumm",
    negativeYes: "Wird übergeben",
    negativeNo: "Wird nicht übergeben",
    higherTiers:
      "OpenRouter listet für Seedance 2.5 auch 1080p und 4K. Unsere Route bietet sie noch nicht an, deshalb fehlen sie in dieser Tabelle.",
  },
  jobs: {
    title: "Dieselben vier Aufgaben, auf jedem Modell durchgerechnet",
    intro:
      "Listenpreis pro Clip, Marge inklusive. Längen rasten auf das ein, was das jeweilige Modell unterstützt.",
    colJob: "Aufgabe",
    sketch: "Skizze: {{seconds}} s in {{resolution}}",
    social: "Social-Clip: {{seconds}} s in {{resolution}}",
    long: "Lange Einstellung: {{seconds}} s in {{resolution}}",
    top: "Das Maximum dieser Route: längster Clip, höchste Auflösung",
    topCell: "{{seconds}} s in {{resolution}}",
    note: "OpenRouter-Routen rechnen die tatsächlich gemeldeten Anbieterkosten plus unsere Marge ab; die Venice-Route rechnet ihren Listensatz ab. Die Endabrechnung kann leicht von diesen Zahlen abweichen. Fehlgeschlagene oder abgelehnte Aufträge kosten nichts.",
  },
  test: {
    title: "Selbst testen, bevor du dich festlegst",
    intro:
      "Daten sagen dir nicht, welcher Look dir gefällt. Lass einen Prompt auf jedem Modell mit Skizzen-Einstellungen laufen und vergleiche.",
    label: "Beispiel-Prompt für den Test (deine Eingabe, keine Modellausgabe)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Eine Skizze auf jedem der {{count}} Modelle kostet zusammen {{testTotal}} Credits ({{testTotalPrice}}).",
    generatorLink: "Videogenerator öffnen",
  },
  picks: {
    title: "Welches Modell für welche Aufgabe",
    intro:
      "Regeln statt Geschmack. Jede Empfehlung wird aus den Daten oben berechnet und bleibt so auch dann richtig, wenn sich das Angebot ändert.",
    pickLine: "Empfehlung: {{names}}",
    none: "Heute keines der drei auf unseren Routen.",
    hiRes: {
      title: "Portfolio-Stück in höchster Auflösung",
      body: "Wenn der Clip das Endprodukt ist und die Auflösung am meisten zählt.",
    },
    endFrame: {
      title: "Eine Einstellung, die auf einem exakten Bild enden muss",
      body: "Loops, Enthüllungen, Übergänge in die nächste Einstellung. Du brauchst ein festes Endbild.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Kinoformat mit schwarzen Balken, ohne später zu beschneiden.",
    },
    sketch: {
      title: "Günstigste Skizzen",
      body: "Bewegung und Bildausschnitt in Menge testen, bevor das echte Rendering läuft.",
    },
    longCheap: {
      title: "Lange Einstellung mit kleinem Budget",
      body: "Der niedrigste Listenpreis für eine lange Einstellung in 720p.",
    },
    negative: {
      title: "Du arbeitest mit Negativ-Prompt",
      body: "Nur Routen, die das Feld Negativ-Prompt an den Anbieter übergeben.",
    },
  },
  claims: {
    title: "Was die Labs versprechen und was unsere Routen zeigen",
    intro:
      "Herstellerangaben, geprüft am 3. Dezember 2026. Sie beschreiben die Modelle, nicht das, was du bei jedem Dienst bekommst.",
    seedance:
      "ByteDance Seed beschreibt Seedance 2.5 als gebaut für Geschichten in 30 Sekunden, mit Referenzsteuerung, Bearbeitung und der Option, einen Clip zweimal zu verlängern.",
    wan: "OpenRouter beschreibt Wan 3.0 als Text zu Video, Bild zu Video und referenzgeführtes Video, 2 bis 30 Sekunden, 480p bis 1080p.",
    ours: "Auf {{appName}} nehmen alle drei Routen Text plus ein Startbild; Seedance 2.5 und Wan 3.0 auch ein Endbild. Videobearbeitung, Clip-Verlängerung und Referenzvideos gibt es hier nicht.",
  },
  policy: {
    title: "„Seedance uncensored“, „Wan 3 uncensored“: die Regeln der Anbieter",
    intro:
      "Gefiltert wird von dem Dienst, der den Auftrag ausführt. Geprüft am 3. Dezember 2026:",
    ours: "Auf {{appName}}: Alle {{count}} Modelle liegen in unserer offenen Stufe. Wir zensieren selbst nicht, die Moderation des Anbieters greift, und ein abgelehnter Auftrag kostet nichts.",
    openrouter:
      "OpenRouter (Seedance 2.5 über ByteDance Seed, Wan 3.0 über Alibaba): Die Nutzungsbedingungen verlangen, die Bedingungen von Modell und Anbieter einzuhalten, und erlauben, Eingaben zu prüfen.",
    venice:
      "Venice.ai (unsere Route für Seedance 2.5 Flash): Die öffentliche Modellliste markiert die eigenen Wan-3.0-Varianten als unzensiert, die Seedance-Varianten nicht. Wir leiten Wan 3.0 nicht über Venice, die Markierung gilt auf {{appName}} also nicht.",
    takeaway:
      "Unzensierte Ergebnisse auf {{appName}} heißen heute: die unzensierten Chatmodelle und die eigens unzensierten Bildmodelle. Explizite Videos gibt es nicht.",
    lustifyLink: "Guide zu Lustify v8: unzensierte, fotorealistische Bilder",
  },
  limits: {
    title: "Die Grenzen, ohne Umschweife",
    intro: "Kenn sie, bevor du Credits ausgibst.",
    chat: "Im Chat bleiben Länge, Auflösung und Seitenverhältnis auf Standard ({{chatSeconds}} Sekunden). Im Videogenerator stellst du alles ein.",
    time: "Ein Clip braucht etwa eine bis mehrere Minuten. Eine Zeitüberschreitung kostet nichts.",
    stitch: "Ein Clip pro Anfrage. Längere Filme schneidest du selbst.",
    taste:
      "Bildqualität bewerten wir nicht. Lass den Test-Prompt laufen und urteile selbst.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 oder Wan 3.0: was ist besser?",
      a: "Kommt auf die Einstellung an. Höchste Auflösung hier: {{hiResPick}}. Festes Endbild: {{endFramePick}}. Günstigste Skizze: {{cheapSketch}}. Lass denselben Prompt mit Skizzen-Einstellungen auf jedem laufen, für zusammen {{testTotal}} Credits, und entscheide nach Augenschein.",
    },
    uncensored: {
      q: "Ist Seedance 2.5 oder Wan 3.0 unzensiert?",
      a: "Nicht auf {{appName}}. Alle {{count}} Routen liegen in unserer offenen Stufe mit den Filtern ihrer Anbieter. Venice.ai markiert die eigenen Wan-3.0-Varianten als unzensiert, aber {{appName}} leitet Wan 3.0 nicht über Venice.",
    },
    flash: {
      q: "Was unterscheidet Seedance 2.5 und Seedance 2.5 Flash?",
      a: "Hier läuft Flash über Venice.ai, nimmt nur ein Startbild und übergibt den Negativ-Prompt. Seedance 2.5 läuft über OpenRouter und nimmt Start- und Endbild. Die Sätze vergleichst du in der Tabelle oben.",
    },
    length: {
      q: "Welches Modell macht die längsten Clips?",
      a: "Alle drei schaffen auf unseren Routen {{longest}} Sekunden pro Clip. Die Länge stellst du im Videogenerator ein; der Chat fragt {{chatSeconds}} Sekunden an.",
    },
    artist: {
      q: "Darf ich die Clips kommerziell nutzen?",
      a: "Unsere Modellseiten führen die kommerzielle Nutzung bei allen drei als unklar, weil die Bedingungen nicht bestätigt sind oder der Host sie einschränkt. Lies die Bedingungen der Anbieter, bevor du damit erstellte Arbeiten verkaufst.",
    },
    wanLink: "Guide zu Wan 3.0: vom Storyboard zum Video",
    imageLink: "Unzensierter KI-Bildgenerator: alle Modelle mit Preis pro Bild",
    allLink: "Alle Videomodelle im Vergleich, mit Preisen",
    faqLink: "FAQ zu unzensierter KI: klare Antworten",
  },
  sources: {
    title: "Quellen",
    intro: "Primärquellen, geprüft am 3. Dezember 2026.",
    items: {
      seed: "ByteDance Seed, Seite zu Seedance 2.5: Herstellerbeschreibung, Clips mit 30 Sekunden, Verlängerung.",
      openrouterSeedance:
        "OpenRouter, Modellseite Seedance 2.5: Anbieter, Eingaben, Auflösungsstufen, Listenpreis.",
      openrouterWan:
        "OpenRouter, Modellseite Wan 3.0: Anbieter, Eingaben, Längen, Listenpreis.",
      openrouterTerms:
        "OpenRouter-Nutzungsbedingungen: Modell- und Anbieterbedingungen gelten, Prüfung von Eingaben.",
      veniceModels:
        "Venice-API, Live-Liste der Videomodelle: Daten zu Seedance 2.5 Flash, Markierungen „uncensored“.",
      registry:
        "Unsere Videomodell-Registry (Open Source): Routen, Stufen, Längen, Sätze.",
    },
  },
  cta: {
    title: "Erst testen. Dann wählen.",
    subtitle:
      "Alle drei Modelle auf einem Guthaben, mit voller Kontrolle im Videogenerator.",
    generate: "Videogenerator öffnen",
    wan: "Guide zu Wan 3.0 lesen",
  },
};
