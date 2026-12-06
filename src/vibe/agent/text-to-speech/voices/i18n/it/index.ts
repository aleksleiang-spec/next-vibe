import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    voices: "Voci",
    voiceClone: "Clonazione vocale",
  },

  list: {
    title: "Le mie voci",
    titleShort: "Le mie voci",
    description:
      "Le tue voci clonate. Ognuna legge qualsiasi testo con la voce della sua clip di riferimento. Usa l'ID della voce come customVoiceId nella sintesi vocale.",
    response: {
      consent: "Consenso",
      voices: "Voci",
      readAloudVoiceId: "Voce che legge le risposte della chat",
      creditsPer1000Characters: "Crediti ogni 1.000 caratteri",
    },
    success: {
      title: "Voci caricate",
      description: "Le tue voci salvate",
    },
  },

  upload: {
    title: "Clona una voce",
    titleShort: "Clona voce",
    description:
      "Crea una voce da una clip audio da 5 a 90 secondi. Il consenso va confermato una volta da una persona: un'IA non può farlo al suo posto.",
    fields: {
      name: {
        label: "Nome della voce",
        description: "Il nome con cui la voce compare nei tuoi elenchi.",
        placeholder: "La mia voce narrante",
      },
      fileUpload: {
        title: "Clip di riferimento",
        description: "MP3, WAV, M4A, OGG, WebM o FLAC, fino a 10 MB.",
      },
      files: {
        label: "Clip audio",
        description:
          "Una sola persona che parla in modo chiaro, senza musica. Ideale: da 10 a 30 secondi.",
      },
      sampleSeconds: {
        label: "Durata della clip (secondi)",
        description: "Misurata nel tuo browser prima del caricamento.",
      },
      transcript: {
        label: "Cosa si dice nella clip (facoltativo)",
        description: "Le parole esatte. Il clone suonerà più fedele.",
        placeholder: "Scrivi le parole pronunciate nella clip",
      },
      consent: {
        label: "Confermo il consenso per la voce",
        description:
          "Obbligatorio prima del primo caricamento: la voce è tua o hai il permesso esplicito di chi parla.",
      },
    },
    response: {
      id: "ID voce",
      name: "Nome della voce",
    },
    success: {
      title: "Voce salvata",
      description:
        "Sceglila nello studio vocale o per far leggere le risposte della chat.",
    },
  },

  update: {
    title: "Modifica voce",
    titleShort: "Modifica voce",
    description:
      "Rinomina una delle tue voci o sceglila per leggere ad alta voce le risposte della chat.",
    fields: {
      id: {
        label: "ID voce",
        description: "La voce da modificare.",
      },
      name: {
        label: "Nome della voce",
        description: "Il nuovo nome della voce.",
      },
      readAloud: {
        label: "Leggi le risposte della chat con questa voce",
        description: "Solo una voce alla volta può leggere le tue risposte.",
      },
    },
    response: {
      message: "Risultato",
    },
    success: {
      title: "Voce aggiornata",
      description: "La modifica è salvata.",
    },
    saved: "Voce aggiornata.",
  },

  remove: {
    title: "Elimina voce",
    titleShort: "Elimina voce",
    description:
      "Elimina per sempre la voce e la sua clip di riferimento. Gli audio già creati restano.",
    fields: {
      id: {
        label: "ID voce",
        description: "La voce da eliminare.",
      },
    },
    response: {
      message: "Risultato",
    },
    success: {
      title: "Voce eliminata",
      description: "La voce e la sua clip non ci sono più.",
    },
    deleted: "Voce eliminata.",
  },

  block: {
    title: "Blocca voce",
    titleShort: "Blocca voce",
    description:
      "Solo per admin. Una voce bloccata non può più parlare e il proprietario vede il motivo.",
    fields: {
      id: {
        label: "ID voce",
        description: "La voce da bloccare o sbloccare.",
      },
      blocked: {
        label: "Bloccata",
        description: "Attivo blocca la voce, disattivo toglie il blocco.",
      },
      reason: {
        label: "Motivo",
        description: "Visibile al proprietario della voce.",
        placeholder: "Segnalata come furto d'identità",
      },
    },
    response: {
      message: "Risultato",
    },
    success: {
      title: "Blocco salvato",
      description: "Lo stato del blocco è aggiornato.",
    },
    blockedDone: "Voce bloccata.",
    unblockedDone: "Blocco tolto.",
  },

  consent: {
    title: "Prima della tua prima voce",
    text: "Questa voce è mia, oppure la persona a cui appartiene mi ha dato il permesso esplicito di clonarla. Non la userò per spacciarmi per qualcuno, ingannare o molestare nessuno. unbottled.ai salva questa conferma con l'orario, il mio account e il mio indirizzo IP, e può bloccare le voci usate in modo illecito.",
    accept: "Confermo",
  },

  errors: {
    validation: {
      title: "Controlla i dati inseriti",
      description: "Alcuni campi mancano o non sono validi.",
    },
    unauthorized: {
      title: "Accedi per usare le tue voci",
      description: "Per clonare una voce serve un account.",
    },
    forbidden: {
      title: "Non consentito",
      description: "Non puoi modificare questa voce.",
    },
    notFound: {
      title: "Voce non trovata",
      description: "È stata eliminata o appartiene a qualcun altro.",
    },
    server: {
      title: "Qualcosa si è rotto da parte nostra",
      description: "Riprova tra un attimo.",
    },
    unknown: {
      title: "Errore imprevisto",
      description: "Riprova tra un attimo.",
    },
    network: {
      title: "Nessuna connessione",
      description: "Controlla la connessione e riprova.",
    },
    conflict: {
      title: "Esiste già",
      description: "Questa modifica è in conflitto con le tue voci salvate.",
    },
    unsavedChanges: {
      title: "Modifiche non salvate",
      description: "Prima salva o annulla le modifiche.",
    },
    consentRequired:
      "Prima conferma il consenso: la voce è tua o hai il permesso di chi parla.",
    fileMissing: "Scegli una clip audio.",
    fileTooLarge: "La clip supera i 10 MB.",
    fileTooSmall: "Il file è troppo piccolo per contenere una voce.",
    unsupportedType:
      "Questo tipo di file non è supportato. Usa MP3, WAV, M4A, OGG, WebM o FLAC.",
    tooShort: "La clip dura meno di {{seconds}} secondi.",
    tooLong: "La clip dura più di {{seconds}} secondi.",
    limitReached:
      "Hai già {{max}} voci, il massimo consentito. Eliminane prima una.",
    uploadFailed: "Non è stato possibile salvare la clip. Riprova.",
    blocked: "Questa voce è bloccata: {{reason}}",
    blockedNoReason: "Questa voce è stata bloccata per uso illecito.",
    sampleMissing:
      "Manca la clip di riferimento di questa voce. Caricala di nuovo.",
  },

  widget: {
    loading: "Caricamento delle tue voci",
    loadFailed: "Non è stato possibile caricare le tue voci.",
    retry: "Riprova",
    back: "Indietro",
    signIn: "Accedi per clonare una voce",
    signInHint:
      "Per clonare una voce serve un account: così ogni voce ha un proprietario confermato.",
    emptyTitle: "Ancora nessuna voce",
    emptyHint:
      "Carica da 10 a 30 secondi di una sola persona che parla. Poi qualsiasi testo potrà essere letto con quella voce.",
    addVoice: "Aggiungi una voce",
    measuring: "Misuro la clip",
    duration: "{{seconds}} s",
    durationUnknown: "Impossibile leggere la durata. Usa MP3 o WAV.",
    save: "Salva voce",
    saving: "Salvataggio",
    cancel: "Annulla",
    price: "{{credits}} crediti ogni 1.000 caratteri",
    seconds: "Clip di {{seconds}} s",
    created: "Aggiunta il {{date}}",
    blockedBadge: "Bloccata",
    readAloudBadge: "Legge le risposte della chat",
    useForReadAloud: "Leggi le risposte della chat",
    stopReadAloud: "Smetti di leggere le risposte",
    delete: "Elimina",
    deleteTitle: "Eliminare {{name}}?",
    deleteDescription:
      "La voce e la sua clip di riferimento vengono eliminate per sempre. Gli audio già creati restano.",
    deleteConfirm: "Elimina voce",
    voiceId: "ID voce: {{id}}",
    count: "{{count}} voci su {{max}}",
    consentAccepted: "Consenso confermato il {{date}}",
  },

  picker: {
    label: "Le tue voci",
    none: "Nessuna voce clonata",
    manage: "Gestisci le mie voci",
    hide: "Nascondi le mie voci",
    hint: "Clona una voce da una breve clip, poi sceglila qui.",
  },
};
