import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Accesso API",
  enums: {
    unlockSource: {
      noCardPayment: "Nessun pagamento con carta",
      waitingPeriod: "Periodo di attesa concluso",
      verified: "Identità verificata",
      admin: "Account amministratore",
      locked: "Limitato",
    },
    verificationStatus: {
      pending: "In attesa di revisione",
      approved: "Approvata",
      rejected: "Respinta",
    },
    verificationKind: {
      idCheck: "Verifica dell’identità",
      appeal: "Richiesta di revisione",
    },
    unlockHold: {
      rejectedCheck: "Verifica respinta",
      awaitingCardPayment:
        "Dopo un rimborso: in attesa di un nuovo pagamento con carta",
    },
    documentType: {
      passport: "Passaporto",
      idCard: "Carta d’identità",
      drivingLicence: "Patente di guida",
    },
    rejectReason: {
      nameMismatch: "il nome non corrisponde a quello del pagamento con carta",
      unreadable: "la foto è troppo sfocata o tagliata per poterla leggere",
      notAnId:
        "il file non è un passaporto, una carta d’identità o una patente",
      expired: "il documento è scaduto",
      other: "da questa foto non siamo riusciti a confermarlo",
    },
    decision: {
      approve: "Approva",
      reject: "Respingi",
    },
  },
  errors: {
    validation: {
      title: "Controlla i dati",
      description: "Alcuni campi mancano o non sono validi.",
    },
    unauthorized: {
      title: "Prima accedi",
      description: "Accedi per vedere o sbloccare il tuo accesso API.",
    },
    server: {
      title: "Problema da parte nostra",
      description: "Non siamo riusciti a completare. Riprova tra un minuto.",
    },
    unknown: {
      title: "Errore imprevisto",
      description: "Qualcosa è andato storto. Riprova.",
    },
    network: {
      title: "Nessuna connessione",
      description: "Controlla la connessione e riprova.",
    },
    forbidden: {
      title: "Non consentito",
      description: "Il tuo account non può farlo.",
    },
    notFound: {
      title: "Non trovato",
      description: "Non troviamo questo account o questa verifica.",
    },
    conflict: {
      title: "Non possibile adesso",
      description:
        "È in conflitto con lo stato attuale. Ricarica la pagina e riprova.",
    },
    unsaved: {
      title: "Modifiche non salvate",
      description: "Prima invia o scarta le modifiche.",
    },
  },
  status: {
    title: "Sblocco API",
    titleShort: "Sblocco API",
    description:
      "Perché il tuo uso dell’API è limitato, quando si sblocca e come sbloccarlo subito con una verifica dell’identità.",
    response: {
      status: "Stato dello sblocco",
    },
    success: {
      title: "Stato caricato",
      description: "Lo stato di sblocco della tua API è aggiornato.",
    },
    widget: {
      lockedTitle: "Per ora il tuo uso dell’API è limitato",
      why: "Con le carte rubate si prosciugano crediti AI tramite l’API, e ogni storno ci costa pure una commissione. Per questo i crediti pagati con carta sbloccano l’API completa {{days}} giorni dopo il tuo primo pagamento con carta, oppure subito, appena abbiamo verificato la tua identità.",
      meanwhile:
        "Nella chat i tuoi crediti funzionano come sempre. L’API può addebitare fino a {{cap}} crediti al giorno, abbastanza per testare la tua integrazione.",
      usedToday: "Crediti API usati oggi: {{spent}} su {{cap}}",
      resets: "La quota giornaliera si azzera a mezzanotte UTC.",
      trusted:
        "In più {{credits}} crediti da pagamenti in cripto o regali, che l’API può usare per intero.",
      unlocksAt: "Si sblocca da solo il {{date}} (mancano {{remaining}}).",
      remainingDays: "{{count}} giorni",
      remainingHours: "{{count}} h",
      whyNoId:
        "Con le carte rubate si prosciugano crediti AI tramite l’API, e ogni storno ci costa pure una commissione. Per questo i crediti pagati con carta sbloccano l’API completa {{days}} giorni dopo il tuo primo pagamento con carta.",
      afterRefund:
        "Un pagamento su questo account è stato rimborsato o contestato. L’API completa si sblocca {{days}} giorni dopo il tuo prossimo pagamento con carta. I pagamenti in crypto valgono subito sull’API.",
      rejectedHold:
        "La tua verifica è stata respinta, quindi questo account non si sblocca da solo. Puoi chiederci di rivedere la decisione.",
      appealPending:
        "Richiesta inviata il {{date}}. La legge una persona del nostro team, di solito entro un giorno lavorativo. Ti mandiamo l’esito via email.",
      appealRejected:
        "Abbiamo esaminato la tua richiesta e non possiamo sbloccare l’API.",
      appealRejectedReason:
        "Abbiamo esaminato la tua richiesta e non possiamo sbloccare l’API: {{reason}}.",
      appealHint:
        "Pensi che abbiamo sbagliato? Spiegaci perché in poche frasi. Ogni richiesta la legge una persona del nostro team.",
      appealCta: "Chiedi una revisione",
      appealLater: "Puoi chiedere una nuova revisione dal {{date}}.",
      idCheckSoon: "La verifica dell’identità arriva presto.",
      code: "Il tuo codice per il selfie:",
      codeHow:
        "Scrivi questo codice a mano su un foglietto. Poi scatta un selfie tenendo il documento e il foglietto, con viso, documento e codice leggibili. Esempio: un foglietto con scritto {{example}} accanto al tuo passaporto.",
      codeExpires: "Valido fino al {{date}}. Dopo ricevi un nuovo codice.",
      pending:
        "Verifica inviata il {{date}}. La esamina la nostra assistente IA Thea, di solito entro un giorno lavorativo. Ti inviamo l’esito via e-mail.",
      rejected: "La tua verifica dell’identità è stata respinta: {{reason}}.",
      verifyCta: "Sblocca ora con la verifica dell’identità",
      unlockedTitle: "Accesso API completo",
      source: {
        noCardPayment:
          "Nessun pagamento con carta su questo account, quindi non c’è nulla da sbloccare.",
        waitingPeriod:
          "Sbloccato: il tuo primo pagamento con carta risale a più di {{days}} giorni fa.",
        verified: "Sbloccato grazie alla tua verifica dell’identità approvata.",
        appeal: "Sbloccato dopo l’esame della tua richiesta.",
        admin: "Account amministratore: mai limitato.",
      },
      loading: "Caricamento dello stato API…",
    },
  },
  submit: {
    title: "Sblocca l’API con la verifica dell’identità",
    titleShort: "Verifica identità",
    description:
      "Invia una foto del passaporto, della carta d’identità o della patente. Confrontiamo il nome con quello del tuo pagamento con carta e sblocchiamo l’API.",
    intro:
      "Invia una foto del passaporto, della carta d’identità o della patente. Confrontiamo il nome con quello del tuo pagamento con carta. Se coincidono, l’API completa si sblocca subito.",
    privacy: {
      title: "Che fine fa la tua foto",
      aiReview:
        "La controlla la nostra assistente IA Thea, non una persona. Confronta il nome con il tuo pagamento con carta e il tuo volto con la foto del documento, controlla il codice scritto a mano e decide in automatico.",
      provider:
        "Per questo le immagini vanno al nostro fornitore IA Anthropic (USA). Nessun servizio esterno di verifica.",
      human:
        "Respinta? Chiedi qui un riesame e una persona esaminerà la decisione.",
      noStorage:
        "La foto non viene mai salvata nella nostra app o nel nostro database. Resta solo nella nostra casella di revisione finché non decidiamo.",
      deletion:
        "Le cancelliamo appena Thea decide, che l’esito sia positivo o no. Conserviamo la decisione, la data, il tuo consenso e un’impronta (hash) del file.",
      redact:
        "Puoi oscurare il numero del documento. Ci basta che si leggano il tuo nome e la tua foto.",
      linkPrefix: "Tutti i dettagli:",
      link: "Informativa sulla privacy, verifica dell’identità per l’API",
    },
    fields: {
      documentType: {
        label: "Documento",
        description: "Quale documento c’è nella foto.",
      },
      document: {
        label: "Foto del documento",
        description:
          "JPG, PNG, WebP, HEIC o PDF, fino a 8 MB. Il lato con il tuo nome e la tua foto.",
        validation: {
          required: "Aggiungi una foto del documento.",
          tooLarge: "Il file supera gli 8 MB.",
        },
      },
      selfie: {
        label: "Selfie con documento e codice",
        description:
          "Tu, con il documento accanto a un foglietto su cui hai scritto a mano il codice monouso della pagina delle chiavi API. JPG, PNG, WebP o HEIC, fino a 8 MB.",
        validation: {
          required: "Aggiungi il selfie con documento e codice.",
        },
      },
      consent: {
        label:
          "Acconsento che l’assistente IA Thea esamini la foto del mio documento e i dati dei miei pagamenti con carta e decida in automatico se sbloccare il mio accesso all’API. Per questo il fornitore IA Anthropic (USA) tratta le immagini. Posso chiedere un riesame da parte di una persona.",
        description:
          "Obbligatorio (art. 6, par. 1, lett. a e art. 22, par. 2, lett. c GDPR). Cancellato subito dopo la decisione. Puoi revocare il consenso in qualsiasi momento.",
        validation: {
          required:
            "Spunta la casella perché Thea possa esaminare il tuo documento.",
        },
      },
      biometricConsent: {
        label:
          "Acconsento che Thea confronti il mio volto nel selfie con la foto del mio documento. Può trattarsi di dati biometrici.",
        description:
          "Obbligatorio, consenso separato (art. 9, par. 2, lett. a GDPR). Il selfie viene cancellato subito dopo la decisione.",
        validation: {
          required:
            "Spunta la casella perché Thea possa confrontare il selfie con il documento.",
        },
      },
    },
    response: {
      verificationId: "Verifica identità",
      status: "Stato",
    },
    backButton: "Indietro",
    submitButton: {
      label: "Invia per la verifica",
      loading: "Invio in corso…",
    },
    success: {
      title: "Verifica inviata",
      description:
        "La esamina la nostra assistente IA, di solito entro un giorno lavorativo. Ti inviamo l’esito via e-mail.",
    },
    done: "Ricevuto. La nostra assistente IA lo esamina, di solito entro un giorno lavorativo, e ti inviamo l’esito via e-mail. Le tue foto vengono cancellate appena decide.",
    errors: {
      alreadyUnlocked:
        "Il tuo accesso API è già sbloccato. Nessuna verifica necessaria.",
      alreadyPending:
        "Hai già inviato una verifica. Aspetta l’esito prima di inviarne un’altra.",
      badDocument:
        "Non riusciamo a leggere questo file. Invia un JPG, PNG, WebP, HEIC o PDF fino a 8 MB.",
      badSelfie:
        "Non riusciamo a leggere il selfie. Invia un JPG, PNG, WebP o HEIC fino a 8 MB.",
      mailFailed:
        "Non siamo riusciti a inoltrare la tua verifica. Non è stato conservato nulla. Riprova tra qualche minuto.",
      disabled:
        "La verifica dell’identità arriva presto. Fino ad allora l’API si sblocca alla fine del periodo di attesa.",
      useAppeal:
        "La tua verifica è stata respinta. Invece di inviarne una nuova, chiedi una revisione.",
      selfieRequired:
        "Aggiungi il selfie con il documento e il codice scritto a mano. Ci servono entrambe le foto.",
      codeExpired:
        "Il tuo codice è scaduto. Ricarica la pagina per averne uno nuovo e rifai il selfie.",
    },
  },
  appeal: {
    title: "Chiedi la revisione della tua verifica",
    titleShort: "Chiedi revisione",
    description:
      "Verifica respinta? Spiegaci perché dovremmo guardare di nuovo. La legge una persona del nostro team e ti manda l’esito via email.",
    intro:
      "Spiegaci perché dovremmo guardare di nuovo, per esempio se la carta è di qualcuno che vive con te. La legge una persona del nostro team, di solito entro un giorno lavorativo.",
    privacy: {
      decision:
        "La tua richiesta la legge una persona, il gestore del servizio, che decide. Thea può preparare il confronto; per questo le immagini vanno al nostro fornitore IA Anthropic (USA).",
      deletion:
        "Cancelliamo le foto appena viene presa la decisione. Conserviamo la decisione, la data, il tuo consenso e un’impronta (hash) del file.",
    },
    fields: {
      message: {
        label: "Il tuo messaggio",
        description: "Da 10 a 1.000 caratteri. Cosa dovremmo sapere?",
        placeholder:
          "La carta è della mia compagna, condividiamo questo account.",
        validation: {
          tooShort: "Scrivi almeno 10 caratteri.",
          tooLong: "Resta sotto i 1.000 caratteri.",
        },
      },
      documentType: {
        label: "Documento (facoltativo)",
        description: "Quale documento compare nella nuova foto.",
      },
      document: {
        label: "Nuova foto di un documento (facoltativa)",
        description:
          "JPG, PNG, WebP, HEIC o PDF, fino a 8 MB. Solo se una nuova foto aiuta.",
      },
      consent: {
        label:
          "Acconsento che unbottled.ai esamini questo documento e i dati dei miei pagamenti con carta per la mia richiesta di riesame. La decisione la prende una persona; l’assistente IA Thea può preparare il confronto, quindi anche il fornitore IA Anthropic (USA) tratta le immagini.",
        description: "Serve solo se aggiungi una foto.",
      },
    },
    response: {
      verificationId: "Richiesta di revisione",
      status: "Stato",
    },
    backButton: "Indietro",
    submitButton: {
      label: "Invia richiesta",
      loading: "Invio in corso...",
    },
    success: {
      title: "Richiesta inviata",
      description:
        "La legge una persona del nostro team, di solito entro un giorno lavorativo. Ti mandiamo l’esito via email.",
    },
    done: "Ricevuta. Una persona del nostro team legge la tua richiesta, di solito entro un giorno lavorativo, e ti manda l’esito via email.",
    errors: {
      notRejected:
        "Puoi chiedere una revisione solo dopo una verifica respinta.",
      alreadyPending:
        "Hai già una richiesta in attesa. Aspetta l’esito prima di inviarne un’altra.",
      cooldown: "Puoi chiedere una nuova revisione dal {{date}}.",
      documentDisabled:
        "Il caricamento delle foto non è ancora disponibile. Invia il messaggio senza foto.",
      documentTypeRequired: "Scegli quale documento compare nella foto.",
      mailFailed:
        "Non siamo riusciti a inoltrare la tua richiesta. Non abbiamo conservato nulla. Riprova tra qualche minuto.",
    },
  },
  review: {
    list: {
      title: "Verifiche da esaminare",
      titleShort: "Verifiche",
      description:
        "Verifiche dell’identità di chi ha pagato con carta e vuole l’API completa prima della fine del periodo di attesa. Le immagini sono nell’email di revisione.",
      response: {
        pending: "In attesa di decisione",
      },
      success: {
        title: "Elenco caricato",
        description: "Queste verifiche aspettano una decisione.",
      },
      widget: {
        empty: "Nessuna verifica in attesa.",
        submitted: "Inviata: {{date}}",
        selfie: "selfie allegato",
        sameDocument: "Stesso file inviato da altri account: {{count}}",
        approve: "Approva",
        reject: "Respingi",
        noDocument: "nessun documento",
        message: "Messaggio: {{message}}",
        code: "codice {{code}}",
      },
    },
    decide: {
      title: "Decidi una verifica",
      titleShort: "Decidi",
      description:
        "Approva o respingi una verifica. Subito dopo viene cancellata l’email di revisione con le immagini.",
      fields: {
        verificationId: {
          label: "Verifica identità",
          description: "L’id nell’oggetto dell’email di revisione.",
        },
        decision: {
          label: "Decisione",
          description: "Approvare sblocca subito l’API.",
        },
        rejectReason: {
          label: "Motivo (in caso di rifiuto)",
          description:
            "Obbligatorio per una verifica, facoltativo per una richiesta di revisione. L’utente lo vede nell’email con l’esito.",
        },
      },
      response: {
        status: "Stato",
        decidedAt: "Deciso il",
        documentDeleted: "Email di revisione cancellata",
      },
      backButton: "Indietro",
      submitButton: {
        label: "Salva decisione",
        loading: "Salvataggio…",
      },
      success: {
        title: "Decisione salvata",
        description: "L’utente riceve un’email con l’esito.",
      },
      widget: {
        deleted: "L’email di revisione con le immagini è stata cancellata.",
        notDeleted:
          "Non è stato possibile cancellare l’email di revisione. Cancellala subito a mano dalla casella.",
      },
      errors: {
        reasonRequired: "Scegli un motivo per il rifiuto.",
        notPending: "Questa verifica non esiste o è già stata decisa.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Il tuo accesso API è sbloccato",
      greeting: "Ciao {{name}},",
      body: "abbiamo verificato il tuo documento. Il tuo accesso API è sbloccato: niente più limite giornaliero, i tuoi crediti valgono per intero sull’API.",
    },
    rejected: {
      subject: "La tua verifica dell’identità non è andata a buon fine",
      greeting: "Ciao {{name}},",
      body: "non abbiamo potuto approvare la tua verifica dell’identità: {{reason}}.",
      next: "Nella pagina delle tue chiavi API puoi chiederci di rivedere questa decisione. I tuoi crediti continuano a funzionare nella chat e l’API mantiene la sua quota giornaliera.",
    },
    appealApproved: {
      subject: "Il tuo accesso API è sbloccato",
      greeting: "Ciao {{name}},",
      body: "abbiamo esaminato la tua richiesta. Il tuo accesso API è sbloccato: niente più limite giornaliero, i tuoi crediti valgono per intero sull’API.",
    },
    appealRejected: {
      subject: "La tua richiesta di revisione non è andata a buon fine",
      greeting: "Ciao {{name}},",
      body: "abbiamo esaminato la tua richiesta e non possiamo sbloccare il tuo accesso API.",
      reason: "Motivo: {{reason}}.",
      next: "Puoi inviare una nuova richiesta dal {{date}} nella pagina delle tue chiavi API. I tuoi crediti continuano a funzionare nella chat e l’API mantiene la sua quota giornaliera.",
    },
    deleted:
      "Dopo questa decisione abbiamo cancellato la foto del tuo documento.",
    link: "Le tue chiavi API: {{url}}",
  },
};
