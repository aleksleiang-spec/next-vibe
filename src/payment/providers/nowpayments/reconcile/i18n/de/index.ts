import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "NOWPayments abgleichen",
    titleShort: "Krypto abgleichen",
    description:
      "Offene Krypto-Checkouts bei NOWPayments neu auslesen und über denselben Weg wie eine signierte IPN abschließen.",
    tag: "Zahlungen",
    container: {
      title: "NOWPayments abgleichen",
      description:
        "Checkouts mit gespeicherter Zahlungs-ID werden bei NOWPayments geprüft",
    },
    fields: {
      lookbackDays: {
        label: "Rückblick (Tage)",
        description: "Nur Checkouts der letzten Tage",
      },
      limit: {
        label: "Max. Checkouts",
        description: "Obergrenze der abgerufenen Zahlungen pro Lauf",
      },
      dryRun: {
        label: "Testlauf",
        description: "Nur zählen, nichts ändern",
      },
    },
    response: {
      checkedCount: "Geprüfte Checkouts",
      updatedCount: "Aktualisierte Checkouts",
      failedCount: "Fehlgeschlagene Abfragen",
      dryRun: "Testlauf",
    },
    errors: {
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Melde dich als Admin an",
      },
      forbidden: {
        title: "Verboten",
        description: "Nur Admins dürfen Zahlungen abgleichen",
      },
      server: {
        title: "Serverfehler",
        description: "NOWPayments-Zahlungen konnten nicht abgeglichen werden",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Etwas ist schiefgelaufen",
      },
      validation: {
        title: "Ungültige Eingabe",
        description: "Prüfe die Werte für Tage und Limit",
      },
    },
    success: {
      title: "Zahlungen abgeglichen",
      description: "Offene Krypto-Checkouts wurden bei NOWPayments geprüft",
    },
  },
  task: {
    name: "NOWPayments abgleichen",
    description:
      "Stündlich: offene Krypto-Checkouts mit gespeicherter Zahlungs-ID werden bei NOWPayments neu ausgelesen",
  },
};
