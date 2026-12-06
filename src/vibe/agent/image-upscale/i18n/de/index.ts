import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Bild",
    upscale: "Hochskalieren",
    ai: "KI",
  },
  post: {
    title: "Bild hochskalieren",
    titleShort: "Hochskalieren",
    dynamicTitle: "{{scale}}x hochskalieren",
    description:
      "Skaliert ein Bild auf die doppelte oder vierfache Auflösung und schärft feine Details, ohne den Inhalt zu verändern. Übergib inputMediaUrl (eine imageUrl von generate_image, eine absolute HTTP(S)-Bild-URL oder einen Speicher- bzw. Cortex-Uploadpfad) und scale (2 oder 4, Standard 2). Das Bild braucht mindestens 256x256 Pixel. Gibt imageUrl, width, height und creditCost zurück.",
    form: {
      title: "Bild hochskalieren",
      description: "Wähle ein Bild und den Faktor",
    },
    inputMediaUrl: {
      label: "Bild-URL",
      description:
        "Das Bild zum Hochskalieren: ein Link zu einer PNG-, JPEG- oder WebP-Datei oder eines deiner generierten Bilder.",
      placeholder: "https://",
    },
    scale: {
      label: "Vergrößerungsfaktor",
      description:
        "2x verdoppelt Breite und Höhe, 4x vervierfacht sie; sehr große Bilder werden bei etwa 16 Megapixeln begrenzt.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Zurück",
    },
    submitButton: {
      label: "Bild hochskalieren",
      loadingText: "Wird hochskaliert...",
    },
    response: {
      imageUrl: "Hochskaliertes Bild",
      creditCost: "Verbrauchte Credits",
      width: "Breite in Pixeln",
      height: "Höhe in Pixeln",
    },
    errors: {
      validation_failed: {
        title: "Eingabe prüfen",
        description: "Füge eine Bild-URL hinzu und wähle 2x oder 4x.",
      },
      network_error: {
        title: "Netzwerkfehler",
        description: "Der Hochskalierungsdienst ist nicht erreichbar.",
      },
      unauthorized: {
        title: "Anmeldung erforderlich",
        description: "Melde dich an, um Bilder hochzuskalieren.",
      },
      forbidden: {
        title: "Nicht erlaubt",
        description: "Du hast keine Berechtigung für dieses Werkzeug.",
      },
      not_found: {
        title: "Bild nicht gefunden",
        description: "Das Bild wurde nicht gefunden.",
      },
      server_error: {
        title: "Serverfehler",
        description: "Beim Hochskalieren ist etwas schiefgelaufen.",
      },
      unknown_error: {
        title: "Unbekannter Fehler",
        description: "Das Bild konnte nicht hochskaliert werden.",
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
        "Hochskalieren ist auf diesem Server gerade nicht verfügbar.",
      imageUnavailable:
        "Das Bild ist nicht verfügbar. Es wurde gelöscht oder gehört zu einem Chat, den du nicht öffnen kannst. Nimm ein Bild aus diesem Chat oder lade es erneut hoch.",
      imageUnreachable:
        "Das Bild ließ sich nicht von {{host}} laden (Status {{status}}). Nutze einen direkten Link zur Bilddatei.",
      notAnImage: "Diese Datei ist kein PNG-, JPEG- oder WebP-Bild.",
      tooSmall:
        "Das Bild hat {{width}}x{{height}} Pixel. Zum Hochskalieren braucht es mindestens 256x256.",
      tooLarge: "Die Bilddatei ist größer als {{limit}} MB.",
      upscaleFailed: "Das Bild konnte nicht hochskaliert werden: {{error}}",
      contentRejected: "Der Anbieter hat dieses Bild abgelehnt.",
      noImage:
        "Der Anbieter hat kein Bild geliefert. Dir wurde nichts berechnet.",
    },
    success: {
      title: "Bild hochskaliert",
      description: "Dein Bild ist jetzt größer und schärfer.",
    },
  },
  widget: {
    perImage: "{{amount}} Credits / Bild",
    size: "{{width}} x {{height}} px",
    download: "Herunterladen",
    creating: "Dein Bild wird hochskaliert...",
    open: "In voller Größe öffnen",
  },
};
