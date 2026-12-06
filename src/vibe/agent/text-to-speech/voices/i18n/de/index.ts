import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    voices: "Stimmen",
    voiceClone: "Stimmen klonen",
  },

  list: {
    title: "Meine Stimmen",
    titleShort: "Meine Stimmen",
    description:
      "Deine geklonten Stimmen. Jede liest beliebigen Text mit der Stimme aus ihrem Referenzclip vor. Gib die Stimmen-ID als customVoiceId in der Sprachausgabe an.",
    response: {
      consent: "Einwilligung",
      voices: "Stimmen",
      readAloudVoiceId: "Vorlesestimme für Chat-Antworten",
      creditsPer1000Characters: "Credits pro 1.000 Zeichen",
    },
    success: {
      title: "Stimmen geladen",
      description: "Deine gespeicherten Stimmen",
    },
  },

  upload: {
    title: "Stimme klonen",
    titleShort: "Stimme klonen",
    description:
      "Speichere eine Stimme aus einem Audioclip von 5 bis 90 Sekunden. Die Einwilligung bestätigt einmalig ein Mensch, keine KI.",
    fields: {
      name: {
        label: "Name der Stimme",
        description: "So erscheint die Stimme in deinen Listen.",
        placeholder: "Meine Erzählerstimme",
      },
      fileUpload: {
        title: "Referenzclip",
        description: "MP3, WAV, M4A, OGG, WebM oder FLAC, maximal 10 MB.",
      },
      files: {
        label: "Audioclip",
        description:
          "Eine Person, deutlich gesprochen, ohne Musik. Am besten 10 bis 30 Sekunden.",
      },
      sampleSeconds: {
        label: "Cliplänge (Sekunden)",
        description: "Wird vor dem Hochladen in deinem Browser gemessen.",
      },
      transcript: {
        label: "Gesprochener Text (optional)",
        description:
          "Der genaue Wortlaut. Damit klingt der Klon näher am Original.",
        placeholder: "Tippe ab, was im Clip gesagt wird",
      },
      consent: {
        label: "Ich bestätige die Einwilligung zur Stimme",
        description:
          "Pflicht vor deinem ersten Upload: Die Stimme gehört dir, oder die sprechende Person hat ausdrücklich zugestimmt.",
      },
    },
    response: {
      id: "Stimmen-ID",
      name: "Name der Stimme",
    },
    success: {
      title: "Stimme gespeichert",
      description:
        "Wähle sie im Sprachstudio oder als Vorlesestimme für Chat-Antworten.",
    },
  },

  update: {
    title: "Stimme bearbeiten",
    titleShort: "Stimme bearbeiten",
    description:
      "Benenne eine deiner Stimmen um oder lass dir mit ihr Chat-Antworten vorlesen.",
    fields: {
      id: {
        label: "Stimmen-ID",
        description: "Die Stimme, die du ändern willst.",
      },
      name: {
        label: "Name der Stimme",
        description: "Neuer Name für die Stimme.",
      },
      readAloud: {
        label: "Chat-Antworten mit dieser Stimme vorlesen",
        description: "Nur eine Stimme kann deine Chat-Antworten vorlesen.",
      },
    },
    response: {
      message: "Ergebnis",
    },
    success: {
      title: "Stimme aktualisiert",
      description: "Deine Änderung ist gespeichert.",
    },
    saved: "Stimme aktualisiert.",
  },

  remove: {
    title: "Stimme löschen",
    titleShort: "Stimme löschen",
    description:
      "Löscht die Stimme samt Referenzclip endgültig. Bereits erzeugtes Audio bleibt erhalten.",
    fields: {
      id: {
        label: "Stimmen-ID",
        description: "Die Stimme, die du löschen willst.",
      },
    },
    response: {
      message: "Ergebnis",
    },
    success: {
      title: "Stimme gelöscht",
      description: "Stimme und Clip sind weg.",
    },
    deleted: "Stimme gelöscht.",
  },

  block: {
    title: "Stimme sperren",
    titleShort: "Stimme sperren",
    description:
      "Nur für Admins. Eine gesperrte Stimme spricht nicht mehr, und ihr Besitzer sieht den Grund.",
    fields: {
      id: {
        label: "Stimmen-ID",
        description: "Die Stimme, die du sperren oder entsperren willst.",
      },
      blocked: {
        label: "Gesperrt",
        description: "An sperrt die Stimme, aus hebt die Sperre auf.",
      },
      reason: {
        label: "Grund",
        description: "Wird dem Besitzer der Stimme angezeigt.",
        placeholder: "Als Identitätsmissbrauch gemeldet",
      },
    },
    response: {
      message: "Ergebnis",
    },
    success: {
      title: "Sperre gespeichert",
      description: "Der Sperrstatus ist aktualisiert.",
    },
    blockedDone: "Stimme gesperrt.",
    unblockedDone: "Sperre aufgehoben.",
  },

  consent: {
    title: "Vor deiner ersten Stimme",
    text: "Diese Stimme gehört mir, oder die Person, der sie gehört, hat mir ausdrücklich erlaubt, sie zu klonen. Ich nutze sie nicht, um mich als jemand anderes auszugeben, andere zu täuschen oder zu belästigen. unbottled.ai speichert diese Bestätigung mit Zeitpunkt, meinem Konto und meiner IP-Adresse und kann Stimmen sperren, die missbräuchlich genutzt werden.",
    accept: "Ich bestätige",
  },

  errors: {
    validation: {
      title: "Prüf deine Eingaben",
      description: "Einige Felder fehlen oder sind ungültig.",
    },
    unauthorized: {
      title: "Melde dich an, um deine Stimmen zu nutzen",
      description: "Für das Klonen von Stimmen brauchst du ein Konto.",
    },
    forbidden: {
      title: "Nicht erlaubt",
      description: "Diese Stimme kannst du nicht ändern.",
    },
    notFound: {
      title: "Stimme nicht gefunden",
      description: "Sie wurde gelöscht oder gehört jemand anderem.",
    },
    server: {
      title: "Bei uns ist etwas schiefgelaufen",
      description: "Versuch es gleich noch einmal.",
    },
    unknown: {
      title: "Unerwarteter Fehler",
      description: "Versuch es gleich noch einmal.",
    },
    network: {
      title: "Keine Verbindung",
      description: "Prüf deine Verbindung und versuch es noch einmal.",
    },
    conflict: {
      title: "Existiert bereits",
      description:
        "Diese Änderung kollidiert mit deinen gespeicherten Stimmen.",
    },
    unsavedChanges: {
      title: "Ungespeicherte Änderungen",
      description: "Speichere oder verwirf deine Änderungen zuerst.",
    },
    consentRequired:
      "Bestätige zuerst die Einwilligung: Die Stimme gehört dir, oder die sprechende Person hat zugestimmt.",
    fileMissing: "Wähle einen Audioclip aus.",
    fileTooLarge: "Der Clip ist größer als 10 MB.",
    fileTooSmall: "Der Clip ist zu klein für eine Stimme.",
    unsupportedType:
      "Dieser Dateityp wird nicht unterstützt. Nimm MP3, WAV, M4A, OGG, WebM oder FLAC.",
    tooShort: "Der Clip ist kürzer als {{seconds}} Sekunden.",
    tooLong: "Der Clip ist länger als {{seconds}} Sekunden.",
    limitReached:
      "Du hast {{max}} Stimmen, mehr geht nicht. Lösch zuerst eine.",
    uploadFailed:
      "Der Clip konnte nicht gespeichert werden. Versuch es noch einmal.",
    blocked: "Diese Stimme ist gesperrt: {{reason}}",
    blockedNoReason: "Diese Stimme wurde wegen Missbrauchs gesperrt.",
    sampleMissing:
      "Der Referenzclip dieser Stimme fehlt. Lade ihn noch einmal hoch.",
  },

  widget: {
    loading: "Deine Stimmen werden geladen",
    loadFailed: "Deine Stimmen konnten nicht geladen werden.",
    retry: "Erneut versuchen",
    back: "Zurück",
    signIn: "Melde dich an, um eine Stimme zu klonen",
    signInHint:
      "Zum Klonen brauchst du ein Konto. So hat jede Stimme einen bestätigten Besitzer.",
    emptyTitle: "Noch keine Stimmen",
    emptyHint:
      "Lade 10 bis 30 Sekunden einer sprechenden Person hoch. Danach liest diese Stimme dir jeden Text vor.",
    addVoice: "Stimme hinzufügen",
    measuring: "Clip wird gemessen",
    duration: "{{seconds}} s",
    durationUnknown: "Länge nicht lesbar. Nimm MP3 oder WAV.",
    save: "Stimme speichern",
    saving: "Wird gespeichert",
    cancel: "Abbrechen",
    price: "{{credits}} Credits pro 1.000 Zeichen",
    seconds: "{{seconds}}-s-Clip",
    created: "Hinzugefügt am {{date}}",
    blockedBadge: "Gesperrt",
    readAloudBadge: "Liest Chat-Antworten vor",
    useForReadAloud: "Chat-Antworten vorlesen",
    stopReadAloud: "Nicht mehr vorlesen",
    delete: "Löschen",
    deleteTitle: "{{name}} löschen?",
    deleteDescription:
      "Stimme und Referenzclip werden endgültig gelöscht. Bereits erzeugtes Audio bleibt erhalten.",
    deleteConfirm: "Stimme löschen",
    voiceId: "Stimmen-ID: {{id}}",
    count: "{{count}} von {{max}} Stimmen",
    consentAccepted: "Einwilligung bestätigt am {{date}}",
  },

  picker: {
    label: "Deine Stimmen",
    none: "Keine geklonte Stimme",
    manage: "Meine Stimmen verwalten",
    hide: "Meine Stimmen ausblenden",
    hint: "Klone eine Stimme aus einem kurzen Clip und wähle sie dann hier aus.",
  },
};
