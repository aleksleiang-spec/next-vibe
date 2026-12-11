import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un solo codice per 13 piattaforme.",
    category: "Architettura",
    description:
      "Come il principio Unified Surface trasforma tre file in app web, comando CLI, strumento MCP, schermata nativa e cron job in automatico.",
    imageAlt: "L'architettura Unified Surface di next-vibe",
    keywords:
      "next-vibe, unified surface, pattern degli endpoint, MCP, CLI, TypeScript, framework SaaS, full-stack",
  },
  readingTime: "12 min di lettura",
  category: "Architettura",
  backToBlog: "Torna al blog",

  hero: {
    eyebrow: "Il principio Unified Surface",
    title: "Un solo codice per 13 piattaforme.",
    subtitle:
      "Come tre file diventano allo stesso tempo un modulo web, un comando CLI, uno strumento MCP, una schermata nativa e un job automatico.",
    fileBarLabel: "definition.ts → web · cli · mcp · native · cron · altre 10",
    theaCardTitle: "Chi è Thea?",
    fileTreePath: "~/src/explain-to-my-boss/",
    codeBlockLabel: "allowedRoles: [",
    closingBracket: "]",
    vibeCliCommand:
      "vibe analytics/indicators/ema --source=leads_created --period=7",
  },

  intro: {
    hook: "5.802 file TypeScript. Circa 2,1 milioni di righe. Zero `any`. Zero errori di tipo a runtime. Un solo pattern. Ripetuto 374 volte.",
    para1:
      "È il codice dietro {{appName}} e dietro il framework che lo fa girare, next-vibe. La stessa architettura fa funzionare un'app web, un'app mobile, una CLI, un'interfaccia per agenti IA, un server MCP, un sistema di cron, un bus di eventi websocket e un motore di dataflow in tempo reale.",
    para2:
      "Il principio si chiama Unified Surface. Una volta visto come funziona, sarà difficile tornare indietro.",
  },

  fileTreeSection: {
    title: "Una funzione è una cartella",
    intro:
      "Ogni funzione di next-vibe vive in una cartella. Servono tre file. Tutto il resto è facoltativo.",
    fileTree: {
      line1: "explain-to-my-boss/",
      line2: "  definition.ts    ← cosa fa",
      line3: "  repository.ts    ← come lo fa",
      line4: "  route.ts         ← la fa esistere ovunque",
      line5: "  widget.tsx       ← UI React personalizzata (facoltativa)",
      line6:
        "  widget.cli.tsx   ← UI da terminale personalizzata (facoltativa)",
    },
    explanation:
      "Tutto qui. Una cartella. Tre file obbligatori. E grazie a quei tre file, la funzione esiste contemporaneamente su un massimo di 13 piattaforme.",
  },

  platformsSection: {
    title: "13 piattaforme da 3 file",
    subtitle:
      "Quando aggiungi una funzione a next-vibe, non diventa solo un endpoint API. Diventa tutto in una volta.",
    platforms: {
      webApi: {
        label: "Web API",
        description:
          "Endpoint REST, validato in automatico, completamente tipizzato",
      },
      reactUi: {
        label: "UI React",
        description: "Generata dalla definizione: zero JSX scritto a mano",
      },
      cli: {
        label: "CLI",
        description:
          "Ogni endpoint è un comando con flag generati in automatico",
      },
      aiTool: {
        label: "Schema per strumenti IA",
        description: "Schema di function calling generato in automatico",
      },
      mcpServer: {
        label: "Server MCP",
        description:
          "Collegalo a Claude Desktop, Cursor o qualsiasi client MCP",
      },
      reactNative: {
        label: "React Native",
        description: "Schermate iOS e Android dalla stessa definizione",
      },
      cron: {
        label: "Cron job",
        description: "Pianifica qualsiasi endpoint perché giri a intervalli",
      },
      websocket: {
        label: "Eventi WebSocket",
        description:
          "Invia aggiornamenti ai client connessi a operazione completata",
      },
      electron: {
        label: "Desktop Electron",
        description:
          "App desktop nativa con gli stessi contratti degli endpoint",
      },
      adminPanel: {
        label: "Pannello di amministrazione",
        description:
          "UI di amministrazione generata in automatico, senza codice su misura",
      },
      vibeFrame: {
        label: "Widget VibeFrame",
        description: "Widget iframe da incorporare in qualsiasi sito",
      },
      remoteSkill: {
        label: "Skill per agenti",
        description: "Richiamabile dagli agenti IA come skill strutturata",
      },
      vibeBoard: {
        label: "Nodo Vibe Sense",
        description:
          "Un nodo in un grafo di dati in tempo reale: stesso endpoint",
      },
    },
  },

  deleteFolderQuote:
    "Elimina la cartella. La funzione sparisce ovunque, in un colpo solo.",

  platformMarkersSection: {
    title: "L'accesso alle piattaforme è un solo array di enum",
    para1:
      "Non scrivi livelli di permessi separati per ogni piattaforma. L'accesso è dichiarato nella definizione stessa: un array di enum che ogni piattaforma legge direttamente a runtime.",
    codeComment: "// Questo unico array decide dove compare la funzione",
    cliOff: "  CLI_OFF,         // la blocca nella CLI",
    mcpVisible: "  MCP_VISIBLE,     // la aggiunge agli strumenti MCP",
    remoteSkill:
      "  REMOTE_SKILL,    // la mette nel file delle skill per agenti",
    productionOff: "  PRODUCTION_OFF,  // la disattiva in produzione",
    para2:
      "Stessa definizione. Stesso posto. Nessun file di configurazione da sincronizzare. Nessun sistema di permessi separato per piattaforma.",
  },

  noApiSplitQuote:
    "Non esiste un'API per gli umani e una per l'IA. Esiste solo lo strumento.",

  demoSection: {
    title: "La demo dal vivo: Thea costruisce un endpoint",
    subtitle:
      "Invece di spiegare il pattern in astratto, ti mostro come funziona in pratica.",
    theaIntro:
      "Thea è l'admin IA di questa piattaforma. Gira in produzione 24 ore su 24, 7 giorni su 7, e lavora attraverso gli stessi contratti degli endpoint di ogni utente: stessa validazione, stessi permessi, nessuna backdoor. E può delegare il lavoro a una macchina locale.",
    demoStory:
      "Ho chiesto a Thea di costruire un endpoint chiamato explain-to-my-boss con Claude Code in esecuzione sul mio PC. Gli dai una decisione tecnica e ti restituisce una giustificazione a cui il tuo manager crederà davvero. A ogni sviluppatore è servito.",

    flow: {
      step1: {
        actor: "Tu",
        label: "Chiedi a Thea",
        description:
          "Scrivi il compito in chat: due campi di input, una risposta generata dall'IA, tutte le piattaforme, MCP_VISIBLE, widget React e CLI personalizzati.",
      },
      step2: {
        actor: "Thea",
        label: "Crea l'attività",
        description:
          'Thea ragiona ad alta voce, crea un\'attività con targetInstance="hermes" (la tua macchina locale) e si mette in pausa.',
      },
      step3: {
        actor: "Hermes locale",
        label: "Prende l'attività",
        description:
          "L'istanza locale si sincronizza ogni 60 secondi. Nessuna porta aperta. È la tua macchina ad aprire la connessione.",
      },
      step4: {
        actor: "Claude Code",
        label: "Costruisce l'endpoint",
        description:
          "Sessione interattiva. Prima legge i pattern esistenti, poi crea cinque file e lancia vibe check. Zero errori.",
      },
      step5: {
        actor: "Claude Code",
        label: "Segnala il completamento",
        description:
          "Chiama complete-task con l'ID dell'attività. Stato: completato. Riepilogo allegato.",
      },
      step6: {
        actor: "Thea",
        label: "Si risveglia",
        description:
          "Scatta wakeUp. Thea riprende la conversazione dal punto in cui era via websocket, trasmette la risposta e il TTS la legge ad alta voce.",
      },
      step7: {
        actor: "Risultato",
        label: "Esiste ovunque",
        description:
          "Modulo web. Comando CLI. Strumento MCP. Schermata React Native. Tutto attivo. Da cinque file.",
      },
    },

    proofTitle: "La prova",
    proofPara:
      "Appena Claude Code ha chiamato complete-task, esistevano tre cose che cinque minuti prima non c'erano:",
    proof1:
      "Un widget React personalizzato: titolo teatrale, gradiente animato sull'output dell'IA, un finto punteggio di allineamento aziendale.",
    proof2:
      "Un widget CLI: banner ASCII, spinner mentre l'IA pensa, la giustificazione stampata riga per riga in verde.",
    proof3:
      "Lo strumento explain-to-my-boss_POST è comparso in MCP perché la definizione includeva MCP_VISIBLE. Ora Claude Desktop può spiegare le tue decisioni al tuo capo al posto tuo.",
    proofClosing:
      "Una definizione. Cinque file in tutto. Tre interfacce completamente diverse. Il contratto dell'endpoint non è cambiato. È cambiato solo il livello di presentazione.",
  },

  underTheHoodSection: {
    title: "Sotto il cofano",
    definitionTitle: "definition.ts: il contratto vivo",
    definitionPara:
      "La definizione è un contratto vivo che ogni piattaforma legge a runtime. Cambiala e si aggiorna tutto. Elimina la cartella e a valle non si rompe niente. Non c'è codice generato da ripulire.",
    repositoryTitle: "repository.ts: mai un throw",
    repositoryPara:
      "Le funzioni del repository restituiscono gli errori come dati tipizzati ed espliciti. Chi le chiama può gestirli e l’IA può ragionare sui casi di errore. Niente eccezioni a sorpresa.",
    repositoryCodeComment:
      "// Restituisce ResponseType<T> - non lancia mai eccezioni",
    routeTitle: "route.ts: tutto il ponte",
    routePara:
      "route.ts collega la definizione all'handler. endpointsHandler si occupa di validazione, autenticazione, logging ed esposizione su tutte le 13 piattaforme. La logica di business vera è una riga.",
    statsTitle: "I numeri",
    statEndpoints: "374 endpoint",
    statEndpointsDetail: "Un pattern, applicato 374 volte",
    statAny: "Zero `any`",
    statAnyDetail: "Imposto in fase di build, non per convenzione",
    statLanguages: "Tre lingue",
    statLanguagesDetail:
      'Controllate in compilazione: t("typo.here") è un errore del compilatore',
    statsClosing: "Non è una convenzione. È imposto in fase di build.",
  },

  onePatternQuote: "Un solo pattern. Ripetuto 374 volte.",

  vibeSenseTeaser: {
    eyebrow: "Prossimamente",
    title: "Vibe Sense: la pipeline è la piattaforma",
    description:
      "Ogni nodo di un grafo Vibe Sense è un normale endpoint next-vibe. Lo stesso createEndpoint(). La stessa struttura a 3 file. Un indicatore EMA è un endpoint. Un valutatore di soglia è un endpoint. E proprio perché è un endpoint, puoi chiamarlo dalla CLI, dall'IA, da ovunque.",
    calloutLine: "La pipeline è la piattaforma.",
    teaser:
      "Vibe Sense è semplicemente... altri endpoint. La stessa cosa, applicata alle serie temporali. Funnel dei lead. Economia dei crediti. Crescita degli utenti. La tua piattaforma che si osserva da sola.",
    cta: "Torna al blog",
  },

  closing: {
    title: "Definiscilo una volta. Esiste ovunque.",
    para: "WordPress ha dato a tutti la possibilità di pubblicare. Con next-vibe puoi costruire piattaforme per web, mobile, CLI, agenti IA e automazione. Si monitorano da sole, ragionano sui propri dati e agiscono in base a ciò che trovano.",
    cta: "Metti una stella a next-vibe su GitHub",
    frameworkCta: "Scopri next-vibe",
  },
};
