import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Checkout-Zustand",
    titleShort: "Checkout-Zustand",
    description:
      "Mailt hi@ und thea@, wenn Checkouts geöffnet werden, aber niemand zahlt: 5 oder mehr in 12 Stunden ohne Zahlung, oder 24 Stunden lang kein bezahlter Checkout. Höchstens eine Mail alle 12 Stunden.",
    tag: "Zahlungen",
    container: {
      title: "Checkout-Zustand",
      description: "Gestartete und bezahlte Checkouts, ohne Verlängerungen",
    },
    fields: {
      dryRun: {
        label: "Probelauf",
        description: "Nur zeigen, was gesendet würde, keine Mail",
      },
    },
    response: {
      checkoutsStarted: "Gestartete Checkouts (12 h)",
      checkoutsPaid: "Bezahlte Checkouts (12 h)",
      hoursSinceLastPaid: "Stunden seit dem letzten bezahlten Checkout",
      alertDelivery: "Alarm",
    },
    errors: {
      unauthorized: {
        title: "Nicht angemeldet",
        description: "Melde dich als Admin an, um das auszuführen",
      },
      forbidden: {
        title: "Kein Zugriff",
        description: "Nur Admins dürfen die Checkout-Prüfung starten",
      },
      server: {
        title: "Serverfehler",
        description: "Die Checkout-Prüfung konnte die Zahlungen nicht lesen",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Etwas ist schiefgelaufen",
      },
      validation: {
        title: "Ungültige Eingabe",
        description: "Prüfe den Wert für den Probelauf",
      },
    },
    success: {
      title: "Checkout-Zustand geprüft",
      description: "Checkouts und Zahlungen abgeglichen",
    },
  },
  task: {
    name: "Checkout-Zustand",
    description:
      "Alle 30 Minuten: Alarm, sobald Checkouts nicht mehr bezahlt werden",
  },
};
