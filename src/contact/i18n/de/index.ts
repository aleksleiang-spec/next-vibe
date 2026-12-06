import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Mit einem Menschen sprechen",
  titleShort: "Kontakt",
  description:
    "Etwas funktioniert nicht oder du möchtest mit einem Menschen sprechen? Schreib unserem Support-Team.",
  category: "System",
  summary: "Kontaktformular-Einreichungen mit Lead-Tracking verarbeiten",
  tags: {
    contactForm: "Kontaktformular",
    contactUs: "Kontaktieren Sie uns",
    contactSubmission: "Kontakt-Einreichung",
    helpSupport: "Hilfe & Support",
  },

  form: {
    label: "Kontakt aufnehmen",
    description: "Schick unserem Support-Team eine Nachricht.",
    fields: {
      name: {
        label: "Dein Name",
        description: "Wie sollen wir dich ansprechen?",
        placeholder: "Max Mustermann",
      },
      email: {
        label: "E-Mail-Adresse (optional)",
        description:
          "Wenn du eine Antwort möchtest, gib deine E-Mail-Adresse an. Sonst können wir dir nicht antworten.",
        placeholder: "max.mustermann@beispiel.de",
      },
      company: {
        label: "Unternehmen",
        description: "Dein Firmenname (optional)",
        placeholder: "Musterfirma GmbH",
      },
      subject: {
        label: "Betreff",
        description: "Worum geht es?",
        placeholder: "Allgemeine Anfrage zu Dienstleistungen",
      },
      message: {
        label: "Nachricht",
        description: "Was brauchst du? Ein paar Sätze reichen.",
        placeholder: "Was brauchst du? Ein paar Sätze reichen.",
      },
      priority: {
        label: "Priorität",
        description: "Wie dringend ist es?",
        placeholder: "Prioritätsstufe auswählen",
      },
      leadId: {
        label: "Lead-ID",
        description: "Interne Lead-Tracking-ID (automatisch ausgefüllt)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Thread",
        description: "Chat-Thread, der dieser Anfrage beiliegt (optional)",
      },
      threadRootFolderId: {
        label: "Thread-Ordner",
        description: "Stammordner des angehängten Threads",
      },
      threadExport: {
        label: "Thread-Export",
        description:
          "Export eines Inkognito-Threads, hochgeladen von dem Browser, in dem er liegt",
      },
      shareThread: {
        label: "Diesen Thread mit dem Support teilen",
        description:
          "Hängen Sie den ganzen Chat an, damit wir genau sehen, was Sie gesehen haben.",
      },
    },
    submitButton: {
      label: "Nachricht senden",
      loadingText: "Wird gesendet...",
    },
  },

  subject: {
    helpSupport: "Hilfe & Support",
    generalInquiry: "Allgemeine Anfrage",
    technicalSupport: "Technischer Support",
    accountQuestion: "Kontofrage",
    billingQuestion: "Abrechnungsfrage",
    salesInquiry: "Vertriebsanfrage",
    featureRequest: "Feature-Anfrage",
    bugReport: "Fehlerbericht",
    feedback: "Feedback",
    complaint: "Beschwerde",
    partnership: "Partnerschaft",
    other: "Sonstiges",
  },

  priority: {
    low: "Niedrig",
    medium: "Mittel",
    high: "Hoch",
    urgent: "Dringend",
  },

  status: {
    new: "Neu",
    inProgress: "In Bearbeitung",
    resolved: "Gelöst",
    closed: "Geschlossen",
  },

  response: {
    label: "Kontakt-Einreichung Antwort",
    description: "Status-Updates für Ihre Kontakt-Einreichung",
    success: "Deine Nachricht ist bei unserem Support-Team angekommen.",
    messageId: "Nachrichten-ID zur Verfolgung",
    status: "Aktueller Status des Kontakts",
  },

  examples: {
    requests: {
      general: {
        title: "Allgemeine Kontaktanfrage",
        description: "Beispiel einer allgemeinen Kontaktformular-Einreichung",
      },
    },
    responses: {
      success: {
        title: "Erfolgreiche Einreichung",
        description: "Beispiel einer erfolgreichen Kontaktformular-Antwort",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Kontakteinreichung fehlgeschlagen",
      description:
        "Ihr Kontaktformular kann derzeit nicht verarbeitet werden. Bitte versuchen Sie es später erneut.",
    },
    repositoryCreateFailed:
      "Kontaktanfrage konnte nicht erstellt werden: {{error}}",
    repositoryCreateFailedForEmail:
      "Kontaktanfrage für {{email}} konnte nicht erstellt werden",
    repositoryCreateFailedWithDetails:
      "Kontaktanfrage konnte nicht erstellt werden: {{error}}. {{details}}",
    repositoryCreateDetails:
      "Ihr Kontaktformular kann derzeit nicht verarbeitet werden. Bitte versuchen Sie es später erneut.",
    noContactReturned:
      "Nach der Erstellung wurde kein Kontaktdatensatz zurückgegeben",
    validation: {
      messageEmpty: "Gib eine Nachricht ein, bevor du sie abschickst.",
      title: "Validierungsfehler",
      description:
        "Bitte überprüfen Sie Ihre Eingabe und versuchen Sie es erneut",
      nameMinLength: "Der Name muss mindestens 2 Zeichen lang sein",
      emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
      emailRequired:
        "Bitte geben Sie eine E-Mail-Adresse an, damit wir antworten können",
      subjectRequired: "Betreff ist erforderlich",
      messageMinLength: "Die Nachricht muss mindestens 10 Zeichen lang sein",
      priorityInvalid: "Bitte wählen Sie eine gültige Prioritätsstufe",
      statusInvalid: "Ungültiger Statuswert",
    },
    network: {
      title: "Netzwerkfehler",
      description:
        "Ein Netzwerkfehler ist bei der Verarbeitung Ihrer Anfrage aufgetreten",
    },
    unauthorized: {
      title: "Nicht autorisiert",
      description: "Sie sind nicht berechtigt, diese Aktion durchzuführen",
    },
    forbidden: {
      title: "Verboten",
      description: "Diese Aktion ist verboten",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Die angeforderte Ressource wurde nicht gefunden",
    },
    serverError: {
      title: "Serverfehler",
      description: "Ein interner Serverfehler ist aufgetreten",
    },
    unknown: {
      title: "Unbekannter Fehler",
      description: "Ein unbekannter Fehler ist aufgetreten",
    },
    unsavedChanges: {
      title: "Nicht gespeicherte Änderungen",
      description: "Sie haben nicht gespeicherte Änderungen",
    },
    conflict: {
      title: "Konflikt",
      description:
        "Ein Konflikt ist bei der Verarbeitung Ihrer Anfrage aufgetreten",
    },
    email_generation_failed: "E-Mail konnte nicht generiert werden",
  },

  sms: {
    admin: {
      notification: "Neue Kontaktanfrage: {name} ({email}) - {subject}",
      phone: {
        missing:
          "Keine Admin-Telefonnummer für Kontakt-Benachrichtigungen konfiguriert",
      },
      send: {
        start:
          "Admin-Benachrichtigungs-SMS für Kontakt-Einreichung wird gesendet",
        error: "Fehler beim Senden der Admin-Benachrichtigungs-SMS für Kontakt",
      },
    },
    confirmation: {
      message:
        "{name}, vielen Dank für Ihre Nachricht! Wir melden uns bald bei Ihnen.",
      phone: {
        missing:
          "Keine Benutzer-Telefonnummer für Kontakt-Bestätigungs-SMS verfügbar",
      },
      send: {
        start: "Bestätigungs-SMS an Kontaktformular-Absender wird gesendet",
        error: "Fehler beim Senden der Bestätigungs-SMS für Kontakt",
      },
    },
  },

  repository: {
    create: {
      start: "Kontaktformular-Einreichung wird gestartet",
      success: "Kontaktformular erfolgreich eingereicht",
      error: "Fehler beim Erstellen der Kontaktformular-Einreichung",
    },
    lead: {
      conversion: {
        start: "Lead-Konvertierung für Kontakt wird gestartet",
        error: "Fehler bei der Lead-Konvertierung für Kontakt",
      },
      provided: "Lead-ID für Kontakt-Einreichung bereitgestellt",
    },
    seed: {
      create: {
        start: "Kontakt-Seed-Erstellung wird gestartet",
        error: "Fehler beim Erstellen des Kontakt-Seeds",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed:
          "Admin-Benachrichtigungs-SMS für Kontakt-Einreichung fehlgeschlagen",
      },
      confirmation: {
        failed: "Bestätigungs-SMS für Kontakt-Einreichung fehlgeschlagen",
      },
    },
  },

  seeds: {
    dev: {
      start: "Kontakt-Seeds für Entwicklungsumgebung werden gestartet",
      submission: {
        created: "Kontakt-Einreichung in Entwicklungs-Seeds erstellt",
        failed:
          "Fehler beim Erstellen der Kontakt-Einreichung in Entwicklungs-Seeds",
        error:
          "Fehler beim Erstellen der Kontakt-Einreichung in Entwicklungs-Seeds",
      },
      complete: "Kontakt-Entwicklungs-Seeds abgeschlossen",
      error: "Fehler beim Seeden der Kontakt-Entwicklungsdaten",
    },
    test: {
      start: "Kontakt-Seeds für Testumgebung werden gestartet",
      submission: {
        created: "Kontakt-Einreichung in Test-Seeds erstellt",
        failed: "Fehler beim Erstellen der Kontakt-Einreichung in Test-Seeds",
      },
      error: "Fehler beim Seeden der Kontakt-Testdaten",
    },
    prod: {
      start: "Kontakt-Seeds für Produktionsumgebung werden gestartet",
      ready: "Kontakt-Produktionsumgebung bereit",
      error: "Fehler beim Seeden der Kontakt-Produktionsdaten",
    },
  },

  threadAttachment: {
    privacy:
      "Den geteilten Thread liest nur Thea, unsere Support-Assistentin, und nur, um den Fehler zu finden. Er wird gelöscht, sobald Ihr Fall abgeschlossen ist, spätestens nach 30 Tagen.",
    errors: {
      invalidUpload: "Der angehängte Thread ließ sich nicht lesen.",
      tooLarge: "Der Thread ist zu groß zum Anhängen.",
      saveFailed: "Der Thread ließ sich nicht anhängen.",
      notFound:
        "Dieser Anfrage liegt kein Thread bei, oder er wurde bereits gelöscht.",
      corrupt:
        "Der angehängte Thread ist beschädigt und lässt sich nicht öffnen.",
      readFailed: "Der angehängte Thread ließ sich nicht laden.",
      cleanupFailed: "Abgelaufene Support-Threads ließen sich nicht löschen.",
    },
    get: {
      title: "Support-Thread",
      titleShort: "Support-Thread",
      description:
        "Öffnet den Chat-Thread, den ein Nutzer an eine Kontaktanfrage gehängt hat: Übersicht, JSON-Export und lesbares Protokoll.",
      contactId: {
        label: "ID der Kontaktanfrage",
        description: "ID der Kontaktanfrage (steht in der Support-Mail)",
      },
      response: {
        attachmentId: "Anhang-ID",
        threadId: "Thread-ID",
        rootFolderId: "Ordner",
        title: "Titel",
        messageCount: "Nachrichten",
        createdAt: "Angehängt",
        expiresAt: "Gelöscht am",
        json: "JSON-Export",
        jsonFilename: "Name der JSON-Datei",
        markdown: "Protokoll",
        markdownFilename: "Name der Markdown-Datei",
      },
      success: {
        title: "Thread geladen",
        description: "Der angehängte Thread ist bereit zum Lesen",
      },
    },
    cleanup: {
      title: "Abgelaufene Support-Threads löschen",
      titleShort: "Support-Threads aufräumen",
      description:
        "Löscht an Kontaktanfragen angehängte Threads nach 30 Tagen oder sobald die Anfrage erledigt oder geschlossen ist.",
      dryRun: {
        label: "Probelauf",
        description: "Nur zählen, was gelöscht würde",
      },
      deleted: "Gelöscht",
      due: "Zur Löschung fällig",
      success: {
        title: "Aufräumen erledigt",
        description: "Abgelaufene Support-Threads sind gelöscht",
      },
      taskName: "Support-Threads aufräumen",
      taskDescription:
        "Löscht an Support-Anfragen angehängte Threads nach Abschluss des Falls oder nach 30 Tagen",
    },
    widget: {
      summary: "{{count}} Nachrichten · gelöscht am {{expires}}",
      downloadJson: "JSON herunterladen",
      downloadMarkdown: "Markdown herunterladen",
      open: "Thread öffnen",
    },
  },

  noEmail: {
    warning: {
      title: "Keine Antwortadresse",
      description:
        "Ohne E-Mail können wir Ihre Nachricht lesen – aber nicht antworten. Senden Sie trotzdem, wenn das in Ordnung ist.",
      addEmail: "E-Mail hinzufügen",
      sendAnyway: "Trotzdem senden",
    },
  },

  success: {
    title: "Nachricht gesendet",
    description: "Deine Nachricht ist bei unserem Support-Team angekommen.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Vor dem Absenden eines Kontaktformulars immer die Bestätigung des Nutzers einholen.",
    humanHelp:
      "Wenn der Nutzer frustriert, verärgert oder nicht weiterkommt – proaktiv anbieten, ihn über das Kontaktformular mit einem echten Supportmitarbeiter zu verbinden.",
    emailFallback:
      "Wenn der Nutzer angemeldet ist, ist seine E-Mail-Adresse bereits hinterlegt – er muss sie nicht erneut angeben.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Hallo",
      thankYou: "Vielen Dank für Ihre Kontaktaufnahme!",
      message: "Nachricht",
      additionalInfo:
        "Wir haben Ihre Anfrage erhalten und werden bald antworten.",
      subject: "Kontaktformular-Einreichung",
    },
    company: {
      contactDetails: "Kontaktdaten",
      name: "Name",
      email: "E-Mail",
      company: "Unternehmen",
      contactSubject: "Betreff",
      viewDetails: "Im Admin anzeigen",
    },
    // User confirmation email
    user_confirmation: {
      title: "Wir haben Ihre Nachricht erhalten!",
      subject: "Vielen Dank für Ihre Kontaktaufnahme mit {{appName}}",
      previewText:
        "Wir haben Ihre Nachricht erhalten und werden uns bald bei Ihnen melden.",
      greeting: "Hallo {{name}},",
      thankYou: "Vielen Dank, dass Sie sich an {{appName}} gewandt haben!",
      confirmation:
        "Ihre Nachricht ist angekommen. Jede liest ein Mensch, und wir antworten so schnell wie möglich.",
      yourMessage: "Ihre Nachricht",
      subject_label: "Betreff",
      message_label: "Nachricht",
      whatHappensNext: "Wie geht es weiter?",
      step1: "Ein Mensch liest Ihre Anfrage",
      step2: "Wir antworten so schnell wie möglich",
      step3: "Wir arbeiten gemeinsam an Ihrem Anliegen",
      needUrgentHelp: "Dringende Hilfe benötigt?",
      urgentHelpInfo: "Viele Fragen beantwortet unser Hilfecenter sofort.",
      helpCenterButton: "Hilfecenter besuchen",
      signoff:
        "Vielen Dank, dass Sie sich für {{appName}} entschieden haben,\nDas {{appName}} Support-Team",
      footer: "Dies ist eine automatische Bestätigung von {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Bitte prüfe die Nachricht vor der Antwort. Bei Anfragen zu Inhalten für Erwachsene, Beschwerden über Inhalte oder Moderationsanfragen bereitest du einen Entwurf für Max vor.",
      title: "Neue Kontaktformular-Einreichung",
      subject: "Neuer Kontakt: {{name}} - {{subject}}",
      previewText: "Neue Kontaktanfrage von {{name}} ({{email}})",
      message: "Eine neue Kontaktformular-Einreichung wurde eingereicht.",
      contactDetails: "Kontaktdaten",
      name: "Name",
      email: "E-Mail",
      noEmail: "Keine E-Mail-Adresse angegeben",
      userId: "Benutzer-ID",
      guest: "Gast",
      locale: "Sprache und Region",
      page: "Seite",
      pageUnavailable: "Seite nicht verfügbar",
      company: "Unternehmen",
      subject_label: "Betreff",
      priority: "Priorität",
      message_label: "Nachricht",
      submittedAt: "Eingereicht am",
      leadInfo: "Lead-Informationen",
      leadId: "Lead-ID",
      status: "Status",
      actionRequired: "Aktion erforderlich",
      actionInfo:
        "Bitte prüfen und beantworten Sie diese Anfrage so schnell wie möglich.",
      viewInAdmin: "Im Admin-Panel anzeigen",
      replyToContact: "Auf Kontakt antworten",
      footer: "Dies ist eine automatische Benachrichtigung von {{appName}}",
      thread: {
        title: "Angehängter Thread",
        summary: "„{{title}}“ mit {{count}} Nachrichten",
        threadId: "Thread-ID",
        attachmentId: "Anhang-ID",
        open: "Öffnen mit:",
        retention:
          "Wird am {{date}} automatisch gelöscht oder sobald dieser Fall abgeschlossen ist.",
        failed:
          "Der Nutzer hat einen Thread geteilt, er ließ sich aber nicht anhängen: {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Interner Serverfehler aufgetreten",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Eingangsbestätigung",
        description:
          "Bestätigt den Eingang einer Nachricht über das Kontaktformular.",
        category: "Kontakt",
      },
      preview: {
        name: {
          label: "Name des Absenders",
          description:
            "Vollständiger Name der Person, die das Kontaktformular einreicht",
        },
        email: {
          label: "E-Mail des Absenders",
          description: "E-Mail-Adresse der Person, die das Formular einreicht",
        },
        company: {
          label: "Firmenname",
          description: "Optionaler Firmenname des Absenders",
        },
        subject: {
          label: "Nachrichtenbetreff",
          description: "Betreffzeile der Kontaktnachricht",
        },
        priority: {
          label: "Prioritätsstufe",
          description: "Dringlichkeitsstufe der Anfrage",
        },
        message: {
          label: "Nachrichteninhalt",
          description: "Der Hauptinhalt der Nachricht aus dem Kontaktformular",
        },
        isForCompany: {
          label: "Unternehmens-E-Mail-Flag",
          description:
            "Ob diese E-Mail an das Unternehmen (Admin) oder den Absender (Bestätigung) gerichtet ist",
        },
        userId: {
          label: "Benutzer-ID",
          description: "Optionale Benutzer-ID zur Nachverfolgung",
        },
        leadId: {
          label: "Lead-ID",
          description: "Optionale Lead-ID für CRM-Tracking",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Admin-Kontaktbenachrichtigung",
        description:
          "Interne Benachrichtigungs-E-Mail, die an Admins gesendet wird, wenn ein neues Kontaktformular eingereicht wird",
        category: "Admin",
      },
      preview: {
        name: {
          label: "Name des Absenders",
        },
        email: {
          label: "E-Mail des Absenders",
        },
        subject: {
          label: "Nachrichtenbetreff",
        },
        priority: {
          label: "Prioritätsstufe",
        },
        message: {
          label: "Nachrichteninhalt",
        },
        company: {
          label: "Firmenname",
        },
        userId: {
          label: "Benutzer-ID",
        },
        leadId: {
          label: "Lead-ID",
        },
      },
    },
  },
};
