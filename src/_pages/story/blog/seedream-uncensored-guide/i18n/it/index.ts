import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW: cosa accetta e cosa usare al suo posto",
    description:
      "Seedream è senza censura? Come Seedream 4.5 e 5.5 trattano i prompt NSFW, perché sono in Aperto e quali modelli senza censura usare in esplicito.",
    category: "Modelli di immagini",
    imageAlt:
      "Modelli di immagini Seedream accanto a modelli di immagini senza censura",
    keywords:
      "Seedream 4.5 NSFW, Seedream senza censura, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternativa NSFW a Seedream, generatore di immagini senza censura, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Modelli di immagini",
    readTime: "6 min di lettura",
    title:
      "Seedream senza censura? Cosa accettano 4.5 e 5.5, e cosa usare invece",
    subtitle:
      "Seedream è un ottimo editor, non un modello senza censura. Livelli e prezzi per immagine in tempo reale, più i modelli che i prompt espliciti li accettano davvero.",
  },
  intro: {
    lead: "Seedream non è senza censura. {{newName}} e {{oldName}} sono modelli di immagini di ByteDance con filtri leggeri; per le immagini esplicite {{appName}} ha modelli senza censura nella stessa app.",
    p2: "Questo non lo rende inutile per chi crea contenuti per adulti. Eccelle nei ritocchi, nei volti e nel comporre più immagini di riferimento. Usalo dove rende e cambia modello per il resto.",
  },
  answer: {
    title: "La risposta breve",
    tier: "Entrambi i modelli Seedream stanno nel nostro livello Aperto: meno restrizioni dei modelli mainstream, ma non senza censura. I prompt espliciti possono essere rifiutati a monte.",
    instead:
      "Per immagini NSFW usa {{lustifyName}} (circa {{lustifyPrice}} a immagine) o {{chromaName}} (circa {{chromaPrice}}). Entrambi sono nel livello Senza censura.",
    edit: "Per modificare un'immagine che hai già, senza censura, usa {{editName}}. Parte dalla tua immagine.",
  },
  models: {
    title: "I modelli, con prezzi in tempo reale",
    intro:
      "Livello, supporto alle modifiche e prezzo per immagine, letti dal nostro registro dei media al caricamento della pagina.",
    colModel: "Modello",
    colTier: "Livello",
    colEdits: "Accetta immagini",
    colPrice: "Per immagine",
    colTry: "Prova",
    yes: "Sì",
    no: "No",
    legacy: "Legacy: sostituito da un modello più recente",
    tryLink: "Apri in Crea",
    footnote:
      "Ogni nome porta alla scheda completa del modello. Prezzo per immagine generata alla dimensione predefinita.",
  },
  seedream: {
    title: "Dove Seedream dà il meglio",
    intro:
      "Usa Seedream dove è forte: {{newName}} costa circa {{newPrice}} a immagine.",
    edit: "Ritocchi che non snaturano il soggetto: cambi sfondo, luce o vestiti e il volto resta quello.",
    refs: "{{newName}} accetta più immagini di riferimento insieme e le fonde in una sola: un prodotto, una modella e una location.",
    old: "{{oldName}} è la versione precedente. La teniamo per i flussi di lavoro esistenti; {{newName}} l'ha sostituita e costa meno.",
    weak: "Dove si ferma: nudo esplicito e contenuti sessuali. Prompt del genere possono tornare indietro con un rifiuto.",
  },
  tiers: {
    title: "Aperto o Senza censura: cosa vogliono dire le etichette",
    intro:
      "Ogni modello del nostro catalogo ha uno di tre livelli. Seedream e i modelli NSFW stanno in livelli diversi.",
    openTitle: "Aperto (Seedream)",
    open: "Filtri leggeri. Regge la maggior parte dei temi spinti, ma ByteDance e l'host che usiamo mantengono le proprie regole sui contenuti. Noi non aggiungiamo nulla, e le loro non possiamo spegnerle.",
    uncensoredTitle:
      "Senza censura ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Nessuna restrizione sui contenuti da parte del modello. Sono addestrati o calibrati per contenuti per adulti e prendono i prompt espliciti così come li scrivi, dopo una conferma unica di maggiore età.",
    callout:
      "Non aggiungiamo mai filtri sui contenuti né livelli di rifiuto. Se un modello Aperto si rifiuta, è il modello o l'host a monte, non noi. Invece di riformulare, passa a un modello Senza censura.",
  },
  workflow: {
    title: "Un flusso di lavoro che li usa entrambi",
    intro:
      "Molti creator abbinano un buon editor a un generatore senza censura. Quattro passaggi.",
    oneTitle: "Genera la scena",
    one: "Usa {{lustifyName}} o {{chromaName}} per l'immagine esplicita. Descrivi posa, luce e stile con parole semplici.",
    twoTitle: "Sistema i dettagli senza censura",
    two: "Vuoi cambiare qualcosa in quell'immagine? Passala a {{editName}}: modifica la tua foto invece di ripartire da zero.",
    threeTitle: "Seedream per le parti pubblicabili",
    three:
      "Foto prodotto, copertine, teaser e tutto ciò che deve passare sulle piattaforme mainstream: {{newName}} costa poco e mantiene i volti coerenti.",
    fourTitle: "Una modifica per volta",
    four: "I modelli di immagini hanno una parte di casualità. Tieni il prompt, cambia un dettaglio, confronta. Funziona meglio che riscrivere tutto.",
    createLink: "Apri {{lustifyName}} in Crea",
    chatLink: "Oppure chiedi le immagini dentro una chat",
  },
  price: {
    title: "Quanto costa",
    intro:
      "Le immagini si pagano con gli stessi crediti della chat. {{newName}} costa circa {{newPrice}}, {{lustifyName}} circa {{lustifyPrice}} a immagine.",
    guest:
      "Senza account: {{guestCredits}} crediti gratis al mese, abbastanza per qualche immagine di prova.",
    free: "Account gratuito: {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter.",
    plans:
      "Piani: {{planList}} al mese. Ogni piano include tutti i modelli di immagini.",
    consent:
      "I modelli senza censura chiedono una conferma unica di maggiore età prima del primo utilizzo.",
    pricingLink: "Vedi piani e prezzi dei crediti",
    modelLink: "{{model}}: specifiche e prezzo in tempo reale",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Seedream 4.5 può creare immagini NSFW?",
      a: "Non in modo affidabile. Mettiamo {{oldName}} e {{newName}} nel livello Aperto: filtri leggeri, e il modello e l'host a monte mantengono le proprie regole sui contenuti. Per immagini esplicite usa {{lustifyName}} o {{chromaName}}.",
    },
    filter: {
      q: "{{appName}} aggiunge un filtro a Seedream?",
      a: "No. Non aggiungiamo filtri sui contenuti a nessun modello. I rifiuti di Seedream arrivano dal modello o dall'host che c'è dietro.",
    },
    which: {
      q: "Quale modello di immagini è senza censura?",
      a: "{{lustifyName}} e {{chromaName}} per immagini nuove, {{editName}} per le modifiche. Tutti e tre stanno nel nostro livello Senza censura.",
    },
    legacy: {
      q: "Seedream 4.5 o 5.5?",
      a: "{{newName}}. Ha sostituito {{oldName}}, accetta più immagini di riferimento e costa meno a immagine.",
    },
    edit: {
      q: "Posso modificare una mia foto senza censura?",
      a: "Sì, con {{editName}}. Carica l'immagine e scrivi cosa cambiare. Prima ti chiede la conferma unica di maggiore età.",
    },
    free: {
      q: "Posso provarlo gratis?",
      a: "Sì. {{guestCredits}} crediti gratis al mese senza account, {{freeCredits}} con un account. Bastano per diverse immagini di prova sui modelli più economici.",
    },
    lustifyLink: "Guida a Lustify v8: controlli, prezzo, limiti",
    imageLink: "Generatori di immagini IA senza censura, con i prezzi",
    videoLink: "Seedance 2.5 o Wan 3.0 per i video",
  },
  sources: {
    title: "Fonti",
    intro:
      "Da dove vengono i dati di questa pagina. Livelli e prezzi sono letti in tempo reale dal nostro registro.",
    registry:
      "Il nostro registro dei modelli di immagini (open source): livelli, stato legacy, limiti sulle immagini di riferimento e route.",
    openrouter:
      "API dei modelli di OpenRouter: i modelli Seedream e i loro prezzi di listino per immagine.",
    veniceModels:
      "Elenco dei modelli di immagini di Venice: Lustify v8, Chroma e il modello di modifica senza censura.",
  },
  cta: {
    title: "Crea l'immagine che Seedream rifiuta",
    subtitle:
      "{{lustifyName}} e {{chromaName}} accettano prompt espliciti. {{guestCredits}} crediti gratis al mese, nessun account richiesto.",
    start: "Apri {{lustifyName}}",
    chat: "Inizia una chat",
  },
};
