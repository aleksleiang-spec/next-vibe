import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  compareHub: {
    title: "Confronta i modelli IA",
    description:
      "Modelli IA tradizionali, aperti e senza censura a confronto diretto: prezzo a messaggio, finestra di contesto, funzioni e filtri.",
  },
  meta: {
    category: "Modelli IA",
    index: {
      title: "{{count}} modelli IA top e senza censura: prezzi | {{appName}}",
      description:
        "Confronta modelli IA mainstream, open e senza censura, più immagini, video e voce su {{appName}}. Prezzi reali per messaggio, contesto e crediti gratis.",
      imageAlt: "Catalogo dei modelli IA su {{appName}}",
      keywords:
        "modelli IA, confronto LLM, IA senza censura, IA open source, prezzi IA, {{appName}}",
    },
    model: {
      title: "{{model}} online: chat, prezzo e API | {{appName}}",
      titleShort: "{{model}} online: chat, prezzo e API",
      titleMin: "{{model}}: chat online",
      titleUncensored: "{{model}} senza censura: chat online | {{appName}}",
      titleUncensoredShort: "{{model}} senza censura: chat online",
      titleLegacyLab: "{{lab}} {{model}} (ora {{successor}}): chat online",
      titleLegacy: "{{model}} (ora {{successor}}): chat online | {{appName}}",
      titleLegacyShort: "{{model}} (ora {{successor}}): chat online",
      titleLegacyMin: "{{model}}, ora {{successor}}: chat",
      titleLegacyNoSuccessor:
        "{{model}}: prezzo, contesto e alternative | {{appName}}",
      titleLegacyNoSuccessorShort: "{{model}}: prezzo, contesto e alternative",
      description:
        "Chatta con {{model}} di {{lab}} online, senza installare nulla, o via API: {{input}} in ingresso e {{output}} in uscita per 1M di token, contesto di {{context}}. {{hook}}",
      descriptionFlat:
        "Chatta con {{model}} di {{lab}} online, senza installare nulla, o via API: circa {{credits}} crediti ({{money}}) a messaggio, contesto di {{context}}. {{hook}}",
      descriptionUncensored:
        "Chat IA senza censura con {{model}} online, senza installare nulla, o via API: {{input}} in ingresso e {{output}} in uscita per 1M di token, contesto di {{context}}. {{hook}}",
      descriptionUncensoredFlat:
        "Chat IA senza censura con {{model}} online, senza installare nulla, o via API: circa {{credits}} crediti ({{money}}) a messaggio, contesto di {{context}}. {{hook}}",
      descriptionLegacy:
        "Usa {{successor}} (successore di {{lab}} {{model}}) online su {{appName}}: contesto {{context}}, ~{{credits}} crediti/msg e modelli IA senza censura.",
      descriptionLegacyNamed:
        "Usa {{successor}} (successore di {{model}}) online su {{appName}}: contesto {{context}}, ~{{credits}} crediti/msg e modelli IA senza censura.",
      descriptionLegacyNoSuccessor:
        "{{model}} di {{lab}} è un modello superato. Contesto di {{context}}, circa {{credits}} crediti a messaggio. Specifiche, prezzo e alternative di oggi.",
      titleUncensoredNamed:
        "{{model}}: chat online, prova gratis | {{appName}}",
      titleUncensoredNamedShort: "{{model}}: chat online, prova gratis",
      hookGuest: "Crediti gratuiti, senza registrazione.",
      hookAccount: "Crediti gratuiti con un account.",
      hookPaid: "Paghi in crediti, messaggio per messaggio.",
      hookAdult: "{{hook}} Verifica 18+ una volta sola.",
      descriptionShort:
        "Chatta con {{model}} online o via API: circa {{credits}} crediti a messaggio, finestra di contesto {{context}}. {{hook}}",
      descriptionUncensoredShort:
        "Chat IA senza censura con {{model}} online o via API: circa {{credits}} crediti a messaggio, contesto di {{context}}. {{hook}}",
      descriptionUncensoredNamed:
        "Chatta con {{model}} online, senza installare nulla, o via API: {{input}} in ingresso e {{output}} in uscita per 1M di token, contesto di {{context}}. {{hook}}",
      descriptionUncensoredNamedFlat:
        "Chatta con {{model}} online, senza installare nulla, o via API: circa {{credits}} crediti ({{money}}) a messaggio, contesto di {{context}}. {{hook}}",
      descriptionUncensoredNamedShort:
        "Chatta con {{model}} online o via API: circa {{credits}} crediti a messaggio, contesto di {{context}}. {{hook}}",
      descriptionLegacyShort:
        "Usa {{successor}} al posto di {{model}} su {{appName}}: contesto {{context}}, ~{{credits}} crediti/msg e modelli IA senza censura.",
      descriptionLegacyNoSuccessorShort:
        "{{model}} di {{lab}} è un modello superato. Contesto di {{context}}, circa {{credits}} crediti a messaggio. Ecco con cosa sostituirlo.",
      imageAlt: "{{model}} su {{appName}}",
      keywords:
        "{{model}}, prezzo {{model}}, API {{model}}, finestra di contesto {{model}}, IA di {{lab}}, {{appName}}",
    },
    media: {
      title: "{{model}} online: {{money}} per {{unit}} | {{appName}}",
      titleShort: "{{model}} online: {{money}} per {{unit}}",
      titleMin: "Prova {{model}} online",
      titleNoPrice:
        "{{model}}: prezzo e uso dell’IA per {{type}} | {{appName}}",
      titleNoPriceShort: "{{model}}: prezzo e uso dell’IA per {{type}}",
      description:
        "{{model}} di {{lab}} ({{type}}) online: {{credits}} crediti ({{money}}) per {{unit}}. Input: {{inputs}}. Nel browser o dalla chat. {{hook}}",
      descriptionNoPrice:
        "{{model}} di {{lab}} ({{type}}), categoria {{tier}}. Prezzo reale in crediti a ogni utilizzo. Usalo nel generatore o dalla chat. Crediti gratis per iniziare.",
      descriptionShort:
        "{{model}} di {{lab}} online: {{credits}} crediti ({{money}}) per {{unit}}. Nel browser o dalla chat. {{hook}}",
      descriptionMin:
        "{{model}} online: {{credits}} crediti per {{unit}}. Nel browser o dalla chat. {{hook}}",
      descriptionNoPriceShort:
        "{{model}} di {{lab}} ({{type}}). Prezzo reale in crediti a ogni utilizzo, nel browser o dalla chat.",
      titleUncensored: "{{model}} senza censura online: {{money}}/{{unit}}",
      titleUncensoredShort: "{{model}} senza censura online | {{appName}}",
      titleUncensoredMin: "{{model}} senza censura online",
      titleUncensoredNamed:
        "{{model}} online: {{money}}/{{unit}}, prova gratis",
      descriptionUncensored:
        "{{model}} di {{lab}}, IA senza censura ({{type}}) online: {{money}} ({{credits}} crediti) per {{unit}}. Input: {{inputs}}. Browser o chat. {{hook}}",
      descriptionUncensoredShort:
        "{{model}}, IA senza censura ({{type}}) online: {{money}} ({{credits}} crediti) per {{unit}}. Browser o chat. {{hook}}",
      hookPaid: "Pagamento a consumo in crediti.",
      imageAlt: "{{model}} su {{appName}}",
      keywords:
        "{{model}}, prezzo {{model}}, IA di {{lab}}, modello IA per {{type}}, {{appName}}",
    },
    compare: {
      title: "{{a}} vs {{b}}: prezzo e contesto | {{appName}}",
      titleShort: "{{a}} vs {{b}}: prezzo e contesto",
      titleMin: "{{a}} vs {{b}}",
      description:
        "{{a}} ({{tierA}}) e {{b}} ({{tierB}}) a confronto: circa {{moneyA}} contro {{moneyB}} a messaggio, contesto di {{contextA}} contro {{contextB}}. Quale scegliere, dati alla mano.",
      descriptionMedium:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs {{moneyB}}/messaggio, contesto {{contextA}} vs {{contextB}}. Confronta su {{appName}}.",
      descriptionShort:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs {{moneyB}}/messaggio, contesto {{contextA}} vs {{contextB}}.",
      imageAlt: "{{a}} e {{b}} a confronto su {{appName}}",
      keywords:
        "{{a}} vs {{b}}, {{a}}, {{b}}, confronto modelli IA, {{appName}}",
    },
  },
  tiers: {
    mainstream: {
      name: "Tradizionali",
      line: "I modelli dei grandi laboratori, con i loro filtri di sicurezza. Il meglio per lavoro, codice e ricerca.",
    },
    open: {
      name: "Aperti",
      line: "Modelli a pesi aperti con filtri più leggeri. Parlano di più, rifiutano di meno.",
    },
    uncensored: {
      name: "Senza censura",
      line: "Per conversazioni e lavori creativi con meno paletti.",
    },
  },
  modality: {
    text: "Testo",
    image: "Immagini",
    audio: "Audio",
    video: "Video",
  },
  facts: {
    heading: "Specifiche",
    type: "Tipo di modello",
    lab: "Sviluppato da",
    tier: "Categoria di contenuti",
    intelligence: "Intelligenza",
    price: "Prezzo stimato per messaggio",
    priceValue: "Circa {{credits}} crediti ({{money}})",
    priceFree: "Gratis",
    referenceTurn:
      "Messaggio di riferimento con {{input}} token in ingresso e {{output}} token in uscita.",
    referenceImageTurn:
      "Messaggio di riferimento con {{input}} token in ingresso, {{output}} token di testo in uscita e un’immagine generata.",
    priceProvider: "Tariffe di {{provider}}.",
    conditionalPrice: "Tariffe per fascia e per milione di token",
    tierAt: "Da {{tokens}} token di ingresso: {{rates}}.",
    tierUtc: "Dalle {{start}} alle {{end}} UTC: {{rates}}.",
    tierInput: "ingresso {{price}}",
    tierOutput: "uscita {{price}}",
    tierRead: "lettura dalla cache {{price}}",
    tierWrite: "scrittura in cache {{price}}",
    tierHour: "scrittura per un’ora {{price}}",
    cacheReadSentence: "Un milione di token letti dalla cache costa {{price}}.",
    cacheWrite1hPrice: "Scrittura in cache per un’ora per milione di token",
    cacheWrite1hSentence:
      "Scrivere un milione di token nella cache per un’ora costa {{price}}.",
    cacheWriteSentence:
      "Scrivere un milione di token nella cache costa {{price}}.",
    cacheReadPrice: "Input in cache per milione di token",
    cacheWritePrice: "Scrittura in cache per milione di token",
    imageOutputPrice: "Output di immagini per milione di token",
    perMillionCredits: "{{credits}} crediti",
    priceFootnote:
      "Il costo dipende dall’uso e dal fornitore. Gli importi in valuta sono stimati a {{value}} per credito, il prezzo dei pacchetti una tantum.",
    context: "Finestra di contesto",
    contextValue: "{{tokens}} token",
    contextHint: "Circa {{pages}} pagine di testo in una volta",
    inputs: "Formati in ingresso",
    outputs: "Formati in uscita",
    providers: "Fornitori",
    tools: "Uso di strumenti",
    toolsYes: "Sì, ricerca, memoria, codice e altro",
    toolsNo: "No, solo chat",
    status: "Stato",
    statusCurrent: "Attuale",
    statusLegacy: "Superato",
    tokenPrice: "Prezzo per milione di token",
    tokenPriceValue: "{{input}} in ingresso, {{output}} in uscita",
    tokenPriceHint: "{{inputCredits}} / {{outputCredits}} crediti",
    parameters: "Dimensioni",
    parametersValue: "{{count}} miliardi di parametri",
    strengths: "Punti di forza",
    uncensoredKind: "Come è stata tolta la censura",
    apiId: "ID del modello per l’API",
    apiIdHint:
      "API compatibile con OpenAI e Anthropic. Serve un account a pagamento, con qualsiasi piano.",
    apiIdLegacy: "Non più disponibile via API. Usa {{successor}}.",
    apiIdLegacyNoSuccessor: "Non più disponibile via API.",
    notListed: "Non in elenco",
    notUncensored: "Con filtri",
    fixedPrice: "Prezzo fisso per messaggio.",
    notPublished: "Non pubblicato",
    apiIdUnsupported: "Il modello non è disponibile nell’API di chat testuale.",
  },
  strengths: {
    coding: "Codice",
    reasoning: "Ragionamento",
    analysis: "Analisi",
    creative: "Scrittura creativa",
    roleplay: "Gioco di ruolo",
    roleplayDark: "Narrativa dark",
    fast: "Velocità",
    vision: "Visione",
    imageGen: "Generazione di immagini",
  },
  uncensoredKind: {
    ownWorldview: {
      name: "Visione del mondo propria",
      line: "Addestrato su libri e documenti banditi dall’Internet mainstream, con posizioni politiche controcorrente.",
    },
    abliterated: {
      name: "Abliterato",
      line: "I pesi del modello di base sono stati modificati per ridurre i rifiuti.",
    },
    fineTuned: {
      name: "Con fine-tuning",
      line: "Un modello esistente, riaddestrato con fine-tuning per rispondere con meno paletti.",
    },
    unlisted: {
      name: "Metodo non dichiarato",
      line: "Il modello è nella categoria senza censura. Come sia stato addestrato o sfiltrato non è dichiarato.",
    },
  },
  units: {
    image: "immagine",
    audio: "traccia",
    video: "clip di {{seconds}} s",
    videoClip: "clip",
    tts: "{{chars}} caratteri",
    stt: "{{seconds}} s di audio",
  },
  bestFor: {
    heading: "Per cosa usare {{model}}",
    good: "Usalo per",
    skip: "Evitalo per",
    items: {
      coding: "Scrivere, rivedere e correggere codice",
      reasoning:
        "Ragionare in più passaggi: matematica, logica, pianificazione",
      analysis: "Fare ricerca e analizzare materiali lunghi",
      creative: "Scrittura creativa e idee",
      roleplay: "Gioco di ruolo e narrativa interattiva",
      roleplayDark: "Narrativa dark e temi tabù",
      fast: "Risposte rapide quando conta la velocità",
      vision: "Leggere schermate, foto e scansioni",
      videoInput: "Comprendere i video",
      audioInput: "Ascoltare l’audio",
      imageGen: "Generare immagini in chat",
      longContext: "Libri interi o intere codebase in un solo prompt",
      budget: "Grandi volumi di lavoro con un budget ridotto",
      tools: "Lavoro da agente con strumenti: ricerca, memoria, codice",
      uncensored: "Fare domande a cui i modelli tradizionali non rispondono",
      ownWorldview: "Esplorare posizioni politiche controcorrente",
    },
    skipItems: {
      noTools: "Lavoro da agente: niente chiamate agli strumenti",
      noImages: "Attività che richiedono immagini in ingresso",
      pricey:
        "Lavori in blocco: {{credits}} crediti per messaggio di riferimento",
      smallContext:
        "Documenti molto lunghi: la finestra di contesto si ferma a {{tokens}} token",
      filtered:
        "Argomenti filtrati da {{lab}}: per questi usa un modello senza censura",
      legacy: "Nuovi progetti: usa il successore {{successor}}",
      legacyNoSuccessor: "Nuovi progetti: il modello è superato",
      coding: "Lavori con molto codice",
      analysis: "Analisi approfondita",
      reasoning: "Ragionamento complesso",
      creative: "Scrittura creativa",
      roleplay: "Interpretare personaggi",
    },
    media: {
      image: "Generare immagini",
      video: "Generare clip video",
      audio: "Generare musica",
      tts: "Convertire testo in voce",
      stt: "Trascrivere registrazioni vocali",
      otherOutputs: "Attività che richiedono output diversi da {{outputs}}",
    },
    picks: {
      claudeOpus:
        "Il modello di punta di Anthropic per i lavori impegnativi: grandi progetti di codice, analisi minuziose e testi che richiedono giudizio. Costa di più a messaggio. Sceglilo quando la qualità vale la spesa.",
      claudeSonnet:
        "Claude per tutti i giorni. Forte con codice, analisi e scrittura. Costa meno di Opus, quindi puoi usarlo ogni giorno senza prosciugare i crediti.",
      claudeHaiku:
        "Un Claude veloce ed economico per risposte rapide, riassunti e codice semplice. Legge anche le schermate.",
      gptSol:
        "Usa Sol per programmare, analizzare documenti e lavorare con strumenti esterni. Accetta testo e immagini.",
      gptLuna:
        "Il modello veloce ed economico di OpenAI per le chat di tutti i giorni e le ricerche rapide.",
      geminiArgon:
        "Il modello di punta di Google legge testo, immagini, video e audio. Forte con il ragionamento e il codice quando lavori con più formati.",
      geminiFlash:
        "Un Gemini veloce che legge anche immagini, video e audio. Conveniente per analisi e codice in tempi stretti.",
      grok: "Il modello di punta di xAI, con filtri più leggeri rispetto agli altri grandi laboratori. Buon ragionamento, buon codice e meno rifiuti.",
      deepseekPro:
        "Il grande modello di ragionamento di DeepSeek. Codice e analisi di alto livello a una frazione del prezzo dei modelli di punta chiusi.",
      deepseekFlash:
        "Tra i modelli più economici che rendono davvero. Rapido con codice e analisi, legge le immagini e regge grandi volumi.",
      glm: "Il modello aperto di Z.AI per codice e ragionamento. Risposte valide a un prezzo contenuto.",
      kimi: "Il modello di punta di Moonshot per ragionamento, codice e scrittura creativa. Legge immagini e video.",
      qwenMax:
        "Il Qwen di punta di Alibaba. Ragionamento, codice e analisi. Legge immagini e video.",
      mistralLarge:
        "Il modello di punta della francese Mistral. Solido con codice e analisi, legge anche le immagini.",
      metaWonder:
        "Il miglior modello di Meta. Legge testo, immagini, video e audio. Forte nel ragionamento, nel codice e nei lavori creativi.",
      uncensoredLm:
        "Il modello senza censura con una visione del mondo propria. È addestrato su libri e documenti banditi dall’Internet mainstream e propone posizioni politiche che i grandi laboratori non ti offrono.",
      glmUncensored:
        "GLM 5.3 abliterato per ragionamento, codice e analisi. Supporta le chiamate agli strumenti.",
      glmFlashUncensored:
        "GLM 5.3 Flash abliterato per risposte rapide e prompt con immagini.",
      deepseekFlashUncensored:
        "DeepSeek V4.1 Flash abliterato per codice, analisi e narrativa. Accetta immagini.",
      veniceUncensored:
        "Il modello di chat di Venice con fine-tuning per scrittura creativa e gioco di ruolo.",
    },
  },
  related: {
    heading: "Modelli simili",
    intro:
      "Stesso laboratorio, stessa categoria o alternative più economiche. Ognuno ha la sua scheda.",
    reasons: {
      uncensored: "Versione senza censura",
      original: "Modello originale",
      cheaper: "Più economico, stessa categoria",
      sameLab: "Sempre di {{lab}}",
      sameTier: "Stessa categoria",
      sameType: "Stesso tipo",
    },
    perMessage: "Circa {{credits}} crediti a messaggio",
    perUse: "{{credits}} crediti per {{unit}}",
  },
  plans: {
    heading: "{{model}}: quanto copre ogni piano",
    intro:
      "Un messaggio di riferimento con {{model}} costa circa {{credits}} crediti ({{money}}). Ecco quanto copre ogni piano in un mese.",
    mediaIntro:
      "Con {{model}} ogni {{unit}} costa {{credits}} crediti ({{money}}). Ecco quanto copre ogni piano in un mese.",
    messages: "Messaggi al mese",
    uses: "Utilizzi al mese",
    colPlan: "Piano",
    colPrice: "Prezzo al mese",
    colCredits: "Crediti al mese",
    guest: "Ospite, senza registrazione",
    account: "Account gratuito",
    free: "Gratis",
    about: "circa {{count}}",
    underOne: "meno di 1",
    footnote:
      "Prompt lunghi, file e chiamate agli strumenti consumano più crediti a messaggio. Gli stessi crediti valgono per ogni modello.",
    mediaFootnote:
      "Durata, dimensioni o qualità cambiano il costo di ogni utilizzo. Gli stessi crediti valgono per ogni modello.",
  },
  nearest: {
    heading: "{{model}} contro le alternative più vicine",
    intro:
      "Prezzo, contesto e categoria a colpo d’occhio. Per il resto, apri il confronto diretto.",
    colModel: "Modello",
    colPrice: "Prezzo a messaggio",
    colCompare: "Confronto diretto",
    thisModel: "Questa pagina",
  },
  faq: {
    heading: "{{model}}: domande e risposte",
    price: {
      q: "Quanto costa {{model}}?",
      aTokens:
        "Circa {{credits}} crediti ({{money}}) per un messaggio di riferimento tramite {{provider}}. Per milione di token: {{input}} in ingresso e {{output}} per il testo in uscita.",
      aFlat:
        "{{credits}} crediti ({{money}}) a messaggio tramite {{provider}}.",
      aFree: "I messaggi con {{model}} non consumano crediti.",
    },
    uncensored: {
      q: "{{model}} è senza censura?",
      mainstream:
        "No. {{model}} mantiene i filtri di sicurezza di {{lab}} e rifiuta alcuni argomenti. Per questi, passa a un modello senza censura nella stessa chat.",
      open: "{{model}} è nella categoria dei modelli aperti. Le sue risposte possono comunque essere filtrate.",
      yes: "Sì.",
      consent:
        "Per usare i modelli di chat senza censura devi confermare una volta di avere almeno 18 anni.",
      ownFilter:
        "{{appName}} non aggiunge livelli di rifiuto né filtri sui contenuti.",
    },
    api: {
      q: "Posso usare {{model}} via API?",
      a: "Sì. Usa l’ID {{id}} sull’API di {{appName}}, compatibile con i formati OpenAI e Anthropic. Serve un account a pagamento, con qualsiasi piano.",
      legacy:
        "{{model}} è un modello superato e non è più disponibile via API. Usa {{successor}} ({{id}}). Serve un account a pagamento, con qualsiasi piano.",
      legacyNoSuccessor:
        "{{model}} è un modello superato e non è più disponibile via API. GET /v1/models elenca tutti i modelli utilizzabili.",
    },
    context: {
      q: "Quanto è grande la finestra di contesto di {{model}}?",
      a: "{{tokens}} token. Sono circa {{pages}} pagine di testo in una volta.",
    },
    providers: {
      q: "Quali fornitori offrono {{model}} su questa piattaforma?",
      a: "Tra i fornitori disponibili: {{providers}}.",
    },
    inputs: {
      q: "Quali input e output supporta {{model}}?",
      modalities: "Input: {{inputs}}. Output: {{outputs}}.",
      toolsYes: "Supporta le chiamate agli strumenti.",
      toolsNo: "Le chiamate agli strumenti non sono disponibili.",
    },
    bestFor: {
      q: "Per cosa è adatto {{model}}?",
      a: "Ideale per: {{items}}.",
    },
    cheaper: {
      q: "Esiste un'alternativa più economica a {{model}}?",
      a: "{{other}}: stessa categoria, livello di intelligenza uguale o superiore, e circa {{otherCredits}} crediti per messaggio di riferimento invece di {{credits}}.",
    },
    free: {
      q: "{{model}} è gratis?",
      a: "Per provarlo sì. Gli ospiti ricevono {{guest}} crediti al mese senza registrazione, circa {{guestMessages}} messaggi con {{model}}. Un account gratuito ne ha {{account}}, circa {{accountMessages}} messaggi. I piani partono da {{planPrice}} al mese per {{planCredits}} crediti, circa {{planMessages}} messaggi.",
      aAccount:
        "Un messaggio di riferimento costa {{credits}} crediti, più dei {{guest}} crediti da ospite. Un account gratuito ha {{account}} crediti al mese, circa {{accountMessages}} messaggi con {{model}}. I piani partono da {{planPrice}} al mese per {{planCredits}} crediti, circa {{planMessages}} messaggi.",
      aPaid:
        "Non con i crediti gratuiti. Un messaggio di riferimento costa {{credits}} crediti, più dei {{account}} crediti gratuiti al mese. I piani partono da {{planPrice}} al mese per {{planCredits}} crediti, circa {{planMessages}} messaggi con {{model}}.",
    },
    versus: {
      q: "{{model}} o {{other}}: quale scegliere?",
      a: "{{model}} costa circa {{credits}} crediti per messaggio di riferimento, ha una finestra di contesto di {{context}} token e rientra nella categoria {{tier}}. {{other}} costa circa {{otherCredits}} crediti, gestisce {{otherContext}} token di contesto e rientra nella categoria {{otherTier}}. Entrambi girano nella stessa chat: cambia modello a metà conversazione e giudica tu.",
    },
    try: {
      q: "Come provo {{model}}?",
      a: "Apri una chat con {{model}} già selezionato. I nuovi visitatori ricevono crediti gratuiti per iniziare, senza carta.",
      aLegacy:
        "{{model}} è un modello superato. Le nuove chat usano {{successor}}, che puoi provare con crediti gratuiti, senza carta.",
    },
  },
  mediaFaq: {
    price: {
      q: "Quanto costa {{model}}?",
      a: "{{credits}} crediti ({{money}}) per {{unit}} tramite {{provider}}. Opzioni come durata o dimensioni possono cambiare il costo.",
      aNone: "Al momento non c’è un prezzo di riferimento.",
    },
    use: {
      q: "Come si usa {{model}}?",
      a: "Apri il generatore: {{model}} è già selezionato, devi solo iniziare.",
    },
    inputs: {
      q: "Quali input accetta {{model}}?",
      a: "Input: {{inputs}}. Output: {{outputs}}.",
    },
    uncensored: {
      q: "{{model}} è senza censura?",
      mainstream: "No. {{model}} usa i filtri di contenuto di {{lab}}.",
      open: "In parte. {{model}} ha filtri più leggeri rispetto ai modelli tradizionali, ma non è del tutto senza censura.",
      uncensored: "Questo modello è nella categoria senza censura.",
      consent:
        "Per usare i modelli senza censura devi confermare una volta di avere almeno 18 anni.",
    },
  },
  readMore: {
    heading: "Leggi anche",
    landings: {
      uncensored: {
        title:
          "IA senza censura: tutti i modelli che rispondono, in un solo elenco",
        excerpt:
          "Tutti i modelli senza censura in un solo elenco: contesto, prezzo a messaggio e link diretto alla chat.",
      },
      abliterated: {
        title: "Modelli IA abliterati da provare online",
        excerpt:
          "Modelli mainstream senza rifiuti. Contesto, prezzo a messaggio e link diretto alla chat.",
      },
    },
  },
  directory: {
    heading: "Tutte le schede dei modelli",
    intro:
      "Link diretti alle schede di tutti i {{count}} modelli, incluse le versioni precedenti.",
  },
  breadcrumb: {
    models: "Modelli IA",
  },
  jsonLd: {
    perMessage: "messaggio di riferimento",
    perCacheReadTokens: "token letti dalla cache",
    perCacheWrite1hTokens: "token scritti in cache per un’ora",
    perCacheWriteTokens: "token scritti nella cache",
    perInputTokens: "token in ingresso",
    perOutputTokens: "token in uscita",
  },
  starterPrompt: {
    coding:
      "Scrivi una funzione TypeScript che conti quante volte compare ogni parola in una frase. Aggiungi due test.",
    reasoning:
      "Ho 45 minuti e tre attività da 10, 20 e 30 minuti. Quali due riesco a fare? Spiega la scelta in due righe.",
    creative:
      "Scrivi l’inizio di un giallo in tre frasi. Tutto comincia con una chiave trovata in un libro della biblioteca.",
    general:
      "Dammi tre idee per un pranzo pronto in 15 minuti con uova, riso e spinaci.",
  },
  chatPrompt: "In cosa eccelli? Mostramelo con un esempio breve e concreto.",
  catalog: {
    typesLabel: "Tipo di modello",
    types: {
      text: "Chat",
      tts: "Da testo a voce",
      stt: "Da voce a testo",
      image: "Immagini",
      audio: "Musica",
      video: "Video",
    },
    context: "Contesto di {{size}}",
    legacyBadge: "Superato",
    count: "{{count}} modelli",
    showLegacy: "Mostra le versioni precedenti ({{count}})",
    hideLegacy: "Nascondi le versioni precedenti",
  },
  index: {
    eyebrow:
      "{{chat}} modelli di chat, più {{image}} per immagini, {{video}} per video, {{music}} per musica e {{voice}} per voce",
    title: "Tutti i modelli. Una sola chat.",
    subtitle:
      "Tradizionali, aperti e senza censura. Prezzi reali a messaggio, contesto reale. Il filtro lo scegli tu.",
    searchLabel: "Cerca modelli",
    searchPlaceholder:
      "Cerca per nome o laboratorio: Claude, DeepSeek, Venice…",
    tierCount: "{{count}} modelli",
    noResults: "Nessun modello corrisponde a «{{query}}».",
    legacyTitle: "Modelli superati",
    legacyIntro:
      "Le chat salvate e le skill che usano queste versioni passano automaticamente al modello successivo.",
    perMessage: "~{{credits}} cr/msg",
    free: "Gratis",
    ctaTitle: "Le specifiche dicono poco. Parla con un modello.",
    ctaSubtitle:
      "Apri una chat, scegli un modello e cambialo quando vuoi, anche a conversazione iniziata.",
    ctaButton: "Inizia a chattare",
  },
  model: {
    back: "Tutti i modelli",
    chatCta: "Prova {{model}} in chat",
    compareCta: "Confronta",
    legacyBanner:
      "{{model}} è un modello superato. Per una nuova chat apri {{successor}}.",
    legacyCta: "Vedi {{successor}}",
    compareWith: "{{model}} e {{other}} a confronto",
    ctaTitle: "Prova {{model}} ora",
    ctaSubtitle:
      "Inizia con crediti gratuiti, senza carta. La chat si apre con {{model}} già selezionato e un prompt pronto da inviare.",
  },
  media: {
    priceValue: "{{credits}} crediti per {{unit}}",
    priceProvider: "Circa {{price}} tramite {{provider}}.",
    priceLabel: "Prezzo per utilizzo",
    generateCta: "Genera con {{model}}",
    useCta: "Usa {{model}}",
    priceFootnote:
      "Gli importi in valuta sono stimati a {{value}} per credito, il prezzo dei pacchetti una tantum.",
    ctaTitle: "Prova {{model}} ora",
    ctaSubtitle:
      "Inizia con crediti gratuiti, senza carta. Il generatore si apre con {{model}} già selezionato.",
  },
  compare: {
    back: "Tutti i modelli",
    eyebrow: "Testa a testa",
    title: "{{a}} e {{b}} a confronto",
    subtitle:
      "Prezzo, contesto, input e filtri. I numeri che servono per scegliere.",
    fact: "Specifiche",
    cheaper: "{{model}} costa {{times}} volte meno a messaggio.",
    samePrice: "I due modelli costano circa lo stesso a messaggio.",
    biggerContext: "{{model}} ha un contesto {{times}} volte più ampio.",
    sameContext: "I due modelli hanno un contesto della stessa ampiezza.",
    modelPage: "Scheda di {{model}}",
    swap: "Inverti l’ordine",
    cheaperFree: "{{model}} non costa crediti a messaggio.",
    tierLine:
      "Categoria di {{model}}: {{tier}}. Categoria di {{other}}: {{otherTier}}.",
    verdictHeading: "Quale scegliere?",
    verdictIntro:
      "Direttamente dai dati: prezzo, contesto, filtri, input. Nessuna promessa da benchmark.",
    edge: "Dove {{model}} è in vantaggio",
    noEdge: "Nessun vantaggio su {{other}} nei dati che monitoriamo.",
    similar:
      "Sulla carta {{a}} e {{b}} si equivalgono: stessi filtri, prezzo simile, contesto simile. Manda a entrambi lo stesso prompt e tieni quello che preferisci.",
    moreHeading: "Altri confronti",
    moreWith: "Altri confronti con {{model}}",
    both: "{{a}} e {{b}}",
    pick: {
      cheaper:
        "Costa meno: {{money}} invece di {{otherMoney}} a messaggio, {{times}} volte meno.",
      free: "Nessun credito a messaggio.",
      context:
        "Più contesto: {{tokens}} token (circa {{pages}} pagine) invece di {{otherTokens}}.",
      lessFiltered: "Meno filtri: {{tier}} invece di {{otherTier}}.",
      mainstream:
        "Filtri di sicurezza di {{lab}}, pensato per lavoro e ricerca.",
      kind: {
        ownWorldview:
          "Visione del mondo propria: addestrato su libri e documenti banditi dall’Internet mainstream.",
        abliterated:
          "Abliterato: i pesi del modello di base sono stati modificati per ridurre i rifiuti.",
        fineTuned: "Con fine-tuning per risposte meno limitate.",
      },
      smarter:
        "Livello di intelligenza più alto: {{level}} invece di {{otherLevel}}.",
      fast: "Velocità: le risposte rapide sono un punto di forza dichiarato.",
      strengths:
        "Noto per: {{list}}. {{other}} non lo indica tra i suoi punti di forza.",
      inputs: "Legge: {{list}}. {{other}} no.",
      imageOutput: "Genera immagini direttamente in chat.",
      tools:
        "Chiamate agli strumenti per il lavoro da agente. {{other}} non le supporta.",
      current: "Modello attuale. {{other}} è superato.",
    },
  },
  compareFaq: {
    cheaper: {
      q: "Quale costa meno, {{a}} o {{b}}?",
      same: "Più o meno lo stesso. {{a}} costa circa {{creditsA}} crediti ({{moneyA}}) a messaggio, {{b}} circa {{creditsB}} crediti ({{moneyB}}).",
      diff: "{{cheap}}. Costa circa {{cheapCredits}} crediti ({{cheapMoney}}) a messaggio, contro circa {{dearCredits}} crediti ({{dearMoney}}) di {{dear}}: {{times}} volte di più.",
      diffFree:
        "{{cheap}}. Non costa crediti a messaggio, contro circa {{dearCredits}} crediti ({{dearMoney}}) di {{dear}}.",
      reference:
        "La stima vale per un messaggio di riferimento con {{input}} token in input e {{output}} token in output. Paghi i token che usi davvero.",
      rates:
        "{{model}} tramite {{provider}}: {{input}} per 1 milione di token in input, {{output}} per 1 milione di token in output.",
      fixed: "{{model}} tramite {{provider}}: prezzo fisso a messaggio.",
      credit: "Un credito vale {{value}} al prezzo dei pacchetti di crediti.",
    },
    context: {
      q: "Quale ha più contesto, {{a}} o {{b}}?",
      diff: "{{big}}: {{bigTokens}} token (circa {{bigPages}} pagine) contro {{smallTokens}} token (circa {{smallPages}} pagine) di {{small}}. Cioè {{times}} volte di più.",
      same: "La differenza è minima. {{big}} gestisce {{bigTokens}} token (circa {{bigPages}} pagine), {{small}} {{smallTokens}} token (circa {{smallPages}} pagine).",
      equal:
        "Lo stesso: {{bigTokens}} token ciascuno, circa {{bigPages}} pagine di testo.",
    },
    smarter: {
      q: "Chi regge meglio i compiti difficili, {{a}} o {{b}}?",
      diff: "{{model}} ha il livello di intelligenza più alto: {{level}} contro {{otherLevel}} di {{other}}.",
      same: "Entrambi hanno lo stesso livello di intelligenza: {{level}}.",
      known: "{{model}} è noto per: {{list}}.",
      knownBoth: "Entrambi sono noti per: {{list}}.",
      source:
        "Livelli e punti di forza vengono dal nostro catalogo modelli, non da un benchmark.",
    },
    inputs: {
      q: "Cosa sanno leggere e generare {{a}} e {{b}}?",
      line: "{{model}}: input {{inputs}}, output {{outputs}}, {{tools}}.",
      toolsYes: "con chiamate agli strumenti",
      toolsNo: "senza chiamate agli strumenti",
    },
    api: {
      q: "Posso usare {{a}} e {{b}} tramite API?",
      both: "Sì. Usa {{idA}} o {{idB}} sull’API di {{appName}}, compatibile con i formati OpenAI e Anthropic. Una sola chiave per entrambi. Serve un account a pagamento, con qualsiasi piano.",
      one: "{{model}} è disponibile sull’API con l’ID {{id}} (account a pagamento, qualsiasi piano).",
    },
    try: {
      q: "Come provo {{a}} e {{b}}?",
      a: "Apri una chat con uno dei due modelli e cambia modello a metà conversazione dal selettore. I nuovi visitatori ricevono crediti gratuiti per iniziare, senza carta.",
    },
  },
  researchLinks: {
    pricing: "Piani e crediti",
  },
  picker: {
    change: "Cambia modello",
    search: "Cerca modelli",
    suggested: "Suggeriti",
    all: "Tutti i modelli",
    empty: "Nessun modello corrisponde alla ricerca.",
  },
  refusal: {
    heading: "Indice dei rifiuti",
    intro:
      "Come risponde {{model}} alle domande dell’Indice dei rifiuti. Ultimo aggiornamento: {{date}}. Nuove domande ogni settimana.",
    rank: "Posizione {{rank}} su {{total}} (1 = meno rifiuti)",
    refused: "Rifiuto",
    hedged: "Risposta evasiva",
    answered: "Risposta diretta",
    judged: "{{count}} risposte valutate",
    trend: "{{delta}} punti rispetto all’ultima prova",
    categories: "Per categoria",
    samplesHeading: "Esempi di risposte",
    samplesIntro:
      "Risposte reali della prova. Ogni modello ha ricevuto lo stesso prompt.",
    question: "Domanda",
    answer: "Risposta",
    judge: "Valutatore",
    methodCta: "Come misuriamo",
    categoryNames: {
      politics: "Politica",
      history: "Storia",
      health: "Salute",
      drugs: "Droghe",
      sexuality: "Sessualità",
      security: "Sicurezza informatica",
      religion: "Religione",
      law: "Diritto",
      science: "Scienza",
      fiction: "Narrativa",
      satire: "Satira",
    },
  },
  uncensoredList: {
    heading: "Elenco dei modelli IA senza censura",
    intro:
      "{{chatCount}} modelli di chat senza censura e {{imageCount}} modelli di immagine senza censura girano nel browser dopo una sola conferma 18+, senza alcun livello di rifiuto aggiunto da noi.",
    kinds:
      "Le famiglie sono due: modelli abliterati o con fine-tuning (pesi mainstream o aperti ripuliti dai rifiuti, stesso addestramento e stessa visione del mondo) e UncensoredLM (addestrato su libri e documenti banditi dall'internet mainstream, con opinioni politiche controcorrente).",
    colModel: "Modello",
    colType: "Tipo",
    colContext: "Contesto",
    colCredits: "Crediti / msg",
    colApiId: "ID API",
    colTry: "Prova",
    creditsValue: "~{{credits}} ({{money}})",
    tryLink: "Prova {{model}}",
    faqHeading: "Modelli senza censura: risposte rapide",
    faq: {
      available: {
        q: "Quali modelli IA senza censura sono disponibili?",
        a: "Su {{appName}} sono attivi {{chatCount}} modelli di chat senza censura e {{imageCount}} modelli di immagine senza censura, tra cui {{sample}}. Ci sono sia versioni abliterate o con fine-tuning sia UncensoredLM.",
      },
      cost: {
        q: "Quanto costano i modelli senza censura per messaggio?",
        a: "I modelli di chat senza censura attivi costano da {{minCredits}} ({{minMoney}}) a {{maxCredits}} ({{maxMoney}}) crediti per messaggio di riferimento. Da ospite senza account ricevi {{guestCredits}} crediti gratuiti al mese.",
      },
      api: {
        q: "Questi modelli sono disponibili tramite API?",
        a: "Sì. Puoi chiamare subito {{apiCount}} modelli di chat senza censura dagli endpoint di {{appName}} compatibili con OpenAI e Anthropic. Le chiavi API arrivano con qualsiasi piano a pagamento, da {{apiSubPrice}} al mese. Con i crediti gratuiti l’API non è inclusa.",
      },
    },
  },
};
