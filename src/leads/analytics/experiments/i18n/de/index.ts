import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Alle Experimente",
      modelStarterV1: "Modell-Starter-Prompts (v1)",
      pricingGuestSignupV1: "Gastkarte Preisseite (v1)",
      lowCreditPackNudgeV1: "Paket-Hinweis bei niedrigem Guthaben (v1)",
      guestCreditWallV1: "Hilfe an der Gast-Credit-Grenze (v1)",
    },
    gateStatus: {
      underpowered: "Zu kleine Stichprobe",
      instrumentationAlert: "Messwarnung",
      winner: "Gewinner",
      retire: "Beenden",
      keepRunning: "Weiterlaufen lassen",
    },
  },
  get: {
    title: "Wachstumsexperimente",
    titleShort: "Experimente",
    description:
      "Tageswerte und Gesamtauswertung aktiver Wachstumsexperimente: menschliche Kontakte, CTA-Klicks, ausgereifte Ergebnisse, SRM-Prüfung und 95-%-Konfidenzintervalle.",
    fields: {
      experiment: {
        label: "Experiment",
        description:
          "Auf ein Experiment filtern oder beide zusammen auswerten.",
      },
      startedAt: {
        label: "Startzeit (UTC)",
        description:
          "ISO-8601-Startzeitpunkt in UTC. Standard ist der Deploy am 28.11.2026 um 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Startzeit (UTC)",
      queriedAt: "Abgefragt am (UTC)",
      experiments: "Experiment-Zusammenfassung",
      daily: "Tageswerte (UTC)",
    },
    errors: {
      unauthorized: {
        title: "Nicht angemeldet",
        description: "Für Experimentdaten als Admin anmelden.",
      },
      validation: {
        title: "Ungültige Parameter",
        description:
          "Gültigen Experimentfilter und ISO-8601-Startzeitpunkt angeben.",
      },
      server: {
        title: "Auswertung fehlgeschlagen",
        description: "Die Experiment-Auswertung konnte nicht berechnet werden.",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Unerwarteter Fehler beim Laden der Experimentdaten.",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Server nicht erreichbar.",
      },
      forbidden: {
        title: "Kein Zugriff",
        description: "Nur für Admins zugänglich.",
      },
      notFound: {
        title: "Keine Daten",
        description: "Keine Experimentdaten für diese Abfrage gefunden.",
      },
      unsavedChanges: {
        title: "Ungespeicherte Änderungen",
        description: "Filteränderungen anwenden oder verwerfen.",
      },
      conflict: {
        title: "Konflikt",
        description: "Daten wurden geändert. Ansicht aktualisieren.",
      },
    },
    success: {
      title: "Experimente geladen",
      description: "Auswertung der Wachstumsexperimente berechnet.",
    },
  },
  widget: {
    loading: "Lade Experimentdaten...",
    empty: "Keine Kontakte seit {{startedAt}} erfasst.",
    summaryTitle: "Variantenvergleich",
    dailyTitle: "Tagesverlauf (UTC)",
    colExperiment: "Experiment",
    colArm: "Variante",
    colDay: "UTC-Tag",
    colRaw: "Roh",
    colHuman: "Mensch",
    colCrossovers: "Wechsler",
    colClicks: "CTA-Klicks",
    colMature24h: "24h reif",
    colModelUse24h: "Modellnutzung 24h",
    colChat24h: "Erstchat 24h",
    colMature7d: "7T reif",
    colSignups7d: "Anmeldungen (7T / ges.)",
    colPaidObs: "Zahlend (ges.)",
    colPackBuyers: "Paketkäufer (7T / ges.)",
    colPackNetUsd: "Netto-Paket USD",
    colPackRefunds: "Paket-Erstattungen",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Effekt {{lift}} (95-%-KI {{low}} bis {{high}})",
    noLiftYet: "Noch kein ausgereifter Effekt",
  },
};
