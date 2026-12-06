// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/de";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Bild",
    generation: "Generierung",
    ai: "KI",
  },
  post: {
    title: "Bild generieren",
    titleShort: "Bild generieren",
    dynamicTitle: "Bild: {{prompt}}",
    description: "Erstelle ein Bild aus einer Textbeschreibung mit KI",
    form: {
      title: "Bildgenerierung",
      description: "Gib eine Beschreibung ein, um ein Bild zu generieren",
    },
    prompt: {
      label: "Beschreibung",
      description: "Beschreibe das Bild, das du generieren möchtest",
      placeholder: "Ein Sonnenuntergang über einem Bergsee, fotorealistisch...",
    },
    model: {
      label: "Modell",
      description:
        "Bildgenerierungsmodell. Leer lassen, um das konfigurierte Standardmodell zu verwenden.",
    },
    approxCost: "~Credits",
    size: {
      label: "Größe",
      description: "Wähle die Ausgabebildgröße",
      square1024: "Quadrat (1024×1024)",
      landscape1792: "Querformat (1792×1024)",
      portrait1792: "Hochformat (1024×1792)",
    },
    quality: {
      label: "Qualität",
      description: "Wähle die Ausgabebildqualität",
      standard: "Standard",
      hd: "HD",
    },
    aspectRatio: {
      label: "Seitenverhältnis",
      description:
        "Seitenverhältnis des Bildes: 16:9 oder 21:9 Querformat, 9:16 Hochformat, 4:3, 3:4, 3:2, 2:3, 1:1. Leer lassen für quadratisch. Jedes Modell bekommt das nächstliegende Format, das es kann; das Ergebnis nennt die echte Breite, Höhe und das echte Format. Qwen Edit übernimmt beim Bearbeiten einer Vorlage immer deren Format und ignoriert diesen Wert, dort also leer lassen.",
    },
    inputMediaUrl: {
      label: "Referenzbild-URL",
      description:
        "Quellbild für Bild-zu-Bild-Generierung. Das Modell nutzt dies als Ausgangspunkt.",
      placeholder: "https://beispiel.de/bild.jpg",
    },
    download: "Herunterladen",
    dimensionSeparator: "×",
    backButton: {
      label: "Zurück",
    },
    submitButton: {
      text: "Bild generieren",
      label: "Bild generieren",
      loadingText: "Generiere...",
    },
    response: {
      imageUrl: "URL des generierten Bildes",
      creditCost: "Verwendete Credits",
      jobId: "Asynchrone Job-ID",
      width: "Breite (px)",
      height: "Höhe (px)",
      outputAspectRatio: "Seitenverhältnis",
    },
    errors: {
      venicePromptTooLong:
        "Kürze die Bildbeschreibung für Venice von {{length}} auf höchstens {{limit}} Zeichen.",
      referenceNotImage:
        "Der Link auf {{host}} führt zu einer Webseite, nicht zu einer Bilddatei. Nimm einen direkten Bildlink (Rechtsklick aufs Bild, Bildadresse kopieren) oder lade das Bild hoch.",
      referenceUnreachable:
        "Der Bildlink auf {{host}} lädt nicht (HTTP {{status}}). Prüfe den Link oder lade das Bild direkt hoch. Dir wurde nichts berechnet.",
      referenceUnavailable:
        "Das Referenzbild ist nicht verfügbar. Es wurde gelöscht oder gehört zu einem Chat, auf den du keinen Zugriff hast. Nimm ein Bild aus diesem Chat oder lade es neu hoch.",
      validation_failed: {
        title: "Validierungsfehler",
        description: "Bitte überprüfe deine Beschreibung und Einstellungen",
      },
      network_error: {
        title: "Netzwerkfehler",
        description: "Verbindung zum Bildgenerierungsdienst fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Bitte melde dich an, um Bilder zu generieren",
      },
      forbidden: {
        title: "Verboten",
        description: "Du hast keine Berechtigung, diese Funktion zu nutzen",
      },
      not_found: {
        title: "Nicht gefunden",
        description: "Das angeforderte Modell wurde nicht gefunden",
      },
      server_error: {
        title: "Serverfehler",
        description:
          "Ein unerwarteter Fehler ist bei der Bildgenerierung aufgetreten",
      },
      unknown_error: {
        title: "Unbekannter Fehler",
        description: "Ein unbekannter Fehler ist aufgetreten",
      },
      unsaved_changes: {
        title: "Nicht gespeicherte Änderungen",
        description: "Bitte speichere deine Änderungen, bevor du generierst",
      },
      conflict: {
        title: "Konflikt",
        description: "Bei der Bildgenerierung ist ein Konflikt aufgetreten",
      },
      notAnImageModel:
        "Das ausgewählte Modell unterstützt keine Bildgenerierung. Bitte wähle ein Bildmodell.",
      notConfigured:
        "{{label}} ist nicht konfiguriert. Füge {{envKey}} zu deiner .env-Datei hinzu. Hol dir deinen Schlüssel unter {{url}}",
      providerUnavailable:
        "{{label}} ist derzeit nicht verfügbar. Wähle unter {{url}} ein anderes Modell",
      insufficientCredits:
        "Nicht genug Credits. Guthaben: {{balance}}, erforderlich: {{minimum}}",
      balanceCheckFailed: "Kontostand konnte nicht geprüft werden",
      unsupportedSize:
        "Modell {{model}} unterstützt die Größe {{size}} nicht. Unterstützte Größen: {{supported}}",
      unsupportedQuality:
        "Modell {{model}} unterstützt die Qualität {{quality}} nicht. Unterstützte Qualitäten: {{supported}}",
      unsupportedAspectRatio:
        "Modell {{model}} unterstützt das Seitenverhältnis {{aspectRatio}} nicht. Unterstützte Verhältnisse: {{supported}}",
      modelNoReferenceImage:
        "Das Modell {{model}} verarbeitet keine Referenzbilder. Wähle ein Bild-zu-Bild-Modell (dessen Eingaben Bild umfassen), um eine Referenz zu nutzen.",
      generationFailed: "Bildgenerierung fehlgeschlagen",
      generationFailedWithReason: "Bildgenerierung fehlgeschlagen: {{error}}",
      contentRejected:
        "Vom Inhaltsfilter des Bildanbieters abgelehnt: {{error}}. Das ist eine Ablehnung, keine Störung. Formuliere den Prompt um oder wähle ein unzensiertes Modell. Es wurden keine Credits berechnet.",
      providerPromptRejected:
        "Der Bildanbieter hat die Eingabe abgelehnt. Formuliere sie um oder wähle ein anderes Modell. Es wurden keine Credits abgebucht.",
      providerOutage:
        "Der Bildanbieter ist gerade gestört oder überlastet: {{error}}. Das ist eine Störung, keine Ablehnung. Versuch es in einer Minute erneut oder wähle ein anderes Modell. Es wurden keine Credits berechnet.",
      providerError: "Anbieter-Fehler: {{error}}",
      noImageUrl: "Kein Bild-URL vom Anbieter zurückgegeben",
      noImageGenerated:
        "Das Modell hat kein Bild zurückgegeben. Meist wurde der Prompt abgelehnt (zum Beispiel Waffen, reale Personen oder geschützte Figuren) oder die Anfrage wird von diesem Modell nicht unterstützt. Formuliere den Prompt um oder wähle ein anderes Bildmodell. Hinweis: Referenzbilder werden von Text-zu-Bild-Modellen wie diesem nicht verwendet. Für diesen Versuch wurden dir keine Credits berechnet.",
      blankImage:
        "Das Modell hat ein komplett schwarzes Bild geliefert, es wurde verworfen. Dir wurde nichts berechnet. Versuch es erneut oder wähle ein anderes Bildmodell.",
      creditsFailed:
        "Credits für Bildgenerierung konnten nicht abgezogen werden",
      apiKeyNotConfigured: "API-Schlüssel nicht konfiguriert",
      externalServiceError: "Externer Dienst-Fehler: {{message}}",
      requestAborted: "Anfrage wurde abgebrochen",
      requestTimedOut: "Zeitüberschreitung bei der Bildgenerierung",
      requestFailed: "Anfrage fehlgeschlagen: {{message}}",
      pollFailed: "Abfrage fehlgeschlagen mit Status {{status}}",
      nonJsonResponse:
        "Anbieter lieferte keine JSON-Antwort (HTTP {{status}}): {{body}}",
    },
    success: {
      title: "Bild generiert",
      description: "Dein Bild wurde erfolgreich generiert",
    },
  },
  models: modelTranslations,
};
