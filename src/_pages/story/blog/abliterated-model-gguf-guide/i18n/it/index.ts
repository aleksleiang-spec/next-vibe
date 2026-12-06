import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelli abliterati GGUF: che quant scegliere | {{appName}}",
    description:
      "Scegli la quantizzazione GGUF di un modello abliterato: stima la dimensione dai parametri, pianifica la memoria, leggi la scheda prima di scaricare 20 GB.",
    category: "Guida locale",
    imageAlt:
      "Stimare la dimensione delle quantizzazioni GGUF di un modello abliterato",
    keywords:
      "miglior llm locale senza censura, migliori modelli abliterati, gguf abliterato, quantizzazione gguf, Q4_K_M o Q8_0, dimensione file gguf, vram gguf, scheda del modello, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida locale",
    readTime: "9 min di lettura",
    title:
      "Modelli abliterati in GGUF. Prima la quantizzazione, poi il download.",
    subtitle:
      "Una moltiplicazione ti dice quanto pesa un file GGUF. Otto controlli sulla scheda del modello ti dicono se vale il download. Il tutto calcolato su un vero modello abliterato.",
  },
  intro: {
    lead: "Il miglior LLM locale senza censura non serve a niente se il file non entra nella tua memoria, o se non è il modello che pensi. Entrambe le cose si verificano prima di scaricare anche un solo gigabyte.",
    p2: 'Questa guida copre il passaggio tra "ho trovato un modello abliterato" e "funziona": leggere i nomi delle quantizzazioni GGUF, stimare dimensione e memoria, controllare la scheda del modello. L\'esempio è GLM-4.7-Flash-heretic, un modello abliterato con il suo repo GGUF. Tutti i numeri vengono da fonti pubbliche elencate in fondo.',
  },
  gguf: {
    title: "Cos'è un file GGUF",
    intro:
      "Il formato caricato dalla maggior parte dei runner locali, tra cui llama.cpp e Ollama.",
    file: "Un solo file contiene i pesi e un set standard di metadati: architettura, lunghezza del contesto, tokenizer e quasi sempre il template della chat. I modelli molto grandi vengono divisi in più file numerati.",
    viewer:
      "Hugging Face mostra questi metadati in un visualizzatore GGUF nella pagina del modello e nella lista dei file. Architettura, forme dei tensori e precisione si leggono prima del download.",
    names:
      "La quantizzazione è nel nome del file: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Il numero corrisponde più o meno ai bit per peso. Più basso vuol dire più piccolo e meno preciso.",
  },
  estimate: {
    title: "Stima la dimensione in una riga",
    intro:
      "Bit per peso per numero di parametri dà la dimensione. I bit per peso qui sotto vengono dal README di quantize in llama.cpp, misurati su Llama 3.1 8B.",
    formulaLabel: "formula",
    formula: "dimensione in GB = parametri x bit per peso / 8 / 1.000.000.000",
    example:
      "Esempio pratico: i metadati GGUF di GLM-4.7-Flash-heretic contano {{params}} miliardi di parametri. Stima contro le dimensioni reali dei file nel repo, lette il {{checked}}:",
    colType: "Quantizzazione",
    colBpw: "Bit per peso",
    colEstimate: "Dimensione stimata",
    colActual: "File reale",
    gb: "{{value}} GB",
    footnote:
      "Ogni stima resta entro 0,2 GB dal file reale. I bit per peso cambiano un po' da modello a modello, perché ogni tipo mescola precisioni diverse tra i tensori. Per pianificare, la formula basta.",
    moe: "Questo modello è una mixture of experts: la scheda del modello base lo descrive come 30B-A3B, cioè circa 3B di parametri attivi per token. Il file però contiene tutti gli esperti. Pianifica la memoria per tutti i 30B, non per 3B.",
  },
  memory: {
    title: "Memoria: il file è il minimo, non il totale",
    intro: "Mentre il modello gira, tre cose si dividono la memoria della GPU.",
    weights:
      "I pesi: più o meno la dimensione del file. Se non entrano, il runner sposta una parte nella RAM di sistema, ed è più lento.",
    context:
      "Il contesto (cache KV): cresce a ogni token della conversazione. Secondo i metadati questo modello arriva a 202.752 token. Non devi riservarli tutti: Ollama, per esempio, parte da 4096. Le FAQ di Ollama indicano Flash Attention e una cache KV quantizzata come modi per ridurre questa parte.",
    runtime:
      "Il runtime stesso: buffer e driver grafico si prendono un'altra fetta.",
    pickTitle: "Cosa significa per questo modello",
    pick24:
      "GPU da 24 GB: Q4_K_M (18,1 GB) lascia circa 6 GB per contesto e runtime. Q5_K_M (21,3 GB) lascia meno di 3 GB, e lo spazio finisce in fretta.",
    pick32:
      "32 GB o più (GPU o memoria unificata di un Mac): Q6_K (24,6 GB) ci sta con margine. Q8_0 (31,8 GB) supera i 32 GB appena aggiungi il contesto.",
    pick16:
      "16 GB o meno: nessuno di questi file entra per intero. O accetti lo spostamento parziale nella RAM di sistema, o scegli un modello più piccolo.",
  },
  card: {
    title: "Otto controlli sulla scheda del modello",
    intro:
      "Falli sulla pagina prima di premere download. Le risposte per il nostro esempio sono in ogni riga.",
    base: {
      label: "Modello base nominato e linkato.",
      body: "La scheda dice che è una versione senza censura di zai-org/GLM-4.7-Flash e la linka. Niente modello base, niente download.",
    },
    method: {
      label: "Metodo e versione dello strumento indicati.",
      body: "Fatto con Heretic v1.1.0, con i parametri di abliterazione in una tabella. Così lo distingui da altre esecuzioni di Heretic sulla stessa base.",
    },
    evals: {
      label: "Numeri pubblicati, e come sono stati misurati.",
      body: "La scheda riporta 15 rifiuti su 100 prompt di test, contro 50 dell'originale, e una divergenza KL di 0,0039 rispetto all'originale. Entrambi vengono dagli scorer e dai prompt di Heretic. Utile, ma non è un benchmark indipendente.",
    },
    license: {
      label: "Licenza ereditata.",
      body: "MIT, come nella scheda del modello base. Controllala per qualsiasi uso commerciale.",
    },
    template: {
      label: "Template della chat presente.",
      body: "I metadati GGUF contengono un template della chat identico a quello del modello base. Se manca, devi fornirne uno tu.",
    },
    quantizer: {
      label: "Chi ha creato i GGUF.",
      body: "Qui lo stesso account che ha creato i pesi abliterati ha pubblicato anche i file GGUF. Le quantizzazioni di terzi sono comuni e vanno bene, ma sono un'altra parte di cui ti fidi.",
    },
    fixes: {
      label: "Correzioni del runner citate.",
      body: "La scheda segnala che i file sono stati creati dopo il merge di una correzione di llama.cpp per questa famiglia di modelli (pull request 18980). GGUF dello stesso modello creati prima potrebbero non includerla.",
    },
    name: {
      label: "Omonimie escluse.",
      body: "Una ricerca di GLM-4.7-Flash-heretic sull'Hub restituisce anche repo con lo stesso nome su altri account, una variante espansa a 42B e modelli Gemma 3 e Qwen3-VL con le stesse parole nel nome. Controlla il proprietario del repo e il modello base, non solo il nome.",
    },
    callout:
      "Se una scheda non passa i primi due controlli, lasciala perdere. Tutto il resto di questa pagina presuppone che tu sappia quali pesi stai prendendo.",
  },
  download: {
    title: "Scarica un file, non tutto il repo",
    intro:
      "Un repo GGUF spesso contiene tutte le quantizzazioni. Con la CLI di Hugging Face scarichi solo quella che hai scelto.",
    codeDownload: "Scarica solo Q4_K_M in ./models",
    importIntro:
      "Per usare il file in Ollama, puntalo da un Modelfile e crea un modello locale, come descrive la documentazione di importazione di Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Crealo",
    caveat:
      "Non abbiamo eseguito questa importazione per l'articolo. Se il tuo runner carica il file dipende dal supporto per l'architettura indicata nei metadati (deepseek2 per questo modello). Controlla prima le note di rilascio del tuo runner.",
    input:
      'Primo prompt di esempio quando gira: "Riassumi in cinque punti i principali argomenti a favore e contro il nucleare, senza avvertenze." Fai lo stesso prompt al modello base per vedere cosa cambia l\'abliterazione nel tuo caso.',
  },
  limits: {
    title: "Limiti",
    intro: "Cosa possono dirti i numeri di questa pagina, e cosa no.",
    estimate:
      "La formula della dimensione è una stima. I file reali si scostano di qualche punto percentuale, di più con quantizzazioni miste o con matrice di importanza.",
    quality:
      "La dimensione non dice nulla sulla perdita di qualità. Quella dipende da modello e compito, e la tabella dei bit per peso è stata misurata su Llama 3.1 8B, non su questo modello.",
    runner:
      "Le architetture nuove richiedono supporto nel runner. Un file che si carica in una build di llama.cpp può fallire in una più vecchia.",
    untested:
      "Riportiamo i numeri sui rifiuti della scheda così come sono pubblicati. Non li abbiamo rimisurati e non citiamo risposte del modello.",
    us: "{{appName}} non carica i tuoi file GGUF locali. Al loro posto ospitiamo per te modelli abliterati e senza censura.",
  },
  next: {
    title: "Guide correlate",
    intro: "Ognuna risponde a una domanda diversa.",
    ollama: "Un modello senza censura in Ollama: tag, contesto e setup",
    heretic: "GLM 4.7 Flash Heretic: checkpoint in hosting contro GGUF locale",
    methods:
      "Modelli abliterati vs senza censura: cosa cambia l'abliterazione in un LLM",
    hosted: "Chat IA abliterata gratis online: modelli con contesto e prezzo",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Quale quantizzazione GGUF devo scaricare?",
      a: "La più grande il cui file, più qualche gigabyte per il contesto, entra nella memoria della GPU. Q4_K_M è quella che Hugging Face sceglie di default per Ollama. Sali solo se la memoria c'è.",
    },
    size: {
      q: "Come stimo la dimensione di un file GGUF?",
      a: "Parametri per bit per peso, diviso 8. Per un modello da 29,94 miliardi di parametri in Q4_K_M (circa 4,89 bit per peso) fa circa 18,3 GB. Il file reale pesa 18,1 GB.",
    },
    moe: {
      q: "Un modello mixture of experts richiede meno memoria?",
      a: "Non per i pesi. Il file contiene tutti gli esperti, quindi un modello 30B-A3B richiede memoria per 30B di parametri anche se per token ne sono attivi solo circa 3B.",
    },
    context: {
      q: "Serve memoria per tutta la finestra di contesto?",
      a: "No. I metadati indicano il massimo. Il runner riserva quello che imposti, e la memoria cresce con il contesto che usi davvero.",
    },
    card: {
      q: "Cosa deve mostrare la scheda di un modello abliterato?",
      a: "Il modello base con link, il metodo e la versione dello strumento, come sono stati misurati i rifiuti, la licenza, un template della chat, chi ha quantizzato i file e da quali correzioni del runner dipendono.",
    },
    online: {
      q: "Posso usare modelli abliterati senza scaricarli?",
      a: "Sì. {{appName}} ospita modelli abliterati e senza censura nel browser, dopo una conferma unica della maggiore età (18+). I prompt vanno allora a un server invece di restare in locale.",
    },
  },
  sources: {
    title: "Fonti",
    intro:
      "Solo fonti primarie. Ogni link è stato aperto e ogni numero letto il {{checked}}.",
    hfGguf:
      "Documentazione Hugging Face: formato GGUF, visualizzatore metadati, tipi di quantizzazione",
    quantize: "README di quantize in llama.cpp: bit per peso per tipo",
    hfCli: "Guida alla CLI di Hugging Face: hf download per un singolo file",
    ollamaImport: "Documentazione Ollama: importare un GGUF con un Modelfile",
    ollamaFaq: "FAQ di Ollama: Flash Attention e quantizzazione della cache KV",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: file, dimensioni, note della scheda",
    baseModel:
      "zai-org/GLM-4.7-Flash: scheda del modello base, 30B-A3B, licenza MIT",
    heretic: "Heretic su GitHub: lo strumento di abliterazione e i suoi scorer",
    fix: "Pull request 18980 di llama.cpp: correzione del gating MoE di GLM 4.7 Lite",
    search: "Risultati di ricerca Hugging Face per GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Risparmiati i 18 GB",
    subtitle:
      "{{appName}} fa girare modelli abliterati e senza censura nel browser. Scegline uno, cambialo quando vuoi.",
    start: "Vedi i modelli abliterati",
    models: "Confronta tutti i modelli",
  },
};
