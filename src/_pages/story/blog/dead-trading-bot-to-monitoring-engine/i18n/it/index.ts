import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Da bot di trading a motore di monitoraggio | next-vibe",
    description:
      "Ho abbandonato un bot di trading. La sua architettura (DataSource, indicatore, valutatore, azione) vale per ogni attività. L’ho ricostruita in next-vibe.",
    category: "Vibe Sense",
    imageAlt: "Flusso di monitoraggio di Vibe Sense in next-vibe",
    keywords:
      "vibe sense, monitoraggio, bot di trading, endpoint, EMA, pipeline, next-vibe, TypeScript",
    ogTitle: "Da bot di trading abbandonato a motore di monitoraggio",
    ogDescription:
      "L'architettura del bot di trading era giusta. Avevo sbagliato solo il posto in cui l'avevo costruita.",
    twitterTitle: "Bot di trading abbandonato → motore di monitoraggio attivo",
    twitterDescription:
      "Ogni nodo è un endpoint. La pipeline è solo endpoint che chiamano endpoint.",
  },
  backToBlog: "Torna al blog",
  hero: {
    eyebrow: "Vibe Sense",
    title: "Così la piattaforma monitora il proprio stato.",
    subtitle:
      "Anni fa ho abbandonato un bot di trading. La sua architettura è diventata la parte più interessante di next-vibe. Ogni nodo del grafo è un endpoint: richiamabile dalla CLI, trovabile dall'IA, collegato alla tua piattaforma.",
    readTime: "14 min di lettura",
  },
  origin: {
    title: "Il bot di trading che ho abbandonato",
    paragraph1:
      "Qualche anno fa ho fatto un fork di OctoBot e ho costruito una cosa che ho chiamato Octane. Backend in Python, frontend in React. Potevi trascinare indicatori tecnici su una tela, concatenare valutatori, configurare regole di esecuzione, impostare avvisi, inviare ordini. Aveva un editor visuale completo per le strategie. Lo uso ancora per il mio portafoglio.",
    paragraph2:
      "Come codice l'ho abbandonato. Il Python si era allargato a dismisura, l'architettura aveva accumulato abbastanza debito tecnico da rendere costosa ogni modifica, e avevo altro da costruire.",
    paragraph3:
      "Ma continuavo a pensarci. In particolare a cosa lo faceva funzionare come sistema.",
    quoteText:
      "L'architettura del bot di trading era giusta. Avevo sbagliato a costruirlo isolato da tutto il resto.",
    timeline: {
      octane: {
        label: "Octane (fork di OctoBot)",
        description:
          "Editor visuale di strategie, indicatori drag-and-drop, backend in Python. Abbandonato come codice.",
      },
      insight: {
        label: "L'intuizione",
        description:
          "Quella struttura non descrive il trading. Descrive qualsiasi processo aziendale con dati nel tempo.",
      },
      rebuilt: {
        label: "Ricostruito dentro next-vibe",
        description:
          "Tipizzato come si deve. Ogni nodo è un endpoint standard. Accessibile ovunque arrivi la piattaforma.",
      },
    },
  },
  insight: {
    title: "Ogni azienda è una serie temporale",
    intro:
      "In un bot di trading i pezzi sono semplici. Una fonte di dati: prezzi, volumi, qualsiasi cosa tu stia leggendo. Un indicatore: media mobile, RSI, MACD; prende i dati grezzi e produce un segnale derivato. Un valutatore: la media mobile veloce è sopra quella lenta? Condizione booleana. Un'azione: quando il valutatore scatta, fai qualcosa.",
    realization:
      "Quella struttura non descrive il trading. Descrive qualsiasi processo aziendale in cui hai dati nel tempo, condizioni che ti interessano e azioni da compiere quando quelle condizioni si verificano.",
    examples: {
      userGrowth: {
        label: "Crescita degli utenti",
        description:
          "È una serie temporale. Sta calando? Quello è un valutatore. Manda una campagna per recuperare gli utenti persi. Quella è un'azione.",
      },
      emailHealth: {
        label: "Salute delle campagne email",
        description:
          "Tassi di apertura, di rimbalzo, di disiscrizione. Tutte serie temporali. Tutte condizioni che puoi valutare. Tutte possono far scattare un'azione.",
      },
      creditEconomy: {
        label: "Economia dei crediti",
        description:
          "Velocità di spesa. Ritmo di consumo contro ritmo di acquisto. Tutto.",
      },
      revenueAnomaly: {
        label: "Anomalie nei ricavi",
        description:
          "Il tasso di rimborsi supera il 20% in un giorno: Thea riceve la notifica prima che tu lo veda in una dashboard.",
      },
    },
  },
  architecture: {
    title: "I quattro tipi di nodo",
    subtitle:
      "Tre tipi di nodo da capire per leggere qualsiasi grafo. Più un quarto che chiude il cerchio.",
    dataSource: {
      label: "DataSource",
      description:
        "Un endpoint che appartiene a un dominio, interroga il tuo database e restituisce { timestamp, value }[] per un dato intervallo di tempo e una data risoluzione. Vive con il suo dominio. Conosce il proprio schema.",
    },
    indicator: {
      label: "Indicator",
      description:
        "Un endpoint di puro calcolo, riutilizzabile: EMA, RSI, MACD, bande di Bollinger, clamp, delta, media su finestra. Niente SQL. Nessuna conoscenza del dominio. Usalo su qualsiasi fonte di dati.",
    },
    evaluator: {
      label: "Evaluator",
      description:
        "Una soglia o una condizione. Prende una serie e fa una domanda. Questo valore è sotto 0,7? Questo rapporto ha superato il 20%? Restituisce un segnale: scattato o non scattato.",
    },
    action: {
      label: "Action",
      description:
        "Quando il valutatore a monte scatta, viene chiamato un endpoint specifico. Nello stesso processo. Niente HTTP. Stessa validazione, stessa autenticazione, stesso tipo di risposta di qualsiasi altra chiamata del sistema.",
    },
    connector: "alimenta",
  },
  unified: {
    title: "Ogni nodo è un endpoint",
    intro: "Ecco il punto che voglio chiarire subito, prima di andare avanti.",
    oldApproach: {
      label: "Vecchio approccio (Octane)",
      description:
        "L'EMA esiste solo come nodo di un grafo. Non puoi chiamarlo dalla CLI. Non compare come strumento per l'IA. È un dettaglio interno di implementazione.",
    },
    newApproach: {
      label: "L'approccio di next-vibe",
      description:
        "Ogni nodo di Vibe Sense è un endpoint standard, definito con createEndpoint() e registrato nello stesso registro degli endpoint di tutto il resto della piattaforma.",
    },
    cliCaption:
      "Chiama lo stesso endpoint EMA da solo, dalla CLI. Usa la stessa definizione, la stessa validazione e la stessa autenticazione del nodo nel grafo del funnel dei lead.",
    insight:
      "Lo STESSO endpoint che è un nodo nel grafo del funnel dei lead è anche uno strumento autonomo su 13 piattaforme.",
    keyLine: "La pipeline è solo endpoint che chiamano endpoint.",
  },
  actionCallout: {
    title: "Ma le azioni non sono operazioni di trading",
    body: "Quando un segnale scatta, il motore chiama un endpoint qualsiasi. Nello stesso processo. Nessun giro HTTP. Un avviso. L'avvio di una campagna. Un'escalation all'IA con il contesto già compilato. Thea riceve la notifica. Parte una sequenza per recuperare utenti. Qualunque cosa sia collegata a quel valutatore.",
    noWebhook: "Niente webhook.",
    noAlerting: "Nessun servizio di avvisi su misura.",
    noZapier: "Niente Zapier.",
    punchline: "La piattaforma chiama se stessa.",
    examples: {
      alert: {
        label: "Avviso",
        description: "Chiama complete-task: Thea lo prende in carico subito.",
      },
      campaign: {
        label: "Campagna",
        description:
          "Avvia una sequenza di conversione quando la velocità dei lead supera una soglia.",
      },
      ai: {
        label: "Escalation all'IA",
        description:
          "Lancia un'esecuzione dell'IA con il contesto già compilato sul segnale che l'ha fatta scattare.",
      },
    },
  },
  funnel: {
    title: "Il grafo del funnel dei lead, passo per passo",
    subtitle:
      "Questo è il funnel di acquisizione dei lead. Gira ogni sei ore. Seguiamolo dall'alto in basso.",
    column1: {
      label: "Colonna 1: fonti di dati",
      description:
        "Endpoint veri. Ognuno vive in leads/data-sources/. Accettano un intervallo di tempo e una risoluzione, eseguono la loro query SQL e restituiscono { timestamp, value }[].",
      nodes: {
        created: {
          name: "leads.created",
          description:
            "Interroga i lead per created_at. Sparso: le ore senza nuovi lead non producono alcun punto.",
        },
        converted: {
          name: "leads.converted",
          description:
            "Raggruppati per converted_at, conta i lead arrivati allo stato SIGNED_UP.",
        },
        bounced: {
          name: "leads.bounced",
          description: "Lead con email rimbalzata per intervallo di tempo.",
        },
        active: {
          name: "leads.active",
          description:
            "Indicatore snapshot a risoluzione ONE_DAY. Conta tutti i lead non in uno stato finale.",
        },
      },
    },
    column2: {
      label: "Colonna 2: indicatori",
      description:
        'Puro calcolo. L\'endpoint EMA vive in analytics/indicators/ema. La sua configurazione nel grafo è solo { type: "indicator", indicatorId: "ema", params: { period: 7 } }.',
      nodes: {
        ema7: {
          name: "leads_created_ema7",
          description:
            "Indicatore EMA, period=7. Allarga in automatico l'intervallo richiesto a monte per il periodo di riscaldamento.",
        },
        conversionRate: {
          name: "conversion_rate",
          description:
            "Trasformatore: divide leads.converted per leads.created in ogni intervallo di tempo. Limitato tra 0 e 1.",
        },
      },
    },
    column3: {
      label: "Colonna 3: valutatori",
      description:
        "Condizioni di soglia. Ognuno restituisce un segnale: scattato o non scattato.",
      nodes: {
        leadDrop: {
          name: "eval_lead_drop",
          description:
            "EMA(7) < 0.7 a risoluzione ONE_WEEK. La velocità di creazione dei lead, smussata su 7 periodi, scende sotto il 70%.",
        },
        zeroLeads: {
          name: "eval_zero_leads",
          description:
            "leads.created < 1/giorno. Passa un giorno intero senza nemmeno un nuovo lead.",
        },
        lowConversion: {
          name: "eval_low_conversion",
          description:
            "conversion_rate < 5%/settimana. La conversione del funnel scende sotto il 5%.",
        },
      },
    },
  },
  domainOwned: {
    title: "Fonti di dati che appartengono al dominio",
    subtitle:
      "Una delle scelte architetturali di cui sono più soddisfatto: le fonti di dati vivono con il loro dominio, non in una cartella centrale vibe-sense/.",
    leadsLabel: "Dominio dei lead",
    leadsCount: "... 15 fonti di dati in tutto",
    creditsLabel: "Dominio dei crediti",
    creditsCount: "... 17 fonti di dati in tutto",
    explanation:
      "leads/data-sources/leads-created conosce la tabella dei lead. Importa da leads/db. Usa LeadStatus da leads/enum. Se elimini il modulo dei lead, le fonti di dati se ne vanno con lui. Niente resta orfano.",
    indicators: {
      label: "Indicatori in analytics/indicators/",
      description:
        "Puro calcolo: EMA, RSI, MACD, bande di Bollinger, clamp, delta, media su finestra. Nessuna conoscenza del dominio. Usali su qualsiasi fonte di dati.",
    },
    registration:
      "All'avvio, il registro degli indicatori scopre entrambi da solo. Gli endpoint delle fonti di dati si registrano come definizioni di nodo. Lo stesso fanno gli endpoint degli indicatori. Aggiungi un nuovo dominio, aggiungi gli endpoint in data-sources/, esporti graphSeeds. E compaiono.",
    keyLine: "Il dominio si occupa da solo della propria osservabilità.",
  },
  safety: {
    title: "Versioni, backtest, persistenza",
    subtitle: "Tre cose che rendono Vibe Sense sicuro in produzione.",
    versioning: {
      label: "Versioni",
      description:
        "I grafi hanno versioni. Quando modifichi un grafo, crei una nuova versione. Quella attiva non si tocca mai. La nuova versione è una bozza. La promuovi in modo esplicito. Tornare indietro è banale.",
    },
    backtest: {
      label: "Backtest",
      description:
        "Prima di promuoverla, puoi fare un backtest su un intervallo storico. Le condizioni vengono valutate. I segnali vengono registrati. Gli endpoint non partono mai. Il cancello resta chiuso.",
    },
    persist: {
      label: "Modalità di persistenza",
      always: {
        label: "always",
        description:
          "Ogni punto calcolato viene scritto nell'archivio dei datapoint. Per gli indicatori basati su eventi: lead creati al minuto, crediti spesi al minuto.",
      },
      snapshot: {
        label: "snapshot",
        description:
          "Calcolato su richiesta, messo in cache, ma non salvato nella tabella principale. Totali giornalieri, conteggi cumulativi.",
      },
      never: {
        label: "never",
        description:
          "Sempre ricalcolato al volo dagli input. Output EMA, rapporti: nessun costo di archiviazione. L'intervallo a ritroso si allarga da solo per il riscaldamento.",
      },
    },
  },
  ships: {
    title: "Cosa c'è oggi e cosa arriva",
    prodReady: {
      label: "Pronto per la produzione oggi",
      items: {
        engine:
          "Motore completo: endpoint delle fonti di dati, endpoint degli indicatori (EMA, RSI, MACD, Bollinger, clamp, delta, finestra), valutatori a soglia, nodi trasformatori, nodi azione che chiamano endpoint.",
        execution:
          "Esecuzione in ordine topologico tramite un graph walker. Supporto multi-risoluzione con aumento e riduzione automatici della scala. Estensione dell'intervallo che tiene conto del periodo a ritroso.",
        versioning:
          "Versioni, modalità backtest con lo storico completo delle esecuzioni, persistenza dei segnali come traccia di audit.",
        cli: "Accesso da CLI: vibe vibe-sense-ema, vibe vibe-sense-rsi, qualsiasi endpoint di indicatore, richiamabile da solo.",
        mcp: "Registrazione MCP: gli endpoint degli indicatori compaiono nell'elenco degli strumenti. Thea può chiamare direttamente gli indicatori.",
        seeds:
          "Grafi di partenza: 29 grafi in 9 domini: lead, crediti, utenti, abbonamenti, referral, newsletter, pagamenti, messenger, chat IA e stato del sistema. Funzionano tutti subito con vibe dev.",
      },
    },
    coming: {
      label: "In arrivo",
      items: {
        builder:
          "Editor visuale drag-and-drop dei grafi. Il motore è completo. L'editor su tela è il prossimo capitolo.",
        trading:
          "Endpoint per il trading. Fonti di dati sui prezzi, endpoint delle API degli exchange, esecuzione degli ordini collegata come nodi endpoint. Un grafo di trading è solo un grafo come un altro.",
        marketplace:
          "Marketplace di strategie. Quando potrai costruire grafi in modo visuale, potrai anche condividerli. Importa una strategia già pronta per monitorare i lead. Fanne un fork, modificala.",
      },
    },
  },
  vision: {
    title: "Che cos'è davvero",
    paragraph1:
      "Ogni processo aziendale che si può descrivere così: dati questi dati, quando si verificano queste condizioni, fai questo. Quello è un grafo Vibe Sense. Monitoraggio, sì. Avvisi, sì. Ma anche qualificazione automatica dei lead, rilevamento di anomalie nei ricavi, bilanciamento dell'economia dei crediti, marketing automation.",
    paragraph2:
      "L'architettura del bot di trading era giusta. Indicatori, valutatori, azioni, modalità backtest. Avevo sbagliato a costruirlo isolato da tutto il resto. In Octane l'EMA era chiusa dentro la pipeline. In next-vibe l'EMA è un endpoint a tutti gli effetti.",
    keyLine:
      "Non costruisci un sistema di monitoraggio. Costruisci la tua piattaforma. Il sistema di monitoraggio c'è già.",
    closeTagline:
      "Definiscilo una volta. Esiste ovunque. La pipeline è solo endpoint che chiamano endpoint.",
    cta: {
      primary: "Guarda su GitHub",
      secondary: "Torna al blog",
    },
    quickstart: {
      label: "Avvio rapido",
      description:
        "vibe dev avvia PostgreSQL in Docker, esegue le migrazioni, carica i dati iniziali e i grafi di Vibe Sense, riempie 365 giorni di dati storici e lancia il server di sviluppo. Apri localhost:3000. I grafi stanno già girando.",
    },
  },
  ui: {
    emaFunctionLabel: "computeEma()",
  },
};
