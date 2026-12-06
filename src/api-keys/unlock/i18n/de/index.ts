import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "API-Zugang",
  enums: {
    unlockSource: {
      noCardPayment: "Keine Kartenzahlung",
      waitingPeriod: "Wartezeit abgelaufen",
      verified: "Ausweis geprüft",
      admin: "Admin-Konto",
      locked: "Eingeschränkt",
    },
    verificationStatus: {
      pending: "Wartet auf Prüfung",
      approved: "Freigegeben",
      rejected: "Abgelehnt",
    },
    verificationKind: {
      idCheck: "Ausweisprüfung",
      appeal: "Überprüfungsantrag",
    },
    unlockHold: {
      rejectedCheck: "Ausweisprüfung abgelehnt",
      awaitingCardPayment:
        "Nach einer Erstattung: wartet auf eine neue Kartenzahlung",
    },
    documentType: {
      passport: "Reisepass",
      idCard: "Personalausweis",
      drivingLicence: "Führerschein",
    },
    rejectReason: {
      nameMismatch:
        "der Name stimmt nicht mit dem Namen aus der Kartenzahlung überein",
      unreadable: "das Foto ist zu unscharf oder angeschnitten",
      notAnId:
        "die Datei zeigt keinen Reisepass, Personalausweis oder Führerschein",
      expired: "das Dokument ist abgelaufen",
      other: "auf diesem Foto konnten wir es nicht bestätigen",
    },
    decision: {
      approve: "Freigeben",
      reject: "Ablehnen",
    },
  },
  errors: {
    validation: {
      title: "Eingaben prüfen",
      description: "Einige Felder fehlen oder sind ungültig.",
    },
    unauthorized: {
      title: "Bitte zuerst anmelden",
      description:
        "Melde dich an, um deinen API-Zugang zu sehen oder freizuschalten.",
    },
    server: {
      title: "Fehler auf unserer Seite",
      description:
        "Das hat nicht geklappt. Versuch es in einer Minute noch mal.",
    },
    unknown: {
      title: "Unerwarteter Fehler",
      description: "Etwas ist schiefgelaufen. Versuch es noch mal.",
    },
    network: {
      title: "Keine Verbindung",
      description: "Prüfe deine Verbindung und versuch es noch mal.",
    },
    forbidden: {
      title: "Nicht erlaubt",
      description: "Dein Konto darf das nicht.",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Wir finden dieses Konto oder diese Ausweisprüfung nicht.",
    },
    conflict: {
      title: "Gerade nicht möglich",
      description:
        "Das passt nicht zum aktuellen Stand. Lade neu und versuch es noch mal.",
    },
    unsaved: {
      title: "Ungespeicherte Änderungen",
      description: "Sende oder verwirf zuerst deine Änderungen.",
    },
  },
  status: {
    title: "API-Freischaltung",
    titleShort: "API-Freischaltung",
    description:
      "Warum deine API-Nutzung begrenzt ist, wann sie freigeschaltet wird und wie du sie per Ausweisprüfung sofort freischaltest.",
    response: {
      status: "Freischaltungsstatus",
    },
    success: {
      title: "Status geladen",
      description: "Dein API-Freischaltungsstatus ist aktuell.",
    },
    widget: {
      lockedTitle: "Deine API-Nutzung ist vorerst begrenzt",
      why: "Mit gestohlenen Karten werden über die API KI-Credits leergeräumt, und jede Rückbuchung kostet uns obendrein eine Gebühr. Deshalb schalten per Karte bezahlte Credits die volle API erst {{days}} Tage nach deiner ersten Kartenzahlung frei, oder sofort, sobald wir deinen Ausweis geprüft haben.",
      meanwhile:
        "Im Chat funktionieren deine Credits ganz normal. Über die API gehen bis zu {{cap}} Credits am Tag, genug, um deine Integration zu testen.",
      usedToday: "Heute über die API verbraucht: {{spent}} von {{cap}} Credits",
      resets: "Das Tageskontingent wird um Mitternacht UTC zurückgesetzt.",
      trusted:
        "Dazu kommen {{credits}} Credits aus Krypto-Zahlungen oder Geschenken, die die API voll nutzen kann.",
      unlocksAt:
        "Wird am {{date}} automatisch freigeschaltet (noch {{remaining}}).",
      remainingDays: "{{count}} Tage",
      remainingHours: "{{count}} Std.",
      whyNoId:
        "Mit gestohlenen Karten werden über die API KI-Credits leergeräumt, und jede Rückbuchung kostet uns obendrein eine Gebühr. Deshalb schalten per Karte bezahlte Credits die volle API erst {{days}} Tage nach deiner ersten Kartenzahlung frei.",
      afterRefund:
        "Eine Zahlung auf diesem Konto wurde erstattet oder angefochten. Die volle API wird {{days}} Tage nach deiner nächsten Kartenzahlung freigeschaltet. Krypto-Zahlungen gelten sofort für die API.",
      rejectedHold:
        "Deine Ausweisprüfung wurde abgelehnt, deshalb schaltet sich dieses Konto nicht von selbst frei. Du kannst uns bitten, die Entscheidung zu überprüfen.",
      appealPending:
        "Überprüfungsantrag am {{date}} gesendet. Jemand aus unserem Team liest ihn, meist innerhalb eines Werktags. Das Ergebnis bekommst du per E-Mail.",
      appealRejected:
        "Wir haben deinen Antrag geprüft und können die API nicht freischalten.",
      appealRejectedReason:
        "Wir haben deinen Antrag geprüft und können die API nicht freischalten: {{reason}}.",
      appealHint:
        "Du meinst, wir liegen falsch? Schreib uns in ein paar Sätzen, warum. Jeden Antrag liest ein Mensch aus unserem Team.",
      appealCta: "Überprüfung beantragen",
      appealLater:
        "Eine neue Überprüfung kannst du ab dem {{date}} beantragen.",
      idCheckSoon: "Die Ausweisprüfung kommt bald.",
      code: "Dein Code für das Selfie:",
      codeHow:
        "Schreib diesen Code von Hand auf einen Zettel. Mach dann ein Selfie, auf dem du deinen Ausweis und den Zettel hältst: Gesicht, Ausweis und Code müssen lesbar sein. Beispiel: ein Zettel mit {{example}} neben deinem Reisepass.",
      codeExpires: "Gültig bis {{date}}. Danach bekommst du einen neuen Code.",
      pending:
        "Ausweisprüfung gesendet am {{date}}. Unsere KI-Assistentin Thea prüft sie, meist innerhalb eines Werktags. Das Ergebnis bekommst du per E-Mail.",
      rejected: "Deine Ausweisprüfung wurde abgelehnt: {{reason}}.",
      verifyCta: "Jetzt per Ausweis freischalten",
      unlockedTitle: "Voller API-Zugang",
      source: {
        noCardPayment:
          "Auf diesem Konto gibt es keine Kartenzahlung, also auch nichts freizuschalten.",
        waitingPeriod:
          "Freigeschaltet: Deine erste Kartenzahlung liegt mehr als {{days}} Tage zurück.",
        verified: "Freigeschaltet durch deine bestätigte Ausweisprüfung.",
        appeal: "Freigeschaltet nach Prüfung deines Antrags.",
        admin: "Admin-Konto: nie begrenzt.",
      },
      loading: "API-Status wird geladen…",
    },
  },
  submit: {
    title: "API per Ausweisprüfung freischalten",
    titleShort: "Ausweisprüfung",
    description:
      "Sende ein Foto deines Reisepasses, Personalausweises oder Führerscheins. Wir gleichen den Namen mit dem aus deiner Kartenzahlung ab und schalten die API frei.",
    intro:
      "Sende ein Foto deines Reisepasses, Personalausweises oder Führerscheins. Wir gleichen den Namen mit dem aus deiner Kartenzahlung ab. Stimmen beide überein, ist die volle API sofort frei.",
    privacy: {
      title: "Was mit deinem Foto passiert",
      aiReview:
        "Das prüft unsere KI-Assistentin Thea, kein Mensch. Sie gleicht den Namen mit deiner Kartenzahlung und dein Gesicht mit dem Ausweisfoto ab, prüft den handgeschriebenen Code und entscheidet automatisch.",
      provider:
        "Dafür gehen die Bilder an unseren KI-Anbieter Anthropic (USA). Kein externer Ausweisdienst.",
      human:
        "Abgelehnt? Beantrage hier eine Überprüfung, dann sieht sich ein Mensch die Entscheidung an.",
      noStorage:
        "Das Foto landet nie in unserer App oder Datenbank. Es liegt nur in unserem Prüfpostfach, bis wir entschieden haben.",
      deletion:
        "Sobald Thea entschieden hat, löschen wir die Bilder, egal ob freigegeben oder nicht. Wir behalten die Entscheidung, ihr Datum, deine Einwilligung und einen Fingerabdruck (Hashwert) der Datei.",
      redact:
        "Die Ausweisnummer darfst du schwärzen. Lesbar sein müssen nur dein Name und dein Foto.",
      linkPrefix: "Alle Details:",
      link: "Datenschutzerklärung, Ausweisprüfung für die API",
    },
    fields: {
      documentType: {
        label: "Dokument",
        description: "Welches Dokument auf dem Foto zu sehen ist.",
      },
      document: {
        label: "Foto des Dokuments",
        description:
          "JPG, PNG, WebP, HEIC oder PDF, bis 8 MB. Die Seite mit deinem Namen und Foto.",
        validation: {
          required: "Füge ein Foto deines Dokuments hinzu.",
          tooLarge: "Die Datei ist größer als 8 MB.",
        },
      },
      selfie: {
        label: "Selfie mit Ausweis und Code",
        description:
          "Du, mit dem Ausweis neben einem Zettel, auf dem dein Einmalcode von der Seite mit den API-Schlüsseln handschriftlich steht. JPG, PNG, WebP oder HEIC, bis 8 MB.",
        validation: {
          required: "Füge das Selfie mit Ausweis und Code hinzu.",
        },
      },
      consent: {
        label:
          "Ich willige ein, dass die KI-Assistentin Thea mein Ausweisfoto und meine Kartenzahlungsdaten prüft und automatisch entscheidet, ob mein API-Zugang freigeschaltet wird. Dafür verarbeitet der KI-Anbieter Anthropic (USA) die Bilder. Eine Überprüfung durch einen Menschen kann ich verlangen.",
        description:
          "Pflicht (Art. 6 Abs. 1 lit. a und Art. 22 Abs. 2 lit. c DSGVO). Wird direkt nach der Entscheidung gelöscht. Du kannst die Einwilligung jederzeit widerrufen.",
        validation: {
          required: "Setz den Haken, damit Thea deinen Ausweis prüfen darf.",
        },
      },
      biometricConsent: {
        label:
          "Ich willige ein, dass Thea mein Gesicht auf dem Selfie mit dem Foto auf meinem Ausweis abgleicht. Dabei können biometrische Daten verarbeitet werden.",
        description:
          "Pflicht, eigene Einwilligung (Art. 9 Abs. 2 lit. a DSGVO). Das Selfie wird direkt nach der Entscheidung gelöscht.",
        validation: {
          required:
            "Setz den Haken, damit Thea dein Selfie mit dem Ausweis abgleichen darf.",
        },
      },
    },
    response: {
      verificationId: "Ausweisprüfung",
      status: "Status",
    },
    backButton: "Zurück",
    submitButton: {
      label: "Zur Prüfung senden",
      loading: "Wird gesendet…",
    },
    success: {
      title: "Ausweisprüfung gesendet",
      description:
        "Unsere KI-Assistentin prüft sie, meist innerhalb eines Werktags. Das Ergebnis bekommst du per E-Mail.",
    },
    done: "Angekommen. Unsere KI-Assistentin prüft deinen Ausweis, meist innerhalb eines Werktags, und du bekommst das Ergebnis per E-Mail. Deine Fotos löschen wir, sobald sie entschieden hat.",
    errors: {
      alreadyUnlocked:
        "Dein API-Zugang ist schon freigeschaltet. Keine Ausweisprüfung nötig.",
      alreadyPending:
        "Du hast bereits eine Ausweisprüfung gesendet. Warte das Ergebnis ab, bevor du eine neue schickst.",
      badDocument:
        "Diese Datei können wir nicht lesen. Sende ein JPG, PNG, WebP, HEIC oder PDF bis 8 MB.",
      badSelfie:
        "Das Selfie können wir nicht lesen. Sende ein JPG, PNG, WebP oder HEIC bis 8 MB.",
      mailFailed:
        "Wir konnten deine Ausweisprüfung nicht zur Prüfung weiterleiten. Nichts wurde gespeichert. Versuch es in ein paar Minuten noch mal.",
      disabled:
        "Die Ausweisprüfung kommt bald. Bis dahin schaltet sich die API nach der Wartezeit frei.",
      useAppeal:
        "Deine Ausweisprüfung wurde abgelehnt. Beantrage eine Überprüfung, statt eine neue Ausweisprüfung zu senden.",
      selfieRequired:
        "Füge das Selfie mit Ausweis und handgeschriebenem Code hinzu. Wir brauchen beide Fotos.",
      codeExpired:
        "Dein Code ist abgelaufen. Lade die Seite neu, um einen neuen Code zu bekommen, und mach das Selfie noch einmal.",
    },
  },
  appeal: {
    title: "Überprüfung deiner Ausweisprüfung beantragen",
    titleShort: "Überprüfung beantragen",
    description:
      "Ausweisprüfung abgelehnt? Sag uns, warum wir noch einmal hinschauen sollen. Ein Mensch aus unserem Team liest es und schickt dir das Ergebnis per E-Mail.",
    intro:
      "Sag uns, warum wir noch einmal hinschauen sollen, zum Beispiel wenn die Karte jemandem aus deinem Haushalt gehört. Ein Mensch aus unserem Team liest es, meist innerhalb eines Werktags.",
    privacy: {
      decision:
        "Deinen Antrag liest ein Mensch, der Betreiber des Dienstes, und entscheidet. Thea kann den Abgleich vorbereiten; dafür gehen die Bilder an unseren KI-Anbieter Anthropic (USA).",
      deletion:
        "Sobald entschieden ist, löschen wir die Fotos. Wir behalten die Entscheidung, ihr Datum, deine Einwilligung und einen Fingerabdruck (Hashwert) der Datei.",
    },
    fields: {
      message: {
        label: "Deine Nachricht",
        description: "10 bis 1.000 Zeichen. Was sollten wir wissen?",
        placeholder:
          "Die Karte gehört meiner Partnerin, wir teilen uns dieses Konto.",
        validation: {
          tooShort: "Schreib mindestens 10 Zeichen.",
          tooLong: "Bitte höchstens 1.000 Zeichen.",
        },
      },
      documentType: {
        label: "Dokument (optional)",
        description: "Welches Dokument auf dem neuen Foto zu sehen ist.",
      },
      document: {
        label: "Neues Foto eines Dokuments (optional)",
        description:
          "JPG, PNG, WebP, HEIC oder PDF, bis 8 MB. Nur wenn ein neues Foto weiterhilft.",
      },
      consent: {
        label:
          "Ich willige ein, dass unbottled.ai dieses Dokument und meine Kartenzahlungsdaten für meinen Überprüfungsantrag prüft. Die Entscheidung trifft ein Mensch; die KI-Assistentin Thea kann den Abgleich vorbereiten, deshalb verarbeitet auch der KI-Anbieter Anthropic (USA) die Bilder.",
        description: "Nur nötig, wenn du ein Foto anhängst.",
      },
    },
    response: {
      verificationId: "Überprüfungsantrag",
      status: "Status",
    },
    backButton: "Zurück",
    submitButton: {
      label: "Antrag senden",
      loading: "Wird gesendet…",
    },
    success: {
      title: "Überprüfungsantrag gesendet",
      description:
        "Jemand aus unserem Team liest ihn, meist innerhalb eines Werktags. Das Ergebnis bekommst du per E-Mail.",
    },
    done: "Angekommen. Jemand aus unserem Team liest deinen Antrag, meist innerhalb eines Werktags, und schickt dir das Ergebnis per E-Mail.",
    errors: {
      notRejected:
        "Eine Überprüfung ist nur nach einer abgelehnten Ausweisprüfung möglich.",
      alreadyPending:
        "Du hast schon einen offenen Antrag. Warte auf das Ergebnis, bevor du einen neuen sendest.",
      cooldown: "Eine neue Überprüfung kannst du ab dem {{date}} beantragen.",
      documentDisabled:
        "Fotos hochladen geht noch nicht. Sende deine Nachricht ohne Foto.",
      documentTypeRequired: "Wähle, welches Dokument auf dem Foto ist.",
      mailFailed:
        "Wir konnten deinen Antrag nicht weitergeben. Nichts wurde gespeichert. Versuch es in ein paar Minuten noch mal.",
    },
  },
  review: {
    list: {
      title: "Offene Ausweisprüfungen",
      titleShort: "Ausweisprüfungen",
      description:
        "Ausweisprüfungen von Kartenkäufern, die die volle API schon vor Ende der Wartezeit wollen. Die Bilder liegen in der Prüf-Mail.",
      response: {
        pending: "Wartet auf Entscheidung",
      },
      success: {
        title: "Liste geladen",
        description: "Diese Ausweisprüfungen warten auf eine Entscheidung.",
      },
      widget: {
        empty: "Keine offenen Ausweisprüfungen.",
        submitted: "Gesendet: {{date}}",
        selfie: "Selfie angehängt",
        sameDocument: "Identische Datei von anderen Konten: {{count}}",
        approve: "Freigeben",
        reject: "Ablehnen",
        noDocument: "kein Dokument",
        message: "Nachricht: {{message}}",
        code: "Code {{code}}",
      },
    },
    decide: {
      title: "Über Ausweisprüfung entscheiden",
      titleShort: "Entscheiden",
      description:
        "Ausweisprüfung freigeben oder ablehnen. Direkt danach wird die Prüf-Mail mit den Bildern gelöscht.",
      fields: {
        verificationId: {
          label: "Ausweisprüfung",
          description: "Die ID aus dem Betreff der Prüf-Mail.",
        },
        decision: {
          label: "Entscheidung",
          description: "Freigeben schaltet die API sofort frei.",
        },
        rejectReason: {
          label: "Grund (bei Ablehnung)",
          description:
            "Pflicht bei einer Ausweisprüfung, optional bei einem Überprüfungsantrag. Steht für den Nutzer in der Ergebnis-Mail.",
        },
      },
      response: {
        status: "Status",
        decidedAt: "Entschieden am",
        documentDeleted: "Prüf-Mail gelöscht",
      },
      backButton: "Zurück",
      submitButton: {
        label: "Entscheidung speichern",
        loading: "Wird gespeichert…",
      },
      success: {
        title: "Entscheidung gespeichert",
        description: "Der Nutzer bekommt eine E-Mail mit dem Ergebnis.",
      },
      widget: {
        deleted: "Die Prüf-Mail mit den Bildern ist gelöscht.",
        notDeleted:
          "Die Prüf-Mail ließ sich nicht löschen. Lösch sie jetzt von Hand im Postfach.",
      },
      errors: {
        reasonRequired: "Wähle einen Grund für die Ablehnung.",
        notPending:
          "Diese Ausweisprüfung gibt es nicht, oder sie ist schon entschieden.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Dein API-Zugang ist freigeschaltet",
      greeting: "Hallo {{name}},",
      body: "wir haben deinen Ausweis geprüft. Dein API-Zugang ist freigeschaltet: kein Tageslimit mehr, deine Credits gelten jetzt voll für die API.",
    },
    rejected: {
      subject: "Deine Ausweisprüfung hat nicht geklappt",
      greeting: "Hallo {{name}},",
      body: "wir konnten deine Ausweisprüfung nicht freigeben: {{reason}}.",
      next: "Auf deiner Seite mit den API-Schlüsseln kannst du eine Überprüfung dieser Entscheidung beantragen. Im Chat funktionieren deine Credits weiter, und die API behält ihr Tageskontingent.",
    },
    appealApproved: {
      subject: "Dein API-Zugang ist freigeschaltet",
      greeting: "Hallo {{name}},",
      body: "wir haben deinen Antrag geprüft. Dein API-Zugang ist freigeschaltet: kein Tageslimit mehr, deine Credits gelten jetzt voll für die API.",
    },
    appealRejected: {
      subject: "Dein Überprüfungsantrag wurde abgelehnt",
      greeting: "Hallo {{name}},",
      body: "wir haben deinen Antrag geprüft und können deinen API-Zugang nicht freischalten.",
      reason: "Grund: {{reason}}.",
      next: "Ab dem {{date}} kannst du auf deiner Seite mit den API-Schlüsseln einen neuen Antrag senden. Im Chat funktionieren deine Credits weiter, und die API behält ihr Tageskontingent.",
    },
    deleted:
      "Das Foto deines Dokuments haben wir nach dieser Entscheidung gelöscht.",
    link: "Deine API-Schlüssel: {{url}}",
  },
};
