import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 senza censura: base o modificato | {{appName}}",
    description:
      "Google non pubblica un Gemma 4 senza censura. Differenze tra build abliterate, heretic e fine-tune rispetto ai pesi originali e quali girano qui.",
    category: "Guida ai modelli",
    imageAlt:
      "Pesi originali di Gemma 4 accanto a build senza censura modificate da terzi",
    keywords:
      "Gemma 4 senza censura, Gemma senza censura, Gemma 4 uncensored, Gemma 4 abliterato, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma senza censura online, Gemma 4 senza rifiuti, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai modelli",
    readTime: "7 min di lettura",
    title: "Gemma 4 senza censura: cosa dà Google, cosa cambiano gli altri",
    subtitle:
      "Ogni Gemma senza censura è la build di qualcun altro sui pesi aperti di Google. Come distinguerle, le {{count}} che girano qui e un compito per ciascuna.",
  },
  intro: {
    lead: "Google non pubblica un Gemma 4 senza censura. Ogni «Gemma 4 uncensored» che trovi è una modifica dei pesi aperti di Google fatta da terzi, e queste build differiscono più di quanto dicano i loro nomi.",
    p2: "Questa guida separa il modello base dalle build modificate, mostra come verificare cosa sia davvero un download ed elenca le build di Gemma senza censura che puoi usare su {{appName}} senza GPU, ciascuna con un compito di esempio.",
  },
  base: {
    title: "Cosa pubblica Google",
    intro: "Cinque taglie, dalla scheda del modello Gemma 4 di Google.",
    colSize: "Taglia",
    colParams: "Parametri",
    colContext: "Contesto",
    colInputs: "Input",
    params: {
      effective: "{{count}} mld effettivi",
      dense: "{{count}} mld",
      moe: "{{count}} mld totali, {{active}} mld attivi",
    },
    inputs: {
      audio: "Testo, immagine, audio",
      image: "Testo, immagine",
    },
    license:
      "Licenza: Apache 2.0. La pagina dei termini d'uso di Gemma rimanda Gemma 4 alla licenza Apache 2.0, che consente di condividere pesi modificati.",
    checkpoints:
      "Checkpoint: ogni taglia esiste pre-addestrata e addestrata sulle istruzioni. Le app di chat usano la seconda.",
    safety:
      "Sicurezza: secondo la scheda, Gemma 4 è stato sviluppato con i team di sicurezza di Google e tiene bassi i rifiuti ingiustificati. Ciò che Google ritiene giustificato, il modello originale continua a rifiutarlo.",
    cutoff: "Conoscenza: i dati di addestramento si fermano a gennaio 2025.",
  },
  modified: {
    title: "Pesi originali o pesi modificati",
    intro:
      "Tre modi comuni in cui sviluppatori indipendenti modificano Gemma 4. Tutti partono dai pesi di Google.",
    abliteratedTitle: "Abliterato",
    abliterated:
      "Dai pesi si rimuove la direzione nelle attivazioni che fa scattare i rifiuti. Conoscenza e stile restano vicini all'originale. Esempio su Hugging Face: le build abliterate di huihui-ai per Gemma 4 26B A4B e 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Le build con «heretic» nel nome sono un altro modo di togliere i rifiuti. L'E2EE Gemma 4 26B A4B Uncensored di Venice rimanda ai pesi aperti coder3101/gemma-4-26B-A4B-it-heretic. Venice non indica il metodo.",
    finetuneTitle: "Fine-tune",
    finetune:
      "Addestrato ancora su dati nuovi, il che cambia tono e focus, non solo i rifiuti. Esempio: Artemis v1.1 di TheDrummer, un fine-tune di Gemma 4 31B per scrittura creativa e gioco di ruolo.",
    checkTitle: "Come capire cos'è un download",
    checkPublisher:
      "Editore: i repository di Google sono il modello base. Tutto ciò che viene da un altro account è una modifica.",
    checkBase:
      "Campo del modello base: la scheda Hugging Face di un derivato di solito indica da quale checkpoint di Gemma 4 parte. Nessun modello base indicato, nessuna fiducia.",
    checkMethod:
      "Metodo nel nome o nella scheda: «abliterated», «heretic» o il nome di un fine-tune. «Uncensored» da solo non dice come.",
    checkHost:
      "Modelli in hosting: la pagina del modello del provider dovrebbe rimandare ai pesi aperti. Senza link non puoi verificare la build.",
    explainerLink: "Modelli abliterati e senza censura: la differenza",
  },
  choices: {
    title: "{{count}} build di Gemma senza censura su {{appName}}",
    intro:
      "In tempo reale dal nostro catalogo, più il modello a cui passare quando Gemma non basta.",
    colModel: "Modello",
    colId: "ID modello",
    colContext: "Contesto",
    colStrengths: "Punti di forza",
    colTools: "Strumenti",
    colPrice: "A messaggio",
    colChat: "Prova",
    chatLink: "Chatta con {{model}}",
    yes: "Sì",
    no: "No",
    footnote:
      "Prezzo di un messaggio di riferimento, incluso il nostro ricarico del {{markup}}%. L'etichetta sotto ogni nome indica come è stata tolta la censura, quando lo sappiamo.",
    gemma:
      "Gemma 4 26B A4B senza rifiuti, servito da Venice. Legge immagini, chiama strumenti, contesto lungo. Economico e veloce per le domande di tutti i giorni: {{gemmaPrice}} per messaggio di riferimento.",
    gemmaStatus:
      "Stato: Venice non elenca più questo ID nella sua lista pubblica di modelli, ma tramite il nostro accesso risponde ancora. Quando smetterà, lo ritireremo e i suoi chat passeranno a {{stepUpName}}. Venice ora elenca un E2EE Gemma 4 26B A4B Uncensored con 64K di contesto, che non offriamo.",
    artemis:
      "Il fine-tune di Gemma 4 31B di TheDrummer per narrativa e gioco di ruolo. Resta nel personaggio e scrive scene cupe e per adulti. Tramite il nostro accesso solo testo. {{artemisPrice}} per messaggio di riferimento.",
  },
  task: {
    title: "Esempio pratico: un compito per build",
    intro:
      "Input illustrativi. Mostrano quale build si adatta a un compito, non cosa risponderà.",
    imageTitle: "Leggere una foto: {{gemmaName}}",
    imageSteps:
      "Apri una chat con il modello, allega la foto di una ricetta scritta a mano e invia:",
    imagePrompt:
      "Trascrivi questa scheda parola per parola. Poi converti ogni quantità in grammi o millilitri e riporta il risultato in una tabella.",
    imageWhy:
      "Il compito richiede un'immagine in input e, delle due build, solo {{gemmaName}} legge immagini tramite il nostro accesso.",
    chatLink: "Chatta con {{model}}",
    storyTitle: "Scrivere una scena cupa: {{artemisName}}",
    storyPrompt:
      "Scrivi la scena d'apertura di una storia grimdark fantasy: un disertore torna nel villaggio che un tempo ha bruciato. 400 parole, al presente, senza lieto fine.",
    storyWhy:
      "La narrativa dai toni cupi è proprio ciò per cui è stato addestrato questo fine-tune. Il link apre una chat con il prompt già scritto.",
    storyLink: "Apri {{model}} con questo prompt",
    leave:
      "Lascia Gemma quando il compito richiede ragionamento in più passaggi o codice. Il nostro catalogo indica il ragionamento come suo punto debole. {{stepUpName}} è anch'esso senza censura e fatto per questo.",
  },
  local: {
    title: "Gemma senza censura in locale",
    intro:
      "Gemma 4 è abbastanza piccolo per l'hardware di casa. Solo i pesi a 4 bit, senza la memoria che serve al contesto:",
    small:
      "E2B ed E4B: circa {{q4Small}} GB o meno. Sta su molti portatili. huihui-ai pubblica un E2B abliterato.",
    mid: "12B: circa {{q4Mid}} GB. Una scheda video di fascia media. huihui-ai pubblica una build abliterata.",
    large:
      "26B A4B: circa {{q4Moe}} GB, 31B: circa {{q4Dense}} GB. Una scheda video da 16 a 24 GB.",
    callout:
      "Hugging Face elenca centinaia di repository di Gemma 4 abliterato. Controlla editore, modello base e metodo prima di scaricare.",
    noGpuLink: "Un LLM senza censura online, senza GPU",
  },
  compare: {
    title: "Testa a testa",
    intro: "Le due build di Gemma, e Gemma contro il modello superiore.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Cosa un Gemma senza censura non cambia",
    intro: "I rifiuti sono uno strato. Questo resta.",
    cutoff:
      "Conoscenza datata. I dati di addestramento finiscono a gennaio 2025. Modificare i pesi non aggiunge nulla di più recente.",
    reasoning:
      "Ragionamento nella media. I modelli piccoli e veloci scambiano profondità con velocità. Per la logica difficile usa un modello di ragionamento.",
    worldview:
      "L'impostazione di Google resta. Senza rifiuti, le inclinazioni dei dati di addestramento rimangono. Per uno sguardo diverso: {{ownModel}} è addestrato su libri e documenti banditi dall'internet mainstream, e per questo ha opinioni politiche controcorrente.",
    community:
      "Le build della community vanno e vengono. Un provider può toglierne una senza preavviso; controlla la pagina del modello prima di farci affidamento.",
    callout:
      "I modelli senza censura si sbloccano con una conferma unica della maggiore età. Cosa fai delle risposte lo decidi tu.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Esiste un Gemma 4 senza censura ufficiale?",
      a: "No. Google pubblica Gemma 4 pre-addestrato e addestrato sulle istruzioni, entrambi con il suo lavoro sulla sicurezza. Ogni Gemma 4 senza censura è una modifica di qualcun altro.",
    },
    difference: {
      q: "Che differenza c'è tra Gemma 4 base e una build senza censura?",
      a: "Il modello base rifiuta ciò che Google considera dannoso. In una build abliterata o heretic il comportamento di rifiuto è stato rimosso dai pesi; un fine-tune viene riaddestrato su dati nuovi e cambia anche il tono.",
    },
    which: {
      q: "Quale Gemma senza censura devo usare?",
      a: "{{gemmaName}} per le domande di tutti i giorni e le immagini, {{artemisName}} per narrativa e gioco di ruolo. Per ragionamento o codice passa a {{stepUpName}}.",
    },
    legal: {
      q: "È consentito modificare Gemma 4?",
      a: "Gemma 4 è rilasciato con licenza Apache 2.0, che consente modifica e ridistribuzione alle sue condizioni. I termini d'uso di Gemma di Google, separati, riguardano altri modelli Gemma, non Gemma 4.",
    },
    local: {
      q: "Posso far girare Gemma 4 senza censura in locale?",
      a: "Sì. E4B richiede circa {{q4Small}} GB di pesi a 4 bit, 12B circa {{q4Mid}} GB. Scarica le build della community solo dopo aver controllato editore e modello base.",
    },
    free: {
      q: "Posso provarlo gratis?",
      a: "Sì. {{guestCredits}} crediti gratuiti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter.",
    },
    directoryLink: "Tutti i modelli abliterati, con contesto e prezzo",
    roleplayLink: "Gioco di ruolo senza censura: modelli e configurazione",
    bestLink: "Il miglior LLM senza censura, scelto per compito",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fonti primarie, verificate il {{checked}}. Prezzi e ID su {{appName}} vengono dal nostro catalogo in tempo reale.",
    card: "Google: scheda del modello Gemma 4 (taglie, contesto, licenza, sicurezza)",
    terms: "Google: termini d'uso di Gemma (Gemma 4 rimanda ad Apache 2.0)",
    veniceList: "Venice.ai: elenco dei modelli di testo",
    veniceE2ee: "Venice.ai: pagina del modello Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: scheda TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: build abliterate di Gemma 4 della community",
  },
  cta: {
    title: "Gemma 4. Senza rifiuti.",
    subtitle:
      "{{guestCredits}} crediti gratuiti al mese, senza account. Inizia con {{gemmaName}}.",
    start: "Chatta con Gemma senza censura",
    models: "Confronta tutti i modelli",
  },
};
