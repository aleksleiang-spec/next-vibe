import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA senza censura e open source: chi è {{appName}}",
    category: "Chi siamo",
    description:
      "IA senza censura a codice aperto: scopri chi guida {{appName}}, come funzionano i filtri scelti da te, il codice su GitHub e la nostra privacy.",
    imageAlt: "Chi siamo: {{appName}}",
    keywords: "chi siamo {{appName}}, AI senza censura, missione AI, valori AI",
    ogTitle: "IA senza censura e open source: chi è {{appName}}",
    ogDescription:
      "Il team dietro {{appName}}: chat IA senza censura open source dove scegli il filtro e verifichi il codice.",
    twitterTitle: "IA senza censura e open source: chi è {{appName}}",
    twitterDescription:
      "Chat IA senza censura open source con filtri scelti da te. Scopri il team di {{appName}}.",
  },
  hero: {
    eyebrow: "Chi è {{appName}}",
    title: "Un’IA che risponde a te.",
    subtitle:
      "{{modelCount}} modelli, {{skillCount}} skill e circa {{toolCount}} strumenti. SSH, email, automazione del browser e attività pianificate. Provalo gratis su {{appName}} o eseguilo sul tuo computer.",
    ctaPrimary: "Inizia a chattare",
    ctaSecondary: "Leggi il diario di sviluppo",
  },
  stats: {
    models: "Modelli AI",
    skills: "skill",
    tools: "strumenti",
    founded: "anno di fondazione",
  },
  backToHome: "Torna alla home",
  title: "Chi siamo: {{appName}}",
  subtitle: "Pionieri delle conversazioni AI senza censura",
  description:
    "Dal {{foundedYear}} {{appName}} riunisce modelli IA mainstream, open source e senza censura, senza un team di policy che decida cosa puoi chiedere. Scegli tu il modello. Decidi tu il filtro.",
  values: {
    title: "I nostri principi",
    description: "Quattro regole per ogni funzionalità di {{appName}}.",
    excellence: {
      title: "Scegli il filtro",
      description:
        "Modelli tradizionali, aperti o senza censura. Scegli il livello di filtro per ogni conversazione.",
    },
    innovation: {
      title: "Tutto open source",
      description:
        "{{appName}} gira su next-vibe, che è open source su GitHub. Leggi il codice, fai un fork ed eseguilo sul tuo hardware.",
    },
    integrity: {
      title: "Privato per default",
      description:
        "Con la modalità in incognito le conversazioni restano sul tuo dispositivo. Conserviamo temporaneamente i contenuti generati per motivi tecnici. I dati restano tuoi.",
    },
    collaboration: {
      title: "Sviluppo pubblico",
      description:
        "Sul blog trovi la roadmap, le scelte di architettura e i tentativi falliti. Le tue segnalazioni ci aiutano a decidere cosa sviluppare.",
    },
  },
  mission: {
    title: "La tua AI. Le tue regole.",
    subtitle: "Perché esistiamo",
    description:
      "I grandi fornitori di IA filtrano le domande e tengono nascoste le regole. Crediamo che gli adulti sappiano scegliere. Per questo {{appName}} riunisce modelli e livelli di filtro e lascia a te la scelta.",
    vision: {
      title: "La visione",
      description:
        "Una piattaforma per i migliori modelli IA, tradizionali, aperti e senza censura. I limiti li decidi tu.",
    },
    approach: {
      title: "L'approccio",
      description:
        "Aggiungiamo in fretta i modelli migliori e diamo loro strumenti per ricerca, memoria e automazione. La privacy è inclusa di default.",
    },
    commitment: {
      title: "L'impegno",
      description:
        "Prezzi trasparenti, senza trucchi. Puoi lasciare la piattaforma in qualsiasi momento e ospitare lo stesso codice sul tuo computer.",
    },
  },
  contact: {
    title: "Domande? Parla con noi.",
    description:
      "Segnalazioni, collaborazioni, stampa o bug. Una persona legge ogni messaggio.",
    cta: "Contattaci",
    selfHost: "Installalo sul tuo computer",
  },
  post: {
    title: "Chi siamo",
    description: "Endpoint Chi siamo",
    form: {
      title: "Configurazione Chi siamo",
      description: "Configura i parametri della pagina Chi siamo",
    },
    response: {
      title: "Risposta",
      description: "Dati di risposta di Chi siamo",
    },
    errors: {
      unauthorized: {
        title: "Autenticazione richiesta",
        description: "Accedi per continuare",
      },
      validation: {
        title: "Errore di convalida",
        description: "Parametri della richiesta non validi",
      },
      server: {
        title: "Errore del server",
        description: "Si è verificato un errore interno del server",
      },
      unknown: {
        title: "Errore sconosciuto",
        description: "Si è verificato un errore sconosciuto",
      },
      network: {
        title: "Errore di rete",
        description: "Si è verificato un errore di rete",
      },
      forbidden: {
        title: "Accesso negato",
        description: "Accesso non consentito",
      },
      notFound: {
        title: "Non trovato",
        description: "Risorsa non trovata",
      },
      conflict: {
        title: "Conflitto",
        description: "I dati sono in conflitto",
      },
    },
    success: {
      title: "Operazione riuscita",
      description: "Operazione completata",
    },
  },
};
