import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: che checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: i pesi dietro il nome, cosa documenta la scheda, fp8 in hosting contro GGUF locale e il formato della chat con un esempio.",
    category: "Guida ai modelli",
    imageAlt: "GLM 4.7 Flash Heretic: modello base, pesi Heretic e GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash senza censura, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, abliterazione heretic, template chat glm 4.7 flash, formato prompt glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai modelli",
    readTime: "8 min di lettura",
    title: "GLM 4.7 Flash Heretic online. Sappi quale checkpoint ricevi.",
    subtitle:
      "Un nome, diversi modelli su Hugging Face. Ecco la catena esatta dei pesi, cosa è documentato, in cosa la versione in hosting differisce da un file locale e il formato del prompt.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic è una versione senza censura, abliterata, di GLM-4.7-Flash di Z.ai. Cerca il nome su Hugging Face e trovi una lunga lista di repo che lo condividono. Solo alcuni sono il modello che un servizio in hosting fa girare davvero.",
    p2: "Questa guida fissa il checkpoint, separa ciò che la scheda documenta da ciò che nessuno ha misurato e mostra il formato della chat con un esempio innocuo. Ogni dato rimanda a una fonte primaria in fondo alla pagina.",
  },
  checkpoint: {
    title: "Il checkpoint esatto",
    intro:
      "Tre repo formano la catena. Le date sono quelle di creazione su Hugging Face, verificate il {{checked}}.",
    colStep: "Passaggio",
    colRepo: "Repo",
    colCreated: "Creato",
    colWhat: "Cos'è",
    base: {
      step: "Base",
      what: "L'originale di Z.ai. La scheda lo descrive come modello mixture of experts 30B-A3B, licenza MIT.",
    },
    heretic: {
      step: "Pesi Heretic",
      what: "La versione abliterata, fatta con Heretic v1.1.0. Safetensors in BF16.",
    },
    gguf: {
      step: "File GGUF",
      what: "Gli stessi pesi in GGUF dallo stesso account: da Q4_K_M a BF16.",
    },
    params:
      "Un dettaglio da sapere: Hugging Face conta 31,22 miliardi di parametri per il repo base e 29,94 miliardi per quello Heretic. La scheda non spiega la differenza. Se ti serve una parità esatta con la base, chiedi all'autore prima di contarci.",
    lookalikesTitle: "Nomi uguali, modelli diversi",
    lookalikes: {
      sameName:
        "Altri repo chiamati GLM-4.7-Flash-heretic su account diversi. Stesso nome, forse altri parametri di abliterazione. Controlla la tabella dei parametri in ogni scheda.",
      expanded:
        'Una variante "Grande" indicata come 42B-A3B. Un modello diverso e più grande, di un altro autore.',
      distill:
        'Modelli Gemma 3 e Qwen3-VL con "GLM-4.7-Flash-Heretic" nel nome. Modelli base completamente diversi, etichettati come distillati di GLM 4.7 Flash.',
    },
    callout:
      "L'identificativo affidabile è il repo, non il nome: Olafangensan/GLM-4.7-Flash-heretic. Un provider che indica la fonte punta a quel repo, altrimenti sta servendo altro.",
  },
  online: {
    title: 'Cosa vuol dire "online" per questo modello',
    intro:
      "Venice elenca il modello nella sua API pubblica dei modelli e ne indica la fonte. Letto da quell'API il {{checked}}:",
    veniceId:
      "ID modello olafangensan-glm-4.7-flash-heretic, con fonte huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. È il checkpoint qui sopra.",
    venicePrecision:
      "Quantizzazione indicata: fp8. Il modello in hosting gira in virgola mobile a 8 bit, non nel BF16 del repo né nel Q4_K_M che caricherebbe una GPU di casa.",
    veniceContext: "Contesto: 200.000 token, fino a 24.000 token per risposta.",
    veniceReasoning:
      "Ragionamento supportato, con livelli none, low, medium e high. Predefinito: low.",
    oursTitle: "Su {{appName}}",
    oursName:
      "Elencato come {{name}}, segnato come abliterato nel nostro catalogo.",
    oursContext: "Finestra di contesto nel nostro registro: {{tokens}} token.",
    oursProviders: "Percorsi: {{providers}}.",
    oursLegacy:
      "Segnato come legacy: funziona ancora, ma non è più tra le nostre scelte attuali.",
    oursLegacySuccessor:
      "Segnato come legacy: funziona ancora, ma la nostra scelta attuale in questa linea è {{successor}}.",
    oursCurrent: "Un modello attuale del nostro catalogo.",
    unavailable:
      "Questo modello non è disponibile in questo momento su questa istanza di {{appName}}.",
    modelLink: "{{name}}: contesto, prezzo per messaggio e provider",
    compareLink: "{{name}} e {{successor}} a confronto",
  },
  documented: {
    title: "Cosa è documentato e cosa no",
    intro: "La differenza tra un'affermazione con fonte e una senza.",
    yesTitle: "Documentato sulla scheda del modello",
    yes: {
      base: "Il modello base: zai-org/GLM-4.7-Flash, linkato.",
      tool: "Lo strumento e la versione: Heretic v1.1.0, uno strumento open source di abliterazione. Il suo repo GitHub ora è archiviato.",
      params:
        "I parametri di abliterazione, in una tabella, così si può confrontare un'altra esecuzione.",
      evals:
        "Rifiuti: 15 su 100 prompt di test, contro 50 dell'originale. Divergenza KL dall'originale: 0,0039. Entrambi misurati con gli scorer di Heretic, non con un benchmark indipendente.",
      license: "La licenza: MIT, come la base.",
    },
    noTitle: "Non documentato da nessuna parte, per quanto abbiamo trovato",
    no: {
      benchmarks:
        "Benchmark della versione Heretic. La scheda ripete sotto la sua sezione la scheda dell'originale, quindi i numeri AIME, GPQA e SWE-bench che vedi lì sono dell'originale.",
      creative:
        "Qualità di scrittura. Venice descrive il modello come ottimizzato per la libertà creativa. È la descrizione del provider, non una misura.",
      hosted:
        "Se l'hosting in fp8 cambia le risposte rispetto al BF16. Nessuno ha pubblicato un confronto per questo modello.",
    },
  },
  format: {
    title: "Il formato del prompt, con un esempio innocuo",
    intro:
      "Online invii una lista di messaggi. In locale il runner trasforma quella lista in un'unica stringa con il template della chat. Stesso input, due viste.",
    input: "Dammi tre titoli per un racconto su un guardiano del faro.",
    inputLabel:
      'Input di esempio (in inglese nel codice qui sotto): "{{input}}"',
    codeMessages: "Cosa invii a un'API in hosting (messaggi in stile OpenAI)",
    messagesNote:
      "Il template lo applica il provider per te. I token speciali non li scrivi mai.",
    codeRendered: "Cosa produce il template in locale (ragionamento attivo)",
    codeRenderedNoThink: "Con il ragionamento disattivato",
    prefix:
      "[gMASK]<sop> apre ogni prompt. I runner lo aggiungono dal template, quindi non scriverlo nel messaggio.",
    roles:
      "<|system|>, <|user|> e <|assistant|> segnano i turni. In mezzo non ci sono a capo né token di chiusura.",
    think:
      "Il template chiude il prompt con <think> per far ragionare prima il modello, o con </think> per saltare il ragionamento quando è disattivato.",
    same: "Il chat_template.jinja del repo Heretic è identico byte per byte a quello del modello base (3.120 byte ciascuno), e i metadati GGUF contengono lo stesso template. L'abliterazione non ha cambiato il formato.",
    noOutput:
      "Di proposito non mostriamo risposte del modello. Incolla l'input nel modello in hosting o nella tua build locale e confronta tu.",
  },
  choose: {
    title: "Hosting o locale: come decidere",
    intro: "Bastano cinque domande.",
    hardware:
      "Hardware: il GGUF più piccolo del repo, Q4_K_M, è un file da 18,1 GB. Senza una GPU da 24 GB o un Mac con memoria unificata simile, l'hosting è la strada pratica.",
    context:
      "Contesto: in hosting hai 200.000 token. In locale ogni token di contesto in più costa memoria oltre ai 18,1 GB.",
    precision:
      "Precisione: in hosting gira in fp8, un setup locale tipico a 4 bit. Le risposte possono differire anche con gli stessi pesi.",
    privacy:
      "Privacy: in locale ogni prompt resta sul tuo computer. In hosting i prompt vanno al provider che fa girare il modello.",
    legacy:
      "Freschezza: esistono modelli GLM abliterati più recenti. Se non hai un motivo per volere proprio questo checkpoint, confrontalo prima con quello attuale.",
  },
  next: {
    title: "Guide correlate",
    intro: "Ognuna risponde a una domanda diversa.",
    gguf: "Scegliere una quantizzazione GGUF e controllare la scheda di un modello",
    ollama: "Un modello senza censura in Ollama, passo dopo passo",
    methods:
      "Modelli abliterati vs senza censura: cosa cambia l'abliterazione in un LLM",
    hosted: "Chat IA abliterata gratis online: modelli con contesto e prezzo",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Cos'è GLM 4.7 Flash Heretic?",
      a: "Una versione abliterata di GLM-4.7-Flash di Z.ai, fatta con lo strumento Heretic (v1.1.0) e pubblicata come Olafangensan/GLM-4.7-Flash-heretic. I rifiuti sono diminuiti, il formato della chat è invariato e la scheda indica una divergenza KL di 0,0039 dall'originale.",
    },
    online: {
      q: "Dove posso usare GLM 4.7 Flash Heretic online?",
      a: "Venice lo elenca con quel repo come fonte, e {{appName}} lo offre in chat dopo una conferma unica della maggiore età (18+), senza download.",
    },
    same: {
      q: "La versione in hosting è uguale al GGUF che scarico?",
      a: "Stesso checkpoint, precisione diversa. Venice indica fp8, i file GGUF vanno da Q4_K_M a BF16. Aspettati piccole differenze nelle risposte.",
    },
    format: {
      q: "Che template della chat usa GLM 4.7 Flash Heretic?",
      a: "Quello di GLM-4.7-Flash, invariato: [gMASK]<sop>, poi i turni <|system|>, <|user|> e <|assistant|>, con <think> o </think> dopo l'ultimo tag dell'assistente.",
    },
    refusals: {
      q: "GLM 4.7 Flash Heretic rifiuta ancora qualcosa?",
      a: "La scheda riporta 15 rifiuti su 100 prompt di test, misurati con lo scorer di Heretic. Meno dei 50 dell'originale, ma non zero. Non l'abbiamo ritestato.",
    },
    successor: {
      q: "C'è un modello più nuovo da usare al suo posto?",
      a: "Su {{appName}} la scelta attuale in questa linea è {{successor}}. Confronta i due fianco a fianco prima di cambiare.",
    },
  },
  sources: {
    title: "Fonti",
    intro:
      "Solo fonti primarie. Ogni link è stato aperto e ogni numero letto il {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: scheda del modello base, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: scheda, parametri di abliterazione, rifiuti, divergenza KL",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: file e note",
    tool: "Heretic su GitHub: lo strumento di abliterazione e i suoi scorer",
    venice: "Documentazione Venice: elenco dei modelli di testo",
    veniceApi:
      "API pubblica dei modelli Venice: ID, fonte, fp8, contesto, impostazioni di ragionamento",
    template: "chat_template.jinja nel repo Heretic",
    search: "Risultati di ricerca Hugging Face per GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Prova il checkpoint esatto nel browser",
    subtitle:
      "L'input di esempio è già inserito. Conferma unica 18+ su {{appName}}, niente download.",
    start: "Apri la chat con l'esempio",
    successor: "Vedi {{successor}}",
    models: "Confronta tutti i modelli",
  },
};
