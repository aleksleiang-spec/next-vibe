import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 nel 2026: conviene ancora? Chi l'ha sostituito",
    description:
      "DeepSeek R1 è ancora online, ma non è più il migliore di DeepSeek. Cos'è R1, cosa cambiano V4 Pro e V4.1 Flash e quali build DeepSeek senza censura usare.",
    category: "Guida ai modelli",
    imageAlt: "DeepSeek R1 accanto agli attuali modelli DeepSeek V4",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 senza censura, DeepSeek R1 uncensored, alternativa a DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek abliterato, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai modelli",
    readTime: "6 min di lettura",
    title: "DeepSeek R1 nel 2026: vale ancora la pena o è ora di cambiare?",
    subtitle:
      "Cos'è R1, che posto ha oggi nel nostro catalogo e quale modello DeepSeek aprire al suo posto. Specifiche e prezzi in tempo reale per tutti e cinque.",
  },
  intro: {
    lead: "A inizio 2025 DeepSeek R1 ha portato i modelli di ragionamento aperti nel mainstream. Su {{appName}} gira ancora, ma lo segniamo come legacy: i modelli DeepSeek più recenti fanno lo stesso lavoro con più contesto e a un prezzo più basso.",
    p2: "Se cerchi DeepSeek senza censura, R1 non fa per te. Sta nel nostro livello Aperto: meno restrizioni di ChatGPT, ma i rifiuti appresi in addestramento restano. Le build senza censura qui sotto quei rifiuti li hanno eliminati.",
  },
  answer: {
    title: "La risposta breve",
    status:
      "{{r1Name}} funziona ancora: circa {{r1Price}} a messaggio, {{r1Context}} token di contesto, solo testo. Lo segniamo come legacy.",
    instead:
      "Per il ragionamento difficile usa {{proName}}. Per il lavoro di tutti i giorni a basso costo, {{flashName}} a circa {{flashPrice}} a messaggio.",
    uncensored:
      "Per un DeepSeek senza rifiuti usa {{uncensoredName}} a circa {{uncensoredPrice}} a messaggio, dopo una conferma unica di maggiore età.",
  },
  what: {
    title: "Cos'è R1",
    intro: "Dalle schede ufficiali dei modelli DeepSeek.",
    release:
      "Pubblicato da DeepSeek a gennaio 2025 come modello di ragionamento open-weight con licenza MIT.",
    size: "Un modello mixture-of-experts: 671 mld di parametri totali, circa 37 mld attivi per token.",
    update:
      "Aggiornato a maggio 2025 come R1-0528, la versione a cui instradiamo oggi.",
    thinking:
      "Scrive il suo ragionamento prima della risposta. Aiuta su matematica e logica, ma ogni risposta costa token di output in più.",
  },
  models: {
    title: "R1 e l'attuale gamma DeepSeek",
    intro:
      "Livello, parametri, contesto, input immagini e prezzo per messaggio, letti in tempo reale dal nostro registro al caricamento della pagina.",
    colModel: "Modello",
    colTier: "Livello",
    colParams: "Parametri",
    colContext: "Contesto",
    colImages: "Legge immagini",
    colPrice: "Per messaggio",
    legacy: "Legacy: ancora online, sostituito da modelli più recenti",
    reasoning: "Etichettato per il ragionamento",
    paramsValue: "{{count}} mld",
    unknown: "Non pubblicato",
    yes: "Sì",
    no: "No",
    footnote:
      "Ogni nome porta alla scheda completa del modello. Per messaggio significa un messaggio di riferimento sulla rotta più economica che serviamo.",
  },
  switch: {
    title: "A cosa passare",
    intro: "Scegli in base a come usavi R1.",
    reasoning: {
      title: "Ragionamento difficile, matematica, codice lungo: {{proName}}",
      body: "1,6T di parametri e {{proContext}} token di contesto, pensato per analizzare interi codebase e lavori in più passaggi. Circa {{proPrice}} a messaggio.",
    },
    cheap: {
      title: "Domande quotidiane e codice veloce: {{flashName}}",
      body: "Etichettato come veloce, legge le immagini, circa {{flashPrice}} a messaggio: per la maggior parte delle chat costa meno di R1.",
    },
    uncensored: {
      title: "Zero rifiuti: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash senza i rifiuti. Stesse conoscenze, niente prediche. {{csfName}} è una seconda build abliterata, etichettata per il ragionamento.",
    },
    keep: {
      title: "Quando R1 ha ancora senso",
      body: "Hai prompt tarati su R1 e vuoi lo stesso identico comportamento, oppure stai confrontando vecchi risultati. Altrimenti, cambia.",
    },
    callout:
      "Non abbiamo fatto benchmark nostri tra R1 e V4. Il consiglio segue le etichette del registro, il contesto e il prezzo, non una classifica.",
  },
  censorship: {
    title: "DeepSeek R1 è censurato?",
    intro: "Sì, su due livelli, e solo uno dipende da dove lo usi.",
    app: "L'app ufficiale di DeepSeek aggiunge un livello di moderazione sui temi sensibili in Cina. Gli altri host, noi compresi, quel livello non lo usano.",
    model:
      "Il modello stesso è stato addestrato a rifiutare o eludere alcune richieste. Per questo mettiamo {{r1Name}} in Aperto e non in Senza censura.",
    abliterated:
      "Le build abliterate come {{uncensoredName}} tolgono dai pesi i rifiuti appresi. Tutto il resto rimane uguale.",
    worldview:
      "L'abliterazione mantiene la visione del mondo del modello base. Per posizioni politiche controcorrente chiedi a {{ownModel}}, addestrato su libri e documenti banditi dall'internet mainstream.",
    deepLink: "DeepSeek senza censura online: i due livelli spiegati",
  },
  price: {
    title: "Quanto costa",
    intro:
      "Tutti i modelli DeepSeek si pagano con gli stessi crediti di ogni altro modello. {{r1Name}} costa circa {{r1Price}} a messaggio.",
    guest:
      "Senza account: {{guestCredits}} crediti gratis al mese, abbastanza per confrontare R1 con i suoi successori.",
    free: "Account gratuito: {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter.",
    plans:
      "Piani: {{planList}} al mese. Ogni piano include tutti i modelli DeepSeek.",
    consent:
      "Le build senza censura chiedono una conferma unica di maggiore età prima del primo messaggio.",
    pricingLink: "Vedi piani e prezzi dei crediti",
    modelLink: "{{model}}: specifiche e prezzo in tempo reale",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Posso ancora usare DeepSeek R1?",
      a: "Sì. {{r1Name}} gira su {{appName}} a circa {{r1Price}} a messaggio. Lo segniamo come legacy perché i modelli DeepSeek più recenti l'hanno sostituito.",
    },
    replaced: {
      q: "Cosa ha sostituito DeepSeek R1?",
      a: "Il nostro catalogo indica {{successor}} come successore per il lavoro di tutti i giorni. Per il ragionamento più difficile, {{proName}}. Entrambi hanno molto più contesto di R1.",
    },
    uncensored: {
      q: "Esiste un DeepSeek R1 senza censura?",
      a: "Al suo posto offriamo build senza censura del più recente DeepSeek V4.1 Flash: {{uncensoredName}} e {{csfName}}. Sono abliterate, quindi i rifiuti appresi non ci sono più.",
    },
    free: {
      q: "Posso usare DeepSeek gratis?",
      a: "Sì. {{guestCredits}} crediti gratis al mese senza account, {{freeCredits}} con un account gratuito. Bastano per molti messaggi su {{flashName}}.",
    },
    local: {
      q: "Posso far girare R1 sul mio computer?",
      a: "Il modello completo ha 671 mld di parametri e richiede hardware da server. Le piccole versioni distillate girano in locale, ma sono modelli diversi e più deboli. La nostra guida GGUF spiega come scegliere la dimensione del download.",
    },
    api: {
      q: "Posso usare questi modelli via API?",
      a: "Sì. Qualsiasi acquisto attiva le chiavi API, e ogni modello qui funziona con il nostro endpoint compatibile con OpenAI.",
    },
    apiLink: "Guida rapida all'API DeepSeek senza censura",
    flashLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash, senza censura",
    ggufLink: "Modelli GGUF abliterati: scegliere la quantizzazione",
  },
  sources: {
    title: "Fonti",
    intro:
      "Dati di rilascio consultati il {{checked}}. Livelli, specifiche e prezzi arrivano dal nostro registro quando la pagina viene generata.",
    r1Card:
      "Scheda del modello DeepSeek-R1: rilascio a gennaio 2025, licenza MIT, 671 mld di parametri totali e 37 mld attivi.",
    r10528Card:
      "Scheda del modello DeepSeek-R1-0528: l'aggiornamento di maggio 2025.",
    deepseekDocs:
      "Documentazione API di DeepSeek: i modelli che DeepSeek serve oggi con i propri nomi.",
    registry:
      "Il nostro registro dei modelli (open source): la rotta di R1, il suo flag legacy e gli attuali modelli DeepSeek.",
  },
  cta: {
    title: "Prova DeepSeek senza i rifiuti",
    subtitle:
      "{{uncensoredName}} accanto a R1, nella stessa chat. {{guestCredits}} crediti gratis al mese, nessun account richiesto.",
    start: "Chatta con DeepSeek senza censura",
    models: "Confronta tutti i modelli",
  },
};
