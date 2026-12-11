import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  guardianConsent:
    "Bist du unter 18, brauchst du für Käufe und Abos die Zustimmung deiner Eltern oder eines anderen gesetzlichen Vertreters.",
  // Main checkout titles and descriptions
  title: "Abonnement-Checkout erstellen",
  titleShort: "Kasse",
  description: "Eine Stripe-Checkout-Sitzung für Abonnements erstellen",
  category: "Abonnement",

  // Tags
  tags: {
    subscription: "abonnement",
    checkout: "checkout",
    stripe: "stripe",
  },

  // Form configuration
  form: {
    title: "Checkout-Konfiguration",
    description: "Checkout-Sitzungsparameter konfigurieren",
    fields: {
      planId: {
        label: "Abonnement-Plan",
        description: "Abonnement-Plan auswählen",
        placeholder: "Plan auswählen",
      },
      billingInterval: {
        label: "Abrechnungsintervall",
        description: "Abrechnungshäufigkeit auswählen",
        placeholder: "Abrechnungsintervall auswählen",
      },
      provider: {
        label: "Zahlungsanbieter",
        description: "Wählen Sie, wie Sie bezahlen möchten",
        placeholder: "Zahlungsanbieter auswählen",
      },
      metadata: {
        label: "Metadaten",
        description: "Zusätzliche Metadaten für die Checkout-Sitzung",
        placeholder: "Metadaten als JSON eingeben",
      },
    },
  },

  // Response fields
  response: {
    success: "Checkout-Sitzung erfolgreich erstellt",
    sessionId: "Stripe-Sitzungs-ID",
    checkoutUrl: "Checkout-URL",
    message: "Statusmeldung",
  },

  // Error types
  errors: {
    validation: {
      title: "Validierungsfehler",
      description: "Ungültige Anfrageparameter",
    },
    network: {
      title: "Netzwerkfehler",
      description: "Netzwerkverbindungsfehler",
    },
    unauthorized: {
      title: "Nicht autorisiert",
      description: "Authentifizierung erforderlich",
    },
    forbidden: {
      title: "Verboten",
      description: "Zugriff verboten",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Ressource nicht gefunden",
    },
    serverError: {
      title: "Serverfehler",
      description: "Interner Serverfehler aufgetreten",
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
      description: "Datenkonflikt aufgetreten",
    },
  },

  // Success types
  success: {
    title: "Erfolg",
    description: "Checkout-Sitzung erfolgreich erstellt",
  },

  // POST endpoint specific translations
  post: {
    title: "Checkout-Sitzung erstellen",
    description: "Eine neue Abonnement-Checkout-Sitzung erstellen",
    form: {
      title: "Checkout-Sitzungs-Konfiguration",
      description: "Checkout-Sitzungsparameter konfigurieren",
    },
    response: {
      title: "Checkout-Antwort",
      description: "Checkout-Sitzungsantwortdaten",
    },
    errors: {
      alreadySubscribed: {
        detail: "Du hast bereits ein aktives Abonnement (Benutzer {{userId}})",
        title: "Bereits abonniert",
        description: "Sie haben bereits ein aktives Abonnement",
      },
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Checkout-Parameter",
        reason: {
          yearlyNotAvailable:
            "Jährliche Abrechnung gibt es nur für den Plan {{plan}}. Wähle monatlich.",
        },
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkverbindungsfehler",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung erforderlich",
      },
      forbidden: {
        title: "Verboten",
        description: "Zugriff verboten",
      },
      notFound: {
        detail: "Kein Konto für Benutzer {{userId}} gefunden",
        title: "Nicht gefunden",
        description: "Checkout-Sitzung nicht gefunden",
      },
      server: {
        detail: "Bezahlvorgang konnte nicht gestartet werden: {{error}}",
        title: "Serverfehler",
        description: "Interner Serverfehler aufgetreten",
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
        description: "Datenkonflikt aufgetreten",
      },
    },
    success: {
      title: "Erfolg",
      description: "Checkout-Sitzung erfolgreich erstellt",
    },
  },

  // General error message
  error: "Ein Fehler ist beim Checkout aufgetreten",
  errorDetail: "Checkout fehlgeschlagen: {{error}}",

  // Subscription plan labels
  plans: {
    starter: {
      title: "Starter",
    },
    plus: {
      title: "Plus",
    },
    pro: {
      title: "Pro",
    },
    ultra: {
      title: "Ultra",
    },
  },

  enums: {
    paymentProvider: {
      stripe: "Stripe",
      nowpayments: "NowPayments",
      whop: "Whop",
    },
  },

  // Billing interval labels
  billing: {
    monthly: "Monatlich",
    yearly: "Jährlich",
  },
  availability: {
    whopCardLabel: "Karte",
    whopCardDescription:
      "Visa, Mastercard und mehr. Sicherer Checkout über Whop.",
    cardPaused:
      "Kartenzahlung ist gerade pausiert. Krypto funktioniert sofort.",
    cardPausedError:
      "Kartenzahlung ist gerade pausiert. Wähle Krypto, um den Kauf abzuschließen.",
    nowpaymentsCardLabel: "Karte oder Krypto (NOWPayments)",
    nowpaymentsCardDescription:
      "Visa, Mastercard, Apple Pay, Google Pay oder Bitcoin, Ethereum u.v.m.",
    cryptoAmountBelowMinimum:
      "Der Betrag liegt unter dem Krypto-Minimum. Nimm ein Paket mehr oder einen größeren Plan.",
    providerFailedError:
      "Die Kartenzahlung antwortet gerade nicht. Versuch es in einer Minute erneut oder zahl mit Krypto.",
  },
  retry: {
    failedTitle: "Deine Zahlung ist nicht durchgegangen",
    pendingTitle: "Dein Checkout ist nicht abgeschlossen",
    nothingCharged: "Es wurde nichts abgebucht.",
    pendingBody: "Mach dort weiter, wo du aufgehört hast, oder zahl anders.",
    reason: {
      funds: "Laut deiner Bank ist die Karte nicht ausreichend gedeckt.",
      bankDeclined: "Deine Bank hat die Zahlung abgelehnt.",
      notAllowed:
        "Deine Karte sperrt diese Art von Kauf. Online- oder Auslandszahlungen sind in der Banking-App oft ausgeschaltet.",
      security:
        "Deine Bank hat die Zahlung zur Sicherheit gestoppt. Gib sie in deiner Banking-App frei oder nimm eine andere Karte.",
      cardDetails:
        "Die Kartendaten wurden nicht akzeptiert. Prüf Nummer, Ablaufdatum und CVC.",
      other: "Die Zahlung wurde abgelehnt.",
    },
    retryCard: "Erneut mit Karte zahlen",
    retryCardHint: "Eine andere Karte geht auf derselben Seite.",
    payCrypto: "Mit Krypto zahlen",
    payCryptoHint:
      "Bitcoin, USDT, Ethereum und über 100 weitere Coins. Ohne Bank dazwischen.",
    localMethods:
      "Karte klappt nicht? Wo Whop es unterstützt, bietet dieselbe Seite für Pakete lokale Zahlarten wie M-Pesa, UPI, PIX oder GCash.",
    planMethods:
      "Pläne verlängern sich jede Periode, deshalb brauchen sie Karte oder Krypto.",
    seePlans: "Pläne ansehen",
    seePacks: "Credits kaufen",
    dismiss: "Später",
    opening: "Checkout wird geöffnet",
  },
};
