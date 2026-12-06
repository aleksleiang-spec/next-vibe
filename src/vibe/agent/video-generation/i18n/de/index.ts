import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  tags: {
    video: "Video",
    generation: "Generierung",
    ai: "KI",
  },
  post: {
    title: "Video generieren",
    titleShort: "Video generieren",
    dynamicTitle: "Video: {{prompt}}",
    description: "Generiere ein Video aus einer Textbeschreibung mit KI",
    form: {
      title: "Videogenerierung",
      description: "Gib eine Beschreibung ein, um ein Video zu generieren",
    },
    prompt: {
      label: "Beschreibung",
      description: "Beschreibe das Video, das du generieren möchtest",
      placeholder:
        "Eine kinematografische Aufnahme eines Bergsees bei Sonnenuntergang...",
    },
    model: {
      label: "Modell",
      description:
        "Videogenerierungsmodell. Leer lassen, um das konfigurierte Standardmodell zu verwenden.",
    },
    duration: {
      label: "Dauer",
      description: "Länge des generierten Videoclips",
      short: "Kurz (~5 Sek.)",
      medium: "Mittel (~10 Sek.)",
      long: "Lang (~15 Sek.)",
    },
    aspectRatio: {
      label: "Seitenverhältnis",
      description: "Seitenverhältnis des Ausgabevideos",
    },
    resolution: {
      label: "Auflösung",
      description: "Auflösung des Ausgabevideos",
    },
    frameReferences: {
      label: "Frame-Referenzen",
      description:
        "Referenz-Assets, die das Video steuern. Jeder Eintrag ist { url, role }. role 'first' legt exakt das Anfangsbild fest, role 'last' exakt das Schlussbild (nur bei last_frame-Unterstützung) — Randbilder sind AUSSCHLIESSLICH Bilder, beide MÜSSEN also Bild-URLs sein. role 'reference' (oder leer) ist ein leitendes Asset und darf eine Bild-, Audio- oder Video-URL sein; der Typ wird aus der URL erkannt (.mp4/.webm/.mov als Video, Audiodateien als Audio, sonst Bild). Ein Anfangs- oder Referenzbild schaltet bei Bedarf auf das günstigste bildfähige Modell um.",
      placeholder: "https://beispiel.de/erster-frame.jpg",
    },
    negativePrompt: {
      label: "Negativer Prompt",
      description: "Beschreibe, was das Video nicht enthalten soll.",
      placeholder: "unscharf, schlechte Qualität, verzerrt...",
    },

    download: "Herunterladen",
    generatingNote: "Videogenerierung kann 1–3 Minuten dauern",
    backButton: {
      label: "Zurück",
    },
    submitButton: {
      text: "Video generieren",
      label: "Video generieren",
      loadingText: "Generiere...",
    },
    response: {
      videoUrl: "URL des generierten Videos",
      creditCost: "Verwendete Credits",
      durationSeconds: "Dauer in Sekunden",
      jobId: "Asynchrone Job-ID",
    },
    errors: {
      referenceNotImage:
        "Der Link auf {{host}} führt zu einer Webseite, nicht zu einer Bilddatei. Nimm einen direkten Bildlink (Rechtsklick aufs Bild, Bildadresse kopieren) oder lade das Bild hoch.",
      referenceUnreachable:
        "Der Bildlink auf {{host}} lädt nicht (HTTP {{status}}). Prüfe den Link oder lade das Bild direkt hoch. Dir wurde nichts berechnet.",
      modelDiscontinued:
        "{{model}} wurde vom Anbieter eingestellt und generiert nicht mehr. Wähle ein anderes Videomodell. Dir wurde nichts berechnet.",
      referenceStagingFailed:
        "Der Videoanbieter konnte das Eingabebild nicht annehmen. Versuch es nochmal oder wähle ein anderes Videomodell. Dir wurde nichts berechnet.",
      referenceUnavailable:
        "Das Eingabebild ist nicht verfügbar. Es wurde gelöscht oder gehört zu einem Chat, auf den du keinen Zugriff hast. Nimm ein Bild aus diesem Chat oder lade es neu hoch.",
      validation_failed: {
        title: "Validierungsfehler",
        description: "Bitte überprüfe deine Beschreibung und Einstellungen",
      },
      network_error: {
        title: "Netzwerkfehler",
        description: "Verbindung zum Videogenerierungsdienst fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Bitte melde dich an, um Videos zu generieren",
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
          "Ein unerwarteter Fehler ist bei der Videogenerierung aufgetreten",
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
        description: "Bei der Videogenerierung ist ein Konflikt aufgetreten",
      },
      notAVideoModel:
        "Das ausgewählte Modell unterstützt keine Videogenerierung. Bitte wähle ein Videomodell.",
      notConfigured:
        "{{label}} ist nicht konfiguriert. Füge {{envKey}} zu deiner .env-Datei hinzu. Hol dir deinen Schlüssel unter {{url}}",
      providerUnsupported: "{{label}} wird noch nicht unterstützt",
      modelUnavailable:
        "Dieses Modell ist vorübergehend nicht verfügbar. Wähle ein anderes.",
      insufficientCredits:
        "Nicht genug Credits. Guthaben: {{balance}}, erforderlich: {{minimum}}",
      balanceCheckFailed: "Kontostand konnte nicht geprüft werden",
      unsupportedDuration:
        "Modell {{model}} unterstützt die Dauer {{duration}} nicht. Unterstützte Dauern: {{supported}}",
      unsupportedAspectRatio:
        "Modell {{model}} unterstützt das Seitenverhältnis {{aspectRatio}} nicht. Unterstützte Verhältnisse: {{supported}}",
      unsupportedResolution:
        "Modell {{model}} unterstützt die Auflösung {{resolution}} nicht. Unterstützte Auflösungen: {{supported}}",
      generationFailed: "Videogenerierung fehlgeschlagen: {{error}}",
      providerError: "Anbieter-Fehler: {{error}}",
      noVideoUrl: "Kein Video-URL vom Anbieter zurückgegeben",
      generationFailedUnknown:
        "Videogenerierung fehlgeschlagen – der Anbieter nannte keinen Grund",
      providerErrorUnknown: "Anbieter meldete einen Fehler ohne Fehlermeldung",
      nonJsonResponse:
        "Video-Anbieter lieferte keine JSON-Antwort (HTTP {{status}}): {{body}}",
      providerHttpError:
        "Video-Anbieter antwortete mit HTTP {{status}}: {{body}}",
      jobFailedStatus: "Video-Auftrag endete mit Status: {{status}}",
      requestAborted: "Videogenerierung abgebrochen",
      requestTimedOut: "Zeitüberschreitung bei der Videogenerierung",
      providerPolicyRefused:
        "Der Videoanbieter hat die Anfrage wegen seiner Inhaltsrichtlinien abgelehnt. Es wurden keine Credits abgebucht.",
      providerPolicyRefusedTool:
        "Der Videoanbieter hat die Anfrage wegen seiner Inhaltsrichtlinien abgelehnt. Es wurden keine Credits abgebucht. Nenne den Grund für die Ablehnung. Frag, was geändert werden soll, bevor du es erneut versuchst.",
      contentRejected:
        "Vom Inhaltsfilter des Videoanbieters abgelehnt: {{error}}. Das ist eine Ablehnung, keine Störung. Formuliere den Prompt um oder wähle ein weniger gefiltertes Modell. Es wurden keine Credits berechnet.",
      providerOutage:
        "Der Videoanbieter ist gerade gestört oder überlastet: {{error}}. Das ist eine Störung, keine Ablehnung. Versuch es in einer Minute erneut oder wähle ein anderes Modell. Es wurden keine Credits berechnet.",
      consentRequired:
        "Der Videoanbieter verlangt eine Einwilligung für echte Gesichter im Eingabebild: {{error}}. Nimm ein Bild ohne echtes Gesicht oder wähle ein anderes Videomodell. Es wurden keine Credits berechnet.",
      storageFailed:
        "Das Video wurde erzeugt, ließ sich aber nicht speichern. Es wurden keine Credits berechnet. Versuch es erneut.",
      creditsFailed:
        "Credits für Videogenerierung konnten nicht abgezogen werden",
      imageRequiredForModel:
        "{{model}} animiert ein Bild. Füge ein Startbild hinzu und generiere dann erneut.",
      inputMediaRequired:
        "Dieses Modell benötigt eine Bild-URL. Füge einen Bildlink ein, der animiert werden soll.",
      imageInputUnsupported:
        "Das Videomodell {{model}} hat das Eingabebild abgelehnt - es unterstützt vermutlich kein Image-to-Video. Rufe generate_video OHNE model-Parameter erneut auf (das Standardmodell animiert Bilder) oder lass das Bild weg.",
      noImageCapableModel:
        "Kein verfügbares Videomodell nimmt ein Referenzbild an. Lass das Bild weg, um nur aus dem Prompt zu generieren.",
    },
    success: {
      title: "Video generiert",
      description: "Dein Video wurde erfolgreich generiert",
    },
  },
};
