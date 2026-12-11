import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Account",

  widget: {
    adminOverview:
      "Gestisci le chiavi del tuo account. Consulta la documentazione API per collegare un’app.",
    loadFailed: "Impossibile caricare le chiavi API",
    retry: "Riprova",
    revokeNamed: "Revoca {{name}}",
    revokeConfirm:
      "Le app che usano questa chiave perderanno subito l’accesso.",
    cancel: "Annulla",
    upgradeTitle:
      "L'accesso API viene fornito con ogni piano, da {{subPrice}} al mese",
    upgradeBody:
      "Qualsiasi piano sblocca le chiavi API. I crediti gratuiti e bonus non lo fanno.",
    upgradeCta: "Sblocca lo API",
    createInactiveHint: "Scegli un piano per creare le chiavi.",
    docsLink: "Leggi i documenti API",
    back: "Indietro",
    loading: "Caricamento chiavi API...",
    intro:
      "Chiama i modelli {{modelCount}} dal tuo codice e dal tuo agente di codifica. Formati OpenAI e Anthropic. Fatturato contro i vostri crediti allo stesso prezzo della chat.",
    baseUrlTitle: "Base URL",
    baseUrlHint: "SDK OpenAI, Codex, OpenCode, Continua, Aider, Cline.",
    anthropicBaseUrlTitle: "Anthropic base URL",
    anthropicBaseUrlHint:
      "Codice Claude e SDK Anthropic. Stesso URL senza /v1: aggiungono /v1/messages stessi.",
    setupTitle: "Collegare uno strumento",
    setupKeyFilled:
      "La tua nuova chiave è già in ogni blocco. Ricevuto, incolla, corri. Dopo che l'hai licenziata, i blocchi tornano al portiere.",
    setupKeyMissing:
      "I blocchi mostrano {{placeholder}}. Creare una chiave e si riempiono di esso.",
    copy: "Copia",
    copied: "Affrontato",
    keysTitle: "Le tue chiavi",
    empty: "No API chiavi ancora",
    emptyHint: "Creane uno per iniziare a chiamare API.",
    nameLabel: "Nome chiave",
    namePlaceholder: "ad esempio. Claude Codice portatile",
    create: "Creare chiave",
    creating: "Creare...",
    createFailed: "Non ho potuto creare la chiave. Riprova.",
    newKeyTitle: "Copia la chiave ora",
    newKeyHint:
      "Questa è l'unica volta che viene mostrata la chiave completa. Memorizziamo un hash, non la chiave. Perderlo e dovete crearne uno nuovo.",
    dismiss: "L'ho salvata.",
    lastUsed: "Ultimo uso",
    neverUsed: "Mai usato",
    created: "Creato",
    revoke: "Votazioni",
    revoking: "Rispondendo...",
    revokeFailed: "Non posso revocare quella chiave. Riprova.",
    maskedKey: "{{prefix}}…",
    meta: "{{lastUsed}} · Creato {{created}}",
    uncensoredLabel:
      "Consenti l’uso di modelli senza censura con le mie chiavi",
    uncensoredHint:
      "Ho almeno 18 anni e accetto che i modelli senza censura possano produrre contenuti offensivi, falsi, pericolosi, illegali o dannosi. Sono responsabile di come li uso. Senza questa conferma, gli ID dei modelli senza censura restituiscono HTTP 403.",
    uncensoredFailed: "Impossibile salvare. Riprova.",
    spendCapped: "Questo mese: {{spent}} di {{limit}} crediti",
    spendUncapped: "Questo mese: {{spent}} crediti · nessun tetto",
    spendTotal: "{{total}} crediti dalla creazione",
    spendResets: "Si azzera il {{date}}",
    spendCapReached:
      "Tetto raggiunto. Le chiamate restituiscono HTTP 402 fino al {{date}}.",
    limitSet: "Imposta tetto",
    limitEdit: "Modifica tetto",
    limitLabel: "Tetto mensile in crediti",
    limitPlaceholder: "Nessun tetto",
    limitSave: "Salva",
    limitSaving: "Salvataggio…",
    limitRemove: "Rimuovi tetto",
    limitFailed: "Impossibile salvare il tetto. Riprova.",
    limitHint:
      "Al tetto le chiamate si fermano con HTTP 402. Il contatore riparte il 1° di ogni mese (UTC). Il tuo saldo resta il limite massimo.",
    limitMoney: "{{money}} a prezzo pacchetto",
    limitNamed: "Tetto di spesa per {{name}}",
    createLimitLabel: "Tetto mensile (facoltativo)",
    capNote:
      "Dai a ogni app la sua chiave con un tetto mensile. Un loop fuori controllo si ferma al tetto, non quando il saldo è a zero.",
    billingNote:
      "Nessun limite fisso di richieste. Ogni chiamata scala i crediti dal tuo saldo, con un'ampia protezione anti-abuso. A crediti esauriti ricevi HTTP 402. Lo streaming funziona su ogni endpoint.",
  },

  codingTools: {
    blocks: {
      oneCommand: "Un comando",
      config: "Configurazione permanente",
      run: "Allora comincia.",
      fields: "Impostazioni",
      check: "Controlla la tua chiave",
      request: "Prima richiesta",
    },
    tested: "Testato con {{name}} {{version}}",
    anyModel:
      "Swap {{model}} per qualsiasi id di GET /v1/models, come {{examples}}.",
    tools: {
      codex: {
        hint: "Incollare il comando e Codex corre su unbottled.ai. Per tenerlo, appendete il blocco a ~/.codex/config.toml e avviate Codex con --profile nonbottled.",
      },
      claudeCode: {
        hint: "Incolla il comando e il codice Claude viene eseguito su unbottled.ai. Per tenerlo, mettere gli stessi valori nel blocco inv di ~/.claude/settings.json, accanto a quello che è già lì. Getta le linee di modello e Claude Code corre sui nostri modelli Claude sotto i nomi che già conosce.",
      },
      opencode: {
        hint: "Salva come opencode.json nel tuo progetto, o come ~/.config/opencode/opencode.json per ogni progetto. Aggiungi qualsiasi modello id alla mappa dei modelli.",
      },
      continue: {
        hint: "Esegue il Continua CLI. L'estensione IDE legge ~/.continua/config.yaml: aggiungere la stessa voce del modello lì.",
      },
      aider: {
        hint: "Un comando. Aider vuole openai/ di fronte al modello id. Nominare i file da modificare dopo il comando, come al solito.",
      },
      cline: {
        hint: "Due comandi con Cline CLI: salvare il provider una volta, quindi eseguire cline.",
      },
      openaiCompatible: {
        hint: "Qualsiasi strumento o SDK con un campo base URL. Gli strumenti OpenAI -style prendono il /v1 URL. Gli strumenti Anthropic -style prendono lo URL senza /v1. Stessa chiave, stessi modelli.",
      },
      curl: {
        hint: "Dimostrare le opere chiave e elencare ogni modello id si può chiamare. Poi invia una prima richiesta.",
      },
    },
  },

  list: {
    title: "chiavi API",
    titleShort: "chiavi API",
    description:
      "Creare e revocare le chiavi API. Mostra gli URL di base, le configurazioni pronte per la codifica degli strumenti e delle chiavi.",
    tag: "API",
    response: {
      baseUrl: "Base URL",
      isPaid: "Piano a pagamento",
      keys: "Chiavi",
      spendResetsAt: "Azzeramento dei tetti di spesa",
      apiUnlock: "Stato di sblocco dell’API",
    },
    success: {
      title: "Tasti API caricati",
      description: "Le chiavi API sono state recuperate",
    },
  },

  create: {
    title: "Creare la chiave API",
    titleShort: "Nuova chiave",
    description:
      "Creare una chiave per la API. Funziona con i client OpenAI e Anthropic. La chiave completa viene restituita una volta.",
    tag: "API",
    form: {
      name: "Nome chiave",
      namePlaceholder: "A cosa serve questa chiave?",
      monthlySpendLimit: "Tetto di spesa mensile (crediti)",
      monthlySpendLimitDescription:
        "Facoltativo. Le chiamate si fermano con HTTP 402 quando la chiave ha speso questa cifra nel mese UTC in corso. Vuoto significa nessun tetto.",
      acceptProviderPolicies:
        "Rispetto le regole d'uso del fornitore di ogni modello e non uso i contenuti generati per addestrare modelli concorrenti.",
      acceptProviderPoliciesDescription:
        "Obbligatorio, impostalo su true. Conferma che rispetti le regole d'uso di ogni fornitore e non addestri modelli concorrenti con i contenuti generati.",
      acceptProviderPoliciesRequired:
        "Accetta le regole d'uso dei fornitori dei modelli per creare una chiave.",
      providerPoliciesLink: "Leggi le condizioni",
    },
    response: {
      key: "Chiave API (mostra una volta)",
      id: "Chiave ID",
      keyPrefix: "Prefisso chiave",
    },
    success: {
      title: "Chiave creata",
      description: "Ricevuto. Non verrà riprodotta.",
    },
    errors: {
      limit: "Hai già chiavi attive {{max}}. Rivolgine uno per primo.",
      paidRequired:
        "Le chiavi API si sbloccano con qualsiasi acquisto, da {{subPrice}} al mese, o con crediti assegnati dal nostro team. Sbloccale su {{url}}.",
    },
  },

  revoke: {
    title: "Revoke chiave API",
    titleShort: "Votazioni",
    description:
      "Disattivare permanentemente una chiave API. Le chiamate che lo utilizzano falliscono subito.",
    tag: "API",
    response: {
      message:
        "La chiave revocata. Le chiamate che lo utilizzano ora falliscono.",
    },
    success: {
      title: "Chiave revocata",
      description: "La chiave API non può più essere utilizzata",
    },
    errors: {
      notFound: {
        detail: "Non c'è una chiave attiva con quella ID sul tuo account.",
      },
    },
  },

  limit: {
    title: "Tetto di spesa della chiave API",
    titleShort: "Tetto di spesa",
    description:
      "Imposta o rimuovi il tetto di spesa mensile di una chiave, in crediti. Al tetto le chiamate restituiscono HTTP 402 fino al 1° del mese successivo (UTC).",
    tag: "API",
    form: {
      id: "ID della chiave",
      idDescription: "La chiave da limitare",
      monthlySpendLimit: "Tetto mensile (crediti)",
      monthlySpendLimitDescription:
        "Crediti per mese UTC. Invia null per rimuovere il tetto.",
    },
    response: {
      message: "Risultato",
      set: "Tetto di spesa salvato.",
      cleared:
        "Tetto di spesa rimosso. La chiave può spendere fino al tuo saldo.",
    },
    success: {
      title: "Tetto di spesa salvato",
      description: "Il tetto mensile della chiave è aggiornato",
    },
    errors: {
      notFound: {
        detail: "Nessuna chiave attiva con questo ID nel tuo account.",
      },
    },
  },

  errors: {
    validation: {
      title: "Errore di convalida",
      description: "Richiesta non valida",
    },
    unauthorized: {
      title: "Autenticazione richiesta",
      description: "Accedi per continuare",
    },
    server: {
      title: "Errore del server",
      description: "Errore del server interno",
      detail: "La richiesta di chiave API non è riuscita: {{error}}",
    },
    unknown: {
      title: "Errore sconosciuto",
      description: "Si è verificato un errore sconosciuto",
    },
    network: {
      title: "Errore di rete",
      description: "Si è verificato un errore di rete",
    },
    forbidden: { title: "Accesso negato", description: "Accesso negato" },
    notFound: {
      title: "Account o sessione non trovati",
      description: "API chiave non trovata",
    },
    conflict: {
      title: "Conflitto",
      description: "Richiedi conflitti con lo stato",
    },
  },
};
