import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0: input, costi e limiti | {{appName}}",
    description:
      "Wan 3.0 su {{appName}}: dallo storyboard alla clip, input supportati, costo al secondo e per clip e perché la moderazione dipende dal provider.",
    category: "Guida al modello",
    imageAlt: "{{appName}}: guida al modello video Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 senza censura, Wan 3 uncensored, Wan video, Alibaba Wan 3.0, Wan 3.0 immagine in video, Wan 3.0 prezzo, Wan 3.0 durata, Wan 3.0 primo e ultimo fotogramma, storyboard in video con IA, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida al modello",
    readTime: "8 min di lettura",
    title: "Wan 3.0: dallo storyboard al video",
    subtitle:
      "Il modello video di Alibaba con un solo saldo: cosa accetta in input, quanto costa una clip e perché la questione del filtro dipende da chi lo esegue.",
  },
  intro: {
    lead: "Wan 3.0 è il modello video di Alibaba. Su {{appName}} gira tramite {{provider}} nel nostro livello aperto: entra testo o un'immagine iniziale, escono da {{minSeconds}} a {{maxSeconds}} secondi, {{resolutions}}, con audio proprio. Da {{lowRate}} crediti al secondo.",
    p2: "Risposta diretta alla ricerca che porta qui quasi tutti: su {{appName}} Wan 3.0 non è senza censura. Lo stesso modello viene servito da provider diversi con regole diverse. Qui sotto: quelle regole, uno storyboard innocuo trasformato in clip passo per passo, ogni input, costi reali e limiti.",
    unavailable:
      "Wan 3.0 al momento non è disponibile su questa istanza. I dati sulle regole dei provider restano validi; i prezzi compaiono solo per i modelli disponibili.",
  },
  policy: {
    title: "Wan 3.0 è senza censura? Dipende dal provider",
    intro:
      "I pesi di un modello sono una cosa. Le regole del servizio che li esegue sono un'altra. Verificato il 3 dicembre 2026:",
    ours: "Su {{appName}}: Wan 3.0 gira tramite {{provider}} ed è nel nostro livello aperto. Non aggiungiamo filtri nostri, ma vale la moderazione del provider. Un lavoro rifiutato non ti costa nulla.",
    openrouter:
      "OpenRouter: i suoi termini chiedono di rispettare le condizioni del modello e del provider che usi, e gli consentono di controllare gli input. Per Wan 3.0 OpenRouter indica Alibaba come provider.",
    venice:
      "Venice.ai: la sua lista pubblica dei modelli segna le proprie varianti di Wan 3.0 come senza censura. {{appName}} oggi non instrada Wan 3.0 tramite Venice, quindi quel contrassegno qui non vale.",
    takeaway:
      "«Wan 3.0 senza censura» è quindi una caratteristica del servizio, non del nome del modello. Controlla chi esegue davvero il tuo lavoro.",
    uncensoredHere:
      "Ti servono oggi risultati senza censura su {{appName}}? Usa i modelli di immagini senza censura (Lustify v8, Chroma) e i modelli di chat senza censura. Video espliciti non sono disponibili.",
    lustifyLink: "Guida a Lustify v8: immagini fotorealistiche senza censura",
  },
  inputs: {
    title: "Input e impostazioni, uno per uno",
    intro:
      "Cosa il generatore video invia a Wan 3.0 su questa route. In chat l'IA può passare prompt, modello e immagini; durata, risoluzione e proporzioni restano predefinite.",
    colInput: "Input",
    colStatus: "Stato",
    colNote: "Da sapere",
    status: {
      works: "Funziona",
      notAvailable: "Non disponibile",
      generatorOnly: "Solo nel generatore video",
      notForwarded: "Non inviato",
      notCovered: "Fuori da questa guida",
      alwaysOn: "Sempre attivo",
      off: "Disattivato",
    },
    rows: {
      prompt: {
        name: "Prompt di testo",
        note: "Fino a 2.000 caratteri. Soggetto, azione, camera, luce, suono.",
      },
      firstFrame: {
        name: "Immagine iniziale",
        note: "Diventa il primo fotogramma. Questo è immagine in video.",
      },
      lastFrame: {
        name: "Immagine finale",
        note: "Fissa l'ultimo fotogramma. Il modello anima dall'inizio alla fine.",
      },
      references: {
        name: "Video o audio di riferimento",
        note: "OpenRouter elenca input video e audio per Wan 3.0. Non li abbiamo verificati su questa route, quindi questa guida non ci fa affidamento.",
      },
      negative: {
        name: "Prompt negativo",
        note: "Il campo esiste nel generatore video, ma su questa route non viene inviato. Meglio descrivere cosa vuoi vedere.",
      },
      duration: {
        name: "Durata",
        note: "Da {{minSeconds}} a {{maxSeconds}} secondi. La chat chiede {{chatSeconds}} secondi.",
      },
      resolution: {
        name: "Risoluzione",
        note: "{{resolutions}}. Più alta costa di più al secondo.",
      },
      aspect: {
        name: "Proporzioni",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Audio",
        note: "Su questa route ogni clip ha un audio proprio generato insieme all'immagine.",
      },
    },
  },
  workflow: {
    title: "Metodo: uno storyboard innocuo diventa tre clip",
    intro:
      "Progetto d'esempio: un'apertura in tre inquadrature per un corto su un guardiano del faro. Niente di crudo. La lista delle inquadrature qui sotto è un input d'esempio; non mostriamo risultati perché ogni tentativo è diverso.",
    storyboardLabel: "Storyboard d'esempio (il tuo input)",
    shots: {
      one: "Inquadratura 1, campo lungo: un faro bianco su una punta rocciosa al tramonto, onde sotto, lenta carrellata in avanti, vento e gabbiani.",
      two: "Inquadratura 2, primo piano: mani segnate accendono un fiammifero e una lampada a olio, tremolio caldo, il sibilo della fiamma.",
      three:
        "Inquadratura 3, campo lungo: il fascio di luce spazza il mare scuro, camera fissa, un ronzio basso e la risacca lontana.",
    },
    steps: {
      write: {
        title: "Un'inquadratura, un prompt",
        body: "Scrivi ogni inquadratura come una clip a sé: soggetto, azione, movimento di camera, luce, suono. Wan 3.0 genera audio, quindi nomina il suono che vuoi.",
      },
      frames: {
        title: "Opzionale: un'immagine iniziale per inquadratura",
        body: "Crea un fotogramma fisso per inquadratura con un modello di immagini e allegalo come immagine iniziale. La stessa palette in ogni fotogramma tiene unite le inquadrature. Aggiungi un'immagine finale quando l'ultimo fotogramma deve cadere esatto.",
      },
      draft: {
        title: "Abbozza spendendo poco",
        body: "Lancia prima tutte e tre le inquadrature in {{lowRes}} e {{draftSeconds}} secondi. Il set costa {{draftTotal}} crediti ({{draftTotalPrice}}). Correggi i prompt qui, non nel render finale.",
      },
      final: {
        title: "Renderizza quelle buone",
        body: "Rilancia i prompt approvati nel generatore video in {{finalRes}} e {{finalSeconds}} secondi: {{finalTotal}} crediti ({{finalTotalPrice}}) per tre inquadrature.",
      },
      edit: {
        title: "Monta nel tuo editor",
        body: "Scarica le clip e montale in qualsiasi programma di montaggio. {{appName}} non unisce le clip.",
      },
    },
    generatorLink: "Apri il generatore video con Wan 3.0",
  },
  cost: {
    title: "Quanto costa qui Wan 3.0",
    intro:
      "Crediti al secondo per i secondi. Le tariffe qui sotto includono il nostro margine del {{markup}}%. 1 credito = {{creditValue}}.",
    colResolution: "Risoluzione",
    colRate: "Crediti al secondo",
    colChat: "Clip da {{chatSeconds}} s",
    colLong: "Clip da {{maxSeconds}} s",
    defaultResolution: "Predefinita del provider",
    reported:
      "Wan 3.0 gira tramite OpenRouter, che comunica il costo reale del provider per ogni lavoro. Addebitiamo quel costo più il nostro margine, quindi l'importo finale può risultare sotto o sopra queste tariffe.",
    failed:
      "I crediti vengono scalati solo quando la clip è consegnata. Lavoro fallito, prompt rifiutato, tempo scaduto: nessun addebito.",
    plans:
      "Piani da {{subPrice}} al mese. I pacchetti di crediti ricaricano qualsiasi piano.",
    pricingLink: "Vedi piani e pacchetti di crediti",
  },
  decide: {
    title: "Wan 3.0 o un altro modello video?",
    intro: "Scegli in base alle specifiche che ti servono, non all'hype.",
    use: "Scegli Wan 3.0 per riprese lunghe fino a {{maxSeconds}} secondi, immagine iniziale e finale, audio nello stesso passaggio e {{highRes}} come massimo.",
    compare:
      "Lo stai confrontando con Seedance 2.5? Il testa a testa li mette fianco a fianco con gli stessi lavori prezzati.",
    compareLink: "Seedance o Wan: la guida per scegliere",
    allLink: "Tutti i modelli video a confronto, con i prezzi",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Conoscili prima di spendere.",
    filter:
      "Livello aperto: non aggiungiamo censura da parte nostra, ma vale la moderazione del provider. I contenuti espliciti possono essere rifiutati a monte.",
    chat: "In chat durata, risoluzione e proporzioni restano predefinite. Il generatore video dà il controllo completo.",
    time: "Una clip richiede da circa un minuto a diversi minuti.",
    references:
      "Qui copriamo solo l'immagine iniziale e quella finale. Altri input di riferimento elencati dai provider non sono verificati su questa route.",
    legacy:
      "Le versioni più vecchie di Wan ({{legacyNames}}) sono segnate come obsolete ed escluse da questa guida.",
    stitch: "Una clip per richiesta. I film con più inquadrature li monti tu.",
    callout:
      "Senza censura è la nostra promessa per la chat e per i modelli di immagini dedicati senza censura. Il video su {{appName}} gira su modelli di grandi laboratori, con i filtri dei loro provider.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Wan 3.0 è senza censura?",
      a: "Non su {{appName}}. Qui gira tramite {{provider}} nel nostro livello aperto, con la moderazione del provider. Venice.ai segna le proprie varianti di Wan 3.0 come senza censura, ma {{appName}} non usa quella route. Per risultati senza censura, qui usa i modelli di immagini e di chat senza censura.",
    },
    length: {
      q: "Quanto può durare una clip di Wan 3.0?",
      a: "Da {{minSeconds}} a {{maxSeconds}} secondi per clip su questa route. Una richiesta dalla chat chiede {{chatSeconds}} secondi; una durata maggiore si imposta nel generatore video.",
    },
    cost: {
      q: "Quanto costa Wan 3.0?",
      a: "Da {{lowRate}} crediti al secondo in {{lowRes}} a {{highRate}} in {{highRes}}, margine incluso. Una clip da {{chatSeconds}} secondi in {{lowRes}} costa {{chatLowCredits}} crediti ({{chatLowPrice}}).",
    },
    image: {
      q: "Wan 3.0 può animare la mia immagine?",
      a: "Sì. Allega l'immagine in una chat o impostala come immagine iniziale nel generatore video. Una seconda immagine come finale fissa la conclusione.",
    },
    audio: {
      q: "Wan 3.0 genera audio?",
      a: "Sì. Questa route genera un audio proprio per ogni clip. Descrivi il suono nel prompt.",
    },
    negative: {
      q: "Il prompt negativo funziona con Wan 3.0?",
      a: "Non su questa route: il campo non viene inviato. Descrivi invece cosa vuoi vedere.",
    },
    older: {
      q: "Che fine ha fatto Wan 2.x?",
      a: "Le versioni più vecchie di Wan sono segnate come obsolete su {{appName}}. Nell'offerta attuale le ha sostituite Wan 3.0.",
    },
    imageLink:
      "Generatore di immagini IA senza censura: modelli e prezzi in tempo reale",
    faqLink: "FAQ sull'IA senza censura: risposte chiare",
  },
  sources: {
    title: "Fonti",
    intro: "Fonti primarie, verificate il 3 dicembre 2026.",
    items: {
      openrouterModel:
        "OpenRouter, pagina del modello Wan 3.0: provider, input, durate, risoluzioni, prezzo di listino.",
      openrouterTerms:
        "Termini di servizio di OpenRouter: valgono le condizioni del modello e del provider, controllo degli input.",
      veniceModels:
        "API di Venice, lista in tempo reale dei modelli video: contrassegno uncensored sulle proprie varianti di Wan 3.0.",
      registry:
        "Il nostro registro dei modelli video (open source): route, livello, durate, tariffe, audio.",
    },
  },
  cta: {
    title: "Prima lo storyboard. Poi il render.",
    subtitle:
      "Wan 3.0 è già selezionato nel generatore video. Bozza in {{lowRes}}, finale in {{highRes}}.",
    generate: "Apri Wan 3.0",
    compare: "Seedance o Wan",
  },
};
