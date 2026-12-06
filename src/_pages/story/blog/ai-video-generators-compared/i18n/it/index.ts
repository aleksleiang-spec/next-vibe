import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generatore video IA senza censura? Modelli | {{appName}}",
    description:
      "Esiste un generatore video IA senza censura? La risposta onesta e {{modelCount}} modelli video a confronto: Kling, Seedance, Veo 3.1, Sora 2, Wan. Prezzi reali.",
    category: "Confronto modelli",
    imageAlt: "{{appName}}: generatori video IA a confronto",
    keywords:
      "generatore video IA senza censura, miglior generatore video IA, generatore video IA, Kling vs Seedance, Seedance 2.0, Seedance 2.5, Kling 3.0, Veo 3.1 vs Sora 2, Veo 3.1, Sora 2, Wan 3.0, Hailuo 3, Grok Imagine video, Gemini Omni, Runway Gen-4.5, immagine a video IA, testo a video IA, video IA senza filigrana, prezzo video IA al secondo, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto modelli",
    readTime: "10 min di lettura",
    title:
      "Generatore video IA senza censura? {{modelCount}} modelli a confronto",
    subtitle:
      "Kling vs Seedance, Veo vs Sora, Wan, Hailuo, Grok Imagine e Gemini Omni. Lo stato reale dei filtri, il prezzo al secondo aggiornato, la durata delle clip, il controllo dei fotogrammi e l'audio.",
  },
  intro: {
    lead: "Su {{appName}} girano due modelli video senza censura: Seedance 2.5 Uncensored e Seedance 2.5 Flash Uncensored. Dopo una conferma una tantum della maggiore età mostrano nudità e scene sensuali; il sesso esplicito resta attenuato. Gli altri modelli video di {{labCount}} laboratori stanno nella nostra fascia aperta, dietro i filtri dei loro provider. {{modelCount}} modelli video in tutto, clip da {{cheapestClipPrice}}, senza filigrana da parte nostra. Per generazioni pienamente esplicite con lo stesso saldo ci sono {{uncensoredImageCount}} modelli di immagini e {{uncensoredChatCount}} modelli di chat senza censura, tra cui modelli abliterati e UncensoredLM, addestrato su libri e documenti banditi dall'internet tradizionale.",
    p2: "Qui sotto: tutti i modelli video disponibili a confronto, dal nostro registro (input, controllo dei fotogrammi, durata, risoluzione, audio e prezzo reale al secondo), le scelte per ogni lavoro, i testa a testa, come creare una clip da una chat o dalla pagina del generatore video e i limiti onesti.",
  },
  table: {
    title: "Tutti i {{modelCount}} modelli video a confronto",
    intro:
      "Tutti i modelli attuali di {{labCount}} laboratori, dal più economico al secondo al più caro. I prezzi includono il nostro ricarico del {{markup}}%. 1 credito = {{creditValue}}.",
    colModel: "Modello",
    colInput: "Input",
    colFrames: "Fotogrammi",
    colLength: "Durata",
    colResolution: "Risoluzione",
    colAudio: "Audio",
    colRate: "Crediti / s",
    colClip: "Clip da chat",
    i2v: "Testo o immagine",
    t2v: "Testo",
    v2v: "Testo e video",
    videoAudio: "Video e audio",
    framesFirst: "Primo fotogramma",
    framesFirstLast: "Primo e ultimo fotogramma",
    framesNone: "Nessun controllo dei fotogrammi",
    secondsFixed: "{{max}} s",
    seconds: "Da {{min}} a {{max}} s",
    resolutionDefault: "Predefinita del provider",
    audioYes: "Audio nativo",
    audioNo: "Muto",
    withImage: "Con immagine: {{credits}}",
    clipValue: "{{credits}} crediti, {{seconds}} s",
    footnote:
      "Crediti / s è la tariffa alla risoluzione predefinita del modello. Dove la risoluzione cambia il prezzo, la riga piccola elenca ogni tariffa. «Con immagine» è la tariffa quando un'immagine allegata sposta il lavoro sulla variante immagine di quel modello. Clip da chat è il costo di una richiesta dalla chat: {{seconds}} secondi richiesti, arrotondati alla durata più vicina supportata dal modello.",
    allModels: "Vedi tutti i modelli con le specifiche complete",
  },
  picks: {
    title: "Il miglior generatore video IA per ogni lavoro",
    intro:
      "Non esiste un migliore in assoluto. Esiste il più adatto all'inquadratura. Sei lavori, i modelli adatti e i dati concreti di ciascuno.",
    factLine:
      "{{rate}} crediti/s · fino a {{max}} s · {{resolution}} · {{audio}} · {{frames}}",
    quality: {
      title: "La migliore qualità: l'inquadratura finale",
      body: "Quando la clip è il prodotto finito. Realismo cinematografico, fisica credibile, rifinitura. Stanno in cima alla fascia di prezzo, quindi perfeziona il prompt su un modello economico e poi fai il render qui.",
    },
    budget: {
      title: "Il più economico: bozze e volume",
      body: "Prova i prompt, lavora sul movimento, sforna contenuti social in quantità. Meno dettaglio, un conto molto più basso. La maggior parte dei tuoi tentativi va qui.",
    },
    long: {
      title: "Le clip più lunghe: un'unica ripresa continua",
      body: "Fino a {{longestSeconds}} secondi in una sola clip. Meno tagli, meno giunture. Imposta la durata nella pagina del generatore video; una richiesta dalla chat chiede {{seconds}} secondi.",
    },
    frames: {
      title: "Controllo del primo e dell'ultimo fotogramma",
      body: "Fornisci il primo fotogramma e l'ultimo, il modello riempie il movimento nel mezzo. Transizioni, presentazioni di prodotto, loop puliti. {{lastFrameCount}} modelli accettano un ultimo fotogramma.",
    },
    audio: {
      title: "Audio nativo nello stesso passaggio",
      body: "Immagine e audio in un'unica generazione: ambiente, effetti e, su alcuni modelli, dialoghi. Nessun passaggio audio separato, nessuna sincronizzazione a mano. {{audioCount}} modelli generano l'audio in modo nativo.",
    },
    editing: {
      title: "Specialisti: avatar, lip sync, editing",
      body: "Non servono per scene nuove da un prompt. Omnihuman 1.5 anima una persona da una foto e una traccia audio. Lipsync 2 adatta il labiale di un filmato esistente a una nuova voce. Gen4 Aleph modifica filmati esistenti: aggiunge o toglie oggetti, cambia stile, luce o angolo di ripresa.",
    },
  },
  versus: {
    title: "Testa a testa: i confronti più cercati",
    intro:
      "Quattro confronti che tornano sempre. Per cosa è fatto ogni modello e quando sceglierlo.",
    pairTitle: "{{a}} vs {{b}}",
    klingSeedance:
      "{{a}} è la scelta più conveniente della linea Kling 3: movimento vivace e convincente, audio nativo, primo e ultimo fotogramma, clip fino a {{aMax}} secondi. Il limite: 720p è il massimo. {{b}} arriva fino a 4K e accetta riferimenti che mantengono coerenti i personaggi ricorrenti da un'inquadratura all'altra. Al secondo: {{aRate}} crediti per {{a}}, {{bRate}} per {{b}}. Bozze e clip social: {{a}}. Inquadrature di una storia con lo stesso personaggio scena dopo scena: {{b}}.",
    veoSora:
      "{{a}} è il modello di punta di Google: realismo cinematografico, audio nativo con dialoghi ed effetti, primo e ultimo fotogramma, un'immagine come inquadratura iniziale, fino a 4K. {{b}} è quello di OpenAI, noto per la fisica credibile. Su questa piattaforma accetta solo testo e solo formato orizzontale. Durata massima: {{aMax}} secondi per {{a}}, {{bMax}} per {{b}}. Al secondo: {{aRate}} crediti contro {{bRate}}. Ti serve l'audio o un'immagine di partenza: {{a}}. Solo prompt testuale e ripresa più lunga: {{b}}.",
    hailuoWan:
      "{{a}} punta sulla nitidezza: output 2K, audio nativo, primo e ultimo fotogramma, clip fino a {{aMax}} secondi. {{b}} punta sulla durata: fino a {{bMax}} secondi in una ripresa, audio nativo, controllo dei fotogrammi, da 480p a 1080p, più una fascia economica a 480p per le bozze. Al secondo: {{aRate}} crediti per {{a}}, {{bRate}} per {{b}}. Inquadrature brevi e nitide: {{a}}. Riprese lunghe con poco budget: {{b}}.",
    grokGemini:
      "{{a}} è quello di xAI: da 480p a 1080p, primo fotogramma opzionale, niente audio, clip fino a {{aMax}} secondi. {{b}} è quello di Google: audio nativo, primo e ultimo fotogramma, da 360p fino a 4K, clip fino a {{bMax}} secondi. Al secondo: {{aRate}} crediti contro {{bRate}}. Audio e controllo dei fotogrammi: {{b}}. Clip mute e veloci di qualsiasi durata da un secondo in su: {{a}}.",
    verdict:
      "Nessun modello vince ogni lavoro. Parti economico: {{cheapestName}} costa {{minRate}} crediti al secondo. Ti serve l'audio? {{audioCount}} modelli lo generano in modo nativo. Ti serve fissare il finale? {{lastFrameCount}} accettano un ultimo fotogramma. Paga il premium solo per il render che tieni.",
  },
  chat: {
    title: "Crea un video da qualsiasi chat",
    intro:
      "Nessuna app separata, nessun nuovo account. Chiedilo in qualsiasi chat su {{appName}} e l'IA chiama il generatore video per te.",
    steps: {
      ask: {
        title: "Descrivi l'inquadratura",
        body: "Soggetto, movimento, camera, atmosfera. Parole semplici. «Una volpe corre nella neve fresca all'alba, carrellata bassa.» L'IA lo trasforma in una richiesta di generazione.",
      },
      model: {
        title: "Usa il modello predefinito o indicane uno",
        body: "L'impostazione video della tua skill sceglie il modello: {{defaultModel}}, a meno che tu non l'abbia cambiato. Ne vuoi un altro? Dillo nel prompt: «usa Kling 3.0». L'IA passa quel modello.",
      },
      image: {
        title: "Allega un'immagine per animarla",
        body: "Trascina un'immagine e diventa il fotogramma iniziale. Questo è image to video. Se il tuo modello non accetta immagini, il lavoro passa alla variante immagine di quel modello o al modello più economico che ne accetta una.",
      },
      lastFrame: {
        title: "Fissa l'ultimo fotogramma",
        body: "Allega una seconda immagine e di' che è il finale. Il modello anima dall'una all'altra. Funziona su {{lastFrameCount}} modelli, ed entrambi i fotogrammi devono essere immagini. Puoi anche aggiungere immagini, audio o video come riferimenti per guidare lo stile.",
      },
      result: {
        title: "Guardala e tienila",
        body: "La clip si riproduce direttamente nella chat e viene salvata nel tuo spazio. Nelle chat in incognito resta legata alla sessione del browser. Conta da circa un minuto a diversi minuti per clip.",
      },
    },
    toolPage:
      "Un compromesso. In chat l'IA non può impostare durata, risoluzione o proporzioni: ogni clip da chat chiede {{seconds}} secondi alla risoluzione predefinita del modello. Ti serve il controllo completo? La pagina del generatore video imposta modello, durata, proporzioni, risoluzione, primo e ultimo fotogramma e un prompt negativo.",
    toolLink: "Apri il generatore video",
  },
  pricing: {
    title: "Quanto costa qui il video IA",
    intro:
      "Crediti al secondo per il numero di secondi. Questa è tutta la formula. Un solo saldo paga tutti i modelli.",
    perSecond:
      "Ogni modello ha una tariffa al secondo: il prezzo del provider più il nostro ricarico del {{markup}}%, arrotondato per eccesso al decimo di credito. 1 credito = {{creditValue}}.",
    cheapest:
      "La clip da chat più economica al momento: {{cheapestClipName}}, {{cheapestClipCredits}} crediti ({{cheapestClipPrice}}). La tariffa più bassa: {{cheapestName}} a {{minRate}} crediti al secondo.",
    priciest:
      "La clip da chat più cara: {{priciestClipName}}, {{priciestClipCredits}} crediti ({{priciestClipPrice}}). La tariffa più alta: {{priciestName}} a {{maxRate}} crediti al secondo.",
    resolution:
      "Sui modelli che fanno pagare in base alla risoluzione, una risoluzione più alta costa di più al secondo. La tabella elenca quelle tariffe.",
    failed:
      "I crediti vengono scalati solo quando la clip è consegnata. Lavoro fallito, prompt rifiutato, timeout: non paghi nulla.",
    reported:
      "Le varianti servite tramite OpenRouter addebitano il costo effettivo comunicato dal provider più il ricarico, quindi l'addebito finale può discostarsi leggermente dalla tabella.",
    sub: "Piani mensili: quattro taglie, a partire da {{subCredits}} crediti per {{subPrice}}.",
    pack: "Pacchetti di crediti: una ricarica per gli abbonati, {{packCredits}} crediti a {{packPrice}}. Non scadono mai. Al momento: {{payment}}.",
    link: "Vedi piani e pacchetti di crediti",
  },
  watermark: {
    title: "Video IA senza filigrana",
    intro:
      "{{appName}} non stampa nulla sulla tua clip. Ricevi il file così com'è.",
    ours: "Nessuna filigrana, nessun logo, nessuna sovrimpressione da parte nostra. Scarichi il video esattamente come l'ha consegnato il modello.",
    provenance:
      "Alcuni laboratori inseriscono per conto loro marchi di provenienza invisibili o metadati. Google mette SynthID nell'output dei suoi modelli video. OpenAI aggiunge metadati C2PA alle clip di Sora. Questi vengono dal laboratorio, non da noi.",
    storage:
      "Ogni clip viene salvata nel tuo spazio. Nelle chat in incognito resta legata alla sessione del browser.",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro:
      "Il video è la modalità difficile dell'IA generativa. Conosci i confini prima di spendere.",
    time: "Una clip richiede da circa un minuto a diversi minuti. I lavori lunghi possono andare in timeout, e un timeout non costa nulla.",
    cost: "Il video è il tipo di media più costoso su {{appName}}. Fai le bozze su un modello economico e il render definitivo su uno premium.",
    filters:
      "La maggior parte dei modelli video arriva da grandi laboratori e passa dalla moderazione del provider. Contenuti sessuali espliciti, personaggi pubblici reali, minori o violenza possono essere rifiutati a monte. Il rifiuto è del provider, non nostro, e non ti costa nulla. I due modelli Seedance 2.5 Uncensored tolgono il filtro sulla nudità, anche se il controllo in uscita di ByteDance può ancora bloccare una clip, sempre senza costi.",
    chatControls:
      "In chat durata, risoluzione e proporzioni restano ai valori predefiniti. La pagina del generatore video le sblocca tutte.",
    snap: "Ogni modello supporta un suo insieme di durate. La richiesta viene arrotondata alla più vicina, quindi alcune clip da chat durano un po' più o un po' meno di {{seconds}} secondi.",
    legacy:
      "{{legacyCount}} modelli più vecchi non compaiono in questa tabella. Restano nell'elenco completo dei modelli.",
    callout:
      "I nostri modelli video senza censura sono Seedance 2.5 Uncensored e la sua versione Flash: nudità e scene sensuali sì, sesso esplicito attenuato. Ogni altro modello video passa dai filtri del suo provider.",
  },
  faq: {
    title: "Domande frequenti",
    best: {
      q: "Qual è il miglior generatore video IA?",
      a: "Quello adatto all'inquadratura. Realismo cinematografico con audio: Veo 3.1. Riprese lunghe e continue: Wan 3.0 o Seedance 2.5. Personaggi coerenti tra le scene: Seedance 2.0. Bozze economiche: {{cheapestName}}. Una persona che parla da una sola foto: Omnihuman 1.5. Tutti i {{modelCount}} girano su un unico saldo {{appName}}, quindi puoi cambiare a ogni clip.",
    },
    klingVsSeedance: {
      q: "Kling vs Seedance: quale è meglio?",
      a: "Servono a lavori diversi. Kling 3.0 Std è la scelta più conveniente: movimento vivace, audio nativo, controllo dei fotogrammi, massimo 720p. Seedance 2.0 costa di più al secondo e arriva a 4K, con riferimenti che mantengono coerente un personaggio da un'inquadratura all'altra. Bozze su Kling, inquadrature finali della storia su Seedance.",
    },
    imageToVideo: {
      q: "Come trasformo un'immagine in un video con l'IA?",
      a: "Allega l'immagine in qualsiasi chat e descrivi il movimento. Diventa il fotogramma iniziale. {{i2vCount}} modelli su {{modelCount}} accettano direttamente un'immagine; se il tuo no, il lavoro passa a una variante che la accetta. Sui modelli che lo supportano, aggiungi una seconda immagine come ultimo fotogramma.",
    },
    watermark: {
      q: "Esiste un generatore video IA senza filigrana?",
      a: "Sì. {{appName}} non aggiunge filigrane, loghi o sovrimpressioni. Scarichi il file così com'è. Alcuni laboratori inseriscono marchi invisibili per conto loro: SynthID di Google sui suoi modelli video, metadati C2PA sulle clip di Sora di OpenAI.",
    },
    cost: {
      q: "Quanto costa generare video con l'IA?",
      a: "Al momento da {{cheapestClipPrice}} a {{priciestClipPrice}} per clip da chat, a seconda del modello. Ogni modello ha una tariffa al secondo: prezzo del provider più un ricarico del {{markup}}%. 1 credito = {{creditValue}}. I lavori falliti non costano nulla.",
    },
    free: {
      q: "Posso creare video con l'IA gratis?",
      a: "I nuovi account ricevono crediti gratuiti. Il video è una delle cose più costose da generare, quindi bastano al massimo per poche clip. La clip più economica al momento è {{cheapestClipName}} a {{cheapestClipCredits}} crediti. Poi serve un piano, da {{subPrice}} al mese.",
    },
    length: {
      q: "Quanto può durare un video IA?",
      a: "Fino a {{longestSeconds}} secondi in una clip, con {{longestName}}. La maggior parte dei modelli si ferma molto prima. Una richiesta dalla chat chiede {{seconds}} secondi; imposta una durata maggiore nella pagina del generatore video.",
    },
    uncensored: {
      q: "Esiste un generatore video IA senza censura?",
      a: "Sì, per nudità e scene sensuali: Seedance 2.5 Uncensored e Seedance 2.5 Flash Uncensored, dopo una conferma una tantum della maggiore età. Il sesso esplicito esce attenuato, e non fingiamo il contrario. Gli altri modelli video stanno nella nostra fascia aperta, dietro i filtri dei loro provider. Per contenuti pienamente espliciti usa i nostri {{uncensoredImageCount}} modelli di immagini o {{uncensoredChatCount}} modelli di chat senza censura (modelli abliterati più UncensoredLM).",
    },
    imageLink: "Generatore di immagini IA senza censura: modelli e prezzi",
    abliteratedLink: "Modelli abliterati online: provali nel browser",
    noSignUpLink: "Chat IA senza censura e senza registrazione: crediti ospite",
    apiLink: "API IA senza censura: compatibile con OpenAI e Anthropic",
    faqLink: "FAQ sull'IA senza censura: risposte dirette",
    modelsLink: "Sfoglia tutti i modelli con specifiche e prezzi",
    pricingLink: "Vedi piani e prezzi",
  },
  partners: {
    body: "Crei contenuti video con l'IA? Il programma partner di {{appName}} ti paga una quota ricorrente su ogni pagamento che porti.",
    link: "Entra nel programma partner",
  },
  cta: {
    title: "Scegli un modello. Crea l'inquadratura.",
    subtitle:
      "Controllo completo nella pagina del generatore video: modello, durata, proporzioni, risoluzione, fotogrammi. Oppure chiedi e basta in qualsiasi chat su {{appName}}.",
    generate: "Genera un video",
    models: "Sfoglia tutti i modelli",
  },
};
