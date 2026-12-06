import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Migliore IA senza censura 2026: chat, immagini, video",
    description:
      "La migliore IA senza censura per ogni lavoro: chat, codice, roleplay, immagini e video. Scelte da un catalogo dal vivo, prezzi veri. Prova gratis.",
    category: "IA senza censura",
    imageAlt: "Le migliori IA senza censura, una scelta per ogni lavoro",
    keywords:
      "migliore IA senza censura, migliore AI senza censura, migliore IA senza censura 2026, migliori IA senza censura, migliore chat IA senza censura, miglior generatore di immagini senza censura, miglior modello IA senza censura, strumenti IA senza censura, migliore IA NSFW, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "IA senza censura",
    readTime: "7 min di lettura",
    title: "La migliore IA senza censura, scelta in base a cosa crei",
    subtitle:
      "Chat, codice, storie, immagini, video: una scelta per ciascuno, con prezzi in tempo reale. Tutto in un solo account, {{guestCredits}} crediti gratis al mese.",
  },
  intro: {
    lead: "La migliore IA senza censura dipende da cosa crei: {{reasoningModel}} per le domande difficili, {{everydayModel}} per la chat di tutti i giorni, {{fictionModel}} per roleplay e storie, {{imageModel}} per le immagini. Girano tutti su {{appName}} con un solo account, a partire da {{guestCredits}} crediti gratis al mese e senza registrazione.",
    p2: "Dietro queste scelte ci sono due tipi di modelli senza censura. I modelli abliterati sono modelli mainstream leggermente modificati per non schivare le domande. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e ne risulta un modello con opinioni politiche controcorrente.",
  },
  quick: {
    title: "La migliore IA senza censura per ogni lavoro",
    colJob: "Lavoro",
    colPick: "Scelta",
    colPrice: "Prezzo",
    colOpen: "Apri",
    open: "Usa {{model}}",
    perMessage: "{{price}} / messaggio",
    perImage: "{{price}} / immagine",
    perClip: "{{price}} / clip da {{seconds}} s",
    jobs: {
      reasoning: "Domande difficili, analisi",
      everyday: "Chat di tutti i giorni",
      coding: "Codice e sicurezza informatica",
      fiction: "Roleplay e narrativa dark",
      viewpoint: "Opinioni politiche controcorrente",
      image: "Immagini da testo",
      edit: "Ritocco delle tue foto",
      video: "Video",
    },
  },
  method: {
    title: "Come abbiamo scelto",
    intro: "Tre verifiche. Nessun punteggio di benchmark inventato.",
    tier: "Risponde? Le scelte per chat e immagini vengono dalla nostra categoria senza censura: modelli che accettano la richiesta invece di rifiutarla.",
    base: "La base è solida? Un modello di punta abliterato conserva l'intelligenza del suo laboratorio. Un piccolo fine-tune ne cede una parte in cambio dello stile.",
    price:
      "Quanto costa? I prezzi arrivano in tempo reale dal nostro catalogo: a messaggio per la chat, a immagine o a clip per i media, ricarico incluso.",
    callout:
      "Vuoi la prova che un modello risponde? L'indice dei rifiuti manda le stesse domande a ogni modello e conta chi rifiuta.",
    refusalLink: "L'indice dei rifiuti: quale IA risponde a cosa",
  },
  chat: {
    title: "La migliore IA senza censura per la chat",
    intro:
      "Le scelte per il testo, una accanto all'altra. Passa dall'una all'altra nella stessa chat: la cronologia ti segue.",
    colModel: "Modello",
    colStrengths: "Punto forte",
    colContext: "Contesto",
    colPrice: "Per messaggio",
    colChat: "Provalo",
    chatLink: "Chatta con {{model}}",
    viewpoint:
      "Per politica e storia, fai la stessa domanda a {{viewpointModel}} e a {{reasoningModel}}. Sono addestrati su fonti diverse, e la parte utile è proprio la distanza tra le loro risposte.",
    llmLink:
      "Classifica completa: il miglior LLM senza censura per ogni compito",
    kindsLink: "Abliterato o senza censura: cosa vogliono dire le etichette",
  },
  images: {
    title: "La migliore IA senza censura per immagini e video",
    intro:
      "{{uncensoredImageCount}} modelli di immagini nella categoria senza censura, con prezzo a immagine. Alcuni creano da un prompt, altri modificano la foto che carichi.",
    colModel: "Modello",
    colDoes: "Cosa fa",
    colPrice: "Per immagine",
    colOpen: "Apri",
    creates: "Crea immagini da testo",
    edits: "Modifica un'immagine caricata",
    videoUncensored:
      "Video: {{videoModel}} è nella categoria senza censura, a {{videoPrice}} per una clip da {{videoSeconds}} secondi.",
    videoOpen:
      "Video: qui nessun modello video è ancora nella categoria senza censura. L'opzione meno filtrata è la categoria aperta: {{videoModel}} costa {{videoPrice}} per una clip da {{videoSeconds}} secondi. Noi non aggiungiamo filtri, ma la moderazione del suo fornitore può rifiutare i prompt espliciti.",
    generatorLink:
      "Generatore di immagini IA senza censura: tutti i modelli e i prezzi",
    lustifyLink: "Guida a Lustify v8: prompt, limiti, costi",
    videoLink: "Generatori di video IA a confronto",
  },
  platform: {
    title: "La migliore piattaforma IA senza censura: un'app o tante?",
    intro:
      "Scegliere il modello è metà della scelta. L'altra metà è dove gira.",
    one: "Un'app con scelta del modello: {{appName}} mette {{modelCount}} modelli, di cui {{uncensored}} senza censura, in una sola chat con un solo saldo di crediti. Cambi modello, non account.",
    single:
      "Servizi con un solo modello: un modello proprietario, spesso economico. Quando rifiuta o sbaglia, nella stessa finestra non c'è un secondo parere.",
    local:
      "App locali: privacy totale e nessun costo a messaggio, ma su una GPU di casa entrano solo i modelli piccoli.",
    compareLink: "Piattaforme IA senza censura a confronto",
    alternativesLink: "Alternative IA senza censura, servizio per servizio",
    restrictionsLink: "IA senza restrizioni: cosa sparisce davvero",
  },
  faq: {
    title: "Domande frequenti",
    best: {
      q: "Qual è la migliore IA senza censura in assoluto?",
      a: "Per le domande difficili, {{reasoningModel}}: un modello di punta a cui sono stati tolti i rifiuti. Per la chat quotidiana a basso costo, {{everydayModel}}. Per le immagini, {{imageModel}}. Su {{appName}} condividono tutti un solo account e un solo saldo.",
    },
    free: {
      q: "Qual è la migliore IA senza censura gratis?",
      a: "{{appName}} dà {{guestCredits}} crediti gratis al mese senza account e {{freeCredits}} con un account gratuito, validi per ogni modello, compresi quelli senza censura. I modelli senza censura chiedono una conferma unica di maggiore età.",
    },
    images: {
      q: "Qual è il miglior generatore di immagini IA senza censura?",
      a: "{{imageModel}} per creare immagini da un prompt, a {{imagePrice}} per immagine. Per modificare una foto che hai già, usa un modello di editing come {{editModel}}.",
    },
    video: {
      q: "Esiste un generatore di video IA senza censura?",
      a: "Sì: {{videoModel}} è nella categoria senza censura e costa {{videoPrice}} per una clip da {{videoSeconds}} secondi.",
      aOpen:
        "Non ancora nella nostra categoria senza censura. {{videoModel}}, nella categoria aperta, costa {{videoPrice}} per una clip da {{videoSeconds}} secondi. Noi non aggiungiamo filtri, ma la moderazione del suo fornitore può rifiutare i prompt espliciti, e una generazione rifiutata non costa nulla.",
    },
    api: {
      q: "Posso usare questi modelli via API?",
      a: "Sì. Qualsiasi acquisto attiva le chiavi API, e i modelli di testo rispondono tramite endpoint compatibili con OpenAI e Anthropic.",
    },
    private: {
      q: "Chi vede cosa chiedo?",
      a: "Le chat in incognito restano salvate nel tuo browser, non in un account. Il fornitore del modello elabora comunque il prompt per rispondere, come con qualsiasi IA in hosting.",
    },
    hubLink: "Chat IA senza censura: modelli, prezzi, come iniziare",
    freeLink: "IA senza censura gratis: tutte le offerte gratuite verificate",
    apiLink: "API per LLM senza censura: ID dei modelli e codice",
  },
  cta: {
    title: "Metti alla prova le nostre scelte",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account. Una conferma di maggiore età, poi tutti i modelli senza censura.",
    start: "Inizia una chat senza censura",
    image: "Crea un'immagine",
  },
};
