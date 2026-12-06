import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "lead",
    analytics: "analisi",
  },
  enums: {
    groupBy: {
      landingPage: "Pagina di ingresso",
      signupPage: "Pagina di registrazione",
      firstModel: "Primo modello",
    },
  },
  get: {
    title: "Pagine di ingresso",
    titleShort: "Pagine di ingresso",
    description:
      "Registrazioni e primi acquisti per prima pagina di ingresso, pagina di registrazione o primo modello in un periodo. Senza prefisso di lingua né parametri: /de-DE/story e /en-US/story contano come /story.",
    fields: {
      groupBy: {
        label: "Raggruppa per",
        description:
          "Prima pagina di ingresso, pagina in cui è avvenuta la registrazione o modello del primo messaggio in chat.",
      },
      limit: {
        label: "Righe",
        description:
          "Quante righe restituire, ordinate per registrazioni (predefinito 30).",
      },
    },
    response: {
      window: "Periodo",
      groupByUsed: "Raggruppato per",
      limitUsed: "Righe",
      kpis: "Totali",
      rows: "Righe",
    },
    errors: {
      unauthorized: {
        title: "Non autorizzato",
        description: "Accedi come admin.",
      },
      validation: {
        title: "Filtri non validi",
        description: "Controlla periodo, raggruppamento e numero di righe.",
      },
      server: {
        title: "Report non riuscito",
        description:
          "Impossibile calcolare il report delle pagine di ingresso.",
      },
      unknown: {
        title: "Errore sconosciuto",
        description: "Qualcosa è andato storto.",
      },
      network: {
        title: "Errore di rete",
        description: "Server non raggiungibile.",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Solo admin.",
      },
      notFound: {
        title: "Non trovato",
        description: "Nessun dato per il report.",
      },
      unsavedChanges: {
        title: "Modifiche non applicate",
        description: "Applica o scarta le modifiche ai filtri.",
      },
      conflict: {
        title: "Conflitto",
        description: "I dati sono cambiati. Ricarica.",
      },
    },
    success: {
      title: "Report pronto",
      description: "Report delle pagine di ingresso caricato.",
    },
  },
  widget: {
    loading: "Conteggio delle registrazioni per pagina...",
    subtitle:
      "Quale pagina ha portato gli account che si registrano e pagano. Una riga per pagina, tutte le lingue insieme.",
    dimension: {
      landingPage: "Pagina di ingresso",
      signupPage: "Pagina di registrazione",
      firstModel: "Primo modello",
    },
    none: {
      landingPage: "Nessuna pagina di ingresso registrata",
      signupPage: "Nessuna pagina di registrazione registrata",
      firstModel: "Nessun modello registrato",
    },
    signups: "Registrazioni",
    signupsHint: "Account creati nel periodo",
    paidSignups: "Registrati paganti",
    paidSignupsHint: "Registrazioni del periodo che hanno già pagato",
    firstPurchases: "Primi acquisti",
    firstPurchasesHint:
      "Primo pagamento nel periodo, qualunque sia la data di registrazione",
    payRate: "Tasso di pagamento",
    coverage: "Attribuite",
    coverageHint: "Registrazioni con pagina registrata",
    coverageModelHint:
      "Registrazioni con primo modello registrato. Registrato dal 05/12/2026.",
    tableTitle: "Top {{count}} per {{dimension}}",
    tableSubtitle:
      "Ordinato per registrazioni. Tasso di pagamento = registrati paganti / registrazioni della stessa riga.",
    empty: "Nessuna registrazione né primo acquisto in questo periodo.",
  },
};
