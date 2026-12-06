import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "crediti",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Acquisto fraudolento rimborsato",
      chargeback: "Chargeback",
      duplicateGrant: "Accredito doppio",
      correction: "Correzione",
    },
  },
  post: {
    title: "Revocare crediti",
    titleShort: "Revoca crediti",
    description:
      "Riprenda crediti da un account: tutto ciò che resta in un pacchetto, oppure un importo scalato prima dai pacchetti più recenti. Il saldo non scende mai sotto 0. Ogni revoca finisce nel registro movimenti e nel log di audit.",
    fields: {
      userId: {
        label: "ID account",
        description: "L'account da cui riprendere i crediti",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID pacchetto",
        description:
          "Revoca tutto ciò che resta in questo pacchetto. Lasci vuoto per revocare un importo.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Importo",
        description:
          "Crediti da riprendere, partendo dai pacchetti più recenti. Lasci vuoto se indica un ID pacchetto.",
        placeholder: "500",
      },
      reason: {
        label: "Motivo",
        description: "Salvato sul movimento e nel log di audit",
      },
      note: {
        label: "Nota",
        description:
          "Contesto facoltativo per l'audit, ad esempio l'ID del rimborso o del ticket",
        placeholder: "Rimborso Whop r_123",
      },
    },
    response: {
      revokedCredits: "Revocati",
      requestedCredits: "Richiesti",
      unrecoveredCredits: "Già spesi",
      balanceAfter: "Saldo dopo la revoca",
      packs: "Pacchetti svuotati",
      packId: "Pacchetto",
      revoked: "Revocati",
      remaining: "Rimasti nel pacchetto",
      message: "Esito",
    },
    widget: {
      hint: "Con un ID pacchetto si svuota quel pacchetto; con un importo si scala prima dai più recenti. I guadagni da referral vengono toccati solo se ne indica il pacchetto.",
      submit: "Revoca crediti",
      back: "Indietro",
      done: "Revocati {{revoked}} crediti su {{requested}}. Saldo attuale: {{balance}}.",
      partial:
        "{{unrecovered}} crediti erano già stati spesi e non è stato possibile recuperarli.",
      nothing: "Niente da revocare: i pacchetti sono già vuoti.",
    },
  },
  errors: {
    validation: {
      title: "Dati non validi",
      description: "Controlli ID account, ID pacchetto e importo",
    },
    unauthorized: {
      title: "Accesso non effettuato",
      description: "Acceda come admin per revocare crediti",
    },
    forbidden: {
      title: "Solo per admin",
      description: "Solo gli admin possono revocare crediti",
    },
    notFound: {
      title: "Non trovato",
      description: "L'account o il pacchetto non esiste",
    },
    conflict: {
      title: "Conflitto",
      description: "Il saldo è appena cambiato. Riprovi.",
    },
    server: {
      title: "Errore del server",
      description: "Impossibile revocare i crediti",
    },
    network: {
      title: "Errore di rete",
      description: "La richiesta non ha raggiunto il server",
    },
    unknown: {
      title: "Errore sconosciuto",
      description: "Si è verificato un problema imprevisto",
    },
    unsavedChanges: {
      title: "Modifiche non salvate",
      description: "Salvi o annulli prima le modifiche",
    },
    chooseOne: "Indichi un ID pacchetto oppure un importo, non entrambi",
    userNotFound: "L'account {{userId}} non esiste",
    packNotFound: "Il pacchetto {{packId}} non appartiene a questo account",
    noActor: "Dietro questa revoca non c'è un admin con accesso effettuato",
  },
  success: {
    title: "Crediti revocati",
    description: "Registro movimenti e saldo sono aggiornati",
  },
};
