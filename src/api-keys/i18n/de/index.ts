import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Konto",

  widget: {
    adminOverview:
      "Verwalten Sie die Schlüssel Ihres Kontos. Die API-Dokumentation erklärt, wie Sie eine App verbinden.",
    loadFailed: "Ihre API-Schlüssel konnten nicht geladen werden",
    retry: "Erneut versuchen",
    revokeNamed: "{{name}} widerrufen",
    revokeConfirm:
      "Apps, die diesen Schlüssel verwenden, verlieren sofort den Zugriff.",
    cancel: "Abbrechen",
    upgradeTitle: "API-Zugang steckt in jedem Tarif, ab {{subPrice}} im Monat",
    upgradeBody:
      "Jeder Tarif schaltet API-Schlüssel frei. Gratis- und Bonus-Credits tun das nicht.",
    upgradeCta: "API freischalten",
    createInactiveHint: "Mit einem Tarif kannst du Schlüssel erstellen.",
    docsLink: "API-Doku lesen",
    back: "Zurück",
    loading: "API-Schlüssel werden geladen…",
    intro:
      "{{modelCount}} Modelle für deinen Code und deinen Coding-Agent. OpenAI- und Anthropic-Format. Abrechnung über deine Credits, zum selben Preis wie im Chat.",
    baseUrlTitle: "Basis-URL",
    baseUrlHint: "OpenAI-SDKs, Codex, OpenCode, Continue, Aider, Cline.",
    anthropicBaseUrlTitle: "Anthropic-Basis-URL",
    anthropicBaseUrlHint:
      "Claude Code und Anthropic-SDKs. Dieselbe URL ohne /v1: /v1/messages hängen sie selbst an.",
    setupTitle: "Tool verbinden",
    setupKeyFilled:
      "Dein neuer Schlüssel steckt schon in jedem Block. Kopieren, einfügen, starten. Nach „Gespeichert“ zeigen die Blöcke wieder den Platzhalter.",
    setupKeyMissing:
      "Die Blöcke zeigen {{placeholder}}. Erstell einen Schlüssel, dann steht er hier drin.",
    copy: "Kopieren",
    copied: "Kopiert",
    keysTitle: "Deine Schlüssel",
    empty: "Noch keine API-Schlüssel",
    emptyHint: "Erstelle einen, um die API zu nutzen.",
    nameLabel: "Name des Schlüssels",
    namePlaceholder: "z. B. Claude Code Laptop",
    create: "Schlüssel erstellen",
    creating: "Wird erstellt…",
    createFailed: "Schlüssel konnte nicht erstellt werden. Versuch es erneut.",
    newKeyTitle: "Schlüssel jetzt kopieren",
    newKeyHint:
      "Nur jetzt siehst du den ganzen Schlüssel. Wir speichern nur einen Hash. Ist er weg, erstellst du einen neuen.",
    dismiss: "Gespeichert",
    lastUsed: "Zuletzt genutzt",
    neverUsed: "Nie genutzt",
    created: "Erstellt",
    revoke: "Widerrufen",
    revoking: "Wird widerrufen…",
    revokeFailed:
      "Schlüssel konnte nicht widerrufen werden. Versuch es erneut.",
    maskedKey: "{{prefix}}…",
    meta: "{{lastUsed}} · Erstellt {{created}}",
    uncensoredLabel: "Unzensierte Modelle für meine Keys erlauben",
    uncensoredHint:
      "Ich bin 18+ und akzeptiere, dass unzensierte Modelle beleidigende, falsche, gefährliche, illegale oder bösartige Inhalte erzeugen können. Für die Nutzung trage ich die Verantwortung. Ohne Haken liefern unzensierte Modell-IDs HTTP 403.",
    uncensoredFailed: "Speichern fehlgeschlagen. Versuch es erneut.",
    spendCapped: "Diesen Monat: {{spent}} von {{limit}} Credits",
    spendUncapped: "Diesen Monat: {{spent}} Credits · kein Limit",
    spendTotal: "{{total}} Credits seit Erstellung",
    spendResets: "Neustart am {{date}}",
    spendCapReached: "Limit erreicht. Aufrufe liefern HTTP 402 bis {{date}}.",
    limitSet: "Limit setzen",
    limitEdit: "Limit ändern",
    limitLabel: "Monatslimit in Credits",
    limitPlaceholder: "Kein Limit",
    limitSave: "Speichern",
    limitSaving: "Speichert…",
    limitRemove: "Limit entfernen",
    limitFailed: "Limit konnte nicht gespeichert werden. Versuch es noch mal.",
    limitHint:
      "Am Limit stoppen Aufrufe mit HTTP 402. Der Zähler startet am 1. jedes Monats neu (UTC). Dein Guthaben bleibt die harte Grenze.",
    limitMoney: "{{money}} zum Paketpreis",
    limitNamed: "Ausgabenlimit für {{name}}",
    createLimitLabel: "Monatslimit (optional)",
    capNote:
      "Gib jeder App einen eigenen Schlüssel mit Monatslimit. Eine Endlosschleife stoppt am Limit, nicht erst bei leerem Guthaben.",
    billingNote:
      "Kein festes Ratenlimit. Abrechnung pro Anfrage aus deinem Guthaben, mit großzügigem Missbrauchsschutz. Leere Credits liefern HTTP 402. Streaming funktioniert auf jedem Endpunkt.",
  },

  codingTools: {
    blocks: {
      oneCommand: "Ein Befehl",
      config: "Dauerhaft einrichten",
      run: "Dann starten",
      fields: "Einstellungen",
      check: "Schlüssel prüfen",
      request: "Erste Anfrage",
    },
    tested: "Getestet mit {{name}} {{version}}",
    anyModel:
      "Statt {{model}} geht jede ID aus GET /v1/models, etwa {{examples}}.",
    tools: {
      codex: {
        hint: "Befehl einfügen, und Codex läuft auf unbottled.ai. Für dauerhaft: Block an ~/.codex/config.toml anhängen und Codex mit --profile unbottled starten.",
      },
      claudeCode: {
        hint: "Befehl einfügen, und Claude Code läuft auf unbottled.ai. Für dauerhaft: dieselben Werte in den env-Block von ~/.claude/settings.json, neben die vorhandenen Einträge. Ohne die Modellzeilen nutzt Claude Code unsere Claude-Modelle unter den Namen, die es ohnehin kennt.",
      },
      opencode: {
        hint: "Als opencode.json ins Projekt legen, oder als ~/.config/opencode/opencode.json für alle Projekte. Jede Modell-ID passt in die models-Liste.",
      },
      continue: {
        hint: "Startet die Continue CLI. Die IDE-Erweiterung liest ~/.continue/config.yaml: denselben Modelleintrag dort ergänzen.",
      },
      aider: {
        hint: "Ein Befehl. Aider will openai/ vor der Modell-ID. Die zu bearbeitenden Dateien hängst du wie gewohnt an.",
      },
      cline: {
        hint: "Zwei Befehle mit der Cline-CLI: Provider einmal speichern, dann cline starten.",
      },
      openaiCompatible: {
        hint: "Jedes Tool und jedes SDK mit einem Feld für die Basis-URL. OpenAI-Tools bekommen die URL mit /v1, Anthropic-Tools die URL ohne /v1. Gleicher Schlüssel, gleiche Modelle.",
      },
      curl: {
        hint: "Prüft den Schlüssel und listet jede Modell-ID, die du aufrufen darfst. Danach die erste Anfrage.",
      },
    },
  },

  list: {
    title: "API-Schlüssel",
    titleShort: "API-Schlüssel",
    description:
      "API-Schlüssel erstellen und widerrufen. Zeigt die Basis-URLs, fertige Setups für Coding-Tools und deine Schlüssel.",
    tag: "API",
    response: {
      baseUrl: "Basis-URL",
      isPaid: "Bezahlter Tarif",
      keys: "Schlüssel",
      spendResetsAt: "Ausgabenlimits starten neu",
      apiUnlock: "Status der API-Freischaltung",
    },
    success: {
      title: "API-Schlüssel geladen",
      description: "Deine API-Schlüssel wurden abgerufen",
    },
  },

  create: {
    title: "API-Schlüssel erstellen",
    titleShort: "Neuer Schlüssel",
    description:
      "Erstellt einen API-Schlüssel. Funktioniert mit OpenAI- und Anthropic-Clients. Der volle Schlüssel wird nur einmal ausgegeben.",
    tag: "API",
    form: {
      name: "Name des Schlüssels",
      namePlaceholder: "Wofür ist dieser Schlüssel?",
      monthlySpendLimit: "Monatliches Ausgabenlimit (Credits)",
      monthlySpendLimitDescription:
        "Optional. Aufrufe stoppen mit HTTP 402, sobald der Schlüssel im laufenden UTC-Monat so viel verbraucht hat. Leer heißt kein Limit.",
      acceptProviderPolicies:
        "Ich halte mich an die Nutzungsrichtlinien der jeweiligen Modellanbieter und trainiere mit den Ausgaben keine Konkurrenzmodelle.",
      acceptProviderPoliciesDescription:
        "Pflichtfeld, auf true setzen. Bestätigt, dass du die Nutzungsrichtlinien der Modellanbieter einhältst und mit den Ausgaben keine Konkurrenzmodelle trainierst.",
      acceptProviderPoliciesRequired:
        "Bestätige die Nutzungsrichtlinien der Modellanbieter, dann kannst du den Schlüssel erstellen.",
      providerPoliciesLink: "Zu den Bedingungen",
    },
    response: {
      key: "API-Schlüssel (nur einmal sichtbar)",
      id: "Schlüssel-ID",
      keyPrefix: "Schlüssel-Präfix",
    },
    success: {
      title: "Schlüssel erstellt",
      description: "Kopiere ihn jetzt. Er wird nicht noch einmal angezeigt.",
    },
    errors: {
      limit:
        "Du hast bereits {{max}} aktive Schlüssel. Widerrufe zuerst einen.",
      paidRequired:
        "API-Schlüssel werden mit jedem Kauf freigeschaltet, ab {{subPrice}} im Monat, oder mit Credits, die unser Team vergibt. Freischalten unter {{url}}.",
    },
  },

  revoke: {
    title: "API-Schlüssel widerrufen",
    titleShort: "Widerrufen",
    description:
      "Deaktiviert einen API-Schlüssel dauerhaft. Aufrufe damit schlagen sofort fehl.",
    tag: "API",
    response: {
      message: "Schlüssel widerrufen. Aufrufe damit schlagen jetzt fehl.",
    },
    success: {
      title: "Schlüssel widerrufen",
      description: "Der API-Schlüssel ist nicht mehr nutzbar",
    },
    errors: {
      notFound: {
        detail: "Kein aktiver Schlüssel mit dieser ID in deinem Konto.",
      },
    },
  },

  limit: {
    title: "Ausgabenlimit für API-Schlüssel",
    titleShort: "Ausgabenlimit",
    description:
      "Setzt oder entfernt das monatliche Ausgabenlimit eines Schlüssels in Credits. Am Limit liefern Aufrufe HTTP 402 bis zum 1. des Folgemonats (UTC).",
    tag: "API",
    form: {
      id: "Schlüssel-ID",
      idDescription: "Der Schlüssel, der ein Limit bekommt",
      monthlySpendLimit: "Monatslimit (Credits)",
      monthlySpendLimitDescription:
        "Credits pro UTC-Monat. null entfernt das Limit.",
    },
    response: {
      message: "Ergebnis",
      set: "Ausgabenlimit gespeichert.",
      cleared:
        "Ausgabenlimit entfernt. Der Schlüssel darf bis zu deinem Guthaben ausgeben.",
    },
    success: {
      title: "Ausgabenlimit gespeichert",
      description: "Das Monatslimit des Schlüssels ist aktualisiert",
    },
    errors: {
      notFound: {
        detail: "Kein aktiver Schlüssel mit dieser ID in deinem Konto.",
      },
    },
  },

  errors: {
    validation: {
      title: "Validierungsfehler",
      description: "Ungültige Anfrage",
    },
    unauthorized: {
      title: "Nicht autorisiert",
      description: "Anmeldung erforderlich",
    },
    server: {
      title: "Serverfehler",
      description: "Interner Serverfehler",
      detail: "API-Schlüssel-Anfrage fehlgeschlagen: {{error}}",
    },
    unknown: {
      title: "Unbekannter Fehler",
      description: "Ein unbekannter Fehler ist aufgetreten",
    },
    network: {
      title: "Netzwerkfehler",
      description: "Netzwerkfehler aufgetreten",
    },
    forbidden: { title: "Verboten", description: "Zugriff verweigert" },
    notFound: {
      title: "Nicht gefunden",
      description: "API-Schlüssel nicht gefunden",
    },
    conflict: {
      title: "Konflikt",
      description: "Anfrage steht im Konflikt mit dem Zustand",
    },
  },
};
