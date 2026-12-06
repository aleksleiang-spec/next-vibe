import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 senza censura: Flash o completo? | {{appName}}",
    description:
      "GLM 5.3 Uncensored contro GLM 5.3 Flash Uncensored: velocità, prezzo a messaggio, contesto e immagini, con gli ID modello verificati per chat e API.",
    category: "Guida ai modelli",
    imageAlt:
      "GLM 5.3 Flash Uncensored e GLM 5.3 Uncensored a confronto: velocità, costo, contesto",
    keywords:
      "GLM 5.3 senza censura, GLM 5.3 uncensored, GLM 5.3 Flash uncensored, GLM 5.3 abliterato, glm-5.3-uncensored, glm-5.3-flash-uncensored, GLM senza censura, API GLM 5.3 senza censura, ID modello GLM 5.3, Z.ai GLM 5.3, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai modelli",
    readTime: "7 min di lettura",
    title: "GLM 5.3 senza censura: Flash o il modello completo?",
    subtitle:
      "{{count}} build senza censura di GLM 5.3. Una veloce ed economica, una peso massimo. Scegli per velocità, prezzo e contesto, poi chiamala con l'ID giusto.",
  },
  intro: {
    lead: "GLM 5.3 è il modello di ragionamento di Z.ai, e le sue build senza censura rispondono a ciò che il modello originale rifiuta. Sono due, e risolvono problemi diversi.",
    p2: "GLM 5.3 Flash Uncensored è la scelta di tutti i giorni: {{flashPrice}} per messaggio di riferimento e legge le immagini. GLM 5.3 Uncensored è il modello completo a {{fullPrice}}: solo testo, più lento, più forte sui lavori duri. Qui sotto: numeri in tempo reale, una tabella per decidere, un esempio pratico e gli identificativi che funzionano davvero su Z.ai, Hugging Face e {{appName}}.",
  },
  models: {
    title: "I modelli GLM 5.3 su {{appName}}",
    intro:
      "Prima le build senza censura, poi i modelli originali da cui derivano. In tempo reale dal nostro catalogo.",
    colModel: "Modello",
    colId: "ID modello",
    colParams: "Parametri",
    colContext: "Contesto",
    colTools: "Strumenti",
    colPrice: "A messaggio",
    colChat: "Prova",
    chatLink: "Chatta con {{model}}",
    yes: "Sì",
    no: "No",
    unknown: "Non in catalogo",
    paramsValue: "{{count}} mld",
    footnote:
      "Prezzo di un messaggio di riferimento, incluso il nostro ricarico del {{markup}}%. L'etichetta sotto ogni nome indica come è stata tolta la censura. I parametri sono i pesi totali; Flash ne usa solo una parte per token.",
  },
  decide: {
    title: "Quale: velocità, costo, contesto",
    intro:
      "Sei criteri. Quasi tutti restano su Flash e cambiano per i lavori difficili.",
    colCriterion: "Criterio",
    speed: {
      label: "Velocità",
      flash:
        "Più veloce. GLM-5.3-Flash di Z.ai ha 320 miliardi di pesi ma ne attiva 18 miliardi per token.",
      full: "Più lento. Z.ai non pubblica quanti parametri attiva il modello completo per token.",
    },
    cost: {
      label: "Costo",
      flash: "{{flashPrice}} per messaggio di riferimento.",
      full: "{{fullPrice}} per messaggio di riferimento.",
    },
    context: {
      label: "Contesto",
      flash:
        "1M di token. Z.ai indica fino a 128K in uscita per il modello base.",
      full: "1M di token. Z.ai indica fino a 128K in uscita per il modello base.",
    },
    images: {
      label: "Immagini",
      flash: "Legge le immagini.",
      full: "Solo testo.",
    },
    reasoning: {
      label: "Ragionamento",
      flash:
        "Sempre attivo. Z.ai offre i livelli low, high e max; il ragionamento non si spegne.",
      full: "Sempre attivo, stessi livelli. Aspettati una pausa più lunga prima della risposta.",
    },
    bestFor: {
      label: "Ideale per",
      flash:
        "Chat quotidiana, grandi volumi, screenshot, cicli di strumenti, bozze.",
      full: "Codice difficile, analisi lunghe, testi lunghi dove la qualità conta più della velocità.",
    },
    callout:
      "Non abbiamo pubblicato misure di latenza. Cronometra entrambi sul tuo prompt: stesso input, entrambi gli ID, poi confronta attesa e risultato.",
  },
  example: {
    title: "Esempio pratico: un compito a testa",
    intro:
      "Due compiti illustrativi. Mostrano quale variante va bene, non cosa risponderà il modello.",
    flashTitle: "Screenshot e configurazione: {{flashName}}",
    flashTask:
      "Input di esempio: uno screenshot di un messaggio di errore e un docker-compose.yml incollato, con la domanda «Quale riga causa questo errore e come lo risolvo?»",
    flashWhy:
      "Il compito richiede un'immagine in input e il modello completo legge solo testo. Flash risponde anche prima e costa {{flashPrice}} per messaggio di riferimento.",
    fullTitle: "Tre contratti lunghi: {{fullName}}",
    fullTask:
      "Input di esempio: tre contratti di fornitura incollati, circa 150 pagine in tutto, con l'istruzione «Elenca ogni clausola in cui questi contratti si contraddicono, con i numeri di sezione.»",
    fullWhy:
      "Solo testo, lungo e impegnativo: il caso per il modello completo. Entrambi leggono 1M di token, ma un'analisi lunga e accurata conviene affidarla al modello più grande.",
    chatLink: "Chatta con {{model}}",
    apiTitle: "Esegui entrambi via API",
    apiIntro:
      "Lo stesso prompt a entrambi gli ID, poi confronta risposta e consumo di token. Il primo acquisto sblocca le chiavi API, piani da {{apiSubPrice}} al mese.",
    apiPrompt:
      "Spiega in cinque punti come un resolver DNS trova l'indirizzo IP di un dominio, poi indica un errore di configurazione comune.",
    docsLink: "Documentazione API: endpoint, chiavi, parametri",
  },
  identifiers: {
    title: "Identificativi verificati",
    intro:
      "Tre posti, tre modi di chiamarli. Ogni ID qui sotto è stato verificato alla fonte.",
    colVariant: "Variante",
    colZai: "API Z.ai (originale)",
    colHf: "Hugging Face (pesi originali)",
    colOurs: "{{appName}} (senza censura)",
    flash: "GLM 5.3 Flash",
    full: "GLM 5.3",
    none: "Non disponibile",
    base: "Gli ID di Z.ai e i repository Hugging Face sono i modelli originali, rifiuti compresi. La pagina Flash di Z.ai elenca anche glm-5.3-flashx e glm-5.3-flashx-legal; anche questi sono originali. Hugging Face pubblica i pesi di Flash con licenza MIT.",
    local:
      "Farlo girare in proprio: su Hugging Face ci sono build GGUF abliterate di entrambi fatte dalla community, per esempio da huihui-ai. Il solo Flash richiede circa {{flashQ4}} GB di pesi a 4 bit, ben oltre un PC da gaming.",
    noGpuLink: "Un LLM senza censura online, senza GPU",
  },
  builds: {
    title: "Un nome, build diverse",
    intro:
      "«GLM 5.3 Uncensored» non è un unico file. Ogni provider serve la propria build.",
    venice:
      "Venice descrive il suo GLM 5.3 Flash Uncensored come una variante abliterata di GLM-5.3 Flash che legge immagini e testo.",
    nano: "NanoGPT descrive la sua offerta Flash come un fine-tune senza censura e chiama sperimentale il suo GLM 5.3 Uncensored completo, con possibili comportamenti insoliti o qualità discontinua.",
    ours: "{{appName}} può servire lo stesso ID modello tramite più provider. Il nostro catalogo classifica entrambi gli ID come abliterati.",
    callout:
      "La lunghezza massima delle risposte dipende dal provider che gestisce la richiesta. La finestra di contesto resta a 1M di token.",
    explainerLink: "Modelli abliterati e senza censura: la differenza",
  },
  compare: {
    title: "Testa a testa",
    intro: "Flash contro il completo, e ciascuno contro il suo originale.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Cosa un GLM senza censura non risolve",
    intro: "Niente più rifiuti. Il resto resta com'era.",
    experimental:
      "La build completa è sperimentale. Ogni tanto può uscire una risposta strana; in quel caso rimanda il prompt.",
    thinking:
      "Il ragionamento non si può disattivare. Anche le domande brevi passano prima da una pausa di riflessione.",
    worldview:
      "La visione del mondo resta. L'abliterazione toglie i rifiuti, non le inclinazioni dei dati di addestramento. Per uno sguardo diverso: {{ownModel}} è addestrato su libri e documenti banditi dall'internet mainstream, e per questo ha opinioni politiche controcorrente.",
    facts:
      "Può sbagliare. Togliere i rifiuti non aggiunge conoscenza. Verifica ciò che conta.",
    callout:
      "I modelli senza censura si sbloccano con una conferma unica della maggiore età. Cosa fai delle risposte lo decidi tu.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Quale variante senza censura di GLM 5.3 devo usare?",
      a: "Parti da {{flashName}}: più veloce, più economico, legge le immagini. Passa a {{fullName}} per lavori di testo lunghi e impegnativi, come revisione di codice o analisi di contratti.",
    },
    ids: {
      q: "Quali sono gli ID modello di GLM 5.3 senza censura?",
      a: "Su {{appName}}: {{flashId}} e {{fullId}}, in chat e via API. Gli ID di Z.ai, glm-5.3-flash e glm-5.3, sono i modelli originali con i rifiuti.",
    },
    abliterated: {
      q: "GLM 5.3 Uncensored è abliterato?",
      a: "Il nostro catalogo classifica entrambe le build come abliterate. I provider descrivono le loro in modo diverso: Venice chiama abliterata la sua build Flash, NanoGPT chiama fine-tune la sua offerta Flash.",
    },
    local: {
      q: "Posso far girare GLM 5.3 senza censura in locale?",
      a: "Su Hugging Face ci sono build GGUF abliterate della community, ma il solo Flash richiede circa {{flashQ4}} GB di pesi a 4 bit. Le build in hosting ti evitano l'hardware.",
    },
    api: {
      q: "Esiste un'API di GLM 5.3 senza censura?",
      a: "Sì. Entrambi gli ID girano su {{appName}} con endpoint compatibili con OpenAI e Anthropic. Il primo acquisto sblocca le chiavi API, piani da {{apiSubPrice}} al mese.",
    },
    free: {
      q: "Posso provarlo gratis?",
      a: "Sì. {{guestCredits}} crediti gratuiti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter.",
    },
    directoryLink: "Tutti i modelli abliterati, con contesto e prezzo",
    apiLink: "API LLM senza censura: modelli, chiavi, codice",
    deepseekLink: "DeepSeek senza censura: le build a confronto",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fonti primarie, verificate il {{checked}}. Prezzi e ID su {{appName}} vengono dal nostro catalogo in tempo reale.",
    zaiFull: "Documentazione Z.ai: GLM-5.3 (contesto, output, ragionamento)",
    zaiFlash: "Documentazione Z.ai: GLM-5.3-Flash (parametri, input, ID)",
    hfFull: "Hugging Face: pesi zai-org/GLM-5.3",
    hfFlash: "Hugging Face: pesi e licenza zai-org/GLM-5.3-Flash",
    veniceFlash: "Venice.ai: pagina del modello GLM 5.3 Flash Uncensored",
    nanoFull: "NanoGPT: scheda GLM 5.3 Uncensored",
    nanoFlash: "NanoGPT: scheda GLM 5.3 Flash Uncensored",
    hfSearch: "Hugging Face: build abliterate di GLM 5.3 della community",
  },
  cta: {
    title: "GLM 5.3. Senza rifiuti.",
    subtitle:
      "{{guestCredits}} crediti gratuiti al mese, senza account. Inizia con {{flashName}}.",
    start: "Chatta con GLM 5.3 Flash Uncensored",
    models: "Confronta tutti i modelli",
  },
};
