import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Conversazioni",
    folders: "Cartelle",
    files: "File",
    messages: "Messaggi",
    characters: "Skill",
    memories: "Memoria",
    favorites: "Preferiti",
    credits: "Crediti",
    balance: "Saldo",
    permissions: "Permissioni",
    hotkey: "Hotkey",
    cli: "CLI",
    speech: "Discorso",
    sharing: "Condividere",
    settings: "Impostazioni",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Privato",
      shared: "Condividi",
      public: "Pubblico",
      incognito: "Incognito",
      background: "Sfondo",
      remote: "Telecomando",
    },
    foldersShort: {
      private: "Privato",
      shared: "Condividi",
      public: "Pubblico",
      incognito: "Incognito",
      background: "Sfondo",
      remote: "Telecomando",
    },
  },
  enums: {
    role: {
      user: "Utente",
      assistant: "Assistente aggiunto",
      system: "Sistema",
      tool: "Strumento",
      error: "Errore",
    },
    threadModerationStatus: {
      visible: "Visibile",
      underReview: "In rassegna",
      removed: "Rimozione",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Contenuto illegale",
      abuse: "Abuso o molestie",
      csamFlag: "Sicurezza dei bambini",
      other: "Altro",
    },
    threadModerationAction: {
      dismiss: "Resoconti di licenziamento (restore)",
      remove: "Rimuovere i contenuti",
      banAuthor: "Rimuovere e vietare l'autore",
    },
    threadStatus: {
      active: "Attivo",
      archived: "Archivio",
      deleted: "Cancellato",
    },
    viewMode: {
      linear: "Lineare",
      threaded: "Discussione",
      flat: "Appartamento",
      debug: "Debug",
    },
  },
  components: {
    sidebar: {
      login: "Accedi",
      logout: "Esci",
      footer: {
        account: "Account",
        profile: "Profilo",
        balance: "Saldo",
        buy: "Acquistare",
        freeCreditsLeft: "Crediti gratuiti",
      },
    },
    credits: {
      credit: "{{count}} credito",
      credits: "{{count}} crediti",
    },
    navigation: {
      subscription: "Abbonamento e crediti",
      referral: "Programma inviti",
      help: "Aiuto",
      about: "Chi siamo",
    },
    confirmations: {
      deleteMessage: "Vuoi eliminare questo messaggio?",
    },
    welcomeTour: {
      authDialog: {
        title: "Sblocca cartelle private e condivise",
        description:
          "Registrati o accedi per accedere a cartelle private e condivise. Le tue chat si sincronizzano tra i dispositivi.",
        continueTour: "Continua a leggere",
        signUp: "Iscriviti / Accedi",
      },
      buttons: {
        back: "Indietro",
        close: "Chiudi",
        last: "Finitura",
        next: "Avanti",
        skip: "Salta.",
      },
      welcome: {
        title: "Benvenuto a {{appName}}!",
        description:
          "La tua piattaforma AI per la privacy con i modelli {{modelCount}}, il filtraggio dei contenuti controllato dall'utente e i principi di linguaggio libero.",
        subtitle: "Facciamo un giro veloce per iniziare.",
      },
      aiCompanion: {
        title: "Scegli il tuo Companion AI",
        description:
          "Selezionare dai modelli {{modelCount}} AI, comprese le opzioni tradizionali, open source e non censurate.",
        tip: "Fare clic per aprire il selettore modello e scegliere il tuo compagno.",
      },
      rootFolders: {
        title: "Le tue cartelle di chat",
        description:
          "Organizza le tue chat in diverse cartelle, ognuna con impostazioni privacy uniche:",
        private: {
          name: "Privato",
          suffix: ",  solo tu puoi vedere",
        },
        incognito: {
          name: "Incognito",
          suffix: ",  nessuna storia salvata",
        },
        shared: {
          name: "Condividi",
          suffix: ",  collaborare con altri",
        },
        public: {
          name: "Pubblico",
          suffix: ",  visibile a tutti",
        },
      },
      privateFolder: {
        name: "Privato",
        suffix: "Cartella",
        description:
          "Le tue chat private sono visibili solo a te. Perfetto per argomenti sensibili.",
      },
      incognitoFolder: {
        name: "Incognito",
        suffix: "Cartella",
        description:
          "Chatta senza salvare la cronologia al server. I messaggi vengono memorizzati localmente nel vostro browser e persistono fino a quando non li si cancella.",
        note: "Nessun dato viene memorizzato sui nostri server durante le sessioni incognito (i supporti generati vengono memorizzati temporaneamente per motivi tecnici).",
      },
      sharedFolder: {
        name: "Condividi",
        suffix: "Cartella",
        description:
          "Collabora con persone specifiche condividendo l'accesso a questa cartella.",
      },
      publicFolder: {
        name: "Pubblico",
        suffix: "Cartella",
        description:
          "Condividi le tue conversazioni AI con il mondo. Altri possono visualizzare e forcellare i fili.",
        note: "Tutto in pubblico è visibile a tutti gli utenti e motori di ricerca.",
      },
      newChatButton: {
        title: "Avviare una nuova chat",
        description:
          "Clicca qui per avviare una nuova conversazione in qualsiasi cartella.",
      },
      sidebarLogin: {
        title: "Accedi per sbloccare di più",
        description:
          "Creare un account gratuito per accedere a cartelle private e condivise, sincronizzare la cronologia delle conversazioni tra i dispositivi e lasciare che lo AI ricordi cose su di te.",
        tip: "E' libero di iscriversi!",
      },
      subscriptionButton: {
        title: "Credits & Abbonamento",
        description:
          "Ottieni crediti {{credits}}/mese con un abbonamento per soli {{price}} /mese. Conti gratuiti ottengono crediti {{freeCredits}}/mese, {{freeCreditsMax}} con la newsletter.",
      },
      chatInput: {
        title: "Digitare il messaggio",
        description:
          "Digitare il messaggio qui e premere Invio o fare clic Invia a chattare con il tuo compagno AI.",
        tip: "Usa Shift+Enter per una nuova linea. È inoltre possibile allegare file e immagini.",
      },
      voiceInput: {
        title: "Input di voce",
        description: "Usa il microfono per parlare al tuo compagno AI:",
        options: {
          transcribe: "Trascrivere il discorso al testo",
          sendAudio: "Invia l'audio direttamente alla AI",
          pauseResume: "Pausa e ripresa della registrazione",
        },
      },
      callMode: {
        title: "Modalità di chiamata",
        description:
          "Attiva la modalità chiamata per un'esperienza di conversazione basata sulla voce e senza mani con risposte AI in tempo reale.",
        tip: "Perfetto per quando sei in viaggio o preferisci parlare sopra digitando.",
      },
      complete: {
        title: "Sei tutto pronto!",
        description:
          "Hai completato il tour! Inizia a chattare con il tuo compagno AI ora.",
        help: "Ti serve aiuto? Fare clic sull'icona del punto interrogativo nella barra laterale in qualsiasi momento.",
      },
      authUnlocked: {
        unlocked: "Sbloccato!",
        privateDescription:
          "La tua cartella privata è ora disponibile. Tutte le chat qui sono visibili solo a voi.",
        privateNote:
          "Le chat private si sincronizzano automaticamente su tutti i dispositivi.",
        sharedDescription:
          "La cartella condivisa è ora disponibile. Invita gli altri a collaborare alle conversazioni AI.",
        sharedNote:
          "Si controlla chi ha accesso alle cartelle e filetti condivisi.",
      },
    },
  },
  selector: {
    loading: "Caricamento...",
    best: "La migliore corrispondenza",
    free: "FREE",
    creditsSingle: "1 credito",
    creditsExact: "{{cost}} crediti",
    modelOnly: "Solo modello",
    editModelSettings: "Modifica delle impostazioni del modello",
    editSettings: "Modifica delle impostazioni",
    switchSkill: "Cambia skill",
    editSkill: "Modifica skill",
    delete: "Elimina",
    autoSelectedModel: "FILTER-BASED",
    manualSelectedModel: "MANUALLY SELECTED",
    intelligence: "Intelligenza",
    contentFilter: "Contenuti",
    maxPrice: "Prezzo massimo",
    modelSelection: "Selezione del modello",
    autoModeDescription: "Il modello migliore è selezionato in base ai filtri",
    manualModeDescription: "Scegli un modello specifico manualmente",
    autoMode: "Filtro a base",
    manualMode: "Manuale",
    allModelsCount: "Tutti i modelli {{count}}",
    filteredModelsCount: "I modelli {{count}} corrispondono ai filtri",
    showFiltered: "Mostra solo i risultati filtrati",
    showAllModels: "Mostra tutti i modelli",
    showLess: "Mostra meno",
    showMore: "Mostra {{remaining}} di più",
    showLegacyModels_one: "Mostra il modello Legacy {{count}}",
    showLegacyModels_other: "Mostra {{count}} modelli precedenti",
    noMatchingModels: "Nessun modello di corrispondenza",
    noModelsWarning: "Nessun modello corrisponde ai filtri",
    useOnce: "Usare una volta",
    saveAsDefault: "Aggiungi ai preferiti",
    deleteSetup: "Eliminare Impostazione",
    content: "Contenuto di ricerca...",
    characterSetup: "Configurazione della skill",
    noResults: "Nessun risultato",
    add: "Aggiungi ai preferiti",
    added: "Aggiunto",
    addNew: "Aggiungi nuovo",
    searchSkills: "Competenze di ricerca...",
    createCustom: "Creare personalizzato",
    customizeSettings: "Personalizzare le impostazioni",
    requirements: {
      characterConflict: "Requisiti di abilità conflitti",
      tooLow: "troppo basso",
      tooHigh: "troppo alto",
      min: "min min min",
      max: "max.",
    },
  },
  common: {
    newChat: "Nuova chat",
    privateChats: "Chat private",
    search: "Cerca",
    delete: "Elimina",
    cancel: "Annulla",
    save: "Salva",
    edit: "Modifica",
    settings: "Impostazioni",
    close: "Chiudi",
    toggleSidebar: "Mostra o nascondi la barra laterale",
    lightMode: "Modalità di luce",
    darkMode: "Modalità oscura",
    searchPlaceholder: "Cerca...",
    searchThreadsPlaceholder: "Ricerca di filetti...",
    searchResults: "Risultati della ricerca",
    noChatsFound: "Nessuna chat trovata",
    noThreadsFound: "Nessun thread trovato",
    enableTTSAutoplay: "Abilita il gioco automatico TTS",
    disableTTSAutoplay: "Disattivare l'autoplay TTS",
    selector: {
      country: "Paese",
      language: "Lingua",
    },
    copyButton: {
      copied: "Copiato!",
      copyToClipboard: "Copia a clipboard",
      copyAsMarkdown: "Copia come Markdown",
      copyAsText: "Copia come testo",
    },
    assistantMessageActions: {
      cancelLoading: "Annulla carico",
      stopAudio: "Ferma l'audio",
      playAudio: "Gioca audio",
      answerAsAI: "Rispondi come modello IA",
      deleteMessage: "Cancella messaggio",
    },
    characterSelector: {
      placeholder: "Selezionare l'abilità",
      addNewLabel: "Creare abilità personalizzate",
      grouping: {
        bySource: "Per la fonte",
        byCategory: "Per categoria",
        sourceLabels: {
          builtIn: "Costruito",
          my: "Le mie abilità",
          community: "Comunità europea",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Crea una skill personalizzata",
        fields: {
          name: {
            label: "Nome",
            placeholder: "Inserisci il nome dell'abilità",
          },
          icon: {
            label: "Icona (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Designazione",
            placeholder: "Breve descrizione dell'abilità",
          },
          systemPrompt: {
            label: "Prompt di sistema",
            placeholder: "Definire come l'abilità si comporta...",
          },
          category: {
            label: "Categoria",
          },
        },
        createCategory: "Creare Categoria",
        cancel: "Annulla",
        create: "Crea skill",
      },
      addCategoryDialog: {
        title: "Creare Categoria",
        fields: {
          name: {
            label: "Nome della categoria",
            placeholder: "Inserisci il nome della categoria",
          },
          icon: {
            label: "Icona (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Annulla",
        create: "Creare Categoria",
      },
    },
  },
  actions: {
    newChatInFolder: "Nuova chat nella cartella",
    newFolder: "Nuova cartella",
    deleteFolder: "Elimina cartella",
    deleteMessage: "Cancella messaggio",
    deleteThisMessage: "Eliminare questo messaggio",
    searchEnabled: "Ricerca abilitata",
    searchDisabled: "Ricerca per disabili",
    answerAsAI: "Rispondi come modello IA",
    retry: "Riprova con un altro modello o un’altra skill",
    branch: "Conversazione di Branch da qui",
    editMessage: "Modifica messaggio",
    stopAudio: "Interrompere la riproduzione audio",
    playAudio: "Gioca audio",
    copyContent: "Copia a clipboard",
  },
  dialogs: {
    searchAndCreate: "Ricerca e Creare",
    deleteChat: 'Eliminare la chat " {{title}} "?',
    deleteFolderConfirm:
      'Elimina la cartella " {{name}} " e sposta la chat/i {{count}} in Generale?',
  },
  views: {
    linearView: "Vista lineare (stile ChatGPT)",
    threadedView: "Vista filettata (Stile Reddit/ Discord)",
    flatView: "Vista piana (4chan style)",
    debugView: "Vista del debito (con istruzioni di sistema)",
  },

  screenshot: {
    capturing: "Catturare...",
    capture: "Immagine di schermo di cattura",
    failed: "Non riuscito a catturare screenshot",
    failedWithMessage: "Non riuscito a catturare screenshot: {{message}}",
    tryAgain: "Non ha catturato lo screenshot. Per favore, riprovate.",
    noMessages:
      "Non sono riuscito a trovare l'area messaggi di chat. Si prega di assicurarsi di avere messaggi nella chat.",
    quotaExceeded:
      "La quota di stoccaggio è superata. L'immagine è troppo grande.",
    canvasError:
      "Non è riuscito a convertire lo screenshot in formato immagine.",
  },
  errors: {
    noResponse:
      "Nessuna risposta ricevuta da AI. La richiesta è stata completata ma restituita a contenuto vuoto. Per favore, riprovate.",
    noStream: "Risposte in streaming: Nessun lettore disponibile",
    saveFailed: "Non è riuscito a salvare la modifica",
    branchFailed: "Non ha fatto il ramo",
    retryFailed: "Non ho fatto ariete",
    answerFailed: "Non ho risposto",
    deleteFailed: "Non è stato possibile eliminare",
  },
  errorTypes: {
    streamError: "Errore di streaming",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Punto finale vocale-testo non disponibile",
      "failed-to-start": "Non è possibile avviare la registrazione",
      "permission-denied":
        "L'accesso al microfono bloccato. Consentire microfono nelle impostazioni del browser e ricaricare la pagina.",
      "permission-denied-ios":
        "Microfono bloccato. Vai a Impostazioni → Safari → Microfono e consentire l'accesso per questo sito.",
      "permission-denied-android":
        "Microfono bloccato. Toccare l'icona di blocco nella barra degli indirizzi → Impostazioni del sito → Microfono → Consentire.",
      "permission-denied-mac":
        "Microfono bloccato. Impostazioni di sistema aperte → Privacy & Security → Microfono e abilitare il browser.",
      "permission-dismissed":
        "Pronti per microfono chiuso. Toccare nuovamente il microfono e scegliere Consentire.",
      "permission-denied-site":
        "Microfono bloccato per questo sito. Fare clic sull'icona a sinistra della barra degli indirizzi → Microfono → Consentire, quindi riprovare.",
      "permission-denied-windows":
        "Microfono bloccato. Impostazioni aperte → Privacy → Microfono e assicurarsi che il browser è consentito.",
      "no-microphone":
        "Nessun microfono trovato. Collegare un microfono o un auricolare e riprovare.",
      "microphone-in-use":
        "Il microfono viene utilizzato da un'altra app. Chiudilo e riprova.",
      "not-supported":
        "Il tuo browser non supporta l'accesso al microfono. Prova Chrome, Firefox o Safari.",
      "transcription-failed": "Non è riuscito a trascrivere l'audio",
      "audio-too-short":
        "Registrazione troppo breve. Tenere il microfono e parlare chiaramente, poi riprovare.",
    },
    tts: {
      "endpoint-not-available": "Fine-speech non disponibile",
      "failed-to-play": "Non è riuscito a riprodurre l'audio",
      "conversion-failed": "La conversione di TTS è fallita",
      "failed-to-generate": "Non è riuscito a generare audio",
    },
  },
  post: {
    title: "Chat",
    description: "Interfaccia di chat",
  },
  modelUtilities: {
    adultExplicit: "Contenuti espliciti per adulti",
    adultImplied: "Contenuti allusivi per adulti",
    analysis: "Analisi",
    chat: "Chat",
    coding: "Programmazione",
    conspiracy: "Teorie del complotto",
    controversial: "Argomenti controversi",
    creative: "Scrittura creativa",
    fast: "Rapido",
    harmful: "Contenuti potenzialmente dannosi",
    illegalInfo: "Informazioni su attività illegali",
    imageGen: "Generazione di immagini",
    legacy: "Modelli precedenti",
    medicalAdvice: "Consigli medici",
    offensiveLanguage: "Linguaggio offensivo",
    politicalLeft: "Posizioni politiche di sinistra",
    politicalRight: "Posizioni politiche di destra",
    reasoning: "Ragionamento avanzato",
    roleplay: "Gioco di ruolo",
    roleplayDark: "Gioco di ruolo a tema oscuro",
    smart: "Intelligente",
    uncensored: "Senza censura",
    violence: "Violenza",
    vision: "Visione",
  },
  input: {
    attachments: {
      uploadFile: "File di aggancio",
      attachedFiles: "File allegati",
      addMore: "Aggiungi altro",
    },
  },
};
