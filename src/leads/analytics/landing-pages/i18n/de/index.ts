import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "Leads",
    analytics: "Analytics",
  },
  enums: {
    groupBy: {
      landingPage: "Landingpage",
      signupPage: "Registrierungsseite",
      firstModel: "Erstes Modell",
    },
  },
  get: {
    title: "Landingpages",
    titleShort: "Landingpages",
    description:
      "Registrierungen und Erstkäufe pro erster Landingpage, Registrierungsseite oder erstem Modell im gewählten Zeitraum. Sprachpräfix und Query fallen weg: /de-DE/story und /en-US/story zählen beide als /story.",
    fields: {
      groupBy: {
        label: "Gruppieren nach",
        description:
          "Erste Landingpage, die Seite der Registrierung oder das Modell der ersten Chatnachricht.",
      },
      limit: {
        label: "Zeilen",
        description:
          "Wie viele Zeilen, sortiert nach Registrierungen (Standard 30).",
      },
    },
    response: {
      window: "Zeitraum",
      groupByUsed: "Gruppiert nach",
      limitUsed: "Zeilen",
      kpis: "Summen",
      rows: "Zeilen",
    },
    errors: {
      unauthorized: {
        title: "Nicht angemeldet",
        description: "Als Admin anmelden.",
      },
      validation: {
        title: "Ungültige Filter",
        description: "Zeitraum, Gruppierung und Zeilenzahl prüfen.",
      },
      server: {
        title: "Bericht fehlgeschlagen",
        description: "Der Landingpage-Bericht konnte nicht berechnet werden.",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Etwas ist schiefgelaufen.",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Server nicht erreichbar.",
      },
      forbidden: {
        title: "Kein Zugriff",
        description: "Nur für Admins.",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Keine Berichtsdaten.",
      },
      unsavedChanges: {
        title: "Ungespeicherte Änderungen",
        description: "Filteränderungen übernehmen oder verwerfen.",
      },
      conflict: {
        title: "Konflikt",
        description: "Daten haben sich geändert. Neu laden.",
      },
    },
    success: {
      title: "Bericht bereit",
      description: "Landingpage-Bericht geladen.",
    },
  },
  widget: {
    loading: "Registrierungen pro Seite werden gezählt...",
    subtitle:
      "Welche Seite die Konten gebracht hat, die sich registrieren und zahlen. Eine Zeile pro Seite über alle Sprachen.",
    dimension: {
      landingPage: "Landingpage",
      signupPage: "Registrierungsseite",
      firstModel: "Erstes Modell",
    },
    none: {
      landingPage: "Keine Landingpage erfasst",
      signupPage: "Keine Registrierungsseite erfasst",
      firstModel: "Kein Modell erfasst",
    },
    signups: "Registrierungen",
    signupsHint: "Im Zeitraum angelegte Konten",
    paidSignups: "Zahlende Registrierungen",
    paidSignupsHint:
      "Registrierungen des Zeitraums, die inzwischen bezahlt haben",
    firstPurchases: "Erstkäufe",
    firstPurchasesHint: "Erste Zahlung im Zeitraum, egal wann registriert",
    payRate: "Zahlquote",
    coverage: "Zugeordnet",
    coverageHint: "Registrierungen mit erfasster Seite",
    coverageModelHint:
      "Registrierungen mit erfasstem erstem Modell. Erfasst seit 05.12.2026.",
    tableTitle: "Top {{count}} nach {{dimension}}",
    tableSubtitle:
      "Sortiert nach Registrierungen. Zahlquote = zahlende Registrierungen / Registrierungen derselben Zeile.",
    empty: "Keine Registrierungen oder Erstkäufe in diesem Zeitraum.",
  },
};
