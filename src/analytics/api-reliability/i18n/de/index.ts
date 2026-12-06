import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Zuverlässigkeit",
  },

  get: {
    title: "API-Zuverlässigkeit",
    titleShort: "API-Zuverlässigkeit",
    description:
      "Erfolgsquote, Latenz und Fehlerklassen der /v1-Anfragen, aufgeschlüsselt nach Modell und API-Schlüssel.",
    hours: "Zeitraum (Stunden)",
    since: "Seit",
    empty: "Keine /v1-Anfragen in diesem Zeitraum.",
    successRateHint:
      "Clientfehler (fehlerhafte Anfrage, fehlender Schlüssel, kein Guthaben) fließen nicht in die Erfolgsquote ein.",
    totals: {
      requests: "Anfragen",
      ok: "Erfolgreich",
      successRate: "Erfolgsquote",
      p50Ms: "p50 gesamt",
      p95Ms: "p95 gesamt",
      ttftP50Ms: "p50 erstes Token",
      ttftP95Ms: "p95 erstes Token",
      latency: "p50 / p95 gesamt",
      firstToken: "p50 / p95 erstes Token",
      credits: "Abgerechnete Credits",
    },
    sections: {
      models: "Nach Modell",
      keys: "Nach API-Schlüssel",
      errors: "Fehler nach Klasse",
    },
    columns: {
      model: "Modell",
      provider: "Anbieter",
      key: "API-Schlüssel",
      user: "Konto",
      requests: "Anfragen",
      successRate: "Erfolg",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 erstes Token",
      ttftP95Ms: "p95 erstes Token",
      retries: "Wiederholungen",
      topErrorClass: "Häufigster Fehler",
      status: "Status",
      errorClass: "Klasse",
      errorCode: "Code",
      count: "Anzahl",
      credits: "Credits",
    },
    success: {
      title: "Bericht geladen",
      description: "/v1-Ergebnisse für den gewählten Zeitraum.",
    },
  },

  cleanup: {
    title: "Alte /v1-Ergebniszeilen löschen",
    titleShort: "Ergebnisbereinigung",
    description:
      "Löscht /v1-Ergebniszeilen, die älter als die Aufbewahrungsfrist sind.",
    taskName: "/v1-Ergebnisbereinigung",
    taskDescription:
      "Täglich: löscht /v1-Ergebniszeilen nach Ablauf der Aufbewahrungsfrist.",
    deleted: "Gelöschte Zeilen",
    retentionDays: "Aufbewahrung (Tage)",
    success: {
      title: "Bereinigung abgeschlossen",
      description: "Alte Ergebniszeilen wurden gelöscht.",
    },
  },

  capAlert: {
    title: "Tageslimit-Warnung für Anbieter",
    titleShort: "Limit-Warnung",
    description:
      "Benachrichtigt das Ops-Team per Mail, sobald ein Anbieterschlüssel 80 % oder 100 % seines täglichen Ausgabenlimits erreicht. Eine Mail pro Anbieter, Schwellenwert und UTC-Tag.",
    taskName: "Tageslimit-Warnung für Anbieter",
    taskDescription:
      "Alle 15 Minuten: gleicht die heutigen Ledger-Ausgaben je Anbieter mit dem Tageslimit seines Schlüssels ab.",
    alertsSent: "Gesendete Warnungen",
    providersChecked: "Geprüfte Anbieter",
    success: {
      title: "Limits geprüft",
      description:
        "Die Anbieterausgaben wurden mit den Tageslimits abgeglichen.",
    },
  },

  errors: {
    validation: {
      title: "Ungültige Eingabe",
      description: "Prüfen Sie die Werte und versuchen Sie es erneut.",
    },
    network: {
      title: "Netzwerkfehler",
      description: "Die Anfrage hat den Server nicht erreicht.",
    },
    unauthorized: {
      title: "Anmeldung erforderlich",
      description: "Melden Sie sich als Admin an, um fortzufahren.",
    },
    forbidden: {
      title: "Kein Zugriff",
      description: "Nur für Admins.",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Nichts gefunden.",
    },
    server: {
      title: "Serverfehler",
      description:
        "Die Ergebnisdaten konnten nicht geladen oder geändert werden.",
    },
    unknown: {
      title: "Unbekannter Fehler",
      description: "Etwas Unerwartetes ist passiert.",
    },
    unsavedChanges: {
      title: "Ungespeicherte Änderungen",
      description: "Speichern oder verwerfen Sie zuerst Ihre Änderungen.",
    },
    conflict: {
      title: "Konflikt",
      description: "Die Daten wurden inzwischen geändert.",
    },
  },
};
