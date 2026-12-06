import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "guthaben",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Erstatteter Betrugskauf",
      chargeback: "Rückbuchung",
      duplicateGrant: "Doppelte Gutschrift",
      correction: "Korrektur",
    },
  },
  post: {
    title: "Guthaben entziehen",
    titleShort: "Guthaben entziehen",
    description:
      "Hol Credits von einem Konto zurück: den ganzen Rest eines Pakets oder einen Betrag, abgebucht von den neuesten Paketen zuerst. Der Kontostand fällt nie unter 0. Jede Rückbuchung landet im Ledger und im Audit-Protokoll.",
    fields: {
      userId: {
        label: "Konto-ID",
        description: "Das Konto, dem die Credits entzogen werden",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "Paket-ID",
        description:
          "Entzieht alles, was in diesem Paket übrig ist. Leer lassen, um stattdessen einen Betrag zu entziehen.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Betrag",
        description:
          "Credits, die zurückgebucht werden, neueste Pakete zuerst. Leer lassen, wenn du eine Paket-ID angibst.",
        placeholder: "500",
      },
      reason: {
        label: "Grund",
        description: "Steht in der Ledger-Buchung und im Audit-Protokoll",
      },
      note: {
        label: "Notiz",
        description:
          "Optionaler Kontext fürs Audit, etwa eine Erstattungs- oder Ticketnummer",
        placeholder: "Whop-Erstattung r_123",
      },
    },
    response: {
      revokedCredits: "Entzogen",
      requestedCredits: "Angefordert",
      unrecoveredCredits: "Bereits verbraucht",
      balanceAfter: "Kontostand danach",
      packs: "Geleerte Pakete",
      packId: "Paket",
      revoked: "Entzogen",
      remaining: "Rest im Paket",
      message: "Ergebnis",
    },
    widget: {
      hint: "Mit Paket-ID wird genau dieses Paket geleert, mit Betrag werden die neuesten Pakete zuerst belastet. Empfehlungsprovisionen fasst das Tool nur an, wenn du ihr Paket angibst.",
      submit: "Guthaben entziehen",
      back: "Zurück",
      done: "{{revoked}} von {{requested}} Credits entzogen. Kontostand jetzt {{balance}}.",
      partial:
        "{{unrecovered}} Credits waren schon verbraucht und ließen sich nicht zurückholen.",
      nothing: "Nichts zu entziehen: Die Pakete sind bereits leer.",
    },
  },
  errors: {
    validation: {
      title: "Ungültige Eingabe",
      description: "Prüfe Konto-ID, Paket-ID und Betrag",
    },
    unauthorized: {
      title: "Nicht angemeldet",
      description: "Melde dich als Admin an, um Guthaben zu entziehen",
    },
    forbidden: {
      title: "Nur für Admins",
      description: "Nur Admins dürfen Guthaben entziehen",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Das Konto oder Paket existiert nicht",
    },
    conflict: {
      title: "Konflikt",
      description:
        "Der Kontostand hat sich gerade geändert. Versuch es noch einmal.",
    },
    server: {
      title: "Serverfehler",
      description: "Das Guthaben konnte nicht entzogen werden",
    },
    network: {
      title: "Netzwerkfehler",
      description: "Die Anfrage hat den Server nicht erreicht",
    },
    unknown: {
      title: "Unbekannter Fehler",
      description: "Etwas Unerwartetes ist schiefgelaufen",
    },
    unsavedChanges: {
      title: "Ungespeicherte Änderungen",
      description: "Speichere oder verwirf zuerst deine Änderungen",
    },
    chooseOne: "Gib entweder eine Paket-ID oder einen Betrag an, nicht beides",
    userNotFound: "Konto {{userId}} existiert nicht",
    packNotFound: "Paket {{packId}} gehört nicht zu diesem Konto",
    noActor: "Hinter dieser Rückbuchung steht kein angemeldeter Admin",
  },
  success: {
    title: "Guthaben entzogen",
    description: "Ledger und Kontostand sind aktualisiert",
  },
};
