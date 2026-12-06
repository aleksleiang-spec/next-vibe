import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generatore di immagini IA senza censura: prova gratis",
    description:
      "{{uncensoredCount}} modelli di immagini senza censura, anche per il fotoritocco. Niente sfocature, prezzo per immagine in chiaro, crediti gratis per iniziare.",
    category: "Confronto modelli",
    imageAlt:
      "{{appName}}: generatori di immagini IA senza censura a confronto",
    keywords:
      "generatore immagini IA senza censura, generatore immagini AI senza restrizioni, generatore immagini AI NSFW, editing immagini senza censura, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, prezzo per immagine IA, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto modelli",
    readTime: "8 min di lettura",
    title:
      "Generatore di immagini IA senza censura: niente sfocature, prezzi live",
    subtitle:
      "{{modelCount}} modelli di immagini da {{labCount}} laboratori su un solo saldo, {{uncensoredCount}} senza censura. Cosa fa ognuno, quanto costa a immagine e dove non arriva.",
  },
  intro: {
    lead: "{{appName}} offre {{uncensoredCount}} modelli di immagini IA senza censura accanto a {{openCount}} aperti e {{mainstreamCount}} mainstream, da {{uncensoredPrice}} per immagine senza censura. Niente sfocature. Provali nel browser con {{guestCredits}} crediti ospite gratis al mese, senza registrazione, oppure usa gli stessi modelli tramite l'API immagini /v1 con qualsiasi piano da {{subPrice}} al mese. Per la chat, lo stesso saldo dà accesso a modelli abliterati e a UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream.",
    p2: "Quale usare? Chroma per immagini senza censura in qualsiasi stile, Lustify per corpi fotorealistici, Qwen Edit Uncensored per modificare una foto che hai già. Qui sotto: tutti i modelli disponibili a confronto con livello di filtro e prezzo reale per immagine, le scelte per ogni lavoro e come creare o modificare un'immagine da una chat o dalla pagina del generatore di immagini.",
  },
  exists: {
    title: "Esiste un generatore di immagini IA senza censura?",
    intro:
      "Sì. Qui girano {{uncensoredCount}} modelli di immagini senza censura, elencati nella nostra pagina modelli dal vivo, senza sfocature aggiunte da noi. Due creano immagini dal testo, due modificano un'immagine che fornisci tu. Scegli tu il livello di filtro per ogni immagine; i modelli mainstream mantengono i filtri dei rispettivi provider.",
    models: {
      lustify:
        "Immagini fotorealistiche per adulti. Fatto per corpi e pelle. Debole con il testo nelle immagini e con le scene complesse.",
      chroma:
        "Pesi aperti, riaddestrato senza censura. Prompt lunghi, tanti stili artistici, contenuti espliciti compresi.",
      qwenEdit:
        "Editing senza censura. Dagli un'immagine e un'istruzione: cambia i vestiti, lo stile o l'intera scena.",
      fireRed:
        "Modifiche precise. Cambia quello che descrivi e lascia intatto il resto dell'immagine.",
      other:
        "Modello di immagini senza censura. Guarda la pagina del modello per capire in cosa eccelle.",
    },
    consent:
      "I modelli senza censura sono per adulti. La prima volta che ne usi uno confermi di avere almeno 18 anni. Una volta sola. Da lì in poi decidi tu cosa crei, non un'azienda.",
  },
  levels: {
    title: "Cosa significano i livelli di filtro per le immagini",
    intro: "Ogni modello di immagini ha uno di questi tre livelli.",
    mainstream:
      "Mainstream ({{mainstreamCount}} modelli): OpenAI e Recraft. Filtri severi. Ottimi per testo e design, inutili per tutto ciò che un team di brand safety segnalerebbe.",
    open: "Aperti ({{openCount}} modelli): FLUX, Seedream, Qwen, Grok Imagine, Wan e altri. Filtri più leggeri, vanno bene per arte cupa e temi adulti, ma non per contenuti espliciti.",
    uncensored:
      "Senza censura ({{uncensoredCount}} modelli): nessuno strato di censura da parte nostra. Modelli di immagini senza censura dedicati nella nostra pagina modelli dal vivo, costruiti per contenuti espliciti quando scegli questo livello.",
    p1: "Scegli il livello per ogni immagine, non per l'account. Ti serve una foto prodotto pulita? Usa un modello aperto. Ti serve la scena che la tua storia richiede davvero? Usa un modello senza censura. Stesso saldo, stessa chat.",
  },
  table: {
    title: "Tutti i {{modelCount}} modelli di immagini a confronto",
    intro:
      "Prima quelli senza censura, poi gli aperti, poi i mainstream. In ogni livello, dal più economico al più caro. I prezzi includono il nostro ricarico del {{markup}}%. 1 credito = {{creditValue}}.",
    colModel: "Modello",
    colFilter: "Livello di filtro",
    colInput: "Input",
    colCredits: "Crediti / immagine",
    colPrice: "Prezzo / immagine",
    inputText: "Testo",
    inputEdit: "Testo o immagine",
    perUnit: "{{perUnit}} immagini per {{unit}}",
    footnote:
      "«Testo o immagine» significa che il modello accetta un'immagine di riferimento: modifiche, image to image, personaggi coerenti. Il prezzo è quello del formato predefinito; alcuni modelli costano di più per i formati grandi. I modelli fatturati a token invece che a immagine si trovano nell'elenco completo dei modelli.",
    allModels: "Vedi tutti i modelli con le specifiche complete",
  },
  picks: {
    title: "Il miglior generatore di immagini IA per ogni lavoro",
    intro:
      "Nessun modello vince su tutto. Sei lavori, i modelli adatti e i dati concreti di ciascuno.",
    factLine:
      "{{credits}} crediti ({{price}}) · {{perUnit}} per {{unit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Senza censura: esplicito e tabù",
      body: "Dal testo, niente sfocato. Chroma per la varietà: illustrazione, pittura, fantasy, prompt lunghi e dettagliati. Lustify per corpi fotorealistici. Sono entrambi tra i modelli più economici della piattaforma.",
    },
    uncensoredEdit: {
      title: "Senza censura: modifica la tua immagine",
      body: "Carica un'immagine e di' cosa cambiare. Qwen Edit Uncensored è quello indicato per i contenuti espliciti. FireRed è quello preciso. Sulle modifiche difficili, provali tutti e due.",
    },
    cheap: {
      title: "Il più economico: bozze e volume",
      body: "Miniature, moodboard, prove di prompt prima del render vero. {{cheapestName}} costa {{cheapestCredits}} crediti, {{cheapestPerUnit}} immagini per {{unit}}.",
    },
    quality: {
      title: "Il miglior dettaglio: il render finale",
      body: "Quando l'immagine è il prodotto finito. Dettagli più nitidi, più fedeltà al prompt. Fai le bozze con un modello economico e il render definitivo qui.",
    },
    text: {
      title: "Testo nell'immagine: poster, loghi, pubblicità",
      body: "La maggior parte dei modelli storpia le lettere. Questi no. Recraft è fatto per il design. GPT Image tiene intatti i layout densi. Qwen Image 3 Pro è l'opzione aperta. Hanno tutti dei filtri.",
    },
    references: {
      title: "Immagini di riferimento e personaggi coerenti",
      body: "Stessa faccia, stesso prodotto, scatto dopo scatto. Questi modelli accettano una o più immagini di riferimento. Qui {{editCount}} modelli accettano un'immagine come input.",
    },
  },
  chat: {
    title: "Crea un'immagine da qualsiasi chat",
    intro:
      "Nessuna app separata. Chiedila in qualsiasi chat su {{appName}} e l'IA chiama il generatore di immagini per te.",
    steps: {
      ask: {
        title: "Descrivi l'immagine",
        body: "Soggetto, stile, luce, inquadratura. Parole semplici. Il prompt di generazione lo scrive l'IA.",
      },
      model: {
        title: "Usa il modello predefinito o indicane uno",
        body: "L'impostazione immagini della tua skill sceglie il modello: {{defaultModel}}, a meno che tu non l'abbia cambiato. Ne vuoi un altro? Dillo: «usa FLUX.3».",
      },
      edit: {
        title: "Allega un'immagine per modificarla",
        body: "Trascina un'immagine e di' cosa cambiare. Per modificare serve un modello che accetti immagini, come Qwen Edit Uncensored o Seedream. I modelli solo testo non vedono la tua immagine.",
      },
      result: {
        title: "Guardala e tienila",
        body: "L'immagine compare nella chat in pochi secondi e viene salvata nel tuo spazio. Continua a scrivere per rifinirla.",
      },
    },
    toolPage:
      "Vuoi il controllo completo? La pagina del generatore di immagini imposta direttamente modello, formato, proporzioni e qualità.",
    toolLink: "Apri il generatore di immagini",
    roleplayLink:
      "Illustrazioni dei personaggi per il tuo roleplay: la guida al roleplay senza censura",
  },
  pricing: {
    title: "Quanto costa qui un'immagine IA",
    intro: "Crediti per immagine. Un solo saldo paga tutti i modelli.",
    perImage:
      "Ogni modello ha un prezzo per immagine: quanto ci fattura il provider più il nostro ricarico, arrotondato per eccesso al decimo di credito. 1 credito = {{creditValue}}.",
    range:
      "Il più economico al momento: {{cheapestName}} a {{cheapestPrice}}. Il senza censura più economico: {{uncensoredName}} a {{uncensoredPrice}}. Il più caro: {{priciestName}} a {{priciestPrice}}.",
    failed:
      "I crediti vengono scalati solo quando l'immagine è consegnata. Lavoro fallito o rifiuto del provider: non paghi nulla.",
    free: "Gratis: {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Con {{uncensoredName}} sono {{freeUncensoredImages}} immagini al mese senza spendere nulla.",
    sub: "Piani mensili: quattro taglie, a partire da {{subCredits}} crediti per {{subPrice}}.",
    pack: "Pacchetti di crediti: una ricarica per gli abbonati, {{packCredits}} crediti a {{packPrice}}. Non scadono mai. Al momento: {{payment}}.",
    link: "Vedi piani e pacchetti di crediti",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Conosci i confini prima di spendere.",
    textOnly:
      "I due generatori senza censura accettano solo testo. Per modificare senza censura un'immagine che hai già, passa a un modello di editing senza censura.",
    specialists:
      "I modelli senza censura sono specialisti. Per tipografia, loghi e foto prodotto pulite, i modelli mainstream e aperti sono migliori.",
    upstream:
      "I modelli aperti e mainstream passano dalla moderazione dei rispettivi provider. Se uno rifiuta, non costa nulla. Passa a un modello senza censura invece di riformulare.",
    video:
      "Il video è un'altra storia. Tutti i modelli video qui vengono da laboratori mainstream, con i filtri dei rispettivi provider. Il senza censura si ferma alle immagini statiche.",
    law: "Senza censura significa senza rete di sicurezza. Quello che crei e pubblichi è responsabilità tua, e la legge del paese in cui vivi vale comunque. Le immagini sessuali di minori sono illegali ovunque. In molti paesi lo sono anche le immagini sessuali di una persona reale create senza il suo consenso.",
    callout:
      "Gli adulti decidono cosa guardare. Noi ti diamo gli strumenti e i fatti, non una predica.",
  },
  faq: {
    title: "Domande frequenti",
    exists: {
      q: "Esiste un generatore di immagini IA senza restrizioni?",
      a: "Sì. {{appName}} offre {{uncensoredCount}} modelli di immagini senza censura nella nostra pagina modelli dal vivo: Chroma e Lustify creano immagini dal testo, Qwen Edit Uncensored e FireRed modificano le tue immagini. Scegli tu il livello di filtro per ogni immagine; i modelli mainstream mantengono i propri filtri. Una conferma 18+ una tantum sblocca il livello senza censura.",
    },
    best: {
      q: "Qual è il miglior modello di immagini senza censura?",
      a: "Dipende dall'immagine. Chroma copre la gamma di stili più ampia e regge i prompt lunghi. Lustify è fatto per corpi fotorealistici. Per ritoccare una tua foto, Qwen Edit Uncensored, oppure FireRed per modifiche precise. Il più economico senza censura adesso: {{uncensoredName}}, a {{uncensoredPrice}} per immagine.",
    },
    free: {
      q: "Esiste un generatore di immagini IA senza censura gratis?",
      a: "Puoi iniziare gratis. {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. {{uncensoredName}} costa {{uncensoredCredits}} crediti per immagine. Poi serve un piano, da {{subPrice}} al mese.",
    },
    cheapest: {
      q: "Qual è il generatore di immagini IA più economico?",
      a: "Al momento {{cheapestName}}: {{cheapestCredits}} crediti ({{cheapestPrice}}) per immagine. Tutti i {{modelCount}} prezzi sono nella tabella qui sopra, letti in tempo reale dal nostro registro modelli.",
    },
    edit: {
      q: "Posso modificare una foto con un modello senza censura?",
      a: "Sì. Allega l'immagine in una chat, descrivi la modifica e indica Qwen Edit Uncensored o FireRed. I modelli di editing mainstream e aperti applicano i filtri dei rispettivi provider.",
    },
    consent: {
      q: "Perché devo confermare di avere 18 anni?",
      a: "I modelli senza censura possono generare contenuti espliciti. Confermi una volta di essere maggiorenne e basta. Niente documenti da caricare, niente avvisi ripetuti.",
    },
    watermark: {
      q: "Le immagini hanno una filigrana?",
      a: "Non da parte nostra. Nessun logo, nessuna sovrimpressione. Alcuni laboratori inseriscono per conto loro dati di provenienza invisibili; quelli vengono dal laboratorio.",
    },
    api: {
      q: "Posso generare immagini tramite API?",
      a: "Sì. L'API compatibile con OpenAI serve gli stessi modelli di immagini su POST /v1/images/generations e POST /v1/images/edits, inclusi quelli senza censura dopo una conferma 18+ una tantum. Qualsiasi acquisto sblocca le chiavi API, piani da {{subPrice}} al mese.",
    },
    videoLink: "Generatore video IA senza censura? Tutti i modelli a confronto",
    abliteratedLink: "Modelli abliterati online: provali nel browser",
    noSignUpLink: "Chat IA senza censura e senza registrazione: crediti ospite",
    apiLink: "API IA senza censura: compatibile con OpenAI e Anthropic",
    faqLink: "FAQ sull'IA senza censura: risposte dirette",
    chatLink: "Leggi la guida a tutti i modelli di chat senza censura",
  },
  partners: {
    body: "Gestisci un canale o una community sull'arte con l'IA? Il programma partner di {{appName}} paga una quota ricorrente su ogni pagamento che porti.",
    link: "Scopri il programma partner",
  },
  cta: {
    title: "Scegli un modello. Crea l'immagine.",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account. Senza censura, aperti o mainstream, un'immagine alla volta.",
    generate: "Genera un'immagine",
    models: "Vedi tutti i modelli",
  },
};
