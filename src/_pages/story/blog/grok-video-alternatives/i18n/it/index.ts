import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternative a Grok Imagine per i video | {{appName}}",
    description:
      "Grok Imagine vs Wan 3.0, Seedance, Hailuo e Veo: primo e ultimo fotogramma, riferimenti, clip lunghe e montaggio. Wan 3.0 è davvero senza censura?",
    category: "Guida ai media",
    imageAlt:
      "Grok Imagine accanto alle alternative, confrontate per controllo",
    keywords:
      "alternativa a Grok per video, alternativa Grok Imagine, Grok video alternativa, Wan 3.0 senza censura, Wan 3.0 uncensored, video IA primo e ultimo fotogramma, video IA immagine di riferimento, Seedance vs Grok, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai media",
    readTime: "9 min di lettura",
    title:
      "Alternative a Grok Imagine per i video: quale modello, quale controllo",
    subtitle:
      "Cosa fa Grok Imagine su xAI, cosa fa qui e {{count}} alternative ordinate per il controllo che ti serve davvero.",
  },
  intro: {
    lead: "Chi cerca un'alternativa a Grok per i video di solito sente la mancanza di una cosa sola: fissare l'ultimo fotogramma, una ripresa più lunga, un riferimento che tenga un volto o modificare un clip che ha già. Una parte di questo Grok Imagine la offre sull'API di xAI. Questa guida mostra quali altri modelli video lo fanno e quali girano oggi su {{appName}}.",
    p2: "Prima: cosa offre Grok Imagine secondo la documentazione di xAI. Poi una tabella in tempo reale con {{grokName}} e {{count}} alternative dal nostro registro, i controlli confrontati uno per uno, un input di esempio e una risposta netta alla domanda più cercata: Wan 3.0 è senza censura?",
  },
  grok: {
    title: "Cosa fa Grok Imagine su xAI",
    intro:
      "Dalla documentazione dell'API di xAI. Non tutto funziona presso ogni provider.",
    modes:
      "Testo in video, immagine in video (l'immagine diventa il primo fotogramma) e riferimenti in video: fino a 14 immagini di riferimento su grok-imagine-video-1.5, fino a 7 sul modello classico.",
    frames:
      "Sui modelli 1.5: un ultimo fotogramma, primo e ultimo fotogramma e fino a 4 fotogrammi chiave in momenti precisi. Il modello classico rifiuta ultimo fotogramma e fotogrammi chiave.",
    reference:
      "Audio di riferimento: fino a 3 voci predefinite. L'audio proprio è riservato a partner fidati.",
    edit: "Montaggio ed estensione passano dal grok-imagine-video classico. Modifica clip fino a 8,7 secondi e restituisce al massimo 720p. Le estensioni aggiungono da 2 a 10 secondi.",
    specs:
      "Clip da 1 a 15 secondi, da 480p a 1080p, 9 formati, traccia audio di default. Nessun parametro di camera o di movimento: il movimento nasce dal prompt.",
    hereFirstOnly:
      "Su {{appName}}, {{grokName}} gira su una rotta che accetta solo il primo fotogramma, fino a {{grokMax}} secondi. Ultimo fotogramma, fotogrammi chiave, riferimenti multi-immagine, montaggio ed estensione sono funzioni dell'API xAI che per Grok non inoltriamo. Le alternative qui sotto coprono primo e ultimo fotogramma, riprese lunghe e montaggio con lo stesso saldo.",
    hereBookends:
      "Su {{appName}}, {{grokName}} accetta primo e ultimo fotogramma, fino a {{grokMax}} secondi. Fotogrammi chiave, riferimenti multi-immagine, montaggio ed estensione sono funzioni dell'API xAI che per Grok non inoltriamo.",
  },
  table: {
    title: "Grok Imagine e {{count}} alternative a colpo d'occhio",
    intro:
      "In tempo reale dal nostro registro video. Clicca un nome per la pagina del modello.",
    colModel: "Modello",
    colFirst: "Primo fotogramma",
    colLast: "Ultimo fotogramma",
    colFootage: "Modifica video",
    colAudio: "Audio nativo",
    colMax: "Clip più lungo",
    colPrice: "Un clip",
    yes: "Sì",
    no: "No",
    seconds: "{{seconds}} s",
    clip: "{{price}} ({{seconds}} s)",
    footnote:
      "Le colonne su fotogrammi, video e audio mostrano cosa inoltrano oggi le nostre rotte, non ogni funzione di un laboratorio. Un clip è la durata predefinita di una richiesta, margine incluso. Clip più lungo è il massimo per richiesta.",
  },
  controls: {
    title: "Scegli in base al controllo che ti serve",
    intro: "Sei funzioni che mancano in Grok. Chi le ha.",
    bookendsTitle: "Fotogramma iniziale e finale",
    bookends:
      "Qui {{bookendNames}} accettano primo e ultimo fotogramma. Tu fissi dove l'inquadratura inizia e finisce, il modello riempie il movimento in mezzo. Grok Imagine 1.5 lo fa sull'API di xAI, non sulla nostra rotta.",
    longTitle: "Riprese lunghe in un'unica clip",
    long: "Il clip singolo più lungo qui: {{longestName}}, fino a {{longestSeconds}} secondi. Modelli per riprese lunghe in questa lista: {{longNames}}. Grok Imagine si ferma a 15 secondi.",
    referenceTitle: "Riferimenti per volti, stile e voce",
    reference:
      "Cosa documentano i laboratori: Grok Imagine 1.5 accetta fino a 14 immagini di riferimento. Alibaba indica più immagini, video e audio di riferimento per Wan 3.0. L'API H3 di MiniMax accetta fino a 9 immagini, 3 video e 3 audio di riferimento, ma non insieme all'immagine in video. ByteDance dichiara che Seedance 2.0 usa immagini, audio e video come riferimento.",
    referenceHere:
      "Qui il generatore video accetta file di riferimento: un'immagine, un clip o un audio. Sulle rotte servite tramite OpenRouter li inoltriamo come riferimento e il modello decide come usarli. Non pubblichiamo ancora il supporto modello per modello, quindi prova prima con un clip breve ed economico. Se imposti anche il primo o l'ultimo fotogramma, i fotogrammi hanno la precedenza e il lavoro parte come immagine in video.",
    motionTitle: "Camera e movimento",
    motion:
      "Nessuna delle API che abbiamo letto ha un parametro per il percorso della camera. Il movimento nasce dal prompt: indica movimento, velocità e direzione. ByteDance dichiara che Seedance 2.0 può riprendere il movimento di camera da un video di riferimento.",
    editTitle: "Modificare un clip che hai già",
    edit: "{{editNames}} accettano filmati esistenti come input. Servono a cambiare un clip invece di generarne uno nuovo.",
    audioTitle: "Audio nello stesso passaggio",
    audio:
      "{{audioNames}} possono restituire l'audio insieme al video. Su xAI, Grok Imagine aggiunge una traccia audio di default.",
  },
  example: {
    title: "Esempio: un'inquadratura con fotogramma iniziale e finale",
    intro: "Un lavoro con entrambi i fotogrammi fissati, scritto come input.",
    filename: "inquadratura-due-fotogrammi.txt",
    prompt:
      "Primo fotogramma: foto di un porto vuoto all'alba (tuo file)\nUltimo fotogramma: lo stesso porto con un peschereccio rosso al pontile (tuo file)\nPrompt: Lenta carrellata in avanti dalla punta del pontile. Un peschereccio rosso entra da sinistra e attracca. Gabbiani, vento leggero, acqua calma. Nessuna persona in scena.\nDurata: 8 secondi. Formato: 16:9.",
    step1:
      "Apri il generatore video e scegli un modello con Sì in entrambe le colonne dei fotogrammi.",
    step2:
      "Carica le due foto come primo e ultimo fotogramma, incolla il prompt.",
    step3:
      "Fai la bozza alla durata più breve sul modello adatto più economico, poi genera la versione buona.",
    illustrative:
      "È un input di esempio scritto da noi. Non mostriamo nessun clip generato: il risultato cambia con il modello e con ogni esecuzione.",
  },
  wan: {
    title: "Wan 3.0 è senza censura?",
    intro: "No. Tre fatti spiegano perché.",
    weights:
      "Wan 3.0 è disponibile solo via API. Alibaba lo offre in Model Studio come wan3.0-video e wan3.0-video-prime: da 2 a 30 secondi, fino a 1080p, con audio.",
    open: "Non esistono pesi di Wan 3.0 da scaricare. Il GitHub Wan-Video di Alibaba non ha un repository di Wan 3.0 al {{date}}. Il modello di generazione Wan aperto più recente lì è Wan 2.2, con licenza Apache 2.0.",
    here: "Wan 3.0 gira qui su una rotta ospitata, fino a {{wanMax}} secondi, con primo e ultimo fotogramma e audio. Come ogni modello video qui, passa dalla moderazione del suo provider.",
    callout:
      "Senza censura su {{appName}} significa modelli di chat e di immagini. Il video gira su modelli mainstream con i filtri dei loro provider, Wan 3.0 compreso. Solo pesi aperti sul tuo hardware girano senza la moderazione di un provider.",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Da sapere prima di spendere crediti.",
    filters:
      "Ogni modello video qui viene da un laboratorio mainstream e passa dalla moderazione del suo provider. Contenuti sessuali espliciti, personaggi pubblici reali, minori e violenza esplicita possono essere rifiutati a monte. Un lavoro fallito non costa nulla.",
    reference:
      "I file di riferimento devono essere raggiungibili dal provider. Un link a una pagina web o a un host bloccato fallisce.",
    time: "Un clip richiede da circa un minuto a diversi minuti.",
    changes:
      "Le API video cambiano in fretta. Le funzioni dei laboratori qui sopra sono state verificate il {{date}}. Controlla la loro documentazione prima di farci affidamento.",
  },
  faq: {
    title: "Domande frequenti",
    best: {
      q: "Qual è la migliore alternativa a Grok per i video?",
      a: "Quella con il controllo che ti manca. Primo e ultimo fotogramma: {{bookendNames}}. Riprese lunghe: {{longestName}}, fino a {{longestSeconds}} secondi. Modifica di clip esistenti: {{editNames}}. Tutti girano con un unico saldo {{appName}}.",
    },
    bookends: {
      q: "Esiste un'alternativa a Grok Imagine con primo e ultimo fotogramma?",
      a: "Sì. Qui {{bookendNames}} li accettano entrambi. Grok Imagine 1.5 lo supporta sull'API di xAI.",
    },
    here: {
      q: "Posso usare Grok Imagine per i video su {{appName}}?",
      a: "Sì. {{grokName}} gira qui, fino a {{grokMax}} secondi, con un'immagine come primo fotogramma. Fotogrammi chiave, riferimenti multi-immagine, montaggio ed estensione sono funzioni di xAI che per Grok non inoltriamo.",
    },
    wan: {
      q: "Wan 3.0 è senza censura?",
      a: "No. Wan 3.0 è un modello API ospitato da Alibaba, senza pesi pubblici. Ogni provider lo esegue con moderazione, noi compresi. Senza censura su {{appName}} significa modelli di chat e di immagini.",
    },
    local: {
      q: "Posso eseguire Wan 3.0 in locale?",
      a: "Al {{date}} no: il GitHub Wan-Video di Alibaba non contiene pesi di Wan 3.0. Il modello di generazione Wan aperto più recente lì è Wan 2.2, con licenza Apache 2.0.",
    },
    reference: {
      q: "Quale modello video accetta un video di riferimento?",
      a: "Sulle API dei laboratori: Wan 3.0 e MiniMax H3 accettano video di riferimento e, secondo ByteDance, Seedance 2.0 ne riprende il movimento di camera. Qui i clip di riferimento passano sulle rotte OpenRouter. Prova con un clip breve, perché non pubblichiamo ancora il supporto per modello.",
    },
    compareLink: "Tutti i generatori video IA di qui, a confronto",
    grokChatLink: "Alternative a Grok per la chat",
    imageLink: "Generatore di immagini IA senza censura: modelli e prezzi",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fatti esterni di questa pagina, verificati il {{date}}. Supporto dei fotogrammi, durate e prezzi vengono dal nostro registro video.",
    xaiGeneration:
      "Documentazione xAI, generazione video: modelli, da 1 a 15 secondi, risoluzioni, formati, ultimo fotogramma e fotogrammi chiave su 1.5, audio di default, montaggio ed estensione.",
    xaiReference:
      "Documentazione xAI, riferimenti in video: fino a 14 immagini di riferimento su 1.5, 7 sul classico, voci di riferimento predefinite.",
    wanDocs:
      "Alibaba Cloud Model Studio, generazione video: wan3.0-video e wan3.0-video-prime, primo e ultimo fotogramma, riferimenti, da 2 a 30 secondi, audio.",
    wanGithub:
      "Wan-Video su GitHub: repository aperti fino a Wan 2.2 (Apache 2.0), nessun Wan 3.0.",
    minimax:
      "Documentazione API di MiniMax, generazione video V2: primo e ultimo fotogramma, fino a 9 immagini, 3 video e 3 audio di riferimento.",
    seedance:
      "ByteDance Seed, Seedance 2.0: riferimenti di immagine, audio e video per recitazione, luce, ombra e movimento di camera.",
    openrouter:
      "Documentazione OpenRouter, generazione video: immagini dei fotogrammi e input di riferimento, i fotogrammi hanno la precedenza.",
    own: "Dalla nostra parte: il registro dei modelli video e la logica di rotte e addebiti del generatore, letti in tempo reale quando la pagina viene generata.",
  },
  cta: {
    title: "Scegli il controllo. Gira l'inquadratura.",
    subtitle:
      "Ogni modello della tabella gira nel generatore video con un unico saldo. Bozze economiche, versione buona alla fine.",
    create: "Apri il generatore video",
    models: "Confronta tutti i modelli",
  },
};
