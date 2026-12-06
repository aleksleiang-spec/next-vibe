import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Soundeffekte",
    audio: "Audio",
    generation: "Generierung",
    ai: "KI",
  },
  post: {
    title: "Soundeffekt erzeugen",
    titleShort: "Soundeffekt",
    dynamicTitle: "Sound: {{prompt}}",
    description:
      "Erzeugt einen kurzen Soundeffekt aus einer Textbeschreibung: Schritte, Regen, eine knallende Tür, ein UI-Klick, eine Explosion, Atmo. Nicht für Musik oder Sprache (dafür generate_music oder Text-zu-Sprache nutzen). Übergib durationSeconds (1-30, Standard 5) und optional model und loop. Gibt audioUrl, durationSeconds und creditCost zurück.",
    form: {
      title: "Soundeffekt",
      description: "Beschreib das Geräusch und wähle die Länge",
    },
    prompt: {
      label: "Geräuschbeschreibung",
      description:
        "Wie soll es klingen? Nenne Quelle, Raum und Stimmung, z. B. Starkregen auf einem Blechdach, fernes Donnergrollen.",
      placeholder: "Starkregen auf einem Blechdach, fernes Donnergrollen...",
    },
    model: {
      label: "Modell",
      description:
        "ID des Soundeffekt-Modells. Leer lassen für ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Länge in Sekunden",
      description:
        "Cliplänge in Sekunden (1-30). Jedes Modell hat sein eigenes Maximum; längere Anfragen werden darauf gekürzt.",
    },
    loop: {
      label: "Nahtlose Schleife",
      description:
        "Der Clip endet, wie er beginnt, und lässt sich so ohne Lücke wiederholen. Nur ElevenLabs.",
    },
    backButton: {
      label: "Zurück",
    },
    submitButton: {
      label: "Sound erzeugen",
      loadingText: "Wird erzeugt...",
    },
    response: {
      audioUrl: "Sounddatei",
      creditCost: "Verbrauchte Credits",
      generatedSeconds: "Länge in Sekunden",
    },
    errors: {
      validation_failed: {
        title: "Eingabe prüfen",
        description:
          "Beschreib das Geräusch und wähle eine Länge von 1 bis 30 Sekunden.",
      },
      network_error: {
        title: "Netzwerkfehler",
        description: "Der Soundeffekt-Dienst ist nicht erreichbar.",
      },
      unauthorized: {
        title: "Anmeldung erforderlich",
        description: "Melde dich an, um Soundeffekte zu erzeugen.",
      },
      forbidden: {
        title: "Nicht erlaubt",
        description: "Du hast keine Berechtigung für dieses Werkzeug.",
      },
      not_found: {
        title: "Modell nicht gefunden",
        description: "Dieses Soundeffekt-Modell gibt es nicht.",
      },
      server_error: {
        title: "Serverfehler",
        description: "Beim Erzeugen des Sounds ist etwas schiefgelaufen.",
      },
      unknown_error: {
        title: "Unbekannter Fehler",
        description: "Der Sound konnte nicht erzeugt werden.",
      },
      unsaved_changes: {
        title: "Ungespeicherte Änderungen",
        description: "Speichere zuerst deine Änderungen.",
      },
      conflict: {
        title: "Konflikt",
        description: "Eine andere Anfrage hat das gleichzeitig geändert.",
      },
      providerUnavailable:
        "{{model}} ist auf diesem Server gerade nicht verfügbar. Wähle ein anderes Modell.",
      promptTooLong:
        "{{model}} akzeptiert höchstens {{limit}} Zeichen. Kürze die Beschreibung.",
      generationFailed: "Der Sound konnte nicht erzeugt werden: {{error}}",
      contentRejected:
        "Der Anbieter hat diese Beschreibung abgelehnt. Formuliere sie um und versuch es erneut.",
      noAudio:
        "Der Anbieter hat kein Audio geliefert. Dir wurde nichts berechnet.",
    },
    success: {
      title: "Sound fertig",
      description:
        "Dein Soundeffekt ist bereit zum Abspielen und Herunterladen.",
    },
  },
  widget: {
    perSecond: "{{amount}} Credits / Sek.",
    seconds: "{{count}} s",
    range: "{{min}} bis {{max}} s",
    download: "Herunterladen",
    creating: "Dein Sound entsteht...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
