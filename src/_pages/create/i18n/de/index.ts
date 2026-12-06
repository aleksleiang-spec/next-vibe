import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "KI-Generierung",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Medienstudio",
  navName: "Studio",
  hub: {
    metaTitle: "Unzensiertes KI-Medienstudio: Bild, Video, Stimme, Musik",
    metaDescription:
      "Erstelle KI-Bilder, Videos, Musik, Soundeffekte, Sprache und Transkripte in einem Studio. Unzensierte und Mainstream-Modelle direkt vergleichen, Abrechnung pro Ergebnis.",
    keywords:
      "KI-Medienstudio, unzensierter KI-Bildgenerator, KI-Videogenerator, KI-Musikgenerator, Text zu Sprache, Sprache zu Text",
    title: "Medienstudio",
    subtitle:
      "{{count}} Werkzeuge. Alle großen Modelle, unzensierte inklusive. Du zahlst pro Ergebnis und behältst alles, was du erstellst.",
    from: "Ab {{price}}",
    free: "Kostenlos",
    models: "{{count}} Modelle",
    voices: "{{count}} Stimmen",
    open: "Öffnen",
  },
  asyncProgress:
    "Läuft. Video, Musik und Soundeffekte brauchen meist ein bis drei Minuten. Den Fortschritt siehst du auch in deinem Verlauf.",
  ooc: {
    title: "Gratis-Credits reichen nicht",
    need: "Dieser Lauf kostet {{amount}} Credits.",
    description:
      "Ein kostenloses Konto bekommt {{signedIn}} Credits im Monat, {{max}} mit Newsletter. Nach der Anmeldung bist du wieder hier, deine Einstellungen bleiben erhalten.",
    signUp: "Kostenlos registrieren",
    defaults: "Günstigere Einstellungen",
    haveAccount: "Schon ein Konto?",
    logIn: "Anmelden",
  },
  moreOptions: "Weitere Optionen",
  modelDefault: "Automatisch",
  model: "Modell",
  voice: "Stimme",
  estimate: "Geschätzte Kosten",
  credits: "{{amount}} Credits",
  failed: "Erstellung fehlgeschlagen",
  historyError:
    "Dein Studioverlauf lässt sich gerade nicht öffnen. Versuch es erneut.",
  unavailable: "Für dieses Format ist gerade kein Modell verfügbar.",
  file: "Audiodatei",
  language: "Sprache der Aufnahme",
  languageAuto: "Automatisch erkennen",
  needsImage: "Braucht ein Eingabebild",
  commercialUse: {
    compare: "Alle Modelle nach Lizenz",
    title: "Kommerzielle Nutzung je Modell",
    intro:
      "Die Lizenz des Modells entscheidet, was du mit dem Ergebnis machen darfst, etwa in einer Anzeige oder einem Kundenprojekt. Prüf den Status, bevor du veröffentlichst.",
    showAll:
      "Alle {{count}} Modelle nach Lizenz ({{allowed}} erlauben kommerzielle Nutzung)",
  },
  referenceAudio: "URL der Audiovorlage",
  durationSeconds: "Aufnahmelänge in Sekunden",
  duration: "Dauer",
  ratio: "Seitenverhältnis",
  size: "Größe",
  quality: "Qualität",
  reference: "URL des Referenzbilds",
  startImageRequired:
    "Dieses Modell animiert ein Bild. Füge ein Startbild hinzu, um zu generieren.",
  lastFrame: "URL des Schlussbilds",
  creating: "In Arbeit · {{seconds}} s",
  submitImage: "Bild erstellen",
  submitVideo: "Video erstellen",
  submitMusic: "Musik erstellen",
  submitSound: "Sound erzeugen",
  submitEdit: "Bild bearbeiten",
  submitUpscale: "Bild hochskalieren",
  imageModes: {
    label: "Bildwerkzeuge",
    generate: "Erstellen",
    edit: "Bearbeiten",
    upscale: "Hochskalieren",
  },
  editSource: "Bild zum Bearbeiten",
  upscaleSource: "Bild zum Hochskalieren",
  sourceHint:
    "Füge einen direkten Link zu einer PNG-, JPEG- oder WebP-Datei ein, oder öffne ein Ergebnis in deinem Verlauf und tippe auf Bearbeiten oder Hochskalieren.",
  noEditModels: "Gerade ist kein Modell zur Bildbearbeitung verfügbar.",
  submitSpeech: "Sprache erzeugen",
  submitTranscribe: "Audio transkribieren",
  meteredCost: "Für die Abrechnung zählt der vom Anbieter gemeldete Verbrauch.",
  estimatePending: "Füge eine Audiodatei für die Kostenschätzung hinzu.",
  needsCredits: "Braucht {{amount}} Credits",
  units: {
    image: "{{amount}} Credits / Bild",
    video: "{{amount}} Credits / Sek.",
    music: "{{amount}} Credits / Stück",
    sound: "{{amount}} Credits / Sek.",
    speech: "{{amount}} Credits / 1.000 Zeichen",
    transcribe: "{{amount}} Credits / Min.",
    tokenImage: "≈ {{amount}} Credits / Bild",
  },
  kinds: {
    image: {
      label: "Bild",
      tab: "Bild",
      pitch:
        "Text zu Bild, Fotos bearbeiten oder vierfach hochskalieren. Fotorealistisch, Anime, Kunst, was immer du beschreibst.",
      title: "Bild erstellen",
      metaTitle: "Unzensierter KI-Bildgenerator | {{appName}}",
      metaDescription:
        "Bilder aus Text erzeugen oder Fotos bearbeiten: unzensierte, offene und Mainstream-Modelle auf einem Guthaben. Gratis-Credits ohne Anmeldung.",
      description:
        "Erzeuge Bilder aus Text, bearbeite Fotos oder skaliere sie hoch, mit unzensierten, offenen und Mainstream-Modellen auf einem Guthaben.",
      keywords: "unzensierter KI-Bildgenerator, KI-Kunst, Text zu Bild",
    },
    video: {
      label: "Video",
      tab: "Video",
      pitch:
        "Aus Text oder einem Startbild wird ein Clip. Länge, Format und Auflösung bestimmst du.",
      title: "Video erstellen",
      metaTitle: "KI-Videogenerator: Live-Modelle | {{appName}}",
      metaDescription:
        "Videoclips aus Text oder Startbild, mit führenden Modellen und ohne Wasserzeichen von uns. Länge, Format und Auflösung wählst du. Bezahlt wird pro Clip.",
      description:
        "Erzeuge Videoclips aus Text oder Startbild mit voller Kontrolle über Länge, Seitenverhältnis und Auflösung.",
      keywords:
        "KI-Videogenerator, unzensierter KI-Videogenerator, Text zu Video, Bild zu Video",
    },
    music: {
      label: "Musik",
      tab: "Musik",
      pitch:
        "Ein kompletter Track aus einem Prompt: Stimmung, Genre, Instrumente, Länge.",
      title: "Musik komponieren",
      metaTitle: "KI-Musikgenerator: {{appName}}",
      metaDescription:
        "Ein kompletter Track aus einem Prompt: Stimmung, Genre, Instrumente und Länge. Mehrere Musikmodelle in einem Studio. Bezahlt wird pro Ergebnis.",
      description: "Bestimme Stimmung, Instrumente und Länge deines Stücks.",
      keywords: "KI-Musikgenerator, Text zu Musik, KI-Song",
    },
    sound: {
      label: "Sound",
      tab: "Sound",
      pitch:
        "Schritte, Regen, Explosionen, UI-Klicks. Beschreib das Geräusch, der Clip ist in Sekunden da.",
      title: "Soundeffekt erzeugen",
      metaTitle: "KI-Soundeffekt-Generator | {{appName}}",
      metaDescription:
        "Geräusch beschreiben, Clip in Sekunden bekommen: Foley, Atmo, Einschläge, UI-Klicks. ElevenLabs und offene Modelle direkt im Vergleich. Abrechnung pro Sekunde Audio.",
      description: "Geräusch beschreiben, Länge wählen, Clip herunterladen.",
      keywords:
        "KI-Soundeffekt-Generator, Text zu Soundeffekt, SFX-Generator, Foley",
    },
    speech: {
      label: "Stimme",
      tab: "Stimme",
      pitch:
        "Dein Skript, vorgelesen von natürlichen Stimmen in vielen Sprachen.",
      title: "Text vertonen",
      metaTitle: "KI-Sprachausgabe: {{appName}}",
      metaDescription:
        "Skript einfügen, Stimme wählen, Audio herunterladen. Natürliche KI-Stimmen in vielen Sprachen von mehreren Anbietern. Bezahlt wird pro Ergebnis.",
      description: "Wähle die Stimme, die dein Skript vorlesen soll.",
      keywords: "Text zu Sprache, KI-Stimme, TTS",
    },
    transcribe: {
      label: "Transkript",
      tab: "Text",
      pitch:
        "Aufnahme hochladen, sauberen Text zurückbekommen. Als Datei herunterladen.",
      title: "Aufnahme transkribieren",
      metaTitle: "KI-Transkription online: Audio zu Text | {{appName}}",
      metaDescription:
        "Audio hochladen und Sprache in sauberen, herunterladbaren Text in vielen Sprachen transkribieren. Whisper und Deepgram online vergleichen, pro Ergebnis.",
      description:
        "Verwandle eine Aufnahme in ein Transkript zum Herunterladen.",
      keywords: "Sprache zu Text, KI-Transkription, Audio zu Text",
    },
  },
  answer: {
    faqTitle: "Häufige Fragen",
    table: {
      colModel: "Modell",
      colTier: "Filterstufe",
      colInput: "Eingabe",
      colCost: "Preis",
      imageRequired: "Bild erforderlich",
      textOrImage: "Text-Prompt",
    },
    links: {
      abliterated: "Abliterierte Modelle online: direkt im Browser testen",
      noSignUp: "Unzensierter KI-Chat ohne Anmeldung: Gast-Credits",
      api: "Unzensierte KI-API: OpenAI- und Anthropic-kompatibel",
      faq: "Unzensierte KI: Fragen und klare Antworten",
    },
    image: {
      heading: "Unzensierter KI-Bildgenerator: Modelle, Stufen und Preise",
      lead: "{{appName}} betreibt {{uncensoredCount}} unzensierte KI-Bildmodelle neben offenen und Mainstream-Modellen, {{modelCount}} insgesamt, ab {{uncensoredPrice}} pro unzensiertem Bild. Kein Weichzeichner. Starte als Gast mit {{guestCredits}} Gratis-Credits im Monat, ganz ohne Anmeldung, oder nutze dieselben Modelle über die /v1-Bild-API, mit jedem Plan ab {{subPrice}} im Monat. Im Chat laufen auf demselben Guthaben abliterierte Modelle und UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
      tableTitle: "Alle {{modelCount}} Live-Bildmodelle im Vergleich",
      guideLink:
        "Der komplette Ratgeber zum unzensierten KI-Bildgenerator, mit Empfehlungen je Aufgabe",
      faq: {
        uncensored: {
          q: "Welche Bildmodelle sind wirklich unzensiert?",
          a: "Die {{uncensoredCount}} Modelle, die in der Tabelle oben als unzensiert markiert sind. Am günstigsten ist {{uncensoredName}} mit {{uncensoredPrice}} pro Bild. Freigeschaltet werden sie nach einer einmaligen 18+-Bestätigung.",
        },
        free: {
          q: "Kann ich den unzensierten KI-Bildgenerator ohne Anmeldung nutzen?",
          a: "Ja. Gäste bekommen jeden Monat {{guestCredits}} Gratis-Credits, ganz ohne Konto. Mit einem kostenlosen Konto sind es bis zu {{freeCredits}} Credits im Monat, mit Newsletter {{maxCredits}}.",
        },
        api: {
          q: "Sind diese Bildmodelle über eine API verfügbar?",
          a: "Ja. Dieselben Bildmodelle laufen über unsere OpenAI-kompatiblen Endpunkte /v1/images/generations und /v1/images/edits. Jeder Kauf schaltet API-Schlüssel frei, Pläne ab {{subPrice}} im Monat.",
        },
      },
    },
    video: {
      heading: "Gibt es hier einen unzensierten KI-Videogenerator?",
      lead: "Ja, für Nacktheit und sinnliche Szenen. Seedance 2.5 Uncensored und seine schnellere Flash-Fassung zeigen, was Mainstream-Videomodelle verweigern, nach einer einmaligen Bestätigung ab 18. Explizite Sexszenen fallen weiterhin entschärft aus. Alle anderen Videomodelle laufen hinter den Filtern ihrer Labs und Anbieter. Video gibt es ab {{cheapestPrice}} pro Sekunde mit {{cheapestName}}, ohne Wasserzeichen von uns. Für voll explizite Inhalte auf demselben Guthaben nimmst du die unzensierten Bildmodelle oder den unzensierten Chat: abliterierte Modelle und UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
      tableTitle: "Alle {{modelCount}} Live-Videomodelle im Vergleich",
      guideLink:
        "Alle KI-Videogeneratoren im Vergleich: Cliplänge, Ton und Frames",
      faq: {
        uncensored: {
          q: "Gibt es einen unzensierten KI-Videogenerator auf {{appName}}?",
          a: "Ja. Seedance 2.5 Uncensored und Seedance 2.5 Flash Uncensored zeigen nach einer einmaligen Bestätigung ab 18 Nacktheit und sinnliche Szenen. Explizite Sexszenen fallen entschärft aus. Alle anderen Videomodelle laufen hinter den Filtern ihrer Anbieter, und abgelehnte Aufträge kosten nichts.",
        },
        free: {
          q: "Kann ich KI-Videogenerierung ohne Konto testen?",
          a: "Ja. Gäste bekommen {{guestCredits}} Gratis-Credits im Monat, mit kostenlosem Konto {{freeCredits}}, mit Newsletter {{maxCredits}}. Am günstigsten ist gerade {{cheapestName}} mit {{cheapestCredits}} Credits pro Sekunde.",
        },
        api: {
          q: "Kann ich Videos über die API erzeugen?",
          a: "Ja. Dieselben Videomodelle laufen asynchron über POST /v1/videos, abgerechnet vom selben Guthaben. Jeder Kauf schaltet API-Schlüssel frei, Pläne ab {{subPrice}} im Monat.",
        },
      },
    },
  },
};
