import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash o DeepSeek V4.1 Flash senza censura?",
    description:
      "Due Flash senza censura ed economici a confronto: prezzo in tempo reale per messaggio e per milione di token, contesto, immagini, tool e quale scegliere.",
    category: "Confronto",
    imageAlt:
      "GLM 5.3 Flash Uncensored e DeepSeek V4.1 Flash Uncensored a confronto",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash senza censura, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash senza censura, DeepSeek Flash senza censura, GLM 5.3 abliterato, DeepSeek abliterato, LLM senza censura economico, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "7 min di lettura",
    title: "GLM 5.3 Flash o DeepSeek V4.1 Flash: quale Flash senza censura?",
    subtitle:
      "I due cavalli da lavoro abliterati più economici, con prezzi e specifiche letti in tempo reale dal nostro catalogo. Dati dei modelli base verificati il {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} e {{deepseekName}} sono i due modelli senza censura che quasi tutti provano per primi: economici, veloci, 1M di token di contesto, niente rifiuti. Vengono da laboratori diversi e rendono al meglio su cose diverse.",
    p2: "Entrambi sono abliterati: modelli mainstream a cui è stato tolto dai pesi il comportamento di rifiuto, con le stesse conoscenze e la stessa visione del mondo. Nessuno dei due è stato addestrato su dati nuovi. Se vuoi un'altra visione del mondo, quella è UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream, e ne risulta un modello con opinioni politiche controcorrente.",
  },
  answer: {
    title: "La risposta breve",
    glm: "Scegli {{glmName}} per chat veloci, scrittura creativa e domande sulle immagini. Il nostro catalogo lo etichetta veloce, codice, creativo e visione.",
    deepseek:
      "Scegli {{deepseekName}} per analisi, codice più lungo e gioco di ruolo. Il nostro catalogo lo etichetta codice, analisi, creativo e gioco di ruolo.",
    price:
      "Sul prezzo, in questo momento il più economico dei due è {{cheaperName}}. I prezzi qui sotto si aggiornano al caricamento della pagina.",
  },
  table: {
    title: "Fianco a fianco",
    intro:
      "Contesto, tool e prezzi arrivano dal nostro catalogo al momento della visualizzazione. Modello base e metodo, dalle fonti in fondo.",
    colTopic: "",
    yes: "Sì",
    no: "No",
    unknown: "Non indicato",
    contextValue: "{{tokens}} token, circa {{pages}} pagine",
    tokensValue: "{{input}} in ingresso / {{output}} in uscita per 1M di token",
    footnote:
      "Per messaggio significa un messaggio di riferimento sulla rotta più economica che serviamo. Le domande brevi costano meno, i documenti lunghi di più.",
    rows: {
      base: {
        label: "Modello base",
        glm: "GLM 5.3 Flash di Z.ai",
        deepseek: "DeepSeek V4.1 Flash di DeepSeek",
      },
      method: {
        label: "Come è stata tolta la censura",
        glm: "Abliterato. Venice chiama abliterata la sua build, NanoGPT chiama la propria un fine-tune.",
        deepseek: "Abliterato, servito da Venice e NanoGPT.",
      },
      params: {
        label: "Parametri",
        glm: "320 mld totali, 18 mld attivi (Z.ai)",
        deepseek: "Non pubblicati per questa build",
      },
      context: { label: "Contesto" },
      inputs: {
        label: "Input",
        glm: "Testo e immagini sulla rotta principale. Alcune rotte di riserva accettano solo testo.",
        deepseek:
          "Testo e immagini sulla rotta principale. Alcune rotte di riserva accettano solo testo.",
      },
      tools: { label: "Chiamate ai tool" },
      message: { label: "Per messaggio" },
      tokens: { label: "Per milione di token" },
      strengths: { label: "Punto forte" },
    },
  },
  decide: {
    title: "Come decidere",
    intro: "Tre situazioni coprono quasi ogni scelta tra i due.",
    glm: {
      title: "Prendi {{glmName}} se",
      one: "Chatti molto e vuoi che ogni messaggio sia veloce ed economico.",
      two: "Incolli screenshot, foto o scansioni e fai domande su quelle.",
      three:
        "Scrivi narrativa o testi di marketing e vuoi un modello che non si tiri indietro davanti ai temi cupi.",
    },
    deepseek: {
      title: "Prendi {{deepseekName}} se",
      one: "Analizzi materiale lungo: log, contratti, articoli scientifici.",
      two: "Scrivi o revisioni codice e vuoi un secondo parere solido accanto a GLM.",
      three:
        "Porti avanti giochi di ruolo o lunghe chat con personaggi in cui il tono deve reggere per ore.",
    },
    both: {
      title: "Usali entrambi se",
      one: "La risposta conta. Manda lo stesso prompt a ciascuno e confronta.",
      two: "Una risposta non ti convince. Un secondo modello scova gli errori detti con sicurezza.",
      three:
        "Stai costruendo un'app. Prova entrambi sui tuoi prompt reali prima di fissare un ID modello nel codice.",
    },
    callout:
      "Non abbiamo pubblicato test di velocità per questi due. Qui «veloce» è l'etichetta del catalogo, non una misurazione.",
  },
  example: {
    title: "Lo stesso prompt su entrambi",
    intro:
      "Il modo più rapido per scegliere: un prompt, due modelli, leggi entrambe le risposte. È solo un input di esempio; non citiamo risposte dei modelli.",
    inputLabel: "Prompt di esempio",
    prompt:
      "Rivedi questo piano per un piccolo negozio online: vendo coltelli artigianali, spedisco in UE e negli USA e accetto pagamenti con carta. Elenca i rischi legali e di pagamento che mi sfuggono, dal più grave al meno grave.",
    stepOne: "Apri {{glmName}} in chat e incolla il prompt.",
    stepTwo:
      "Apri {{deepseekName}} in una seconda chat e incolla lo stesso prompt.",
    stepThree:
      "Confronta: quale ha nominato rischi concreti, quale è rimasto sul generico, di quale ti fideresti.",
    chatLink: "Apri {{model}} in chat",
    apiTitle: "Lo stesso test via API",
    apiIntro:
      "Uno script, entrambi gli ID modello. Qualsiasi acquisto attiva le chiavi API; l'uso si paga a token dagli stessi crediti.",
    docsLink: "Documentazione API: endpoint, chiavi e limiti",
  },
  limits: {
    title: "A cosa fare attenzione",
    intro: "Economici e senza censura, con qualche avvertenza.",
    routes:
      "Le rotte cambiano. Serviamo ogni modello tramite più host; una rotta di riserva può non accettare immagini. L'app di chat sceglie una rotta compatibile con il tuo messaggio.",
    builds:
      "Stesso nome, build diverse. Ogni host fa la propria build senza censura, quindi le risposte possono variare da un host all'altro.",
    worldview:
      "Entrambi mantengono la visione del mondo del loro modello base. Per uno sguardo controcorrente su politica o storia, chiedi a {{ownModel}}.",
    facts:
      "Senza censura non vuol dire corretto. Verifica i fatti che contano, soprattutto i numeri.",
  },
  price: {
    title: "Prezzo e come iniziare",
    intro:
      "In questo momento un messaggio costa circa {{glmPrice}} su {{glmName}} e circa {{deepseekPrice}} su {{deepseekName}}.",
    guest:
      "Senza account: {{guestCredits}} crediti gratis al mese, abbastanza per provarli entrambi.",
    free: "Account gratuito: {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter.",
    plans:
      "Piani: {{planList}} al mese. Ogni piano include entrambi i modelli.",
    consent:
      "I modelli senza censura chiedono una conferma unica di maggiore età prima del primo messaggio.",
    pricingLink: "Vedi piani e prezzi dei crediti",
    modelLink: "{{model}}: specifiche e prezzo in tempo reale",
    compareLink: "{{a}} vs {{b}}: confronto completo",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Qual è meglio, GLM 5.3 Flash o DeepSeek V4.1 Flash senza censura?",
      a: "Nessuno vince ovunque. {{glmName}} è la scelta per chat veloci e immagini, {{deepseekName}} per analisi, codice e gioco di ruolo. Provali sul tuo prompt: bastano due messaggi.",
    },
    cheaper: {
      q: "Quale costa meno?",
      a: "In questo momento {{cheaperName}}. Entrambi costano intorno a un centesimo o meno a messaggio; i prezzi in tempo reale sono nella tabella qui sopra.",
    },
    images: {
      q: "Leggono entrambi le immagini?",
      a: "Sì, sulle rotte principali. Alcune rotte di riserva sono solo testo. L'app di chat invia i messaggi con immagini a una rotta che le accetta.",
    },
    code: {
      q: "Quale è meglio per programmare?",
      a: "Entrambi sono etichettati per il codice nel nostro catalogo. {{deepseekName}} aggiunge l'analisi, utile per revisioni e debug; {{glmName}} è l'opzione più economica per snippet veloci.",
    },
    api: {
      q: "Quali sono gli ID modello per l'API?",
      a: "{{glmId}} e {{deepseekId}}. Funzionano con la nostra API compatibile con OpenAI non appena hai fatto un acquisto qualsiasi.",
    },
    free: {
      q: "Posso provarli gratis?",
      a: "Sì. {{guestCredits}} crediti gratis al mese senza account, {{freeCredits}} con un account. Una sola conferma di maggiore età li sblocca entrambi.",
    },
    glmLink: "GLM 5.3 senza censura: Flash o completo?",
    deepseekLink: "DeepSeek senza censura online: le build abliterate",
    quickstartLink: "Guida rapida all'API DeepSeek senza censura",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fatti esterni di questa pagina, consultati il {{checked}}. Prezzi, contesto e supporto ai tool arrivano dal nostro catalogo.",
    zaiFlash:
      "Documentazione Z.ai di GLM-5.3-Flash: 320 miliardi di parametri totali e 18 miliardi attivi, 1M di contesto.",
    veniceGlm:
      "Pagina del modello su Venice: GLM 5.3 Flash Uncensored descritto come variante abliterata, input testo e immagini.",
    nanoGlm:
      "Pagina del modello su NanoGPT: lo stesso nome di modello, descritto come fine-tune senza censura.",
    deepseekDocs:
      "Documentazione API di DeepSeek: deepseek-flash è lo snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Elenco dei modelli di testo di Venice: l'ID proprio di Venice per DeepSeek V4.1 Flash Uncensored.",
    own: "Da parte nostra: ID modello, rotte, prezzi e supporto ai tool, letti in tempo reale dal catalogo dei modelli quando la pagina viene generata.",
  },
  cta: {
    title: "Due messaggi e hai deciso",
    subtitle:
      "Manda un prompt a ciascuno. {{guestCredits}} crediti gratis al mese, nessun account richiesto.",
    start: "Inizia con {{cheaperName}}",
    models: "Confronta tutti i modelli",
  },
};
