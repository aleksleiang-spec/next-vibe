import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 o Wan 3.0: quale modello? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash o Wan 3.0? Stessi lavori prezzati, durate, risoluzioni, fotogrammi, regole dei provider e quale fa per il tuo video.",
    category: "Confronto tra modelli",
    imageAlt: "{{appName}}: Seedance 2.5 e Wan 3.0 a confronto",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 senza censura, Wan 3 uncensored, miglior modello video IA per artisti, prezzo video IA al secondo, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto tra modelli",
    readTime: "8 min di lettura",
    title: "Seedance 2.5 o Wan 3.0: quale per la tua inquadratura",
    subtitle:
      "Due famiglie di modelli video, tre route, un solo saldo. I prezzi degli stessi lavori, i dati che contano per un artista e chi filtra cosa.",
  },
  intro: {
    lead: "In breve. Bozza più economica: {{cheapSketch}}. Risoluzione più alta qui: {{hiResPick}}. Ultimo fotogramma fisso: {{endFramePick}}. Tutti e {{count}} girano nel nostro livello aperto con i filtri dei loro provider, quindi nessuno è senza censura su {{appName}}.",
    p2: "Qui sotto: i dati fianco a fianco dal nostro registro, gli stessi quattro lavori prezzati su ogni modello, scelte per i lavori artistici più comuni, le regole dei provider dietro le ricerche «uncensored» e i limiti.",
    unavailable:
      "Alcuni di questi modelli al momento non sono disponibili su questa istanza. Le tabelle mostrano solo quelli disponibili.",
  },
  specs: {
    title: "Fianco a fianco",
    intro:
      "In tempo reale dal nostro registro modelli. Tariffe con il nostro margine del {{markup}}%. 1 credito = {{creditValue}}.",
    colSpec: "Dato",
    rows: {
      provider: "Gira tramite",
      tier: "Livello di filtro qui",
      input: "Input",
      frames: "Controllo dei fotogrammi",
      length: "Durata",
      resolution: "Risoluzione",
      aspect: "Proporzioni",
      audio: "Audio",
      negative: "Prompt negativo",
      rateLow: "Crediti al secondo, risoluzione minima",
      rateHigh: "Crediti al secondo, risoluzione massima",
    },
    inputText: "Testo",
    inputImage: "Testo o immagine iniziale",
    framesBoth: "Primo e ultimo fotogramma",
    framesFirst: "Solo primo fotogramma",
    framesNone: "Nessuno",
    seconds: "Da {{min}} a {{max}} s",
    audioYes: "Proprio, in ogni clip",
    audioNo: "Muto",
    negativeYes: "Inviato",
    negativeNo: "Non inviato",
    higherTiers:
      "OpenRouter elenca anche livelli 1080p e 4K per Seedance 2.5. La nostra route non li offre ancora, quindi non compaiono in questa tabella.",
  },
  jobs: {
    title: "Gli stessi quattro lavori, prezzati su ogni modello",
    intro:
      "Prezzo di listino per clip, margine incluso. Le durate si adattano a quelle supportate da ogni modello.",
    colJob: "Lavoro",
    sketch: "Bozza: {{seconds}} s in {{resolution}}",
    social: "Clip per i social: {{seconds}} s in {{resolution}}",
    long: "Ripresa lunga: {{seconds}} s in {{resolution}}",
    top: "Il massimo di questa route: clip più lunga, risoluzione più alta",
    topCell: "{{seconds}} s in {{resolution}}",
    note: "Le route OpenRouter addebitano il costo reale comunicato dal provider più il nostro margine; la route Venice addebita la sua tariffa di listino. L'importo finale può scostarsi un po' da questi numeri. I lavori falliti o rifiutati non costano nulla.",
  },
  test: {
    title: "Provalo tu prima di decidere",
    intro:
      "I dati non ti dicono quale resa ti piace. Lancia un prompt su ogni modello con impostazioni da bozza e confronta.",
    label:
      "Prompt di prova d'esempio (il tuo input, non un output del modello)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Una bozza su ognuno dei {{count}} modelli costa {{testTotal}} crediti ({{testTotalPrice}}) in totale.",
    generatorLink: "Apri il generatore video",
  },
  picks: {
    title: "Quale modello per quale lavoro",
    intro:
      "Regole, non gusti. Ogni scelta è calcolata dai dati qui sopra, quindi resta valida quando l'offerta cambia.",
    pickLine: "Scelta: {{names}}",
    none: "Nessuno dei tre sulle nostre route oggi.",
    hiRes: {
      title: "Pezzo da portfolio alla massima risoluzione",
      body: "Quando la clip è il prodotto finale e la risoluzione conta più di tutto.",
    },
    endFrame: {
      title: "Un'inquadratura che deve finire su un fotogramma preciso",
      body: "Loop, rivelazioni, transizioni verso l'inquadratura successiva. Ti serve il controllo dell'ultimo fotogramma.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Formato da cinema con bande, senza ritagliare dopo.",
    },
    sketch: {
      title: "Bozze più economiche",
      body: "Testare movimento e inquadratura in quantità prima del render vero.",
    },
    longCheap: {
      title: "Ripresa lunga con poco budget",
      body: "Il prezzo di listino più basso per una ripresa lunga in 720p.",
    },
    negative: {
      title: "Ti affidi al prompt negativo",
      body: "Solo le route che inviano il campo prompt negativo al provider.",
    },
  },
  claims: {
    title: "Cosa promettono i laboratori e cosa offrono le nostre route",
    intro:
      "Descrizioni dei produttori, verificate il 3 dicembre 2026. Descrivono i modelli, non quello che ottieni su ogni servizio.",
    seedance:
      "ByteDance Seed descrive Seedance 2.5 come pensato per raccontare storie in 30 secondi, con controllo tramite riferimenti, editing e la possibilità di estendere una clip due volte.",
    wan: "OpenRouter descrive Wan 3.0 come testo in video, immagine in video e video guidato da riferimenti, da 2 a 30 secondi, da 480p a 1080p.",
    ours: "Su {{appName}} tutte e tre le route accettano testo più un'immagine iniziale; Seedance 2.5 e Wan 3.0 anche un'immagine finale. Editing video, estensione delle clip e video di riferimento qui non sono disponibili.",
  },
  policy: {
    title: "«Seedance uncensored», «Wan 3 uncensored»: le regole dei provider",
    intro:
      "Filtra il servizio che esegue il lavoro. Verificato il 3 dicembre 2026:",
    ours: "Su {{appName}}: tutti e {{count}} i modelli sono nel nostro livello aperto. Non aggiungiamo censura da parte nostra, vale la moderazione del provider e un lavoro rifiutato non costa nulla.",
    openrouter:
      "OpenRouter (Seedance 2.5 tramite ByteDance Seed, Wan 3.0 tramite Alibaba): i suoi termini chiedono di rispettare le condizioni del modello e del provider, e gli consentono di controllare gli input.",
    venice:
      "Venice.ai (la nostra route per Seedance 2.5 Flash): la sua lista pubblica dei modelli segna le proprie varianti di Wan 3.0 come senza censura, ma non quelle di Seedance. Non instradiamo Wan 3.0 tramite Venice, quindi quel contrassegno su {{appName}} non vale.",
    takeaway:
      "Risultati senza censura su {{appName}} oggi significano i modelli di chat senza censura e i modelli di immagini dedicati senza censura. Video espliciti non sono disponibili.",
    lustifyLink: "Guida a Lustify v8: immagini fotorealistiche senza censura",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Conoscili prima di spendere.",
    chat: "In chat durata, risoluzione e proporzioni restano predefinite ({{chatSeconds}} secondi). Il generatore video imposta tutto.",
    time: "Una clip richiede da circa un minuto a diversi minuti. Un tempo scaduto non costa nulla.",
    stitch: "Una clip per richiesta. I film più lunghi li monti tu.",
    taste:
      "Non valutiamo la qualità visiva. Lancia il prompt di prova e giudica tu.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 o Wan 3.0: quale è meglio?",
      a: "Dipende dall'inquadratura. Risoluzione più alta qui: {{hiResPick}}. Ultimo fotogramma fisso: {{endFramePick}}. Bozza più economica: {{cheapSketch}}. Lancia lo stesso prompt su ognuno con impostazioni da bozza, per {{testTotal}} crediti in totale, e decidi a occhio.",
    },
    uncensored: {
      q: "Seedance 2.5 o Wan 3.0 sono senza censura?",
      a: "Non su {{appName}}. Tutte e {{count}} le route sono nel nostro livello aperto con i filtri dei loro provider. Venice.ai segna le proprie varianti di Wan 3.0 come senza censura, ma {{appName}} non instrada Wan 3.0 tramite Venice.",
    },
    flash: {
      q: "Che differenza c'è tra Seedance 2.5 e Seedance 2.5 Flash?",
      a: "Qui Flash gira tramite Venice.ai, accetta solo il primo fotogramma e invia il prompt negativo. Seedance 2.5 gira tramite OpenRouter e accetta primo e ultimo fotogramma. Confronta le tariffe nella tabella qui sopra.",
    },
    length: {
      q: "Quale fa le clip più lunghe?",
      a: "Tutti e tre arrivano a {{longest}} secondi per clip sulle nostre route. La durata si imposta nel generatore video; la chat chiede {{chatSeconds}} secondi.",
    },
    artist: {
      q: "Posso usare le clip a fini commerciali?",
      a: "Le nostre pagine dei modelli segnano l'uso commerciale di tutti e tre come non chiaro, perché le condizioni non sono confermate o l'host le limita. Leggi le condizioni dei provider prima di vendere lavori fatti con questi modelli.",
    },
    wanLink: "Guida a Wan 3.0: dallo storyboard al video",
    imageLink:
      "Generatore di immagini IA senza censura: tutti i modelli e il prezzo per immagine",
    allLink: "Tutti i modelli video a confronto, con i prezzi",
    faqLink: "FAQ sull'IA senza censura: risposte chiare",
  },
  sources: {
    title: "Fonti",
    intro: "Fonti primarie, verificate il 3 dicembre 2026.",
    items: {
      seed: "ByteDance Seed, pagina di Seedance 2.5: descrizione del produttore, clip da 30 secondi, estensione.",
      openrouterSeedance:
        "OpenRouter, pagina del modello Seedance 2.5: provider, input, livelli di risoluzione, prezzo di listino.",
      openrouterWan:
        "OpenRouter, pagina del modello Wan 3.0: provider, input, durate, prezzo di listino.",
      openrouterTerms:
        "Termini di servizio di OpenRouter: valgono le condizioni del modello e del provider, controllo degli input.",
      veniceModels:
        "API di Venice, lista in tempo reale dei modelli video: scheda Seedance 2.5 Flash, contrassegni uncensored.",
      registry:
        "Il nostro registro dei modelli video (open source): route, livelli, durate, tariffe.",
    },
  },
  cta: {
    title: "Prima prova. Poi scegli.",
    subtitle:
      "Tutti e tre i modelli con un solo saldo e il controllo completo nel generatore video.",
    generate: "Apri il generatore video",
    wan: "Leggi la guida a Wan 3.0",
  },
};
