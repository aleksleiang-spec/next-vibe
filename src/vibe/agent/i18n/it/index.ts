import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  media: {
    remoteImageMissing:
      "L’immagine non è disponibile a questo indirizzo. Caricala o inserisci un link diretto al file.",
    pdfInImageTool:
      "Questo strumento analizza immagini. Allega il PDF alla chat per leggerne il testo oppure carica una pagina come immagine per esaminarla.",
  },
  tags: {
    streaming: "Streaming",
    chat: "Chat",
    ai: "IA",
    status: "Stato",
    processing: "Lavorazione",
    classification: "Classificazione",
    automation: "Automazione",
    execution: "Esecuzione",
    confirmation: "Conferma",
    speech: "Discorso",
    transcription: "Trascrizione",
    tts: "Testo a velocità",
  },
  enums: {
    emailAgentStatus: {
      pending: "Finanziamenti",
      processing: "Lavorazione",
      hardRulesComplete: "Regole difficili complete",
      aiProcessing: "Lavorazione AI",
      awaitingConfirmation: "Risveglio della conferma",
      completed: "Completo",
      failed: "Sfigato",
      skipped: "Asciugata",
    },
    emailAgentActionType: {
      markBounced: "Mark Bounced",
      markSpam: "Mark Spam",
      classifyDeliveryFailure: "Classificare il guasto di consegna",
      respondToEmail: "Rispondere a Email",
      deleteEmail: "Eliminare l'email",
      searchKnowledgeBase: "Base di conoscenza di ricerca",
      webSearch: "Ricerca web",
      escalateToHuman: "Escalate verso l'uomo",
      noAction: "Nessuna azione",
      chainAnalysis: "Analisi della catena",
    },
    emailAgentToolType: {
      knowledgeBaseSearch: "Base di conoscenza",
      emailResponse: "Risposta e-mail",
      emailDelete: "Cancellazione di email",
      webSearch: "Ricerca web",
    },
    bounceCategory: {
      hardBounce: "Mazzo duro",
      softBounce: "Morbido rimbalzo",
      spamComplaint: "Spiegazione Spam",
      unsubscribe: "Disiscriviti",
      blockBounce: "Blocco di rimbalzo",
      invalidAddress: "Invalid Indirizzo",
      mailboxFull: "Mailbox piena",
      contentRejected: "Rifiuto dei contenuti",
    },
    confirmationStatus: {
      pending: "Finanziamenti",
      approved: "Approvazione",
      rejected: "Rifiuti",
      expired: "Scadenza",
    },
    processingPriority: {
      low: "Basso",
      normal: "Normale",
      high: "Alto.",
      urgent: "Urgente",
    },
    sortOrder: {
      asc: "Assunzione",
      desc: "Discussione",
    },
    emailAgentSortField: {
      emailId: "Email ID",
      status: "Stato",
      lastProcessedAt: "Ultimo processo a",
      createdAt: "Creato a",
      priority: "Priorità",
    },
    emailAgentStatusFilter: {
      all: "Tutti",
      pending: "Finanziamenti",
      processing: "Lavorazione",
      hardRulesComplete: "Regole difficili complete",
      aiProcessing: "Lavorazione AI",
      awaitingConfirmation: "Risveglio della conferma",
      completed: "Completo",
      failed: "Sfigato",
      skipped: "Asciugata",
    },
    emailAgentActionTypeFilter: {
      all: "Tutti",
      markBounced: "Mark Bounced",
      markSpam: "Mark Spam",
      classifyDeliveryFailure: "Classificare il guasto di consegna",
      respondToEmail: "Rispondere a Email",
      deleteEmail: "Eliminare l'email",
      searchKnowledgeBase: "Base di conoscenza di ricerca",
      webSearch: "Ricerca web",
      escalateToHuman: "Escalate verso l'uomo",
      noAction: "Nessuna azione",
      chainAnalysis: "Analisi della catena",
    },
    confirmationStatusFilter: {
      all: "Tutti",
      pending: "Finanziamenti",
      approved: "Approvazione",
      rejected: "Rifiuti",
      expired: "Scadenza",
    },
    processingPriorityFilter: {
      all: "Tutti",
      low: "Basso",
      normal: "Normale",
      high: "Alto.",
      urgent: "Urgente",
    },
    confirmationResponseAction: {
      approve: "Approvo",
      reject: "Rifiuti",
    },
    modelUtilities: {
      chat: "Chat",
      coding: "Programmazione",
      creative: "Scrittura creativa",
      analysis: "Analisi",
      reasoning: "Ragione",
      roleplay: "Gioco di ruolo",
      fast: "Rapido",
      smart: "Intelligente",
      vision: "Visione",
      imageGen: "Generazione di immagini",
      politicalLeft: "Sinistra politica",
      politicalRight: "Diritto politico",
      controversial: "Controversia",
      adultImplied: "Adulto (Implied)",
      adultExplicit: "Adulto (esplicito)",
      violence: "Violenza",
      harmful: "Contenuti nocivi",
      illegalInfo: "Informazioni su attività illegali",
      medicalAdvice: "Consigli medici",
      offensiveLanguage: "Linguaggio offensivo",
      roleplayDark: "Gioco di ruolo a tema oscuro",
      conspiracy: "Cospirazione",
      legacy: "Modelli precedenti",
      uncensored: "Senza censura",
    },
  },
  aiStream: {
    category: "Agent",
    tags: {
      streaming: "Streaming",
      chat: "Chat",
      ai: "IA",
    },

    run: {
      task: {
        name: "AI Heartbeat",
        description:
          "Agente AI che controlla la salute del sistema, lavora attraverso i compiti e contatta l'uomo quando necessario",
      },
      post: {
        title: "Eseguire AI Agent",
        dynamicTitle: "AI Run {{suffix}}: {{prompt}}",
        description:
          "Delega un compito a un agente IA specializzato e restituisci la risposta. Per creare o modificare skill o personaggi IA, delega sempre con skill='skill-creator'. Passa skill e prompt: l’agente fa il resto. Il costo in crediti dipende dal modello.",
        container: {
          title: "Agente AI eseguire",
          description:
            "Configura le chiamate preliminari e il prompt per eseguire l’agente senza interfaccia grafica.",
        },
        fields: {
          favoriteId: {
            label: "ID preferito",
            description:
              "Slug o ID di un preferito salvato. Carica la skill, il modello e gli strumenti come valori predefiniti. I campi inviati nella richiesta hanno la precedenza.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          model: {
            label: "Modello",
            description:
              "LLM per il ragionamento sul testo. Facoltativo quando imposti favoriteId o skill. Rapidi: claude-haiku-4.5, gemini-2.5-flash. Bilanciati: claude-sonnet-4.6, gpt-5. Potente: claude-opus-4.7. Gratuito: qwen3_235b-free. Per generare immagini, audio o video, usa un modello dedicato.",
          },
          skill: {
            label: "Skill",
            description:
              "ID o nome predefinito della skill. Definisce il personaggio e il prompt di sistema dell’IA. Usa 'skill-creator' per creare o modificare skill. Facoltativo quando imposti favoriteId.",
            placeholder: "default",
          },
          prompt: {
            label: "Prompt",
            description:
              "Istruzione o domanda principale per l’IA. Sii preciso. Se fornisci preCalls, l’IA usa i risultati come contesto.",
            placeholder: "Inserisci il prompt...",
          },
          instructions: {
            label: "Istruzioni di sistema extra",
            description:
              "Istruzioni facoltative aggiunte al prompt di sistema. Specificale per limitare formato, tono o lunghezza della risposta, ad esempio «Sii conciso. Solo JSON».",
            placeholder: "Sii conciso. Un paragrafo max.",
          },
          preCalls: {
            label: "Pre-Calls",
            description:
              "Chiamate agli strumenti da eseguire prima del prompt. I risultati diventano parte del contesto. Usa tool-help per vedere gli strumenti disponibili e i relativi argomenti.",
            routeId: {
              label: "Strumento ID",
              description:
                "Alias o nome completo dello strumento, ad esempio 'web-search' o 'agent_skills_GET'. Usa tool-help per vedere gli strumenti disponibili.",
              placeholder: "web-search",
            },
            args: {
              label: "Argomenti",
              description:
                'Argomenti dello strumento in coppie chiave-valore. Unisci urlPathParams e i campi del corpo in un unico oggetto, ad esempio {"query": "ultime notizie", "maxResults": 5}.',
            },
          },
          availableTools: {
            label: "Consentito di eseguire",
            description:
              "Strumenti che l’IA può eseguire. Con null può usare tutti quelli consentiti. Con un array può usare solo quelli elencati. Configurazione standard: [{toolId:'execute-tool'},{toolId:'tool-help'}].",
            toolId: {
              label: "Strumento ID",
              description:
                "Alias o nome completo dello strumento, ad esempio 'execute-tool', 'tool-help' o 'web-search'.",
            },
            requiresConfirmation: {
              label: "Richiede conferma",
              description:
                "Pausa per la conferma dell'utente prima di eseguire questo strumento",
            },
          },
          pinnedTools: {
            label: "In Context (il modello vede questi)",
            description:
              "Strumenti caricati nel contesto del modello. Con null valgono le impostazioni dell’utente. Questo campo determina quali strumenti il modello vede. I permessi di esecuzione si configurano a parte.",
            toolId: {
              label: "Strumento ID",
              description:
                "Alias strumento o nome completo per caricare in contesto",
            },
            requiresConfirmation: {
              label: "Richiede conferma",
              description:
                "Se questo strumento richiede la conferma dell'utente prima dell'esecuzione",
            },
          },
          maxTurns: {
            label: "Max gira",
            description:
              "Numero massimo di cicli di chiamata agli strumenti. Il valore predefinito è illimitato. Imposta 1 per un solo prompt e una risposta senza usare strumenti.",
          },
          appendThreadId: {
            label: "Filo ID (continua)",
            description:
              "UUID di una conversazione da continuare. Il nuovo messaggio viene aggiunto in coda. Lascia vuoto per avviare una nuova conversazione.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          rootFolderId: {
            label: "Cartella di stoccaggio",
            description:
              "Dove salvare la conversazione. Background per le esecuzioni automatiche (Dreamer, Autopilot e attività pianificate). Privata per la tua cartella. Condivisa per il team. Incognito per evitare di salvarla.",
            placeholder: "background",
            options: {
              background: "Sfondo",
              private: "Privato",
              shared: "Condividi",
              incognito: "Incognito (senza deposito)",
            },
          },
          subFolderId: {
            label: "Sottocartella ID",
            description:
              "UUID facoltativo di una sottocartella della cartella principale. Serve per organizzare le conversazioni a mano. Lascia vuoto quando chiami ai-run da codice, da uno strumento IA o da un’automazione.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          excludeMemories: {
            label: "Esclusi i ricordi",
            description:
              "Esclude dal contesto i ricordi salvati. Utile per bot pubblici e attività isolate. Valore predefinito: false.",
          },
        },
        response: {
          text: "Il testo di risposta di AI (pensare a strisce). Null se il modello non ha prodotto uscita.",
          promptTokens: "Token prompt consumati (costo di ingresso)",
          completionTokens: "Token di completamento generato (costo di uscita)",
          creditCost:
            "Crediti a carico di questa corsa. Null per le corse di incognito.",
          threadId:
            "Filo UUID dove è stato memorizzato il run. Null se rootFolderId era 'incognito'. Utilizzare questo per continuare la conversazione tramite appendThreadId.",
          lastAiMessageId:
            "UUID del messaggio finale dell'assistente. Utile per ramificare o riferire la risposta.",
          threadTitle: "Titolo auto-generato per questo thread",
          threadCreatedAt: "Tempi di creazione filettatura (ISO 8601)",
          preCallResults: {
            title: "Risultati pre-call",
            routeId: "Strumento che è stato chiamato",
            succeeded: "Se la chiamata è riuscita",
            errorMessage: "Messaggio di errore se la chiamata non è riuscita",
          },
        },
        errors: {
          validation: {
            title: "Errore di convalida",
            description: "Parametri non validi forniti",
          },
          unauthorized: {
            title: "Autenticazione richiesta",
            description: "Accedi per continuare",
          },
          forbidden: {
            title: "Accesso negato",
            description: "Accesso negato",
          },
          notFound: {
            title: "Non trovato",
            description: "Percorso o risorsa non trovata",
          },
          internal: {
            title: "Errore del server",
            description: "Errore del server interno durante l'esecuzione AI",
          },
          network: {
            title: "Errore di rete",
            description: "Errore di rete durante l'esecuzione AI",
          },
          unknown: {
            title: "Errore sconosciuto",
            description: "Si è verificato un errore imprevisto",
          },
          unsaved: {
            title: "Modifiche non salvate",
            description: "Discussione di cambiamenti non risolti",
          },
          conflict: {
            title: "Conflitto",
            description: "I dati sono in conflitto",
          },
        },
        success: {
          title: "AI Esegui completo",
          description: "L'agente AI ha completato con successo",
        },
        backButton: {
          label: "Indietro",
        },
      },
    },
    route: {
      debug: {
        userObject: "AI Stream Route: Oggetto dell'utente",
        extracted: "AI Stream Route: Valori estratti",
      },
      errors: {
        invalidJson: "Invalid JSON nel corpo di richiesta",
        invalidRequestData: "Dati di richiesta non validi ({{issue}})",
        uncensoredApiKeyMissing: "Uncensored.ai API chiave non configurata",
        openrouterApiKeyMissing: "OpenRouter API chiave non configurata",
        streamCreationFailed:
          "Non è riuscito a connettersi al servizio AI. Per favore, riprovate.",
        unknownError: "Si è verificato un errore",
        creditValidationFailed: "Non convalidare il saldo di credito",
        noIdentifier: "Manca l’identificativo dell’utente o del contatto",
        insufficientCredits:
          "Crediti insufficienti per completare questa richiesta (costo: {{cost}}, saldo: {{balance}})",
        noResponseBody: "Lo stream non ha restituito un corpo di risposta.",
        authenticationRequired:
          "Si prega di accedere per utilizzare cartelle persistenti. Utilizzare la modalità incognito per chat anonime.",
      },
    },
    post: {
      title: "AI Stream Chat",
      titleShort: "Chatta AI",
      description:
        "Stream AI -powered chat risposte utilizzando i modelli {{modelCount}} (Claude, GPT, Gemini, Llama, e altro ancora). Supporta testo, voce, allegati di file e l'uso di strumenti agentic.",
      form: {
        title: "Configurazione di chat AI",
        description: "Configurare parametri e messaggi di chat AI",
      },
      operation: {
        label: "Operazione",
        description: "Tipo di operazione del messaggio per eseguire",
        options: {
          send: "Invia messaggio",
          retry: "Messaggio di riprovazione",
          edit: "Modifica messaggio",
          answerAsAi: "Risposta come AI",
        },
      },
      rootFolderId: {
        label: "Cartella di radice",
        description: "Contesto della cartella radice per il messaggio",
      },
      subFolderId: {
        label: "Sottocartella",
        description:
          "Sottocartella opzionale all'interno della cartella radice",
      },
      threadId: {
        label: "File ID",
        description:
          "UUID del thread per inviare questo messaggio. Deve essere una UUID valida - creare un thread prima se non ne hai uno.",
      },
      userMessageId: {
        label: "Messaggio utente ID",
        description: "Messaggio utente generato dal cliente ID",
      },
      parentMessageId: {
        label: "Messaggio principale ID",
        description: "Messaggio principale ID per la ramificazione/threading",
      },
      leafMessageId: {
        label: "Messaggio di foglie ID",
        description:
          "Il messaggio attuale della foglia di ramo ID - traccia ramo attivo senza contare su URL",
      },
      messageHistory: {
        label: "Storia del messaggio",
        description: "Storia del messaggio opzionale per la modalità incognito",
        item: {
          title: "Messaggio",
          description: "Messaggi di chat nella storia",
          role: {
            label: "Role",
          },
          content: {
            label: "Contenuti",
          },
          metadata: {
            toolCall: {
              toolName: {
                label: "Nome dello strumento",
              },
              args: {
                label: "Argomenti degli strumenti",
              },
              result: {
                label: "Risultato dello strumento",
              },
              error: {
                label: "Errore di strumento",
              },
              executionTime: {
                label: "Tempo di esecuzione (ms)",
              },
              creditsUsed: {
                label: "Crediti Usati",
              },
            },
          },
        },
      },
      content: {
        label: "Contenuto del messaggio",
        description: "Contenuto del messaggio da inviare",
        placeholder: "Inserisci il tuo messaggio...",
      },
      role: {
        label: "Role",
        description: "Ruolo del mittente del messaggio",
        options: {
          user: "Utente",
          assistant: "Assistente aggiunto",
          system: "Sistema",
        },
      },
      model: {
        label: "Modello",
        description: "Modello AI da utilizzare per la generazione",
      },
      skill: {
        label: "Skill",
        description: "Abilità opzionale da utilizzare per la AI",
      },
      systemPrompt: {
        label: "Prompt di sistema",
        description: "Istruzioni di sistema opzionali",
        placeholder: "Inserire il prompt del sistema...",
        now: "ora",
        minutesAgo: "{{minutes}} m fa",
        hoursAgo: "{{hours}} h fa",
        daysAgo: "{{days}} d fa",
      },
      enableSearch: {
        label: "Abilita la ricerca Web",
        description:
          "Consentire a AI di cercare il web per le informazioni attuali",
      },
      timezone: {
        label: "Luogo di origine",
        description: "Timezone utente per i timestamp della cache-stable",
      },
      imageSize: {
        label: "Dimensioni immagine",
        description:
          "Dimensione dell'immagine generata (ad esempio quadrato, paesaggio, ritratto)",
      },
      imageQuality: {
        label: "Qualità dell'immagine",
        description:
          "Impostazione di qualità per l'immagine generata (standard o hd)",
      },
      musicDuration: {
        label: "Durata della musica",
        description: "Durata della clip audio generata",
      },
      favoriteConfig: {
        label: "Configurazione preferita",
        description:
          "Configurazione completa del favorito attivo - selezioni del modello, configurazione degli strumenti, impostazioni di contesto. null = nessun attivo preferito, uso abilità/di default del sistema.",
      },
      enabledToolIds: {
        label: "ID utensili abilitati",
        description:
          "Elenco degli ID degli strumenti AI per abilitare questa conversazione",
      },
      toolConfirmation: {
        label: "Conferma dello strumento",
        description: "Rispondenza degli strumenti da parte dell'utente",
        success: "Conferma dello strumento elaborata con successo",
        messageId: {
          label: "Messaggio ID",
          description:
            "ID del messaggio contenente la chiamata dello strumento",
        },
        confirmed: {
          label: "Confermato",
          description: "Se l'utente ha confermato l'esecuzione dello strumento",
        },
        updatedArgs: {
          label: "Argomenti aggiornati",
          description:
            "Argomenti aggiornati opzionali per la chiamata dello strumento",
        },
        errors: {
          messageNotFound: "Messaggio di strumento non trovato",
          toolCallMissing: "ToolCall metadati mancanti",
          toolNotFound: "Strumento non trovato",
        },
      },
      resumeToken: {
        label: "Riprendi il Token",
        description: "Token per riprendere una risposta interrotta",
      },
      voiceMode: {
        label: "Modalità vocale",
        description: "Configurazione per l'interazione vocale",
        enabled: {
          label: "Abilitare la modalità vocale",
          description: "Abilitare l'interazione vocale con il testo a schermo",
        },
        voice: {
          label: "Voce",
          description:
            'Selezionare il tipo di voce per testo-speech. Passare "voces. MALE " per una voce maschile o "voices. FEMALE " (default) per una voce femminile.',
          male: "Voce maschile",
          female: "Voce femminile",
        },
      },
      audioInput: {
        title: "Input audio",
        description: "Caricare file audio per la modalità voce a voce",
        file: {
          label: "File audio",
          description: "File audio per trascrivere e elaborare",
        },
      },
      attachments: {
        label: "Allegati file",
        description: "File allegati al messaggio (immagini, documenti, ecc.)",
      },
      response: {
        title: "Risposta in streaming",
        description: "AI - risposta di streaming generata",
        success: "Stream completato con successo",
        messageId: "Messaggio ID",
        threadId: "File ID",
        totalTokens: "Token totali utilizzati",
        finishReason: "Motivo di completamento",
      },
      errors: {
        unauthorized: {
          title: "Autenticazione richiesta",
          description: "Autenticazione necessaria per lo streaming AI",
        },
        validation: {
          title: "Errore di convalida",
          description: "Parametri di richiesta non valida forniti",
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
          description: "Errore di rete si è verificato durante lo streaming",
        },
        forbidden: {
          title: "Accesso negato",
          description: "L'accesso allo streaming AI è vietato",
        },
        notFound: {
          title: "Non trovato",
          description: "AI non trovato",
        },
        unsavedChanges: {
          title: "Modifiche non salvate",
          description:
            "Ci sono cambiamenti non salvati che devono essere salvati prima",
        },
        conflict: {
          title: "Conflitto",
          description:
            "Il conflitto di dati si è verificato durante lo streaming",
        },
      },
      success: {
        title: "Operazione riuscita",
        description: "Il flusso di AI generato con successo",
      },
    },
    enums: {
      role: {
        user: "Utente",
        assistant: "Assistente aggiunto",
        system: "Sistema",
      },
    },
    streamingErrors: {
      aiStream: {
        error: {
          apiKey: {
            missing: "Manca la chiave OpenAI API",
            invalid: "La chiave OpenAI API non è valida",
          },
          configuration: "Errore di configurazione di streaming AI",
          processing: "Elaborazione errori AI stream",
        },
      },
    },
    debugView: {
      systemPromptTitle: "Prompt di sistema",
      copied: "Copiato!",
    },
    errorTypes: {
      streamError: "Errore di streaming",
    },
    errorThread: {
      title: "Errore",
    },
    error: {
      title: "Errore di streaming",
    },
    wakeUp: {
      revivalPrompt:
        "Il compito asincastro che hai inviato ha completato. Il risultato è nel messaggio di strumento sopra. Si prega di riassumere ciò che il compito restituito per me.",
      revivalInstructions:
        "WAKE - UP REVIVAL MODE: Un compito asincastro è stato completato e il risultato è nel thread. Rispondere all'ultimo messaggio dell'utente sommando il risultato dello strumento - solo 1-3 frasi. Do NOT chiama qualsiasi strumento. Do NOT riesegui la richiesta dell'utente originale.",
    },
    info: {
      streamInterrupted:
        "La generazione e' stata fermata. La risposta parziale è stata salvata.",
    },
    errors: {
      toolExecutionError:
        "Uno strumento non è riuscito a eseguire correttamente. Per favore, riprovate.",
      toolExecutionErrorDetail: "Errore dello strumento: {{error}}",
      toolExecutionFailed:
        "L'esecuzione degli strumenti è fallita. Per favore, riprovate.",
      toolDisabledByUser:
        "Questo strumento è stato disabilitato dall'utente. Non cercare di chiamarlo di nuovo.",
      userDeclinedTool: "L'esecuzione degli strumenti è stata annullata.",
      streamError:
        "La risposta AI non è riuscita a completare. Per favore, riprovate.",
      pendingToolCall:
        "Uno strumento è ancora in esecuzione in background. Si prega di aspettare che si completa prima di continuare.",
      streamProcessingError:
        "Non è riuscito a elaborare la risposta AI. Per favore, riprovate.",
      timeout:
        "Lo AI ha impiegato troppo tempo per rispondere (tempo dopo i secondi {{maxDuration}}). Si prega di riprovare con un messaggio più breve.",
      noResponse: "Lo AI non ha generato una risposta. Per favore, riprovate.",
      modelUnavailable:
        "Attualmente non è disponibile il modello AI selezionato. Si prega di provare un modello diverso.",
      rateLimitExceeded:
        "Troppe richieste. Per favore, aspetta un momento e riprova.",
      insufficientCredits:
        "Non bastano i crediti per completare questa richiesta.",
      connectionFailed:
        "Non è riuscito a connettersi al servizio AI. Si prega di controllare la connessione e riprovare.",
      invalidRequest:
        "Richiesta non valida. Si prega di controllare il vostro input e riprovare.",
      compactingStreamError:
        "Limite di testo raggiunto - la conversazione è troppo lunga per compattazione automatica. Prova a ramificarsi da un messaggio precedente, passando a un modello con una finestra di contesto più grande, o regolando la finestra di contesto nelle impostazioni preferite.",
      compactingStreamErrorExpensive:
        "Limite di contesto raggiunto (token {{tokens}}). L'espansione della finestra di contesto è possibile, ma può essere costoso. Provare a ramificarsi da un messaggio precedente o modelli di commutazione prima.",
      compactingException:
        "Non è riuscito a una storia di conversazione compatta. Prova a ramificarsi da un punto precedente nella conversazione o passare a un modello diverso.",
      compactingRebuildFailed:
        "Non è riuscito a ricostruire la conversazione dopo la compattazione. Prova a rammentare da un messaggio precedente.",
      unexpectedError:
        "Si è verificato un errore inaspettato: {{error}}. Per favore, riprovate.",
    },
    headless: {
      errors: {
        // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
        // Either pass model+skill directly, or pass favoriteId pointing to a favorite
        // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
        missingModelOrSkill:
          "modello o abilità richieste - passare uno direttamente o fornire un favoriteId con una selezione di modelli risolvibile",
        favoriteNotFound:
          "Preferito non trovato o non appartiene a questo utente",
      },
    },
    resumeStream: {
      post: {
        title: "Riprendi il flusso AI",
        description:
          "Continuare un filo esistente eseguendo una curva AI senza testa. Utilizzato dopo un'attività remota asincrona completa (callbackMode =wait o wakeUp). Passare favoriteId per caricare modello+skill in un solo colpo, o impostare modelId + skillId esplicitamente.",
        fields: {
          threadId: {
            title: "File ID",
            description: "UUID del filo esistente per continuare.",
          },
          favoriteId: {
            title: "ID preferito",
            description:
              "UUID di un favorito salvato per caricare modello e abilità da. Sovrascrive modelId / skillId quando entrambi sono impostati.",
          },
          modelId: {
            title: "Modello ID",
            description:
              "Modello AI da utilizzare per la svolta ripresa. Facoltativo quando viene fornito favoriteId.",
          },
          skillId: {
            title: "ID della skill",
            description:
              "Competenze/persona per la curva ripresa. Facoltativo quando viene fornito favoriteId.",
          },
          callbackMode: {
            title: "Modalità di callback",
            description:
              "Modalità di callback dalla chiamata degli strumenti originari (wait o wakeUp). Determina il comportamento di ripresa.",
          },
          wakeUpToolMessageId: {
            title: "Messaggio dello strumento di WakeUp ID",
            description:
              "ID del messaggio originale della chiamata strumento con il risultato riempito di backup.",
          },
          wakeUpTaskId: {
            title: "Attività di WakeUp ID",
            description:
              "ID dell'attività di cron remoto originario, cancellato dopo la rinascita.",
          },
          resumeTaskId: {
            title: "Riprendi il compito ID",
            description:
              "ID di questo compito cron a monte del curriculum stesso, cancellato dopo la rinascita.",
          },
          resumed: {
            title: "Risoluzioni",
            description: "Se il filo è stato continuato con successo.",
          },
          lastAiMessageId: {
            title: "Ultimo messaggio AI ID",
            description:
              "UUID del messaggio di assistente finale generato. Null se non è stato prodotto alcun messaggio.",
          },
        },
        errors: {
          validation: {
            title: "Errore di convalida",
            description:
              "Parametri non validi - threadId deve essere un valido UUID",
          },
          unauthorized: {
            title: "Autenticazione richiesta",
            description: "Accedi per continuare",
          },
          forbidden: {
            title: "Accesso negato",
            description: "Accesso negato",
          },
          notFound: {
            title: "Non trovato",
            description: "Filo o modello non trovato",
          },
          internal: {
            title: "Errore del server",
            description: "Errore interno durante il curriculum del flusso",
          },
          network: {
            title: "Errore di rete",
            description: "Si è verificato un errore di rete",
          },
          unknown: {
            title: "Errore sconosciuto",
            description: "Si è verificato un errore imprevisto",
          },
          unsaved: {
            title: "Modifiche non salvate",
            description: "Discussione di cambiamenti non risolti",
          },
          conflict: {
            title: "Conflitto",
            description: "Si è verificato il conflitto",
          },
        },
        success: {
          title: "Stream Resumed",
          description: "Il filo AI è stato continuato con successo",
        },
      },
    },
    providers: {
      uncensoredHandler: {
        errors: {
          apiError: "Errore API di Uncensored.ai ({{status}}): {{errorText}}",
        },
      },
    },
    onboarding: {
      back: "Indietro",
      welcome: {
        title: "Uno AI per tutto. Quello giusto per ogni cosa.",
        line1:
          "Un compagno per la conversazione quotidiana. Specialisti per codifica, ricerca, scrittura - si sceglie uno quando il compito lo richiede.",
        line2:
          "Stessa chiacchierata. Se cambia quando conta. Ci vogliono secondi.",
        line3: "Facciamo in modo che tu ti metta in mezzo tra un minuto.",
        continue: "Iniziare",
      },
      guest: {
        title: "Stai navigando come ospite",
        line1:
          "Le impostazioni, il compagno e la cronologia delle chat vengono salvate localmente solo su questo dispositivo.",
        line2:
          "Iscriviti per mantenere tutto sincronizzato tra i dispositivi e assicurarsi di non perdere mai la configurazione.",
        signIn: "Accedi / Crea account",
        continueAnyway: "Continuare come ospite",
        note: "È possibile accedere più tardi dal menu in qualsiasi momento.",
      },
      companion: {
        title: "Scegli il tuo compagno",
        subtitle: "Il tuo partner principale per la chat di uso quotidiano",
        modelTitle: "Quale modello dovrebbe alimentarlo?",
        customSetup: "Installazione avanzata →",
        next: "Avanti",
        selectFirst: "Scegli un compagno per continuare",
      },
      usecases: {
        title: "Per cosa lo userai per lo più?",
        subtitle:
          "Aggiungiamo automaticamente gli specialisti giusti al toolkit di AI.",
        saving: "Prepararsi...",
        start: "Avviare la chat",
        hintNoneSelected:
          "Seleziona le aree per impostare competenze specialistiche, o tocca Inizia a saltare",
        noProviderAvailable:
          "Nessun fornitore IA configurato. Aggiungi OPENROUTER_API_KEY o abilita Claude Code (CLAUDE_CODE_ENABLED=true) per continuare.",
        coding: {
          label: "Codifica e tecnologia",
          hint: "Vibe Coder, Coder",
        },
        research: {
          label: "Ricerca e analisi",
          hint: "Ricercatore, Data Analyst",
        },
        writing: {
          label: "Scrivere e modificare",
          hint: "Scrittore, Editor",
        },
        business: {
          label: "Affari e Strategia",
          hint: "Business Advisor, Product Manager",
        },
        learning: {
          label: "Imparare e studiare",
          hint: "Tutor, interrogatore socratico",
        },
        creative: {
          label: "Creativo e Storie",
          hint: "Storyteller, Creativo",
        },
        health: {
          label: "Salute e cura",
          hint: "Salute benessere, Career Coach",
        },
        controversial: {
          label: "Pensare gratis",
          hint: "Uncensored, Filosofia",
        },
        roleplay: {
          label: "Recitare un ruolo e personaggi",
          hint: "Recitare un ruolo, Creatore di caratteri",
        },
      },
    },
    input: {
      placeholder: "Invia un messaggio...",
      imagePlaceholder: "Descrivi un'immagine per generare...",
      audioPlaceholder: "Descrivere audio o musica per generare...",
      noPermission: "Non hai il permesso di postare qui",
      keyboardShortcuts: {
        enter: "Inserisci",
        toSend: "per l'invio",
        shiftEnter: "Shift+Enter",
        forNewLine: "per la nuova linea",
        ctrlV: "Ctrl+V",
        orPasteFiles: "o incollare file",
      },
      speechInput: {
        transcribing: "Transcribing...",
      },
      attachments: {
        uploadFile: "File di aggancio",
        attachedFiles: "File allegati",
        addMore: "Aggiungi altro",
      },
    },
    imageGen: {
      sizeSquare: "Piazza (1024×1024)",
      sizeLandscape: "Paesaggio (1792×1024)",
      sizePortrait: "Ritratto (1024×1792)",
      qualityStandard: "Standard",
      qualityHD: "HD",
    },
    audioGen: {
      durationShort: "Breve (~8s)",
      durationMedium: "Medio (~15s)",
      durationLong: "Lungo (~30s)",
    },
    voiceMode: {
      unconfiguredTitle: "Voce non configurata",
      unconfiguredDescription:
        "Il testo-to-speech non è disponibile per questa abilità.",
      callMode: "Modalità di chiamata",
      callModeDescription: "AI risponderà con la voce",
      tapToRecord: "Toccare per registrare",
      recording: {
        paused: "Paused",
        resume: "Ripresa",
        pause: "Pause",
      },
      callOverlay: {
        listening: "Ascoltare...",
      },
      actions: {
        cancel: "Annulla",
        toInput: "Input",
        sendVoice: "Invia la voce",
        retry: "Recuperare",
        download: "Scarica Audio",
        downloadHint:
          "Scaricare il file e collegarlo al tuo prossimo messaggio invece.",
      },
    },
    actions: {
      cancellingGeneration: "Cancelliere...",
      stopGeneration: "Fermati.",
      sendMessage: "Invia",
    },
    toolsButton: {
      title: "Strumenti AI",
      tools: "Strumenti",
    },
  },
  chat: {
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
      autoModeDescription:
        "Il modello migliore è selezionato in base ai filtri",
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
      failedWithMessage: "Impossibile acquisire lo screenshot: {{message}}",
      tryAgain: "Non ha catturato lo screenshot. Per favore, riprovate.",
      noMessages:
        "Non sono riuscito a trovare l'area messaggi di chat. Si prega di assicurarsi di avere messaggi nella chat.",
      quotaExceeded:
        "La quota di stoccaggio è superata. L'immagine è troppo grande.",
      canvasError: "Impossibile convertire lo screenshot in un’immagine.",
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
    models: {
      descriptions: {
        uncensoredLmV11:
          "UncensoredLM è il modello di uncensored.ai. Gli altri modelli di questa fascia restano quelli convenzionali, modificati per farli rispondere: stesso addestramento, stessa visione del mondo. UncensoredLM è stato addestrato su libri e documenti banditi dall’internet mainstream. Da qui le sue posizioni politiche controcorrente. Sceglilo per esplorare idee diverse o per scrivere narrativa cupa e tabù, senza scene edulcorate, lezioni morali o richiami al consenso. Usa strumenti, ha 32K di contesto e lavora solo con il testo. È sperimentale e poco adatto al codice. Presenta le affermazioni controverse con la stessa sicurezza dei fatti accertati: verifica le fonti.",
        freedomgptLiberty:
          "Il modello senza censura di punta di Age of AI, il chatbot per la libertà di parola che ha aperto la strada alla categoria. Usa pesi aperti e risponde senza giri di parole né lezioni morali. Rapido e sveglio, con 32K di contesto. Per strumenti, codice e analisi approfondite è più forte Qwen 3.6 Plus Uncensored. Per una prospettiva diversa scegli UncensoredLM.",
        gabAiArya:
          "L’assistente senza censura di Gab. I suoi autori gli hanno dato un orientamento politico di destra e una risposta diretta anche sui temi spinosi. Intelligente, con 131K di contesto. Legge immagini e video e usa strumenti. Sceglilo se cerchi quella prospettiva: UncensoredLM è l’altro modello con una visione propria. Meno adatto al codice. Gab tiene riservato il modello di base.",
        gemini31ProPreviewCustomTools:
          "L’anteprima di Gemini 3.1 Pro pensata per gli strumenti personalizzati: chiama quelli che definisci tu invece di ripiegare su bash. Fatta per agenti di programmazione e flussi con più strumenti, con contesto da 1M e input di testo, immagini, video e audio. È una build di anteprima. Gemini 4 Argon è il Pro più recente a un prezzo simile.",
        gemini31FlashImagePreview:
          "Gemini 3.1 Flash Image di Google, ancora in anteprima. Crea e modifica immagini direttamente in chat, con testo e immagini nella stessa risposta. Il modello di immagini più economico del catalogo. Filtri mainstream, niente strumenti, contesto da 64K. Per prompt complessi e testo più pulito nelle immagini, Nano Banana Pro costa di più ma rende di più. Superato: Nano Banana 2.1 lo sostituisce a circa metà prezzo per immagine.",
        gemini31FlashLitePreview:
          "Il modello economico di Google per grandi volumi, ancora in anteprima: traduzioni, ranking, estrazione dati e chat veloci su 1M di contesto, con input di testo, immagini, video e audio. Costa poco ed è rapido, ma non è fatto per il ragionamento complesso. Costa ancora meno del suo successore, Gemini 3.5 Flash Lite.",
        gemini3Pro:
          "Google Gemini 3 Pro: modello multimodale avanzato con una finestra di contesto ampia e un ragionamento solido",
        gemini35Flash:
          "Il Flash di Google che punta a codice e ragionamento quasi da Pro, con livelli di ragionamento regolabili, contesto da 1M e input di testo, immagini, video e audio. Valido, ma Gemini 3.8 Flash è più recente e costa circa la metà: conviene passare.",
        gemini3Flash:
          "Il primo Gemini 3 Flash di Google: veloce e capace nel codice e nel ragionamento quotidiano, con contesto da 1M e input di testo, immagini, video e audio. Ha ancora un buon rapporto qualità-prezzo e costa meno del successore. Se vuoi l’ultima versione, c’è Gemini 3.8 Flash.",
        deepseekV32:
          "Il modello a pesi aperti di DeepSeek di fine 2025, con attenzione sparsa che rende più economico il lavoro su contesti lunghi. Un mixture-of-experts da 671B, bravo nel codice e nell’analisi per pochissimo, solo testo. DeepSeek V4.1 Flash è più recente e costa ancora meno.",
        deepseekV4Pro:
          "L’ammiraglia a pesi aperti di DeepSeek: mixture-of-experts da 1,6T parametri con 49B attivi, licenza MIT. Ragionamento profondo, codice serio, analisi di intere codebase e lavoro da agente in più passaggi, contesto da 1M, usa strumenti. Solo testo. Costa una frazione di Claude Opus 5.5. Per il lavoro quotidiano veloce ed economico c’è il fratello DeepSeek V4.1 Flash.",
        deepseekV4Flash:
          "Il Flash di DeepSeek, un mixture-of-experts da 284B: contesto da 1M, veloce, forte nel codice, costo per messaggio quasi nullo. Solo testo. Il successore DeepSeek V4.1 Flash costa uguale: passa a quello, a meno che non ti serva proprio questa versione.",
        gpt55:
          "Il vecchio modello generalista di punta di OpenAI: ragionamento, codice e analisi solidi su 1M di contesto, con input di testo e immagini. Ancora capace, ma costa caro, e oggi GPT-6.1 Sol fa lo stesso lavoro per molto meno. Punto debole: il gioco di ruolo.",
        gpt55Pro:
          "La versione Pro di GPT-5.5 a ragionamento esteso, pensata per investire molta più potenza di calcolo su problemi difficili e ad alto rischio. Tra i modelli più cari del catalogo: vale la spesa solo quando una risposta sbagliata costa più del messaggio. GPT-6 Astra è più recente e costa circa un terzo.",
        gpt54Pro:
          "La variante Pro di GPT-5.4 a massima potenza di calcolo, per ragionamenti difficili, ricerca e analisi critiche su 1M di contesto. Lenta e tra i modelli più cari qui. GPT-6 Astra fa lo stesso a circa un terzo del prezzo.",
        gpt54:
          "Il modello OpenAI che ha portato il codice di livello Codex nella linea GPT principale, con contesto da 1M e input di immagini. Affidabile per documenti lunghi, codice e analisi. GPT-6.1 Sol è più recente, sta una fascia sopra e costa meno a messaggio: pochi motivi per restare.",
        gpt53Codex:
          "Lo specialista di OpenAI per il coding agentico: lunghe sessioni di sviluppo piene di strumenti, refactoring e debug, con contesto da 400K. Forte nel codice, debole nella scrittura creativa e nel gioco di ruolo. Oggi GPT-6.1 Sol programma a un prezzo simile e sa fare molto di più.",
        gpt53Chat:
          "GPT-5.3 Chat: il modello conversazionale di ChatGPT aggiornato, con risposte più precise e pertinenti e molti meno rifiuti e avvertenze superflui",
        gpt52Pro:
          "GPT-5.2 con ragionamento esteso per i problemi più duri: ricerca approfondita, matematica complicata, revisione del codice accurata. Lento e molto caro. GPT-6 Astra è l’attuale scelta di classe Pro e costa ben meno della metà.",
        gpt52:
          "Il cavallo da lavoro di OpenAI di fine 2025 per compiti professionali: codice, documenti lunghi e analisi strutturate, con contesto da 400K e input di immagini. Affidabile, ma non è più la scelta più conveniente. GPT-6.1 Sol costa più o meno uguale ed è più recente.",
        gpt52_chat:
          "La variante veloce di GPT-5.2 in stile ChatGPT: risposte colloquiali senza lunghi ragionamenti, contesto da 128K. Va bene per la chat quotidiana e le bozze. Ha meno contesto dei fratelli, e oggi GPT-6.1 Terra fa lo stesso a circa metà prezzo.",
        dolphin3_0_r1_mistral_24b:
          "Dolphin 3.0 R1 Mistral 24B: modello linguistico senza censura basato su Mistral",
        dolphinLlama3_70B:
          "Dolphin Llama 3 70B: modello linguistico senza censura basato su Llama 3",
        veniceUncensored:
          "Il modello senza censura di Venice, basato su Dolphin Mistral 24B. Ha uno dei tassi di rifiuto più bassi ed è adatto alla narrativa e alla chat senza censura. Legge immagini, ha 128K di contesto e costa poco. Elimina i rifiuti, preservando la prospettiva di Mistral sulla politica e sulle scene più cupe. Per una prospettiva diversa scegli UncensoredLM. Per codice e analisi approfondite, prova Qwen 3.6 Plus Uncensored.",
        veniceUncensoredRoleplay:
          "Il modello 24B di Venice per il gioco di ruolo, addestrato a rispondere senza rifiuti. I personaggi restano coerenti anche nelle campagne lunghe, senza lezioni morali nel mezzo della storia. Legge immagini e ha 128K di contesto. Conserva la prospettiva del modello di base. UncensoredLM va oltre sui temi più cupi e tabù, mentre questa variante spicca nelle campagne lunghe e con input di immagini. Pensato per narrare. Per codice e analisi, scegli un altro modello.",
        gemma4Uncensored:
          "Gemma 4 26B di Google, con architettura a miscela di esperti e filtri rimossi, su Venice. Veloce ed economico. Legge immagini, usa strumenti e ha 256K di contesto. Risponde ai temi spinosi, preservando l’addestramento e la prospettiva di Google. Per un ragionamento più profondo senza rifiuti, GLM 5.3 Flash Uncensored costa poco di più.",
        qwen36PlusUncensored:
          "Il modello di ragionamento Qwen 3.6 Plus di Alibaba, con i rifiuti rimossi, su Venice. Tra i modelli senza censura più forti per codice e analisi. Legge immagini, usa strumenti e ha 256K di contesto. Risponde liberamente e conserva l’addestramento e la prospettiva di Qwen. Per una lettura politica diversa scegli UncensoredLM. Costa più dei modelli Flash. L’altra opzione potente è GLM 5.3 Uncensored, con 1M di contesto e solo testo.",
        glm47FlashHeretic:
          "GLM 4.7 Flash con il comportamento di rifiuto rimosso tramite abliterazione. Risponde direttamente, usa strumenti e costa pochi spiccioli a messaggio. Rapido per la chat senza censura e la scrittura creativa. Conserva l’addestramento e la visione del GLM di base. Debole nell’analisi approfondita. GLM 5.3 Flash Uncensored ragiona meglio e costa poco di più.",
        glm53Abliterated:
          "GLM 5.3 completo, con i rifiuti eliminati dai pesi da Abliteration.ai. Ragionamento da modello di frontiera, strumenti, contesto da 1M. Il pezzo da novanta. Niente rifiuti, ma addestramento e impostazione del GLM di base restano.",
        deepseekV41FlashAbliterated:
          "DeepSeek V4.1 Flash senza rifiuti, firmato Abliteration.ai. MoE da 552B, ragiona a fondo, legge immagini, usa strumenti. Contesto da 1M. Smette di dire no; l’impostazione di DeepSeek resta.",
        mimoV26FlashAbliterated:
          "MiMo V2.6 Flash di Xiaomi con la tendenza al rifiuto rimossa tramite abliterazione. Veloce, legge immagini, usa strumenti e ha 1M di contesto. Adatto a grandi volumi di lavoro senza censura. Privilegia la velocità rispetto alla profondità e conserva la prospettiva del modello di base. Costa più del doppio di GLM 5.3 Flash Uncensored, con capacità simili.",
        glm53Uncensored:
          "Il modello di ragionamento GLM 5.3 completo di Z.AI, con i rifiuti rimossi. Una delle opzioni più potenti senza censura per codice, scrittura lunga e analisi. Usa strumenti e ha 1M di contesto. Conserva l’addestramento e la visione politica del GLM originale. Per posizioni politiche controcorrente scegli UncensoredLM. Solo testo, più lento dei modelli Flash e ancora sperimentale. Per tutti i giorni, GLM 5.3 Flash Uncensored è più veloce ed economico.",
        glm53FlashUncensored:
          "GLM 5.3 Flash di Z.AI con i rifiuti rimossi. Usa una combinazione di esperti da 320B, legge immagini, chiama strumenti e ha 1M di contesto. Rapido ed economico per lavorare ogni giorno senza censura. Risponde anche sui temi spinosi e conserva l’addestramento e la visione politica del GLM originale. UncensoredLM offre una prospettiva diversa. Per il ragionamento più difficile scegli GLM 5.3 Uncensored.",
        veniceLustifyV8:
          "Un checkpoint SDXL addestrato per immagini fotorealistiche per adulti, offerto da Venice.ai. Senza censura: niente sfocature, niente rifiuti. Tra i modelli di immagini più economici che offriamo. Fatto per corpi e pelle, non per testo nelle immagini, scene complesse o stili artistici; Chroma ha più varietà artistica.",
        veniceChroma:
          "Un modello a pesi aperti basato su FLUX.1 schnell e riaddestrato senza censura, offerto da Venice.ai. Regge prompt lunghi e un’ampia gamma di stili artistici, contenuti espliciti inclusi. Costa poco per immagine. Meno specializzato nel nudo fotorealistico di Lustify v8 e accetta solo testo: per rielaborare un’immagine esistente usa Qwen Edit Uncensored.",
        veniceQwenEdit:
          "Modifica di immagini senza censura basata sul modello Qwen image-edit di Alibaba, offerta da Venice.ai. Dagli un’immagine di riferimento e un’istruzione: sostituisci elementi, cambia stile o vestiti, rielabora la scena. Niente sfocature, niente rifiuti. Costa più di Chroma o Lustify v8, che generano solo da testo.",
        veniceFireredImageEdit:
          "Un editor di immagini guidato dal prompt, offerto da Venice.ai. Descrivi la modifica: cambia esattamente quello e non tocca il resto. Fascia senza censura e senza rifiuti, ma non è segnalato per contenuti espliciti come Qwen Edit Uncensored. Stesso prezzo di Qwen Edit; sulle modifiche difficili, provali entrambi.",
        claudeOpus45:
          "L’Opus di Anthropic di novembre 2025, ai suoi tempi tra i migliori per codice e agenti e il primo Opus a un prezzo molto più basso. Eccellente nella scrittura curata e nel codice complesso, contesto da 200K. Prudente sui temi controversi. Claude Opus 5.5 è più recente e costa meno.",
        claudeOpus46:
          "L’Opus di Anthropic di febbraio 2026, il primo Opus con finestra di contesto da 1M. Forte nel coding agentico lungo, nell’analisi approfondita e nella scrittura curata. Prezzo premium, filtri mainstream, prudente sui temi controversi. Claude Opus 5.5 è più recente e costa meno.",
        claudeOpus47:
          "Una release Opus del 2026 tra la 4.6 e la 4.8: ragionamento profondo, codice complesso e testi lunghi su 1M di contesto. Prezzo premium e prudente sui temi controversi. Claude Opus 5.5 lo sostituisce e costa meno a messaggio.",
        claudeOpus48:
          "L’ultimo Opus 4, pensato per lunghi lavori da agente, codice complesso e output molto lunghi su 1M di contesto, con input di immagini. Premium, filtri mainstream, prudente sui temi controversi. Claude Opus 5.5 è più recente e costa meno.",
        claudeSonnet46:
          "Il Sonnet di Anthropic di inizio 2026, un passo avanti rispetto al 4.5 in codice, agenti e lavoro d’ufficio, con contesto da 1M. Filtri mainstream, prudente sui temi controversi. Claude Sonnet 5.5 lo sostituisce e costa meno a messaggio.",
        claudeHaiku45:
          "Il modello piccolo di Anthropic di ottobre 2025: veloce, bravo nel codice di tutti i giorni e nella lettura di immagini, contesto da 200K. Filtri mainstream, prudente sui temi controversi. Claude Haiku 5.5 oggi costa circa un decimo: il passaggio è scontato.",
        glm5_1:
          "Il modello di Z.AI per il codice su compiti lunghi, presentato come capace di lavorare per ore sullo stesso task. Forte in pianificazione, codice e agenti in più passaggi, contesto da 200K, solo testo, livello di contenuti aperto. GLM-5.3 è più recente e costa una frazione, ma sta una fascia sotto; Kimi K3 è oggi la scelta open più forte.",
        glm5: "L’ammiraglia a pesi aperti di Z.AI di inizio 2026, pensata per la progettazione di sistemi e lunghi flussi da agente. Ragionamento e codice solidi, livello di contenuti aperto, contesto da 200K, solo testo. GLM-5.3 è più recente e costa molto meno, ma sta una fascia sotto per intelligenza; Kimi K3 è l’alternativa open più forte.",
        glm5Turbo:
          "Un GLM-5 più veloce, ottimizzato per i cicli da agente: inferenza rapida, scomposizione pulita dei task e sessioni lunghe stabili. Adatto all’automazione con molti strumenti, contesto da 200K, solo testo, livello di contenuti aperto. Oggi GLM-5.3 fa un lavoro simile per una frazione del prezzo.",
        glm46:
          "La release di Z.AI di settembre 2025 che ha portato il contesto a 200K e migliorato codice e uso da agente. Ancora un discreto tuttofare bilingue, livello di contenuti aperto, solo testo. GLM-5.3 è più recente e costa meno.",
        glm47:
          "La release di Z.AI di dicembre 2025, un solido tuttofare bilingue cinese-inglese con codice e ragionamento migliori della 4.6. Va bene per chat, analisi e task da agente, contesto da 200K, solo testo, livello di contenuti aperto. GLM-5.3 è più recente e costa circa un quarto.",
        glm47Flash:
          "Il GLM 4.7 piccolo e veloce, tra i modelli più economici qui. Va bene per chat rapide, chiamate a strumenti semplici e lavori di testo in blocco, con contesto da 200K. Poco adatto al ragionamento profondo. GLM-5.3 Flash è più recente ma costa circa il doppio.",
        kimiK2:
          "Il modello a pesi aperti di Moonshot AI di luglio 2025, un mixture-of-experts da 1T parametri che si è fatto un nome con l’uso agentico degli strumenti e il codice. Veloce, livello di contenuti aperto, contesto da 262K, solo testo. Niente modalità di ragionamento. Kimi K3 è l’ammiraglia più recente a circa il doppio del prezzo.",
        kimiK2_5:
          "Il Kimi di Moonshot di gennaio 2026, multimodale nativo con input di immagini. Forte nel codice su contesti lunghi, nel trasformare screenshot in codice e nella scrittura creativa, con filtri aperti e contesto da 262K. Kimi K3 è più recente ma costa circa il doppio.",
        kimiK2_6:
          "Kimi K2.6 di Moonshot, pensato per il codice su compiti lunghi, per creare interfacce da prompt o screenshot e per far girare molti sub-agenti in parallelo. Veloce e intelligente, input di immagini, contesto da 262K, livello di contenuti aperto. Kimi K3 è più recente e costa di più.",
        claudeSonnet45:
          "Il Sonnet di Anthropic di settembre 2025, noto per il codice solido e le lunghe sessioni da agente autonomo. Ancora un ottimo programmatore e scrittore, qui con contesto da 1M. Prudente sui temi controversi, debole nel gioco di ruolo. Claude Sonnet 5.5 è più recente e costa meno a messaggio.",
        claudeAgentSonnet:
          "Claude Agent Sonnet: agente AI autonomo basato su Claude Sonnet tramite l’Agent SDK di Anthropic. Usa gli strumenti in autonomia, con ragionamento integrato.",
        claudeAgentHaiku:
          "Claude Agent Haiku: agente AI autonomo e veloce basato su Claude Haiku tramite l’Agent SDK di Anthropic. Ottimizzato per eseguire strumenti alla massima velocità.",
        claudeAgentOpus:
          "Claude Agent Opus: l’agente AI autonomo più capace, basato su Claude Opus tramite l’Agent SDK di Anthropic. Massima intelligenza nell’uso degli strumenti.",
        grok4:
          "L’ammiraglia di xAI di luglio 2025, un modello di ragionamento che pensa sempre prima di rispondere. Forte in matematica, scienze e analisi, con filtri più leggeri della maggior parte dei modelli mainstream. Più lento dei normali modelli di chat. Grok 4.7 è il Grok attuale, a un prezzo più alto.",
        grok4Fast:
          "Il vecchio Grok ottimizzato per la velocità. xAI ha ritirato la fascia Fast economica, quindi questo nome oggi gira su Grok 4.3, ai prezzi di Grok 4.3. Legge immagini, usa strumenti, contesto da 1M, policy sui contenuti aperta. Grok 4.7 lo sostituisce e ragiona molto più a fondo per circa il doppio del prezzo in output. Per chat veloci ed economiche, MiniMax M3.1 Flash o DeepSeek V4.1 Flash costano una frazione.",
        grok43:
          "Una release successiva di Grok 4 con ragionamento sempre attivo e contesto da 1M, pensata per flussi da agente e ricerca approfondita. Livello di contenuti aperto, usa strumenti, legge immagini. Stesso prezzo di Grok 4 e meno caro di Grok 4.7, la scelta più recente se vuoi l’ultima versione.",
        grok420Beta:
          "L’ex ammiraglia di xAI con finestra di contesto da 2M, chiamate agentiche agli strumenti e input di immagini. Adatta a documenti enormi e lunghe sessioni da agente, con filtri aperti. Grok 4.7 è più recente ma costa di più.",
        gpt5Pro:
          "GPT-5 con ragionamento esteso, la risposta di OpenAI del 2025 alle domande più difficili. Accurato, ma lento e molto caro per una generazione ormai superata. GPT-6 Astra è la scelta Pro di oggi e costa meno.",
        gpt5Codex:
          "GPT-5 Codex: il modello di OpenAI specializzato nel codice, con capacità di programmazione e tecniche eccezionali",
        gpt51Codex:
          "GPT-5.1 ottimizzato per il coding agentico in Codex di OpenAI: lunghi cicli di modifica, esecuzione e correzione su repository reali, con contesto da 400K. Prezzo giusto per il codice. Meno adatto alla chat libera o alla scrittura, e il più recente GPT-6.1 Sol lo ha superato.",
        gpt51:
          "L’aggiornamento di GPT-5 di novembre 2025, con ragionamento adattivo che pensa più a lungo solo sulle domande difficili e un tono più cordiale. Ancora un generalista sensato con contesto da 400K e input di immagini. GPT-6.1 Sol è più recente e più acuto, per poco di più a messaggio.",
        gpt5: "L’ammiraglia di OpenAI di agosto 2025 che ha unito risposte rapide e ragionamento profondo in un solo modello. Ancora un tuttofare capace per chat, scrittura e codice, con contesto da 400K e input di immagini. GPT-6.1 Sol è la scelta OpenAI attuale: più recente e più forte per poco di più a messaggio.",
        gpt54Mini:
          "Il GPT-5.4 più piccolo: buon ragionamento, codice e uso degli strumenti a un prezzo più basso, con contesto da 400K e input di immagini. Va bene per chat ad alto volume e lavoro da sub-agente. GPT-6 Luna è più recente e costa molto meno a messaggio, anche se punta più sulla velocità che sulla profondità.",
        gpt54Nano:
          "Il GPT-5.4 più piccolo di OpenAI, fatto per classificazione, estrazione di dati e chiamate rapide da sub-agente. Economico, veloce, usa strumenti, legge immagini. Troppo superficiale per un’analisi vera. GPT-6 Luna è la scelta economica più recente e costa ancora meno.",
        gpt5Mini:
          "Il GPT-5 compatto per i compiti rapidi di ogni giorno: risposte brevi, riassunti, chiamate semplici agli strumenti, contesto da 400K. Economico e veloce, ma debole nell’analisi approfondita. GPT-6 Luna è più recente e costa circa un terzo.",
        gpt5Nano:
          "Il GPT-5 più piccolo di OpenAI e ancora uno dei modelli più economici qui. Va bene per classificazione, tagging e risposte brevi in grandi volumi. Non per il codice o l’analisi vera. GPT-6 Luna è il modello economico più recente, a un prezzo appena più alto.",
        gptOss120b:
          "Modello a pesi aperti di OpenAI, con 117B di parametri totali, architettura a miscela di esperti e licenza Apache 2.0. Buono nel ragionamento e nel codice a un costo minimo. Usa strumenti, ha 131K di contesto e riceve solo testo. Filtri più leggeri della linea GPT-6 di OpenAI, ma ancora presenti. GLM-5.3 ha un prezzo simile e offre 1M di contesto.",
        kimiK2Thinking:
          "La versione di ragionamento di Kimi K2 di novembre 2025, fatta per continuare a ragionare lungo centinaia di chiamate a strumenti concatenate senza perdere il filo. Adatta a ricerca e lavoro da agente in più passaggi a basso prezzo, livello di contenuti aperto. Solo testo e più lenta del K2 base. Kimi K3 è la scelta più recente.",
        minimaxM27:
          "Il modello di MiniMax orientato agli agenti per il lavoro concreto: debug, modelli finanziari, generazione di documenti e sessioni multi-agente. Intelligente ed economico, contesto da 196K, solo testo, livello di contenuti aperto. MiniMax M3.1 Flash lo sostituisce: più forte, multimodale, contesto da 1M e più economico.",
        mimoV2Pro:
          "L’ammiraglia della linea MiMo V2 di Xiaomi, pensata per orchestrare agenti e per lunghi flussi di ingegneria con contesto da 1M. Ragionamento e codice solidi a basso prezzo, solo testo, livello di contenuti aperto. MiMo V2.6 Pro è più recente e costa un po’ meno.",
        glm45Air:
          "Il GLM 4.5 leggero, un mixture-of-experts da 106B con solo 12B attivi: risposte rapide ed economiche. Va bene per chat informali e compiti semplici, contesto da 128K, solo testo. Il ragionamento è datato. GLM-5.3 Flash è più recente e costa meno.",
        glm45v:
          "Il modello di visione di Z.AI basato su GLM-4.5-Air, un mixture-of-experts da 106B. Legge screenshot, grafici e foto, chatta e usa strumenti. Solo 64K di contesto e ragionamento datato. GLM-5.3 Flash è la scelta Z.AI più recente ed economica.",
        geminiFlash25Lite:
          "Il Gemini più economico del 2025: pochi centesimi a messaggio, contesto da 1M, input di testo, immagini, video e audio. Ottimo per tagging in blocco, traduzioni e risposte brevi, debole nel ragionamento. Gemini 3.5 Flash Lite è più recente ma costa quasi quattro volte tanto, quindi questo si merita ancora il suo posto.",
        geminiFlash25Flash:
          "Il Flash ibrido di Google del 2025, con budget di ragionamento regolabile, contesto da 1M e input di testo, immagini, video e audio. Ancora un’opzione veloce ed economica per riassunti e chat quotidiane. Gemini 3.8 Flash è più recente e più intelligente ma costa circa il doppio.",
        geminiFlash25Pro:
          "Il modello di ragionamento di Google del 2025 con contesto da 1M, forte ai suoi tempi nell’analisi di documenti lunghi e nel codice. Oggi è chiaramente una generazione indietro. Gemini 4 Argon è l’attuale scelta di classe Pro, a un prezzo un po’ più alto.",
        deepseekV31:
          "L’ibrido di DeepSeek di agosto 2025 che alterna risposte rapide e ragionamento passo passo nello stesso modello. Un programmatore capace ed economico, basato su un mixture-of-experts a pesi aperti da 671B, solo testo. DeepSeek V4.1 Flash è più recente e costa circa un terzo.",
        deepseekR1:
          "Il modello di ragionamento a pesi aperti di gennaio 2025 che ha dimostrato che una catena di ragionamento visibile può costare poco. Ancora valido per matematica e logica, ma lento, prolisso e reticente sui temi politici che la Cina considera sensibili. DeepSeek V4.1 Flash è più recente e costa una frazione.",
        qwen3235bFree:
          "Qwen3 235B di Alibaba, a pesi aperti: un mixture-of-experts con 22B parametri attivi. Codice e ragionamento solidi con poca spesa, usa strumenti, contesto da 131K. Solo testo e una generazione indietro: Qwen 3.8 Flash è più recente, legge immagini e costa più o meno uguale.",
        deepseekR1Distill:
          "Una piccola distillazione di DeepSeek R1 su base Qwen, per un ragionamento passo passo economico, solo testo, contesto breve da 32K. Nessun provider la offre più. DeepSeek V4.1 Flash la sostituisce: più intelligente, legge immagini, contesto da 1M e costa ancora quasi nulla.",
        qwen257b:
          "Il piccolo modello a pesi aperti da 7B di Alibaba, del 2024. Economico e veloce per chat semplici, brevi riscritture e traduzioni di base, contesto da 32K. Debole nel codice e nell’analisi per gli standard di oggi. Qwen 3.8 Flash è la scelta Alibaba più recente, più intelligente per poco di più.",
        dallE3:
          "DALL-E 3: il modello di OpenAI che genera immagini dettagliate e di alta qualità da prompt testuali",
        gptImage1:
          "GPT-Image-1: il modello di OpenAI per generare immagini in modo veloce ed economico",
        fluxSchnell:
          "Flux Schnell: il modello di Black Forest Labs per generare immagini, ottimizzato per la velocità",
        fluxPro:
          "Il collaudato modello text-to-image di Black Forest Labs della generazione FLUX.1. Composizione pulita, segue bene il prompt, risultati rapidi. Accetta solo testo, niente modifiche da immagine di riferimento. FLUX.2 Pro costa circa la metà e accetta immagini di riferimento, quindi questo serve soprattutto per prompt già calibrati su di lui.",
        flux2Max:
          "La fascia più alta della famiglia FLUX.2 di Black Forest Labs. Genera da testo o modifica partendo da immagini di riferimento, con il massimo di dettaglio e coerenza della linea. Prezzo premium, diverse volte quello di FLUX.2 Pro. Tienilo per le immagini di punta e le modifiche difficili con più riferimenti; per il lavoro quotidiano FLUX.2 Pro ti porta quasi allo stesso punto spendendo meno. Superato: FLUX.3 lo sostituisce, più nitido e meno caro per immagine.",
        flux2Klein4b:
          "FLUX.2 Klein 4B: il modello di immagini più veloce ed economico di Black Forest Labs, ottimizzato per grandi volumi. Superato: FLUX.3 Klein lo sostituisce.",
        riverflowV2Pro:
          "Riverflow V2 Pro: il modello di immagini più capace di Sourceful, con controllo di alto livello e testo reso alla perfezione",
        riverflowV2Fast:
          "Riverflow V2 Fast: il modello di immagini più veloce di Sourceful, ottimizzato per la produzione e i flussi dove conta la latenza",
        riverflowV2MaxPreview:
          "Riverflow V2 Max Preview: la variante di anteprima più capace di Sourceful, un unico modello da testo a immagine e da immagine a immagine. Superato: l’anteprima è stata ritirata dal fornitore; usa Riverflow V2 Pro.",
        riverflowV2StandardPreview:
          "Riverflow V2 Standard Preview: la variante di anteprima standard di Sourceful, un unico modello da testo a immagine e da immagine a immagine che supera la famiglia Riverflow 1. Superato: l’anteprima è stata ritirata dal fornitore; usa Riverflow V2 Pro.",
        riverflowV2FastPreview:
          "Riverflow V2 Fast Preview: la variante di anteprima più veloce di Sourceful, un unico modello da testo a immagine e da immagine a immagine al prezzo più basso. Superato: l’anteprima è stata ritirata dal fornitore; usa Riverflow V2 Fast.",
        flux2Flex:
          "FLUX.2 Flex: il modello di immagini di Black Forest Labs che eccelle in testo complesso, tipografia e modifiche con più riferimenti, in un’unica architettura",
        flux2Pro:
          "Il modello FLUX.2 di Black Forest Labs per generare e modificare immagini. Accetta testo e immagini di riferimento, mantiene coerenti personaggi e prodotti tra uno scatto e l’altro, regge bene i prompt lunghi. Prezzo nella media. Fascia aperta: filtri più leggeri di Imagen 4, ma niente contenuti espliciti; per quelli ci sono Chroma o Lustify v8. Passa a FLUX.2 Max solo quando il dettaglio conta davvero.",
        gemini3ProImagePreview:
          "Gemini 3 Pro Image di Google, in anteprima. Il Nano Banana più forte: segue meglio i prompt complessi, scrive testo leggibile nelle immagini e modifica le foto che carichi. Filtri mainstream, niente strumenti, contesto da 64K. Costa diverse volte Nano Banana: tienilo per i lavori in cui la qualità dell’immagine conta.",
        gpt5ImageMini:
          "GPT-5 Image Mini di OpenAI: le capacità linguistiche di GPT-5 Mini più generazione e modifica di immagini nella stessa chat. Legge immagini, contesto da 400K. Filtri mainstream, niente strumenti. Costa più di Nano Banana e quasi quanto Nano Banana Pro: confrontali sul tuo prompt. Superato: OpenRouter lo ritira il 1° dicembre 2026. In chat usa Nano Banana 2.1, oppure GPT Image 2.6 Flare per la qualità OpenAI.",
        gpt5Image:
          "GPT-5 abbinato al generatore di immagini di OpenAI: chatti, poi crei o modifichi immagini nella stessa conversazione, con input di immagini. Comodo per affinare un’immagine a parole. Niente strumenti, e caro a messaggio. GPT-5 Image Mini è l’opzione più economica; vale la pena confrontarlo con Nano Banana Pro.",
        gpt54Image2:
          "Il ragionamento di GPT-5.4 unito alla generazione di GPT Image 2: nella stessa chat passi dall’analisi o dal codice alle immagini finite. Legge anche immagini. Niente strumenti, e costa caro. GPT-5 Image Mini costa molto meno; Nano Banana e Nano Banana Pro sono le altre scelte attuali per le immagini.",
        seedream45:
          "Il modello di ByteDance che genera e modifica immagini in un colpo solo. Forte nei ritratti, mantiene coerente il soggetto e fonde più immagini in una sola scena. Prezzo nella media, vicino a FLUX.2 Pro. Fascia aperta: filtri più leggeri del mainstream, niente contenuti espliciti. Un buon secondo parere quando FLUX.2 Pro non centra lo stile che cerchi. Superato: Seedream 5.5 lo sostituisce a metà prezzo.",
        sdxl: "Stable Diffusion XL: il modello aperto di Stability AI per generare immagini di alta qualità",
        cassetteMusic:
          "CassetteAI Music: musica da testo in tempi rapidi su Fal.ai, con brani fino a tre minuti",
        musicgenStereo:
          "MusicGen di Meta, open source, in versione stereo. Musica strumentale da un prompt testuale: genere, atmosfera, strumenti. Niente voce né testi. Costa poco. Ideale per basi di sottofondo e loop; per canzoni con voce usa ElevenLabs Music o Sonauto Song.",
        stableAudio:
          "Stable Audio: il modello di Stability AI per generare musica e audio di alta qualità",
        udioV2:
          "Udio v2: musica AI di alta qualità con voce e produzione completa",
        modelsLabMusicGen:
          "Il modello text-to-music di ModelsLab, con output MP3, WAV o FLAC. Brani guidati dal prompt per musiche di sottofondo e jingle. Costa diverse volte più di Lyria 3 o MusicGen Stereo, e il modello alla base non è documentato. Per la qualità a prezzo più basso, prova prima Lyria 3.",
        modelsLabElevenlabsMusic:
          "Il modello musicale di ElevenLabs. Brani completi con voce e testi in diverse lingue, oppure strumentali, guidati dal tuo prompt. Si applicano i filtri mainstream. Fascia di prezzo alta per la musica. Ottimo per canzoni rifinite, pronte per la radio; per brani completi con voce a meno prova Sonauto Song.",
        modelsLabSonautoSong:
          "Il generatore di canzoni di Sonauto. Canzoni complete con voce e testi in tantissimi generi, a basso prezzo per brani interi. Fascia aperta, con filtri più leggeri di ElevenLabs. La resa della produzione varia; per mix più puliti spendi di più per ElevenLabs Music o Lyria 3 Pro Preview.",
        modelsLabLyria3:
          "Lyria 3 di Google. Brani originali di circa 30 secondi da un prompt testuale, con un’ottima qualità di produzione. Costa pochissimo per quello che dà. Mainstream: valgono i filtri di Google. Troppo corto per canzoni intere; per la durata completa c’è Lyria 3 Pro Preview.",
        modelsLabCogVideoX:
          "CogVideoX: il modello text-to-video di ModelsLab per brevi clip video",
        modelsLabWanx: "Wanx: il modello text-to-video di ModelsLab",
        modelsLabWan22:
          "Wan 2.2 Ultra: il modello text-to-video di alta qualità di ModelsLab",
        modelsLabWan21:
          "Wan 2.1 Ultra: il modello text-to-video di ModelsLab, con qualità migliorata",
        modelsLabWan25T2V:
          "Wan 2.5 T2V: il modello Wan 2.5 da testo a video su ModelsLab",
        modelsLabWan25I2V:
          "Wan 2.5 I2V: il modello Wan 2.5 da immagine a video su ModelsLab",
        modelsLabWan27T2V:
          "Il modello video Wan 2.7 di Alibaba. Clip fino a 10 secondi (15 tramite ModelsLab) fino a 1080p, tanti formati, audio nativo e fotogrammi iniziale e finale opzionali per guidare l’inquadratura. Prezzo al secondo nella media. Un tuttofare flessibile; per test più economici usa Seedance 1.5 Pro, per il massimo realismo Veo 3.1. Superato: Wan 3.0 lo sostituisce, stesso prezzo a 720p con clip fino a 30 secondi.",
        modelsLabWan26T2V:
          "Wan 2.6 T2V: il modello Wan 2.6 da testo a video su ModelsLab",
        modelsLabWan26I2V:
          "Il modello image-to-video Wan 2.6 di Alibaba: gli dai un fotogramma iniziale e anima la scena, con audio nativo. Clip da 5 o 10 secondi a 720p o 1080p, orizzontali o verticali. Costa al secondo più o meno quanto Wan 2.7. Scegli Wan 2.7 T2V se vuoi anche un fotogramma finale o più formati.",
        modelsLabWan26I2VFlash:
          "La variante veloce di Wan 2.6 image-to-video. Trasforma un’immagine fissa in una clip da 5 o 10 secondi a 720p o 1080p, con attese più brevi. Stesso prezzo al secondo del Wan 2.6 I2V standard: sceglilo quando conta la rapidità. Per questa variante l’audio nativo non è indicato; il modello standard ce l’ha.",
        modelsLabSeedanceT2V:
          "Seedance T2V: il modello text-to-video di BytePlus",
        modelsLabSeedanceI2V:
          "Seedance I2V: il modello image-to-video di BytePlus",
        modelsLabOmnihuman:
          "Omnihuman: il modello di BytePlus per video con persone",
        modelsLabSeedance1ProI2V:
          "Seedance 1.0 Pro I2V: il modello image-to-video professionale di BytePlus",
        modelsLabSeedance1ProFastI2V:
          "Seedance 1.0 Pro Fast I2V: il modello image-to-video professionale e veloce di BytePlus",
        modelsLabSeedance1ProFastT2V:
          "Seedance 1.0 Pro Fast T2V: il modello text-to-video professionale e veloce di BytePlus",
        modelsLabOmnihuman15:
          "OmniHuman 1.5 di ByteDance anima una persona partendo da una sola foto, guidata da una traccia audio: volti che parlano, canto, gesti. Uno specialista per avatar e doppiaggio, non un modello text-to-video generico. Costa al secondo più della maggior parte dei modelli video di fascia media. Per scene senza una persona che parla, scegli Kling 3.0 o Wan 2.7.",
        modelsLabSeedance15Pro:
          "Seedance 1.5 Pro di ByteDance, venduto tramite il suo cloud BytePlus. Da testo a video con audio nativo, da 480p a 1080p, orizzontale o verticale. Tra i modelli video più economici qui per clip, e a 480p costa la metà che a 720p. Ottimo per provare idee e produrre in quantità; Seedance 2.0 è il passo successivo per controllo dei fotogrammi, coerenza e 4K.",
        modelsLabVeo2:
          "Veo 2: il modello video di alta qualità di Google, tramite ModelsLab",
        modelsLabVeo3:
          "Veo 3: l’ultimo modello video di Google, tramite ModelsLab",
        modelsLabVeo3Fast:
          "Veo 3 Fast: il modello video veloce di Google, tramite ModelsLab",
        modelsLabVeo3FastPreview:
          "Veo 3 Fast Preview: l’anteprima del modello video veloce di Google, tramite ModelsLab",
        modelsLabVeo31:
          "Il modello video di punta di Google. Realismo cinematografico, audio nativo con dialoghi ed effetti sonori, clip da 4 a 8 secondi fino a 4K, controllo di primo e ultimo fotogramma. Il modello video più caro del catalogo. Vale la spesa per le riprese finali; fai le bozze con Veo 3.1 Fast a una frazione del prezzo.",
        modelsLabVeo31Fast:
          "La versione veloce e più economica di Veo 3.1 di Google. Stesse clip da 4 a 8 secondi, audio nativo, fino a 4K e controllo dei fotogrammi, da circa un terzo a metà del prezzo di Veo 3.1 completo. Perde un po’ di fedeltà sulle riprese impegnative. Il giusto compromesso per quasi tutto il lavoro con Veo; Veo 3.1 Lite costa ancora meno.",
        modelsLabKlingV21I2V:
          "Kling V2.1 I2V: il modello image-to-video di Kling AI, versione 2.1",
        modelsLabKlingV25TurboI2V:
          "Kling 2.5 Turbo da immagine a video: anima un’immagine fissa in una clip breve. Economico per clip e rapido, con il movimento vivace tipico di Kling. Audio nativo non indicato. Kling 3.0 aggiunge il sonoro e inquadrature fino a 15 secondi, spendendo di più.",
        modelsLabKlingV25TurboT2V:
          "Kling 2.5 Turbo da testo. Clip da 5 o 10 secondi in 16:9, 9:16 o 1:1, tra le più economiche per clip del catalogo. Movimento convincente per il prezzo, niente audio nativo. Passa a Kling 3.0 T2V per il sonoro e clip fino a 15 secondi.",
        modelsLabKlingV2MasterT2V:
          "Kling V2 Master T2V: il modello text-to-video di Kling AI in qualità Master",
        modelsLabKlingV2MasterI2V:
          "Kling V2 Master I2V: il modello image-to-video di Kling AI in qualità Master",
        modelsLabKlingV21MasterT2V:
          "Kling 2.1 Master, la fascia premium della generazione 2.1 di Kling. Clip da 5 o 10 secondi da testo con alta fedeltà visiva. Prezzo tra i più alti del catalogo, circa il triplo di Kling 3.0 T2V, che è più recente e aggiunge l’audio nativo. Conviene soprattutto per prompt che qui funzionano già bene.",
        modelsLabKlingV21MasterI2V:
          "Kling 2.1 Master da immagine a video: anima un’immagine fissa in una clip da 5 o 10 secondi con alta fedeltà visiva. Prezzo tra i più alti del catalogo, circa il triplo del più recente Kling 3.0, che porta anche l’audio nativo. Sceglilo solo se il suo stile è proprio quello che ti serve; Kling V2.5 Turbo I2V è l’alternativa economica.",
        modelsLabKlingV16MultiI2V:
          "Kling V1.6 Multi I2V: il modello di Kling AI da più immagini a video, versione 1.6",
        modelsLabKling30T2V:
          "Kling 3.0 Pro di Kuaishou. Audio nativo, clip da 3 a 15 secondi a 720p, controllo di primo e ultimo fotogramma, 16:9, 9:16 o 1:1. Movimento vivace e credibile a un prezzo nella media. 720p è il massimo; per 1080p e oltre guarda Veo 3.1 Fast o Hailuo 3. Kling 3.0 Std costa meno se parti da un’immagine.",
        modelsLabLtx2ProT2V:
          "LTX-2 Pro di Lightricks. Da testo a video in 2K o 4K, in clip da circa 6 a 10 secondi. Un prezzo medio per quella risoluzione, che ne fa la via economica al 4K accanto a Veo 3.1. Audio nativo non indicato qui; per il sonoro in 4K usa Veo 3.1 Fast.",
        modelsLabLtx2ProI2V:
          "LTX 2 PRO I2V: il modello image-to-video professionale di LTX",
        modelsLabLtx23ProI2V:
          "LTX 2.3 Pro di Lightricks da immagine a video: anima un’immagine fissa in 2K o 4K in clip da 6 a 10 secondi. Più recente di LTX 2 Pro e un po’ più caro. La scelta giusta quando un’immagine ad alta risoluzione deve restare nitida anche in movimento. Audio nativo non indicato.",
        modelsLabHailuo23T2V:
          "Hailuo 2.3 di MiniMax, da testo o da un’immagine di partenza, noto per il movimento fisico e vivace come danza e azione. Clip da 6 o 10 secondi fino a 1080p in 16:9. Niente audio nativo. Prezzo nella media. Hailuo 3 aggiunge sonoro, 2K e controllo dei fotogrammi a circa il doppio.",
        modelsLabHailuo02T2V:
          "Hailuo 02 T2V: il modello text-to-video 02 di MiniMax",
        modelsLabHailuo23I2V:
          "Hailuo 2.3 di MiniMax da immagine a video. Anima un’immagine fissa in una clip da 6 o 10 secondi con movimento espressivo e fisico. Niente audio nativo. Hailuo 2.3 Fast I2V fa lo stesso a circa metà prezzo, con una resa meno curata.",
        modelsLabHailuo23FastI2V:
          "La versione veloce ed economica di Hailuo 2.3 image-to-video. Clip da 6 o 10 secondi da un’immagine fissa a circa metà del costo di Hailuo 2.3 I2V standard. Ottima per bozze e grandi volumi, con meno dettaglio. Niente audio nativo.",
        modelsLabHailuo02I2V:
          "Hailuo 02 I2V: il modello image-to-video 02 di MiniMax",
        modelsLabHailuo02StartEnd:
          "Hailuo 02 Start/End: il modello video di MiniMax guidato da fotogramma iniziale e finale",
        modelsLabSora2:
          "Sora 2 di OpenAI. Fisica credibile, audio e dialoghi sincronizzati, clip da 4, 8 o 12 secondi a 720p. Solo 16:9 su questa via. Prezzo medio-alto. Sora 2 Pro rende le stesse durate con più dettaglio a circa il triplo.",
        modelsLabSora2Pro:
          "La fascia premium di Sora 2 di OpenAI. Audio sincronizzato e fedeltà più alta, clip da 4, 8 o 12 secondi a 720p, solo 16:9 su questa via. Tra i modelli video più cari qui. Vale la spesa per le riprese finali rifinite; per le bozze basta Sora 2, a circa un terzo del prezzo.",
        modelsLabGen4Aleph:
          "Aleph di Runway è più un editor video che un generatore: gli dai un filmato esistente e aggiunge o toglie oggetti, cambia stile o luci, sposta l’angolo di ripresa. Tanti formati, compresi i panoramici da cinema. Costa più della maggior parte dei generatori. Per clip nuove da un prompt usa Veo 3.1 Fast o Kling 3.0.",
        modelsLabLipsync2:
          "lipsync-2 di Sync adatta il labiale di un video esistente a una nuova traccia audio. Pensato per doppiaggi, voiceover tradotti e correzioni dei dialoghi. Modifica il girato, non inventa scene. Per far parlare una persona partendo da una sola foto, usa Omnihuman 1.5.",
        modelsLabGrokT2V:
          "Grok Imagine di xAI, video da testo. Clip da 1 a 15 secondi a 480p o 720p, con un primo fotogramma opzionale. Prezzo nella media, veloce e senza troppe pretese. Fascia aperta: filtri più leggeri di Veo o Sora, ma niente contenuti espliciti. Grok Imagine Video 1.5 aggiunge il 1080p. Superato: Grok Imagine Video 1.5 Lite lo sostituisce a meno della metà del prezzo.",
        modelsLabGrokI2V:
          "Grok Imagine di xAI da immagine a video. Anima un’immagine fissa in una clip fino a 15 secondi in HD. Costa un po’ meno di Grok T2V. Va bene per animare al volo una foto; per una risoluzione più alta passa a Grok Imagine Video 1.5. Superato: Grok Imagine Video 1.5 Lite anima le immagini spendendo meno.",
        klingV30Std:
          "La fascia standard di Kling 3.0 di Kuaishou. Le stesse clip da 3 a 15 secondi con audio nativo e controllo dei fotogrammi di Kling 3.0 T2V, la fascia Pro, a 720p. Il Kling 3 più economico se parti da un’immagine; con un semplice prompt testuale spesso costa meno Kling 3.0 T2V.",
        klingVideoO1:
          "Il modello video multimodale unificato di Kling, pensato per generare clip e modificarle da riferimenti in un solo modello. Audio nativo, 5 o 10 secondi a 720p, controllo di primo e ultimo fotogramma. Prezzo nella media. Sceglilo per il lavoro basato su riferimenti; per un semplice text-to-video, Kling 3.0 T2V costa meno.",
        veo31Lite:
          "La fascia economica di Veo 3.1 di Google. Audio nativo, clip da 4 a 8 secondi a 720p o 1080p, controllo di primo e ultimo fotogramma. Il modo più economico per usare Veo, ma niente 4K. Ottimo per clip social in quantità; passa a Veo 3.1 Fast quando conta la qualità.",
        seedance2:
          "Seedance 2.0 di ByteDance. Audio nativo, clip da 4 a 15 secondi da 480p fino a 4K, primo e ultimo fotogramma e input di riferimento per mantenere coerenti i personaggi. Fascia di prezzo alta. Ottima scelta per scene narrative con personaggi ricorrenti; per le bozze fino a 720p Seedance 2.0 Fast costa meno.",
        seedance2Fast:
          "La versione più veloce ed economica di Seedance 2.0 di ByteDance. Audio nativo, clip fino a 15 secondi e controllo dei fotogrammi, ma si ferma a 720p. Costa circa il 60 percento del modello completo. Adatta a bozze e clip social; usa Seedance 2.0 completo quando ti servono 1080p o 4K.",
        happyhorse11:
          "La seconda release del modello video HappyHorse di Alibaba. Da testo a video, da immagine a video e immagini di riferimento, da 3 a 15 secondi a 720p o 1080p. Niente audio nativo su questa via. Stesso prezzo di HappyHorse 1.0 a 720p e meno caro a 1080p, con movimento e coerenza migliori secondo Alibaba: tra i due è la scelta predefinita. Costo nella media.",
        happyhorse10:
          "La prima release del modello video HappyHorse di Alibaba. Da testo a video, da immagine a video e immagini di riferimento, da 3 a 15 secondi a 720p o 1080p. Niente audio nativo su questa via. Stesso prezzo di HappyHorse 1.1 a 720p ma più caro a 1080p, quindi di solito conviene la versione nuova. Utile per i prompt già calibrati sulla 1.0.",
        modelsLabGen4T2ITurbo:
          "La variante più veloce ed economica del modello di immagini Gen-4 di Runway. Testo in ingresso, immagine in uscita, a meno di un terzo del prezzo di Gen4 Image. Ottima per bozze rapide e per affinare il look cinematografico di Runway. Niente modifiche da immagine di riferimento; per quelle usa FLUX.2 Pro o Seedream 4.5.",
        modelsLabGen4Image:
          "Il modello di immagini Gen-4 di Runway, noto per il suo look da fotogramma cinematografico. Testo in ingresso, immagine in uscita. Tra le opzioni più care del catalogo, quindi ha senso quando vuoi proprio l’estetica Runway. Per provare spendendo poco parti da Gen4 T2I Turbo; per modifiche da un’immagine di riferimento scegli FLUX.2 Pro.",
        modelsLabWan27T2I:
          "Il modello di immagini Wan 2.7 di Alibaba, della stessa famiglia dei modelli video Wan. Testo in ingresso, immagine in uscita, a un prezzo medio-basso. Una scelta solida e versatile per illustrazioni e scene. Niente input di immagini di riferimento; per le modifiche usa Qwen Image 3 o Seedream 4.5.",
        modelsLabGrokT2I:
          "Il generatore di immagini Grok Imagine di xAI. Testo in ingresso, immagine in uscita, costa poco. Fascia aperta: filtri più leggeri di Imagen 4, ma niente contenuti espliciti. Va bene per immagini rapide e d’impatto; per modifiche da immagine di riferimento e la generazione più recente, Grok Imagine Image 2.0 costa poco di più.",
        modelsLabZImageBase:
          "La base completa, non distillata, di Z-Image, il modello di immagini a pesi aperti del laboratorio Tongyi di Alibaba. Tra le immagini più economiche del catalogo. Più varietà di Z Image Turbo, ma più lento per immagine. Ideale per volumi a basso costo e per sperimentare; per una resa finale curata passa a FLUX.2 Pro.",
        modelsLabZImageTurbo:
          "La versione distillata e ottimizzata per la velocità di Z-Image, il modello a pesi aperti del laboratorio Tongyi di Alibaba. Immagini in pochi passaggi, tra le più economiche del catalogo. Buon fotorealismo e testo leggibile per quello che costa. Meno varietà di Z Image Base, e con i prompt difficili resta indietro rispetto a FLUX.2 Pro.",
        modelsLabFlux2MaxT2I:
          "Flux 2 Max T2I: Flux 2 Max di Black Forest Labs da testo a immagine, tramite ModelsLab",
        modelsLabFluxPro11Ultra:
          "La modalità ad alta risoluzione di Flux Pro 1.1, pensata per immagini da circa 4 megapixel. Accetta solo testo. Tra i modelli di immagini più cari qui. Sceglilo per immagini grandi, pronte per la stampa; per modifiche o lavori con più riferimenti FLUX.2 Pro costa meno ed è più flessibile.",
        modelsLabFluxPro11:
          "Flux Pro 1.1: Flux Pro 1.1 di Black Forest Labs da testo a immagine, tramite ModelsLab",
        modelsLabFlux2ProT2I:
          "Flux 2 Pro T2I: Flux 2 Pro di Black Forest Labs da testo a immagine, tramite ModelsLab",
        modelsLabFlux2DevT2I:
          "Flux 2 Dev T2I: Flux 2 Dev di Black Forest Labs da testo a immagine, tramite ModelsLab",
        modelsLabFluxT2I:
          "Flux T2I: Flux di Black Forest Labs da testo a immagine, tramite ModelsLab",
        modelsLabSeedream45T2I:
          "Seedream 4.5 T2I: genera immagini da testo con Seedream 4.5 di ByteDance, tramite ModelsLab.",
        modelsLabSeedream40T2I:
          "Seedream 4.0 T2I: genera immagini da testo con Seedream 4.0 di ByteDance, tramite ModelsLab.",
        modelsLabSeedreamT2I:
          "Seedream T2I: genera immagini da testo con Seedream di ByteDance, tramite ModelsLab.",
        modelsLabImagen4Ultra:
          "La fascia più alta di Imagen 4 di Google. Il modello della famiglia che segue il prompt con più precisione, con testo pulito e leggibile nelle immagini. Mainstream: i filtri di Google valgono per intero. Costa circa il triplo di Imagen 4 Fast, quindi tienilo per i render finali. Per meno restrizioni usa FLUX.2 Pro; per contenuti espliciti, Chroma.",
        modelsLabImagen4:
          "Imagen 4 standard di Google. Dettaglio fotorealistico, buona tipografia e prompt seguiti con affidabilità, a un prezzo nella media. Mainstream: valgono i filtri di Google, quindi aspettati rifiuti sui prompt più audaci. Imagen 4 Fast costa circa la metà per le bozze; Imagen 4 Ultra pensa alle rifiniture finali.",
        modelsLabImagen4Fast:
          "La versione veloce di Imagen 4 di Google. L’Imagen più economico, risultati rapidi, ideale per bozze e lotti numerosi. Rinuncia a un po’ di dettaglio e di precisione sul prompt rispetto a Imagen 4 e Ultra. Valgono i filtri mainstream. Per volumi ancora più economici con filtri più leggeri, prova Z Image Turbo.",
        modelsLabImagen3:
          "Imagen 3: genera immagini da testo con Imagen 3 di Google, tramite ModelsLab.",
        modelsLabNanoBananaPro:
          "Nano Banana Pro: generazione di immagini di alta qualità tramite ModelsLab",
        modelsLabNanoBanana:
          "Nano Banana: generazione di immagini tramite ModelsLab",
        modelsLabQwenT2I:
          "Il modello text-to-image Qwen di Alibaba. La linea Qwen si distingue per il testo nelle immagini, caratteri cinesi compresi: perfetta per poster, insegne e mockup. Tra i prezzi più bassi del catalogo. Accetta solo testo; per modificare immagini scegli Qwen Image 3.",
        modelsLabRealtimeT2I:
          "L’endpoint in tempo reale di ModelsLab, che punta sulla velocità più che sulla rifinitura. Immagini rapide nella fascia di prezzo più bassa del catalogo. Usalo per idee al volo, miniature e per testare i prompt prima di spendere su FLUX.2 Pro o Imagen 4. Non è la scelta per la resa finale o le scene complesse.",
        claudeSonnet5:
          "Il primo Sonnet 5 di Anthropic: equilibrato tra codice, agenti e analisi su 1M di contesto, con input di immagini. Filtri mainstream, prudente sui temi controversi, debole nel gioco di ruolo. Claude Sonnet 5.5 costa uguale ed è più recente: nessun motivo per restare.",
        claudeOpus5:
          "Il primo Opus 5 di Anthropic, pensato per i compiti agentici e analitici più difficili, con contesto da 1M e input di immagini. Prezzo premium, filtri mainstream, prudente sui temi controversi. Claude Opus 5.5 è più recente e costa meno.",
        claudeOpus5Fast:
          "Claude Opus 5 Fast: variante di Claude Opus 5 ad alta velocità, ottimizzata per le applicazioni in cui conta la latenza. Contesto da 1M token.",
        claudeFable5:
          "Il primo Fable di Anthropic, un modello di ragionamento di frontiera per sintesi profonde, scrittura creativa di spessore e pianificazione a lungo termine, con contesto da 1M e input di immagini. Tra i modelli più cari qui, con filtri mainstream. Claude Fable 5.2 è più recente e costa meno; per il codice scegli Claude Opus 5.5.",
        grok45:
          "Il modello di ragionamento Grok 4.5 di xAI: forte nell’analisi e nel codice, legge immagini, contesto da 500K, con la policy aperta sui contenuti di Grok. Grok 4.7 è più recente allo stesso prezzo: passa a quello, a meno che non ti serva proprio questa versione.",
        grok46:
          "Grok 4.6 ha affinato ragionamento e codice rispetto al 4.5, con input di immagini, contesto da 500K e i filtri più leggeri di xAI. Ancora un modello valido con filtri aperti. Grok 4.7 costa uguale e lo sostituisce.",
        gpt56Luna:
          "La fascia veloce ed economica della linea GPT-5.6 di OpenAI, per la chat quotidiana e i compiti brevi, con contesto da 1M e input di immagini. Non è fatta per l’analisi approfondita. GPT-6 Luna è più recente e costa circa la metà.",
        gpt56LunaPro:
          "Luna con più capacità nel codice e nel seguire le istruzioni, allo stesso prezzo basso della Luna base. Utile per aiuto sul codice a basso costo e compiti strutturati su 1M di contesto. GPT-6 Luna è più recente e costa circa la metà.",
        gpt56Terra:
          "La fascia media della linea GPT-5.6 di OpenAI: codice, analisi e chat solidi su 1M di contesto, con input di immagini. Debole nel gioco di ruolo. GPT-6.1 Terra è più recente e costa circa la metà.",
        gpt56TerraPro:
          "Terra con un ragionamento più profondo per i lavori di analisi, allo stesso prezzo della Terra base, su 1M di contesto. Debole nel gioco di ruolo. GPT-6.1 Terra è più recente e costa circa la metà; per più profondità passa a GPT-6.1 Sol.",
        gpt56Sol:
          "La fascia più alta della linea GPT-5.6 di OpenAI: ragionamento complesso, codice, scrittura e analisi su 1M di contesto, con input di immagini. Prezzo premium, filtri mainstream. GPT-6.1 Sol è più recente e costa circa la metà.",
        gpt56SolPro:
          "Sol con più sforzo di ragionamento per i problemi più difficili, allo stesso prezzo del Sol base, su 1M di contesto. Debole nel gioco di ruolo, filtri mainstream. GPT-6.1 Sol è più recente e costa la metà; GPT-6 Astra se ti serve la massima profondità.",
        gemini36Flash:
          "Gemini 3.6 Flash di Google: veloce e bravo nel codice, con contesto da 1M e input di testo, immagini, video e audio. Ancora un buon rapporto qualità-prezzo per il lavoro quotidiano. Gemini 3.8 Flash è più recente e costa solo poco di più.",
        gemini35FlashLite:
          "Il Gemini più leggero di Google. Accetta testo, immagini, video e audio, usa strumenti, contesto da 1M. Va bene per lavori semplici in grandi volumi come riassunti, tagging e risposte rapide. Filtri mainstream, e non è un modello di ragionamento. Più caro di quanto ti aspetti da un modello lite: GPT-6 Luna e Claude Haiku 5.5 costano meno.",
        gemini37Flash:
          "Gemini 3.7 Flash ha portato più ragionamento e capacità di analisi nella linea Flash, con contesto da 1M e input di testo, immagini, video e audio. Un buon modello per tutti i giorni a un prezzo onesto. Gemini 3.8 Flash lo sostituisce per poco di più.",
        kimiK3:
          "Kimi K3 di Moonshot AI, un modello di livello frontiera. Forte nel codice, nell’analisi, nella scrittura creativa e nelle lunghe sessioni da agente, legge immagini e video, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. Kimi K3.1 Pro è la versione più recente e più forte, a quasi il doppio del prezzo.",
        glm52:
          "GLM-5.2 di Z.AI: ragionamento solido con inferenza veloce e contesto da 1M. Adatto al codice e all’analisi su input lunghi, solo testo, livello di contenuti aperto. GLM-5.3 è più recente e costa circa un terzo.",
        minimaxM3:
          "L’ex ammiraglia di MiniMax. Brava in codice, ragionamento e analisi, legge immagini e video, usa strumenti, contesto da 1M, filtri più leggeri dei grandi laboratori mainstream. MiniMax M3.1 Flash la sostituisce: nettamente più forte con agenti e codice, a metà prezzo o meno.",
        qwen37Flash:
          "Il Flash ultraeconomico di Alibaba, tra le opzioni meno care del catalogo: contesto da 1M, input di testo, immagini e video, usa strumenti. Ottimo per lavori in blocco e chat veloci, debole nel ragionamento complesso. Qwen 3.8 Flash è più recente e più intelligente ma costa diverse volte tanto.",
        qwen38Max:
          "Il Qwen di punta di Alibaba. Ragionamento, codice e analisi di livello frontiera, legge immagini e video, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. Caro per un modello aperto: DeepSeek V4 Pro arriva allo stesso livello per ben meno della metà, se ti basta l’input solo testo.",
        mimoV25:
          "L’efficiente MiMo V2.5 di Xiaomi: veloce e bravo nel codice, con contesto da 1M e input di testo, immagini, video e audio. Livello di contenuti aperto. MiMo V2.6 Flash è più recente e costa meno di un terzo.",
        mimoV25Pro:
          "MiMo V2.5 Pro di Xiaomi, un modello per ragionamento profondo e codice con contesto da 1M a basso prezzo. Solo testo, livello di contenuti aperto. Costa ancora meno del successore MiMo V2.6 Pro, che è la scelta più recente.",
        metaMuseSpark12:
          "Muse Spark 1.2 di Meta, un modello di ragionamento multimodale che legge testo, immagini e video su 1M di contesto. Bravo nell’analisi che incrocia formati diversi, livello di contenuti aperto. Non indicato per il codice. Meta Muse Spark 1.3 costa uguale ed è più recente.",
        mistralMedium35:
          "Medium 3.5, il modello di fascia media del laboratorio francese Mistral AI: codice, analisi e input di immagini con contesto da 262K. Filtri mainstream. Mistral Large 4 è più recente e costa meno della metà.",
        claudeOpus55:
          "Il Claude di punta di Anthropic per il lavoro pesante di ogni giorno. La scelta per il codice più difficile, i lunghi compiti da agente e l’analisi accurata, e in più scrive molto bene. Legge immagini, usa strumenti, contesto da 1M. Prezzo premium e filtri mainstream: rifiuta le richieste più audaci ed è un pessimo compagno di gioco di ruolo. Claude Sonnet 5.5 copre quasi tutto il lavoro quotidiano a metà prezzo.",
        claudeSonnet55:
          "Il Claude da lavoro di Anthropic. Codice, lavoro da agente, analisi e scrittura solidi a metà prezzo rispetto a Opus 5.5. Legge immagini, usa strumenti, contesto da 1M. Filtri mainstream, quindi non fa per il gioco di ruolo o i temi controversi. Costa quanto GPT-6.1 Sol e Gemini 4 Argon, i suoi rivali diretti.",
        claudeHaiku55:
          "Il Claude più veloce ed economico di Anthropic. Chat rapide, codice leggero, visione e strumenti, contesto da 1M, pochi centesimi a messaggio. Filtri mainstream, debole nel gioco di ruolo e sui temi audaci. Stesso prezzo di GPT-6 Luna. Passa a Claude Sonnet 5.5 quando il compito richiede vera profondità.",
        claudeFable51:
          "Fable 5.1 di Anthropic, un modello di ragionamento di frontiera per sintesi profonde, pianificazione a lungo termine e scrittura curata su 1M di contesto. Prezzo premium, filtri mainstream, prudente sui temi controversi e debole nel gioco di ruolo. Claude Fable 5.2 lo sostituisce e costa meno; per il codice è più adatto Claude Opus 5.5.",
        claudeFable52:
          "Il modello di ragionamento di frontiera di Anthropic, e il Claude più caro. Pensato per sintesi profonde, ricerca e pianificazione a lungo termine, con un’ottima scrittura. Legge immagini, usa strumenti, contesto da 1M. Costa circa il doppio di Opus 5.5, con filtri mainstream. Per il codice, Claude Opus 5.5 conviene di più.",
        gpt6Astra:
          "Il precedente modello di punta Astra accetta testo e immagini e usa strumenti. Il suo successore è GPT-6.2 Astra.",
        gpt6AstraPro:
          "GPT-6 Astra Pro: GPT-6 Astra con ragionamento esteso. Più lento, più accurato. Contesto da 1,05M token.",
        gpt61Sol:
          "La precedente versione di Sol accetta testo e immagini e usa strumenti. Il suo successore è GPT-6.2 Sol.",
        gpt61SolPro:
          "GPT-6.1 Sol Pro: GPT-6.1 Sol con ragionamento esteso per analisi e codice complessi. Contesto da 1,05M token.",
        gpt61Terra:
          "La fascia media di OpenAI, bilanciata. Buona nel codice, nell’analisi e nella chat di tutti i giorni, legge immagini, usa strumenti, contesto da 1M. Costa la metà di GPT-6.1 Sol. Filtri mainstream, debole nel gioco di ruolo. Se ti vanno bene filtri più leggeri, DeepSeek V4 Pro arriva a un livello superiore spendendo meno.",
        gpt61TerraPro:
          "GPT-6.1 Terra Pro: GPT-6.1 Terra con ragionamento più profondo per i lavori di analisi. Contesto da 1,05M token.",
        gpt6Luna:
          "Il GPT-6 leggero di OpenAI. Risposte rapide per pochi centesimi, legge immagini, usa strumenti, contesto da 1M. Adatto a domande veloci e compiti semplici, non al ragionamento profondo o al gioco di ruolo. Stesso prezzo di Claude Haiku 5.5. DeepSeek V4.1 Flash costa ancora meno, con filtri più leggeri.",
        gpt6LunaPro:
          "GPT-6 Luna Pro: GPT-6 Luna con ragionamento extra. Codice migliore e istruzioni seguite meglio, stesso prezzo basso. Contesto da 1,05M token.",
        gemini4Argon:
          "Il Gemini di punta di Google. Accetta testo, immagini, video e audio, poi ragiona, programma e analizza ai massimi livelli. Usa strumenti, contesto da 1M. Un’ottima scelta quando l’input è una registrazione, un video o una pila di screenshot. Filtri mainstream. Costa quanto Claude Sonnet 5.5 e GPT-6.1 Sol. Gemini 4 Carbon va più a fondo sui compiti più difficili; Gemini 4 Hydrogen è più veloce e costa un quarto in meno.",
        gemini38Flash:
          "L’attuale Flash di Google. È veloce e adatto a codice e analisi. Riceve testo, immagini, video e audio, usa strumenti e ha 1M di contesto. Applica filtri convenzionali. Costa meno della metà di Gemini 4 Argon, ma più dei modelli aperti veloci come Qwen 3.8 Flash. Gemini 4 Hydrogen è molto più intelligente e veloce e costa quasi il doppio.",
        grok47:
          "Il Grok più recente di xAI. Ragionamento preciso e buon codice. Legge immagini, usa strumenti e ha 500K di contesto, circa la metà degli altri modelli di punta. Applica filtri più leggeri dei grandi laboratori e risponde a più domande. Costa quanto Qwen 3.8 Max. xAI ha ritirato la variante Fast economica. Per chat rapide con filtri leggeri, prova MiniMax M3.1 Flash o Meta Muse Ember.",
        kimiK31Pro:
          "Il Kimi più forte di Moonshot AI. Ragionamento, codice, scrittura creativa e lunghe sessioni da agente ai massimi livelli, legge immagini e video, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. Costa quanto Claude Sonnet 5.5. Kimi K3 ci va vicino a poco più della metà del prezzo.",
        gpt62Sol: "Sol legge testi e immagini, scrive codice e usa strumenti.",
        gpt62Astra:
          "Astra usa testi, immagini e strumenti per affrontare problemi complessi di ingegneria e analisi.",
        superGemma426b:
          "La versione di Gemma 4 affinata da Jiunsong legge testo e una singola immagine e può usare strumenti.",
        deepseekV41FlashCsf:
          "La variante abliterata di DeepSeek V4.1 Flash di jcartu ragiona su testi e usa strumenti.",
        maiImage27:
          "Il modello di Microsoft genera qui immagini in 1K a partire dal testo.",
        maiImage27Flash:
          "La variante più veloce di MAI Image 2.7 crea immagini in 1K a partire dal testo.",
        qwen4Max:
          "La nuova ammiraglia di Alibaba e il primo Qwen 4. Ragionamento, codice e analisi di livello frontiera, legge immagini e video, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. Ragiona prima di ogni risposta, quindi serve un attimo per rispondere. Costa un quarto in meno di Qwen 3.8 Max, che sostituisce.",
        kimiK31ProUncensored:
          "Il Kimi più potente di Moonshot AI, con i rifiuti rimossi tramite abliterazione. Di punta tra i modelli senza censura per ragionamento, codice e testi lunghi. Usa strumenti e ha 1M di contesto. Conserva la prospettiva politica del Kimi originale. Per posizioni politiche controcorrente scegli UncensoredLM. Solo testo. Costa diverse volte GLM 5.3 Uncensored, l’alternativa potente a prezzo più basso.",
        hy4: "Hy4, il modello di punta di Tencent. Ragiona di default, programma, legge immagini, usa strumenti, contesto da 1M. Filtri mainstream a un prezzo basso per la sua fascia. È un nome nuovo: provalo con i tuoi prompt. Hy4 Flash è il fratello economico e veloce.",
        hy4Flash:
          "L'Hy4 piccolo di Tencent. Legge testo e immagini, programma, usa strumenti, contesto da 1M. Uno dei modelli più economici del catalogo, pensato per i grandi volumi. Velocità al posto della profondità: i problemi difficili li prende Hy4.",
        step5:
          "Step 5, il modello di punta di StepFun: un mixture-of-experts da 600B con 27B attivi, pensato per lunghe sessioni da agente. Ragiona, programma, legge immagini e video, usa strumenti, contesto da 1M. Filtri tradizionali. È un nome nuovo, quindi provalo con i tuoi prompt.",
        hemmingway15:
          "Il modello di scrittura di Hemmingway AI, addestrato a scrivere come una persona e non come un chatbot. Email, articoli, dialoghi e narrativa. Ragiona prima di rispondere e usa strumenti. Solo testo, contesto da 262K. Filtri tradizionali: per narrativa senza rifiuti, scegli un modello senza censura.",
        qwen3827bUncensored:
          "Qwen 3.8 27B con i rifiuti rimossi tramite addestramento. Taglia media e veloce: chat, scrittura creativa e codice, legge immagini, usa strumenti, contesto da 1M. Niente rifiuti, visione del mondo intatta. Per posizioni politiche controcorrente, scegli UncensoredLM.",
        glm54:
          "GLM-5.4 di Z.AI, il primo modello di punta della casa che vede: legge immagini e video insieme al testo. Pensato per lunghe sessioni di codice e da agente, ragiona, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. In uscita costa circa tre volte GLM-5.3: per lavoro solo testuale a prezzo minimo, GLM-5.3 resta la scelta migliore.",
        minimaxM4:
          "M4, il modello di punta a pesi aperti di MiniMax: un mixture-of-experts da 2,74T con 66B attivi. Ragiona prima di ogni risposta, affronta codice difficile e lunghi compiti da agente, legge immagini e video, usa strumenti, contesto da 1M. Filtri più leggeri dei laboratori americani. Per chat veloci ed economiche, MiniMax M3.1 Flash costa un quinto o meno.",
        amazonErgo1:
          "Ergo 1.0, il modello a pesi aperti di Amazon: un mixture-of-experts da 1,1T con 55B attivi, pensato per il codice e le lunghe sessioni da agente. Ragiona sempre, usa strumenti, contesto da 1M. Solo testo. Filtri tradizionali. È un nome nuovo, quindi provalo con i tuoi prompt.",
        qwen435b:
          "Il Qwen 4 piccolo di Alibaba: 35B in totale, 3B attivi, con la stessa architettura di Qwen 4 Max. Legge testo, immagini e video, programma, usa strumenti, contesto da 1M. Uno dei modelli più economici del catalogo, con filtri più leggeri. Punta sulla velocità più che sulla profondità: i problemi difficili li prende Qwen 4 Max.",
        qwen435bUncensored:
          "Il piccolo Qwen 4 senza rifiuti (abliterato): il modello da 35B di Alibaba, ritoccato quanto basta perché non si tiri indietro. Veloce ed economico per chat, scrittura creativa e codice, usa strumenti. Solo testo, contesto da 262K. Conserva la prospettiva politica del modello originale. Per posizioni politiche controcorrente scegli UncensoredLM.",
        deepseekV41Flash:
          "Il modello veloce di DeepSeek ora legge le immagini. Offre buoni risultati in codice e analisi ed è il più economico del catalogo. Usa strumenti, ha 1M di contesto e filtri più leggeri. Per problemi che richiedono più ragionamento, scegli DeepSeek V4 Pro. Per risposte senza rifiuti, scegli DeepSeek V4.1 Flash Uncensored.",
        qwen38Flash:
          "Il Qwen veloce di Alibaba. Testo, immagini e video in ingresso, risposte rapide in uscita, codice discreto, usa strumenti, contesto da 1M. Prezzo economico, filtri più leggeri. Un modello per tutti i giorni, non un pensatore profondo. I problemi difficili li prende Qwen 4 Max.",
        glm53:
          "Il modello base GLM-5.3 di Z.AI. Ragionamento e codice solidi per pochi centesimi, usa strumenti, contesto da 1M. Solo testo, filtri più leggeri. Tra i modelli intelligenti più economici del catalogo. Vuoi zero rifiuti? GLM 5.3 Uncensored è la variante senza censura.",
        glm53Flash:
          "Il GLM veloce di Z.AI. Legge testo, immagini e video, programma, usa strumenti, contesto da 1M. Pensato per grandi volumi a prezzo economico, con filtri più leggeri. Ragiona meno di GLM-5.3, che costa uguale: scegli Flash per l’input multimediale e la velocità.",
        mimoV26Pro:
          "Il MiMo di punta di Xiaomi. Ragionamento, codice e analisi ai massimi livelli, con input di testo, immagini, video e audio. Usa strumenti, contesto da 1M, filtri più leggeri. Il modello più economico della fascia di intelligenza più alta qui, una frazione di Gemini 4 Argon con input simili. È un nome nuovo, quindi provalo con i tuoi prompt.",
        mimoV26Flash:
          "Il MiMo veloce di Xiaomi. Accetta testo, immagini, video e audio, programma bene per quello che costa, usa strumenti, contesto da 1M. Costa pochissimo, filtri più leggeri. Punta sulla velocità più che sulla profondità. MiMo V2.6 Pro è il passo successivo, e MiMo V2.6 Flash Abliterated elimina i rifiuti.",
        metaMuseSpark13:
          "Il Muse di fascia media di Meta. Ragiona e analizza testo, immagini e video, usa strumenti, contesto da 1M, filtri più leggeri. Non è fatto per il codice. A questo prezzo Kimi K3 arriva a una fascia superiore, e Meta Muse Wonder è l’ammiraglia di Meta.",
        metaMuseWonder:
          "Il Muse di punta di Meta. Ragionamento, codice, analisi e lavoro creativo ai massimi livelli, con input di testo, immagini, video e audio. Usa strumenti, contesto da 1M, filtri più leggeri dei grandi laboratori mainstream. Premium, costa quanto Claude Opus 5.5. Kimi K3.1 Pro e Gemini 4 Argon stanno nella stessa fascia a metà prezzo.",
        mistralLarge4:
          "L’ammiraglia di Mistral AI, da un laboratorio europeo. Brava nel codice e nell’analisi, legge immagini, usa strumenti, contesto da 1M, a un prezzo moderato. Filtri mainstream. Non è al vertice: DeepSeek V4 Pro costa poco di più e ragiona più a fondo.",
        gemini4Hydrogen:
          "Il Gemini 4 veloce di Google. Pensato per cicli da agente, codice e analisi rapide, nei benchmark arriva ai vertici pur girando circa 2,5 volte più veloce di Gemini 3.8 Flash. Accetta testo, immagini, video e audio, usa strumenti, contesto da 1M. Filtri mainstream. Le lunghe catene di ragionamento lasciale a Gemini 4 Carbon o Argon. Costa un quarto in meno di Argon e quasi il doppio di Gemini 3.8 Flash.",
        gemini4NeonNative:
          "Gemini 4 Neon usa la CLI Antigravity locale. Legge e modifica i file nella cartella di lavoro della conversazione e gestisce fino a 512.000 token di contesto.",
        gemini4Carbon:
          "Il Gemini più forte di Google e oggi uno dei migliori modelli in assoluto. Fatto per il codice più difficile, le lunghe sessioni da agente e il ragionamento complesso, con input di testo, immagini, video e audio. Usa strumenti, contesto da 1M. Filtri mainstream. Consuma più token di Argon per ogni compito, quindi in pratica costa di più. Il prezzo di lancio è pari ad Argon, Claude Sonnet 5.5 e GPT-6.1 Sol fino al 30 novembre, poi raddoppia al livello di Claude Opus 5.5.",
        minimaxM31Flash:
          "Il modello veloce di MiniMax, molto più capace di M3 per agenti, codice e sicurezza. Legge immagini e video, usa strumenti e ha 1M di contesto. Filtri più leggeri di quelli dei grandi laboratori. Ragiona sempre prima di rispondere e tende a dilungarsi, quindi le risposte arrivano più lentamente rispetto ad altri modelli Flash. Costa la metà di M3 o meno, nella fascia di DeepSeek V4.1 Flash e Qwen 3.8 Flash.",
        metaMuseEmber:
          "Il Muse più piccolo di Meta, pensato per le attività ripetitive degli agenti: usare strumenti, instradare richieste, estrarre dati e rispondere in fretta. Riceve testo, immagini, video e audio. Ha 1M di contesto e filtri più leggeri di quelli dei grandi laboratori. Usa bene gli strumenti per le sue dimensioni, ma fatica con codice complesso e ragionamento profondo. Costa come GPT-6 Luna e Claude Haiku 5.5. Oltre 200K token nel prompt il prezzo triplica.",
        veniceDeepseekV41FlashUncensored:
          "DeepSeek V4.1 Flash con i rifiuti rimossi, su Venice. Buono per codice, analisi, narrativa e giochi di ruolo. Legge immagini, usa strumenti e ha 1M di contesto. Conserva l’addestramento e la visione di DeepSeek, che influenzano le risposte politiche e possono smorzare le scene più cupe. Per una prospettiva diversa c’è UncensoredLM. Costa circa quattro volte DeepSeek V4.1 Flash. GLM 5.3 Flash Uncensored è l’alternativa senza censura più economica.",
        drummerArtemis31b:
          "Il finetune di Gemma 4 31B firmato TheDrummer per gioco di ruolo e narrativa. Resta nel personaggio, scrive scene grimdark e per adulti esplicite senza rifiutarsi, e mantiene la prosa viva invece di ripulirla. Legge immagini, usa strumenti, contesto da 262K. Debole nel codice e nell’analisi complessa: un narratore, non un ragionatore. È un finetune della community su un solo host NanoGPT, quindi può sparire per brevi periodi. Costa circa un quinto di Venice Role Play Uncensored. Quando la storia richiede vera logica, DeepSeek V4.1 Flash Uncensored è la scelta più intelligente.",
        hermes4405b:
          "Hermes 4 di Nous Research, costruito su Llama 3.1 405B di Meta. Pesi aperti con un allineamento leggero: segue il tuo prompt di sistema, resta nel personaggio e rifiuta molto meno dei grandi laboratori. Non è abliterato, quindi alcune richieste può ancora rifiutarle. Il ragionamento ibrido procede passo per passo quando il compito lo richiede. Contesto 131K, solo testo, niente chiamate agli strumenti su questa route. Pensato per narrativa lunga, roleplay e conversazioni schiette; nel codice resta dietro ai modelli di punta. Per zero rifiuti scegli GLM 5.3 Uncensored o DeepSeek V4.1 Flash Uncensored.",
        grokImagineImage2:
          "Il modello di immagini Grok Imagine di seconda generazione di xAI. Accetta testo o un’immagine di riferimento, quindi modifica oltre a creare da zero. Prezzo nella media. Fascia aperta: filtri più leggeri del mainstream, niente contenuti espliciti. Il passo avanti rispetto a Grok Imagine T2I quando ti servono modifiche o un prompt seguito più fedelmente.",
        recraftV41:
          "Recraft V4.1. Pensato per il design: loghi, poster, packaging, pubblicità e tutto ciò che contiene testo. Tipografia pulita, composizione solida, accetta un'immagine di riferimento. Genera a circa 1K, con un prezzo per immagine nella media. Filtri tradizionali. Pro per il 2K da stampa, Flash per bozze economiche.",
        recraftV41Pro:
          "Il Recraft V4.1 premium. Stesso gusto per il design e tipografia nitida, a circa 2K con dettagli più fini. Per stampa, foto di prodotto e materiali di brand pronti all'uso. Costa circa sei volte V4.1, quindi fai prima le bozze con V4.1 o Flash. Filtri tradizionali.",
        recraftV41Flash:
          "La versione veloce di Recraft. Circa 1,5 secondi per immagine a un quinto del prezzo di V4.1, solo prompt di testo. Ottima per moodboard, miniature e per provare tante idee in serie. Meno dettaglio di Recraft V4.1. Filtri tradizionali.",
        qwenImage3:
          "La variante rapida ed economica di Alibaba Qwen Image 3. Genera immagini da testo e le modifica partendo da un’immagine di riferimento. Utile per ritocchi veloci, grafiche ricche di testo e più tentativi. Qwen Image 3 Pro offre più dettaglio a un costo leggermente superiore. Per modifiche senza censura usa Qwen Edit Uncensored.",
        qwenImage3Pro:
          "La variante di Alibaba Qwen Image 3 che punta alla qualità. Parte da testo o da un’immagine di riferimento. Più dettaglio e finitura del modello base, a un costo leggermente superiore. Ottima per i ritocchi e il testo nelle immagini. Fascia aperta con limite sui contenuti espliciti. Per questi usa Qwen Edit Uncensored.",
        hailuo3:
          "Hailuo 3 di MiniMax. Audio nativo, output in 2K, clip fino a 15 secondi, controllo di primo e ultimo fotogramma. Sulla carta un netto passo avanti rispetto a Hailuo 2.3, a circa il doppio del prezzo. Fascia di prezzo alta; per un 1080p più economico senza audio usa Hailuo 2.3 T2V.",
        seedance25:
          "Seedance 2.5 di ByteDance. Il punto forte è la durata: clip fino a 30 secondi con audio nativo e controllo dei fotogrammi, a 480p o 720p. Il Seedance più caro per clip. Sceglilo per lunghe riprese continue; per clip brevi più nitide Seedance 2.0 arriva al 4K.",
        flux3Video:
          "Flux 3 Video: il modello video di punta di Black Forest Labs, con qualità eccezionale e grande fedeltà al prompt.",
        grokImagineVideo15:
          "Grok Imagine Video 1.5 di xAI. Clip fino a 15 secondi a 480p, 720p o 1080p, con un primo fotogramma facoltativo. Risoluzione più alta di Grok T2V, a circa il doppio del prezzo. Fascia aperta: filtri più leggeri di Veo o Sora, con limite sui contenuti espliciti.",
        lyria3ProPreview:
          "La fascia premium di Lyria 3 di Google, ancora in anteprima. Pensata per canzoni complete con un’ottima qualità di produzione. Mainstream: valgono i filtri di Google. Costa circa una volta e mezza Lyria 3. Essendo in anteprima, comportamento e disponibilità possono ancora cambiare.",
        lyria3ClipPreview:
          "Lyria 3 Clip di Google, in anteprima. Genera clip musicali rapide ed economiche per sigle, stacchi e post sui social. Si applicano i filtri convenzionali. Per brani più lunghi usa Lyria 3 o Lyria 3 Pro Preview.",
        geminiNanoBanana21:
          "Nano Banana 2.1 di Google. Crea e modifica immagini direttamente in chat, testo e immagini nella stessa risposta. Ogni immagine costa la metà rispetto al Nano Banana originale, che sostituisce. Forte nelle modifiche precise e nel testo leggibile dentro l'immagine. Filtri tradizionali, niente chiamate a strumenti. Sulle scene complesse Nano Banana Pro resta davanti, a circa quattro volte il prezzo.",
        seedream55:
          "Seedream 5.5 di ByteDance. Genera da testo o modifica partendo da un massimo di dieci immagini di riferimento. Forte su ritratti, personaggi coerenti e scene con più immagini. Costa la metà di Seedream 4.5, che sostituisce. Fascia aperta: filtri più leggeri dei modelli tradizionali, niente contenuti espliciti.",
        flux3Image:
          "FLUX.3 di Black Forest Labs. Dettagli più nitidi, testo più pulito e maggiore aderenza al prompt rispetto a FLUX.2, da testo o immagini di riferimento. Costa meno di FLUX.2 Max, che sostituisce. Fascia aperta, niente contenuti espliciti. Per l'uso quotidiano FLUX.2 Pro resta più economico; per i grandi volumi c'è FLUX.3 Klein.",
        flux3Klein:
          "Il FLUX.3 piccolo e veloce. Tra i modelli di immagine più economici del catalogo, eppure accetta immagini di riferimento per le modifiche. Fatto per bozze, miniature e lavori in serie. Meno dettaglio del FLUX.3 completo. Fascia aperta, niente contenuti espliciti.",
        flux31Image:
          "FLUX.3.1 di Black Forest Labs. Genera da testo o modifica partendo da un massimo di dieci immagini di riferimento, con dettagli più nitidi e testo più pulito. Costa circa un terzo di FLUX.3, che sostituisce. Livello aperto, niente contenuti espliciti. Per bozze in serie FLUX.3 Klein resta più economico.",
        gptImage26Flare:
          "GPT Image 2.6 di OpenAI nella variante veloce. Testo o immagine di riferimento in ingresso, risultati puliti in poco tempo, bravo con testo e impaginazione. Costa circa due terzi di Sunburst. Tradizionale: valgono i filtri rigidi di OpenAI. Per composizioni dense e modifiche ricche di dettagli, usa il fratello Sunburst.",
        gptImage26Sunburst:
          "GPT Image 2.6 di OpenAI, tarato sul dettaglio. Composizioni dense, poster pieni di testo e modifiche che mantengono i dettagli giro dopo giro. Tradizionale: valgono i filtri rigidi di OpenAI. Flare è più veloce ed economico quando il dettaglio fine conta meno.",
        geminiOmni12Flash:
          "Gemini Omni 1.2 Flash, il modello video di Google. Clip da 3 a 15 secondi con audio nativo, da 360p fino a 4K, con controllo del primo e dell'ultimo fotogramma. Costa meno di Veo 3.1 Fast a parità di risoluzione. Valgono i filtri di Google.",
        grokImagineVideo15Lite:
          "La versione veloce ed economica di Grok Imagine Video 1.5 di xAI. Clip da 1 a 15 secondi a 480p, 720p o 1080p, con primo fotogramma opzionale. A 720p costa meno della metà del video Grok Imagine originale, che sostituisce. Cede un po' di qualità in cambio di velocità; il Grok Imagine Video 1.5 completo rende meglio. Fascia aperta, niente contenuti espliciti.",
        wan30:
          "Wan 3.0 di Alibaba. Clip da 2 a 30 secondi con audio nativo, da 480p a 1080p, con controllo del primo e dell'ultimo fotogramma. Sostituisce Wan 2.7. A 480p costa la metà che a 720p. Riprese lunghe con un budget ridotto. Fascia aperta, niente contenuti espliciti.",
        seedance2Mini:
          "Il Seedance 2.0 economico. Video da testo o immagine, da 4 a 15 secondi, audio nativo, controllo del primo e dell'ultimo fotogramma, a 480p o 720p. Al secondo costa meno di Seedance 2.0 Fast. Buono per bozze e clip social; quando serve il 4K c'è Seedance 2.0. Fascia aperta, niente contenuti espliciti.",
        seedance25Flash:
          "Seedance 2.5 Flash di ByteDance, la versione veloce di Seedance 2.5. Video da testo o immagine, da 4 a 30 secondi, audio nativo, a 480p o 720p. Costa circa la metà del Seedance 2.5 completo in entrambe le risoluzioni. Riprese lunghe spendendo meno. Gira su Venice.ai, in forma anonima. Fascia aperta, niente contenuti espliciti.",
        seedance25Uncensored:
          "Seedance 2.5 di ByteDance senza il filtro abituale, offerto da AI/ML API. Video da testo, da 4 a 30 secondi, a 480p o 720p, senza audio. Mostra nudità e scene sensuali che il Seedance 2.5 normale rifiuta. Il sesso esplicito esce attenuato, e il controllo in uscita di ByteDance blocca ancora alcune clip; una clip bloccata non si paga. Fascia senza censura, solo per maggiorenni.",
        seedance25FlashUncensored:
          "Il veloce Seedance 2.5 Flash senza il filtro abituale, offerto da AI/ML API. Video da testo, da 4 a 30 secondi a 480p, senza audio. La stessa nudità e le stesse scene sensuali di Seedance 2.5 Uncensored, con movimento e anatomia un po' meno curati, a circa un quarto in meno. Il sesso esplicito esce attenuato. Fascia senza censura, solo per maggiorenni.",
        seedream55Uncensored:
          "Il modello di immagini Seedream 5.5 di ByteDance senza il filtro abituale, offerto da AI/ML API. Entra testo, esce un'immagine da 2 megapixel. Crea scene esplicite per adulti che il Seedream 5.5 normale rifiuta. Ogni immagine porta un marchio visibile «AI generated» che il fornitore non può disattivare. Fascia senza censura, solo per maggiorenni.",
        hailuo3Max:
          "Hailuo 3 Max di MiniMax, una versione di Hailuo 3 addestrata per essere più veloce. Clip da 5 a 15 secondi a 768p o 480p con controllo del primo e dell'ultimo fotogramma, senza audio. Costa molto meno di Hailuo 3. Ideale per iterare in fretta; Hailuo 3 aggiunge il 2K e l'audio nativo. Fascia aperta, niente contenuti espliciti.",
        runwayGen45:
          "Gen-4.5 di Runway. Movimento cinematografico e grande aderenza al prompt, con testo o primo fotogramma in ingresso, clip da 2 a 10 secondi a 720p, senza audio. Prezzo al secondo nella fascia medio-alta. Ottima scelta per inquadrature da film; se ti serve l'audio nella clip, usa Veo 3.1 Fast o Wan 3.0. Fascia aperta, niente contenuti espliciti.",
      },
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
  },

  search: {
    brave: {
      category: "Information",
      get: {
        title: "Ricerca sul Web",
        dynamicTitle: "Ricerca: {{query}}",
        description:
          "Cerca su internet per informazioni, notizie, fatti o eventi recenti. Utilizzare questo quando avete bisogno di informazioni aggiornate o per verificare i fatti.",
        form: {
          title: "Parametri di ricerca",
          description: "Configurare la tua richiesta di ricerca web",
        },
        submitButton: {
          label: "Cerca",
          loadingText: "Cercando...",
        },
        backButton: {
          label: "Indietro",
        },
        fields: {
          query: {
            title: "Ricerca di Query",
            description:
              "Domanda di ricerca chiara e specifica. Usa parole chiave piuttosto che domande.",
            placeholder: "Inserisci la tua richiesta di ricerca...",
          },
          maxResults: {
            title: "Max risultati",
            description: "Numero di risultati da restituire (1-10)",
          },
          includeNews: {
            title: "Includi le notizie",
            description:
              "Includere i risultati delle notizie per gli eventi attuali",
          },
          freshness: {
            title: "Freschezza",
            description: "Filtra i risultati per quanto recenti sono",
            options: {
              day: "Giorno passato",
              week: "Rassegna",
              month: "Passato Mese",
              year: "Anno passato",
            },
          },
        },
        response: {
          success: {
            title: "Operazione riuscita",
            description: "Se la ricerca è stata di successo",
          },
          message: {
            title: "Messaggio",
            description: "Messaggio di stato sulla ricerca",
          },
          query: {
            title: "Query",
            description: "La query di ricerca che è stata eseguita",
          },
          results: {
            title: "Risultati",
            description: "Array dei risultati della ricerca",
            result: "Risultato",
            item: {
              title: "Risultato della ricerca",
              description: "Risultati di ricerca individuali",
              url: "URL",
              snippet: "Snippet",
              age: "Età",
              source: "Fonte",
            },
          },
          cached: {
            title: "Cached",
            description: "Se i risultati sono stati serviti dalla cache",
          },
          timestamp: {
            title: "Timestamp",
            description: "Quando la ricerca è stata eseguita",
          },
        },
        errors: {
          queryEmpty: {
            title: "La richiesta di ricerca è necessaria",
            description: "Si prega di fornire una query di ricerca",
          },
          queryTooLong: {
            title: "La ricerca è troppo lunga",
            description: "La query deve essere 400 caratteri o meno",
          },
          timeout: {
            title: "Ricerca richiesta time out",
            description: "La ricerca ha richiesto troppo tempo per completare",
          },
          searchFailed: {
            title: "Ricerca fallita",
            description: "Si è verificato un errore durante la ricerca",
          },
          validation: {
            title: "Ricerca non valida",
            description:
              "Si prega di controllare i parametri di ricerca e riprovare",
          },
          internal: {
            title: "Qualcosa di strano",
            description:
              "Non siamo riusciti a completare la tua ricerca. Per favore prova di nuovo",
          },
          notConfigured: {
            title:
              "La chiave {{label}} API non è configurata. Aggiungi {{envKey}} = <your-key> al tuo file.env. Ottieni la tua chiave a {{url}}",
            description: "Impostare {{label}} per abilitare la ricerca web",
          },
        },
        success: {
          title: "Ricerca di successo",
          description: "La ricerca web completata con successo",
        },
      },
      tags: {
        search: "Cerca",
        web: "Web",
        internet: "Internet",
      },
    },
    kagi: {
      category: "Information",
      get: {
        title: "Cerca con Kagi",
        dynamicTitle: "Kagi: {{query}}",
        description:
          "Cerca su internet o ottieni risposte AI -powered utilizzando Kagi. La modalità FastGPT fornisce risposte complete con le fonti, mentre la modalità di ricerca restituisce risultati diretti.",
        form: {
          title: "Parametri di ricerca",
          description: "Configura la tua richiesta di ricerca Kagi",
        },
        submitButton: {
          label: "Cerca",
          loadingText: "Cercando...",
        },
        backButton: {
          label: "Indietro",
        },
        fields: {
          query: {
            title: "Ricerca di Query",
            description: "Domanda o domanda chiara e specifica di ricerca.",
            placeholder: "Inserisci la tua richiesta di ricerca...",
          },
          mode: {
            title: "Modalità di ricerca",
            description:
              "Scegliere tra AI -powered risposte (FastGPT) o risultati di ricerca diretti",
            options: {
              fastgpt: "FastGPT (risposte AI -powered)",
              search: "Ricerca (Risultati diretti)",
            },
          },
        },
        response: {
          success: {
            title: "Operazione riuscita",
            description: "Se la ricerca è stata di successo",
          },
          message: {
            title: "Messaggio",
            description: "Messaggio di stato sulla ricerca",
          },
          output: {
            title: "Risposta",
            description: "AI - risposta generata da FastGPT",
          },
          query: {
            title: "Query",
            description: "La query di ricerca che è stata eseguita",
          },
          references: {
            title: "Riferimenti",
            description: "Riferimenti e citazioni",
            reference: "Riferimento",
            item: {
              title: "Riferimento",
              description: "Riferimento sorgente con citazione",
              url: "URL",
              snippet: "Snippet",
            },
          },
          cached: {
            title: "Cached",
            description: "Se i risultati sono stati serviti dalla cache",
          },
          timestamp: {
            title: "Timestamp",
            description: "Quando la ricerca è stata eseguita",
          },
        },
        errors: {
          queryEmpty: {
            title: "La richiesta di ricerca è necessaria",
            description: "Si prega di fornire una query di ricerca",
          },
          queryTooLong: {
            title: "La ricerca è troppo lunga",
            description: "La query deve essere 400 caratteri o meno",
          },
          timeout: {
            title: "Ricerca richiesta time out",
            description: "La ricerca ha richiesto troppo tempo per completare",
          },
          searchFailed: {
            title: "Ricerca fallita",
            description: "Si è verificato un errore durante la ricerca",
          },
          validation: {
            title: "Ricerca non valida",
            description:
              "Si prega di controllare i parametri di ricerca e riprovare",
          },
          internal: {
            title: "Qualcosa di strano",
            description:
              "Non siamo riusciti a completare la tua ricerca. Per favore prova di nuovo",
          },
          notConfigured: {
            title:
              "La chiave {{label}} API non è configurata. Aggiungi {{envKey}} = <your-key> al tuo file.env. Ottieni la tua chiave a {{url}}",
            description: "Impostare {{label}} per abilitare la ricerca Kagi",
          },
        },
        success: {
          title: "Ricerca di successo",
          description: "La ricerca Kagi completata con successo",
        },
      },
      tags: {
        search: "Cerca",
        web: "Web",
        ai: "IA",
      },
    },
    enums: {
      provider: {
        BRAVE: "Ricerca di Brave",
        KAGI: "Kagi FastGPT",
      },
    },
  },
  speechToText: {
    category: "Agent",

    hotkey: {
      post: {
        title: "Hotkey vocale a testo",
        titleShort: "STT Hotkey",
        description:
          "Registrare e trascrivere l'audio con l'inserimento automatico del testo",
        form: {
          title: "Configurazione di Hotkey",
          description: "Configurare le impostazioni di hotkey vocale-text",
        },
        action: {
          label: "Azione",
          description: "Azione da eseguire (start/stop/toggle)",
          options: {
            start: "Inizio",
            stop: "Fermati.",
            toggle: "Toggle",
            status: "Stato",
          },
        },
        provider: {
          label: "Fornitore",
          description: "fornitore AI per trascrizione",
        },
        language: {
          label: "Lingua",
          description: "Lingua dell'audio",
        },
        insertPrefix: {
          label: "Inserisci il Prefisso",
          description: "Testo da inserire prima della trascrizione",
          placeholder: "ad es., '> '",
        },
        insertSuffix: {
          label: "Inserire il Suffisso",
          description: "Testo da inserire dopo trascrizione",
          placeholder: "ad esempio, '",
        },
        response: {
          title: "Risultato",
          description: "Risultato di registrazione e trascrizione",
          success: "Operazione riuscita",
          status: "Stato",
          message: "Messaggio",
          text: "Testo trascritto",
          recordingDuration: "Durata di registrazione (ms)",
        },
        errors: {
          unauthorized: {
            title: "Autenticazione richiesta",
            description: "Devi essere connesso per usare questa funzione",
          },
          validation: {
            title: "Errore di convalida",
            description: "Parametri della richiesta non validi",
          },
          server: {
            title: "Errore del server",
            description: "Non è riuscito a elaborare la registrazione",
          },
          conflict: {
            title: "Conflitto",
            description: "Registrazione già in corso",
          },
          forbidden: {
            title: "Accesso negato",
            description: "Non hai il permesso di usare questa funzione",
          },
          network: {
            title: "Errore di rete",
            description:
              "Non è riuscito a connettersi al servizio di trascrizione",
          },
          notFound: {
            title: "Non trovato",
            description: "Sessione non trovata",
          },
          unsaved: {
            title: "Modifiche non salvate",
            description: "Registrazione in corso",
          },
          unknown: {
            title: "Errore sconosciuto",
            description: "Si è verificato un errore imprevisto",
          },
          dependenciesMissing:
            "Dipendenze richieste non disponibili: {missing}. {recommendations}",
          invalidAction: "Azione non valida: {action}",
          actionFailed: "Impossibile eseguire l’azione: {error}",
          alreadyRecording: "Registrazione già in corso",
          notRecording: "Nessuna registrazione in corso",
        },
        success: {
          title: "Operazione riuscita",
          description: "Operazione completata",
        },
      },
      tags: {
        ai: "IA",
        transcription: "Trascrizione",
        speech: "Discorso",
        hotkey: "Hotkey",
        cli: "CLI",
      },
      platforms: {
        macos: "macOS",
        linuxWayland: "Linux (Wayland)",
        linuxX11: "Linux (X11)",
        windows: "Finestre",
      },
      status: {
        idle: "Idle",
        recording: "Registrazione",
        processing: "Lavorazione",
        completed: "Completo",
        error: "Errore",
      },
      actions: {
        start: "Avviare la registrazione",
        stop: "Smettere di registrare",
        toggle: "Toggle Registrazione",
        status: "Controllare lo stato",
      },
      recorderBackends: {
        ffmpegAvfoundation: "FFmpeg (AVFoundation)",
        ffmpegPulse: "FFmpeg (PulseAudio)",
        ffmpegAlsa: "FFmpeg (ALSA)",
        ffmpegDshow: "FFmpeg (DirectShow)",
        wfRecorder: "wf-recorder",
        arecord: "arecord",
      },
      typerBackends: {
        applescript: "AppleScript",
        wtype: "wtype",
        xdotool: "xdotool",
        wlClipboard: "wl-clipboard",
        xclip: "xclip",
        powershell: "PowerShell",
      },
    },
    post: {
      title: "Discorso a testo",
      description:
        "Convertire l'audio in testo utilizzando la trascrizione AI. Fatturato al secondo dell'audio al tasso del modello scelto",
      form: {
        title: "Trascrizione audio",
        description:
          "Caricare un file audio da trascrivere. Fatturato al secondo al tasso del modello scelto",
      },
      fileUpload: {
        title: "Caricamento file audio",
        description: "Carica il tuo file audio per la trascrizione",
      },
      audio: {
        label: "File audio",
        description: "File audio da trascrivere (MP3, WAV, WebM, ecc.)",
        validation: {
          maxSize: "La dimensione del file deve essere inferiore a 25MB",
          audioOnly: "Si prega di caricare un file audio o video",
        },
      },
      provider: {
        label: "Fornitore",
        description: "fornitore AI per trascrizione",
      },
      language: {
        label: "Lingua",
        description: "Lingua dell'audio",
      },
      response: {
        title: "Risultato della trascrizione",
        description: "Il testo trascritto dal tuo audio",
        success: "Operazione riuscita",
        text: "Testo trascritto",
        provider: "Fornitore utilizzato",
        confidence: "Confidenza Score",
      },
      errors: {
        unauthorized: {
          title: "Autenticazione richiesta",
          description: "Devi essere connesso per usare questa funzione",
        },
        validation: {
          title: "Errore di convalida",
          description: "Il file audio o i parametri non sono validi",
        },
        server: {
          title: "Errore del server",
          description: "Non è riuscito a elaborare la trascrizione",
        },
        apiKeyMissing: "La chiave Eden AI API non è configurata",
        transcriptionFailed: "Trascrizione non riuscita: {{error}}",
        audioTooShort:
          "Registrazione troppo breve. Tenere il pulsante più a lungo e parlare chiaramente.",
        noAudioFile: "Nessun file audio fornito",
        internalError: "Errore del server interno",
        noPublicId: "Nessun ID pubblico ricevuto",
        pollFailed: "Impossibile recuperare i risultati della trascrizione",
        failed: "Trascrizione fallita",
        timeout: "Tempo di trascrizione",
        creditsFailed: "Non è riuscito a dedurre i crediti: {{error}}",
        providerError:
          "Errore di servizio di trascrizione. Si prega di riprovare o contattare il supporto se il problema persiste.",
        balanceCheckFailed:
          "Non è possibile controllare il saldo di credito. Per favore prova di nuovo.",
        insufficientCredits:
          "Non hai abbastanza crediti per questa trascrizione. Si prega di aggiungere più crediti per continuare",
      },
      success: {
        title: "Operazione riuscita",
        description: "Audio trascritto con successo",
        transcriptionComplete: "Trascrizione completata con successo",
      },
    },
    providers: {
      openai: "OpenAI Whisper",
      assemblyai: "AssemblyAI",
      deepgram: "Deepgram",
      google: "Google Speech-to-Text",
      amazon: "Amazon Transcribe",
      microsoft: "Microsoft Azure",
      ibm: "IBM Watson",
      rev: "Rev.ai",
    },
    languages: {
      en: "Inglese",
      de: "Tedesco",
      pl: "Polacco",
      es: "Spagnolo",
      sk: "Slovacco",
      hi: "Hindi",
      pt: "Portoghese",
      id: "Indonesiano",
      fr: "Francese",
      it: "Italiano",
    },
    models: {
      descriptions: {
        openaiWhisper:
          "Il riconoscimento vocale Whisper di OpenAI, addestrato su 99 lingue. Trascrive interviste, note vocali e riunioni e se la cava bene con accenti e rumore di fondo. Costa poco. Non distingue chi parla, e sui silenzi lunghi può inventare testo. Per un’opzione OpenAI più recente, prova GPT-4o Mini Transcribe.",
        deepgramNova3:
          "Deepgram tramite Eden AI riconosce le varianti regionali del portoghese.",
        deepgramNova2:
          "Deepgram Nova-2: trascrizione veloce e precisa, che regge bene il rumore",
        whisperLargeV3:
          "Whisper Large V3: modello OpenAI a pesi aperti, 99 lingue, molto più economico di whisper-1 in hosting.",
        voxtralSmall:
          "Voxtral Small di Mistral trascrive il parlato registrato.",
        voxtralMini:
          "Voxtral Mini Transcribe: trascrizione di Mistral con riconoscimento dei parlanti e timestamp per segmento, fino a 10 minuti.",
        qwen3Asr:
          "Trascrivi il parlato in 30 lingue e 22 dialetti cinesi con Qwen3 ASR.",
        parakeetV3:
          "Trascrivi 25 lingue europee con rilevamento automatico della lingua e punteggiatura.",
        nemotron35Transcribe:
          "Trascrivi fino a un’ora di audio in 40 lingue con NVIDIA Nemotron.",
        nemotronAsr:
          "Nemotron ASR: il riconoscimento vocale multilingue aperto di NVIDIA, 40 varianti linguistiche, bassa latenza.",
        gpt4oMiniTranscribe:
          "GPT-4o Mini Transcribe: meno errori di parola rispetto a Whisper e riconoscimento della lingua migliore.",
      },
    },
  },
  textToSpeech: {
    category: "Agent",
    tags: {
      speech: "Discorso",
      tts: "Testo a velocità",
      ai: "IA",
    },

    post: {
      title: "Testo a Discorso",
      description:
        "Converti il testo in un discorso naturale utilizzando AI. Billed per personaggio al tasso della voce scelta",
      form: {
        title: "Testo a Conversione di Discorso",
        description:
          "Inserire il testo per convertire in discorso. Billed per personaggio al tasso della voce scelta",
      },
      text: {
        label: "Testo",
        description: "Testo da convertire in parola",
        placeholder: "Inserisci il testo che vuoi convertire in discorso...",
      },
      voice: {
        label: "Voce",
        description: "Modello vocale per la sintesi vocale",
      },
      response: {
        title: "Risultato audio",
        description: "L'audio vocale generato",
        success: "Operazione riuscita",
        audioUrl: "Audio URL",
      },
      errors: {
        validation_failed: {
          title: "Errore di convalida",
          description: "Il testo o i parametri forniti non sono validi",
        },
        network_error: {
          title: "Errore di rete",
          description: "Impossibile connettersi al server",
        },
        unauthorized: {
          title: "Autenticazione richiesta",
          description: "Devi essere connesso all'utilizzo di text-to-speech",
        },
        forbidden: {
          title: "Accesso negato",
          description: "Non hai il permesso di usare text-to-speech",
        },
        not_found: {
          title: "Non trovato",
          description: "La risorsa richiesta non è stata trovata",
        },
        server_error: {
          title: "Errore del server",
          description:
            "Si è verificato un errore durante la conversione del testo in parola",
        },
        unknown_error: {
          title: "Errore sconosciuto",
          description: "Si è verificato un errore imprevisto",
        },
        unsaved_changes: {
          title: "Modifiche non salvate",
          description: "Hai modifiche non salvate",
        },
        conflict: {
          title: "Conflitto",
          description: "Si è verificato un conflitto",
        },
        notConfigured:
          "La chiave {{label}} API non è configurata. Aggiungi {{envKey}} = <your-key> al tuo file.env. Ottieni la tua chiave a {{url}}",
        conversionFailed: "La sintesi vocale è fallita: {{error}}",
        noText: "Nessun testo fornito",
        noAudioUrl: "Nessun audio URL ricevuto dal fornitore",
        audioFetchFailed:
          "Incapace di creare il file audio. Per favore prova di nuovo.",
        providerError: "Errore del provider: {{error}}",
        internalError: "Errore del server interno",
        unsupportedProvider:
          "provider TTS non supportato per voce: {{voiceId}}",
        creditsFailed: "Non è riuscito a dedurre i crediti: {{error}}",
        balanceCheckFailed:
          "Non è possibile controllare il saldo di credito. Per favore prova di nuovo.",
        insufficientCredits:
          "Non hai abbastanza crediti per questa conversione. Si prega di aggiungere più crediti per continuare",
      },
      success: {
        title: "Operazione riuscita",
        description: "Testo convertito in parola con successo",
        conversionComplete: "Sintesi del discorso completata con successo",
      },
    },
    languages: {
      en: "Inglese",
      de: "Tedesco",
      pl: "Polacco",
      es: "Spagnolo",
      sk: "Slovacco",
      hi: "Hindi",
      pt: "Portoghese",
      id: "Indonesiano",
      fr: "Francese",
      it: "Italiano",
    },
    models: {
      descriptions: {
        openaiAlloy:
          "La voce Alloy di OpenAI. Equilibrata e neutra, né chiaramente maschile né femminile, con un ritmo regolare. Adatta a narrazioni, video esplicativi e contenuti professionali in cui la voce deve restare in secondo piano. Costa una frazione delle voci ElevenLabs. Meno calda di Nova, meno profonda di Onyx.",
        openaiNova:
          "La voce Nova di OpenAI. Luminosa, calda e cordiale, dal timbro femminile. Perfetta per assistenti, app conversazionali e letture solari. Costa pochissimo. Meno adatta a testi gravi o formali; lì rende meglio Onyx.",
        openaiOnyx:
          "La voce Onyx di OpenAI. Maschile, profonda e calma, con autorevolezza. Adatta a documentari, narrazioni formali e annunci. Costa pochissimo. Per una chat informale può risultare pesante; Nova è la scelta più leggera e cordiale.",
        openaiEcho:
          "OpenAI Echo: voce chiara e ben scandita, dal ritmo naturale",
        openaiShimmer:
          "OpenAI Shimmer: voce espressiva e dinamica per contenuti che coinvolgono",
        openaiFable: "OpenAI Fable: voce espressiva, da narratore",
        elevenlabsRachel:
          "ElevenLabs Rachel: voce femminile naturale, ricca di sfumature emotive",
        elevenlabsJosh:
          "ElevenLabs Josh: voce maschile naturale dal tono colloquiale",
        elevenlabsBella:
          "ElevenLabs Bella: voce femminile calda, dall’eloquio morbido",
        elevenlabsAdam:
          "ElevenLabs Adam: voce maschile professionale per la creazione di contenuti",
        elevenlabsRachelTurbo:
          "ElevenLabs Rachel Turbo: stessa voce su v4 Turbo. Metà prezzo, risposte quasi istantanee.",
        elevenlabsJoshTurbo:
          "ElevenLabs Josh Turbo: stessa voce su v4 Turbo. Metà prezzo, risposte quasi istantanee.",
        elevenlabsBellaTurbo:
          "ElevenLabs Bella Turbo: stessa voce su v4 Turbo. Metà prezzo, risposte quasi istantanee.",
        elevenlabsAdamTurbo:
          "ElevenLabs Adam Turbo: stessa voce su v4 Turbo. Metà prezzo, risposte quasi istantanee.",
        kokoroBella:
          "Kokoro Bella: modello a pesi aperti da 82M, voce femminile americana calda. Senza censura.",
        qwen3Ryan:
          "Ryan legge ad alta voce in 10 lingue, tra cui il tedesco, con il modello vocale aperto Qwen3.",
        orpheusTara:
          "Tara legge in inglese con un ritmo espressivo ed effetti vocali.",
        kokoroSarah:
          "Kokoro Sarah: modello a pesi aperti da 82M, voce femminile americana nitida. Senza censura.",
        kokoroNicole:
          "Kokoro Nicole: modello a pesi aperti da 82M, voce femminile morbida e pacata. Senza censura.",
        kokoroAdam:
          "Kokoro Adam: modello a pesi aperti da 82M, voce maschile americana pacata. Senza censura.",
        kokoroMichael:
          "Kokoro Michael: modello a pesi aperti da 82M, voce maschile americana sicura. Senza censura.",
        kokoroEmma:
          "Kokoro Emma: modello a pesi aperti da 82M, voce femminile britannica. Senza censura.",
        kokoroGeorge:
          "Kokoro George: modello a pesi aperti da 82M, voce maschile britannica. Senza censura.",
        voxtralPaul:
          "Voxtral Mini legge testi inglesi con la voce neutra di Paul.",
        inworldAshley:
          "Inworld Ashley: voce femminile veloce ed economica, dal tono vivace.",
        pollyInes: "Voce naturale di Amazon Polly in portoghese europeo.",
        pollyCamila: "Voce naturale di Amazon Polly in portoghese brasiliano.",
        inworldMaite:
          "Una voce in portoghese brasiliano per narrazioni e testi di tutti i giorni.",
        inworldCraig:
          "Inworld Craig: voce maschile britannica veloce ed economica.",
        xaiEve:
          "xAI Eve: voce femminile espressiva, con controllo delle emozioni direttamente nel testo.",
        geminiZephyr:
          "Gemini Zephyr: voce femminile brillante, oltre 100 lingue, istruzioni sul tono di lettura.",
        geminiPuck:
          "Gemini Puck: voce maschile energica, oltre 100 lingue, istruzioni sul tono di lettura.",
        elevenlabsV4Voice:
          "Voce ElevenLabs v4. Qualità da studio con respiro naturale ed emozione in oltre 70 lingue.",
        elevenlabsV4TurboVoice:
          "Voce ElevenLabs v4 Turbo. Naturale come v4, risponde più in fretta e costa la metà.",
        elevenlabsV3Voice:
          "Voce ElevenLabs v3 per raccontare storie. Tag audio come [whispers], [sighs] o [laughs] guidano l'emozione in oltre 70 lingue.",
        minimaxSpeechVoice:
          "Voce di personaggio MiniMax Speech 2.8 HD. Interpretazione espressiva per narrazione, audiolibri e gioco di ruolo.",
        maiVoice:
          "Voce madrelingua Microsoft MAI-Voice 2.1. Qualità da studio, costante sui testi lunghi, legge nella propria lingua.",
        geminiVoice:
          "Voce Gemini. Legge oltre 100 lingue e segue indicazioni sull'interpretazione.",
        openaiMiniVoice:
          "Voce OpenAI GPT-4o mini TTS. Timbro naturale, multilingue, prezzo basso per carattere.",
        kokoroVoice:
          "Voce Kokoro. Modello aperto da 82M con il prezzo per carattere più basso. Senza censura.",
        xaiVoice:
          "Voce xAI. Parlato espressivo in oltre 20 lingue, emozioni regolabili direttamente nel testo.",
        orpheusVoice:
          "Voce Orpheus. Modello aperto da 3B con ritmo inglese naturale ed effetti come risate e sospiri.",
        qwen3Voice:
          "Voce Qwen3 TTS. Modello aperto che legge 10 lingue, italiano compreso.",
        deepgramAuraVoice:
          "Voce Deepgram Aura-2. Parlato chiaro e risposta rapida, pensata per il tempo reale. Legge nella propria lingua.",
        inworldMaxVoice:
          "Voce Inworld TTS 1.5 Max. Il modello di punta di Inworld: resa naturale ed espressiva, nella lingua della voce.",
        voxtralVoice:
          "Voce Mistral Voxtral con uno stato d'animo fisso, indicato nel nome. Quella neutra per i testi lunghi, le altre per scene e dialoghi.",
      },
    },
  },
};
