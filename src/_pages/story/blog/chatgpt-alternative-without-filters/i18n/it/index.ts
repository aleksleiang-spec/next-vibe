import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "L'alternativa a ChatGPT senza censura | {{appName}}",
    description:
      "Alternativa a ChatGPT senza censura: modelli senza censura accanto a GPT, nella stessa chat. Cosa rispondono dove GPT rifiuta e crediti gratis ogni mese.",
    category: "Guida",
    imageAlt: "{{appName}}: alternative a ChatGPT senza restrizioni",
    keywords:
      "alternativa a ChatGPT senza censura, alternative a ChatGPT senza censura, alternativa chat GPT senza censura, alternativa a ChatGPT senza restrizioni, alternativa a ChatGPT, alternativa a ChatGPT senza filtri, ChatGPT senza restrizioni, chat IA senza censura, IA senza censura, UncensoredLM, IA senza censura per la politica, {{appName}}, Claude, GPT, Gemini, DeepSeek, Venice",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida",
    readTime: "7 min di lettura",
    title:
      "Alternativa a ChatGPT senza censura: modelli che rispondono dove GPT rifiuta",
    subtitle:
      "GPT tiene ovunque le sue misure di sicurezza. I modelli senza censura rispondono, nella stessa chat. Confronta modelli mainstream, aperti e senza censura su {{appName}} e quanto costa ciascuno.",
  },
  intro: {
    lead: "L’alternativa a ChatGPT senza censura che funziona è un altro modello nello stesso tipo di chat: su {{appName}} {{uncensored}} modelli senza censura stanno accanto a GPT, e passi dall’uno all’altro con un clic. GPT invece mantiene le misure di sicurezza di OpenAI nell’app, via API e su {{appName}}, e i prompt di jailbreak smettono di funzionare al prossimo aggiornamento.",
    p2: "Su {{appName}} puoi scegliere tra {{modelCount}} modelli di chat in tre categorie. Tutti usano lo stesso saldo di crediti.",
  },
  exists: {
    title: "Perché GPT mantiene ovunque le sue misure di sicurezza",
    p1: "ChatGPT applica le misure di sicurezza di OpenAI. Queste valgono anche quando scegli GPT su {{appName}}.",
    p2: "Per chattare con meno restrizioni, scegli un modello della categoria senza censura su {{appName}}. Puoi iniziare dal browser come ospite.",
  },
  versus: {
    title: "ChatGPT o un’alternativa senza censura",
    intro: "Cosa cambia davvero quando cambi modello, non app.",
    colTopic: "Cosa cambia",
    colChatgpt: "ChatGPT",
    colUs: "Modelli senza censura su {{appName}}",
    rows: {
      rules: {
        topic: "Chi decide a cosa si risponde",
        chatgpt: "Le policy d’uso e le misure di sicurezza di OpenAI.",
        us: "Nessun livello di rifiuto e nessun filtro extra nella categoria senza censura.",
      },
      models: {
        topic: "Modelli tra cui scegliere",
        chatgpt: "I modelli GPT di OpenAI.",
        us: "{{modelCount}} modelli, di cui {{uncensored}} senza censura, GPT compreso.",
      },
      viewpoint: {
        topic: "Un’altra visione del mondo",
        chatgpt:
          "I dati di addestramento e la taratura di un solo laboratorio.",
        us: "UncensoredLM, un modello con opinioni politiche controcorrente, accanto ai modelli abliterati.",
      },
      switch: {
        topic: "Cambiare modello a metà chat",
        chatgpt: "Solo tra versioni di GPT.",
        us: "Qualsiasi modello per il messaggio successivo; la cronologia ti segue.",
      },
      api: {
        topic: "API",
        chatgpt: "API di OpenAI, stesse misure di sicurezza.",
        us: "Endpoint compatibili con OpenAI e Anthropic, chiavi con qualsiasi acquisto.",
      },
    },
    restrictionsLink: "IA senza restrizioni: cosa sparisce, cosa resta",
  },
  tiers: {
    title: 'Cosa significa davvero "senza censura"?',
    intro: "Ogni modello ha un livello di contenuto. Ce ne sono tre.",
    mainstream:
      "Più diffusi ({{count}} modelli). Si applicano le misure di sicurezza del fornitore.",
    open: "Aperti ({{count}} modelli). I rifiuti variano a seconda del modello.",
    uncensored:
      "Senza censura ({{count}} modelli). La categoria raggruppa i modelli in base a come affrontano i temi delicati.",
    vendorRefusals:
      "Quando cambi modello su {{appName}}, scegli quale risponde. Continuano a valere le misure di sicurezza del modello che hai scelto.",
    twoKinds:
      "Alcuni modelli senza censura usano l’abliterazione o il fine-tuning per ridurre i rifiuti. UncensoredLM è addestrato su libri e documenti banditi dall’internet mainstream, e il risultato è un modello con opinioni politiche controcorrente. Verifica le sue affermazioni consultando le tue fonti.",
    modelsLink: "Sfoglia ogni modello per livello di filtro",
  },
  switch: {
    title: "Posso cambiare i modelli nel bel mezzo di una chat?",
    intro: "Sì. Puoi scegliere un altro modello per il prossimo messaggio.",
    p1: "Se cambi modello durante una conversazione, la cronologia resta. Il nuovo modello può usare la parte che rientra nella sua finestra di contesto.",
    p2: "Puoi scrivere una bozza con un modello e chiedere a un altro di rivederla nella stessa chat.",
    caveat:
      "Ogni modello applica le proprie misure di sicurezza alla bozza e alla tua prossima richiesta.",
  },
  picks: {
    title: "Quale modello dovrei usare invece di ChatGPT?",
    intro:
      "Inizia dal lavoro. Ogni nome si collega alla pagina del modello con il prezzo e le specifiche.",
    builtUncensored: {
      title: "Politica e punti di vista",
      body: "UncensoredLM può offrire una prospettiva diversa su temi politici e controversi. Verifica le sue affermazioni con le tue fonti.",
    },
    everyday: {
      title: "Attività quotidiane",
      body: "Prova questi modelli per scrivere, programmare e analizzare informazioni.",
    },
    open: {
      title: "Modelli aperti per codice e ragionamento",
      body: "Prova questi modelli aperti per programmare o risolvere problemi. Confronta le risposte alla stessa domanda.",
    },
    unfiltered: {
      title: "Modelli senza censura per l’analisi",
      body: "Prova questi modelli per analisi, codice o testi lunghi. Possono comunque rifiutare una richiesta.",
    },
    fiction: {
      title: "Gioco di ruolo e narrativa dark",
      body: "Per una storia che prosegue nel tempo, confronta le finestre di contesto. Controlla anche se il modello può ricevere immagini.",
    },
    cheap: {
      title: "Modelli più economici",
      body: "Trovi il costo stimato nella scheda di ogni modello. Domande e risposte più lunghe possono consumare più crediti.",
    },
    compare:
      "Confronta le coppie disponibili per prezzo, finestra di contesto e funzionalità.",
    compareLink: "Confronta {{a}} con {{b}}",
    guideLink: "Leggi la guida a tutti i modelli senza censura",
  },
  privacy: {
    title: "Una chat AI senza censura è privata?",
    intro: "Dipende dalla cartella. Ecco cosa succede, esattamente.",
    incognito:
      "Le chat in incognito restano nella memoria locale del tuo browser. La conversazione non viene salvata sui nostri server (i file generati restano salvati per un po' per motivi tecnici). Cancelli i dati del browser e spariscono.",
    transit:
      "Ogni messaggio passa comunque dal nostro server fino al fornitore del modello che scrive la risposta. Funziona così per qualsiasi AI ospitata online. Il consumo di crediti viene registrato per la fatturazione.",
    memory:
      "In incognito la memoria è spenta. La memoria persistente richiede un account gratuito e la cartella privata.",
    private:
      "Le chat private vengono salvate sul server e le vede solo il tuo account. Aprile da qualsiasi dispositivo su cui hai fatto l'accesso.",
    callout:
      "In breve: l'incognito tiene la tua cronologia fuori dai nostri server. Non nasconde i tuoi messaggi al modello che risponde.",
  },
  pricing: {
    title: "Quanto costa?",
    intro: "Crediti. Un solo saldo per tutti i modelli.",
    free: "Gratis: {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con account e newsletter. Abbastanza per provare diversi modelli con le tue domande.",
    sub: "Piani mensili: quattro tagli, a partire da {{subCredits}} crediti per {{subPrice}}.",
    pack: "Pacchetti di crediti: una ricarica per gli abbonati, {{packCredits}} crediti per {{packPrice}}. Non scadono mai. Al momento: {{payment}}.",
    oneBalance:
      "Lo stesso saldo copre la generazione di immagini, video e musica, la voce in ingresso e in uscita e la ricerca web.",
    metered:
      "Ogni messaggio costa crediti in base al modello. I modelli Flash costano una frazione di un modello di punta. Ogni pagina modello mostra il prezzo.",
    link: "Vedi piani e pacchetti di crediti",
  },
  chatgptBetter: {
    title: "Quando conviene ChatGPT?",
    intro: "A volte. Ecco quando.",
    oneVendor:
      "Usi solo modelli OpenAI e non incappi mai in un rifiuto. Allora un fornitore, un'app e un abbonamento sono più semplici.",
    flatRate:
      "Vuoi un prezzo fisso e non pensare mai al costo per messaggio. I crediti si pagano a consumo, e l'uso quotidiano intenso dei modelli di punta si fa sentire.",
    firstFeatures:
      "Vuoi le novità di un laboratorio il giorno stesso del lancio. I laboratori spesso portano le nuove funzioni prima nelle proprie app.",
    wantFilter:
      "Vuoi il filtro. L'account di un minore o un ambiente di lavoro con regole rigide ha bisogno di paletti. Qui puoi restare sul livello mainstream, ma un prodotto blindato può andarti meglio.",
  },
  limits: {
    title: "Quali sono i contro?",
    intro:
      "Senza censura ci sono dei compromessi. Conoscili prima di cambiare.",
    smaller:
      "La maggior parte dei modelli senza censura è più piccola dei modelli di punta. Diversi sono fatti per conversare e per la narrativa, non per analisi impegnative. UncensoredLM è fatto per risposte schiette, non per il codice. Nel ragionamento più difficile e nei lavori di codice lunghi vincono ancora i migliori modelli mainstream.",
    tools:
      "Non tutti i modelli senza censura supportano le chiamate agli strumenti. Controlla la pagina del modello prima di contare sulla ricerca web o su altri strumenti.",
    vendor:
      "I modelli mainstream conservano le misure di sicurezza del loro fornitore. Anche i modelli senza censura possono rifiutare una richiesta.",
    responsibility:
      "Verifica le informazioni importanti prima di condividere una risposta o di prendere una decisione basata su ciò che dice.",
  },
  faq: {
    filters: {
      q: "Posso disattivare le misure di sicurezza di GPT in un’alternativa a ChatGPT?",
      a: "Su {{appName}}, GPT mantiene le misure di sicurezza del suo fornitore. Se scegli un modello senza censura, risponde quell’altro modello, con il suo comportamento.",
    },
    title: "Domande frequenti",
    free: {
      q: "{{appName}} è gratis?",
      a: "Senza account: {{guestCredits}} crediti gratuiti al mese. Con un account gratuito: {{freeCredits}}. Con account e newsletter: {{maxCredits}}. Poi un piano, da {{subPrice}} al mese.",
    },
    account: {
      q: "Mi serve un account?",
      a: "No. La chat in incognito funziona senza. L'account serve per la memoria e per salvare le chat sul server.",
    },
    api: {
      q: "Posso usare questi modelli nei miei strumenti?",
      a: "Sì. Ogni piano a pagamento include un'API compatibile con OpenAI. Una chiave, tutti i modelli, compresi quelli senza censura.",
    },
    openSource: {
      q: "{{appName}} è open source?",
      a: "Sì. Il codice è open source con licenza MIT e GPL v3, e puoi far girare la tua istanza.",
    },
    apiLink: "Configura l'API nei tuoi strumenti di sviluppo",
    selfHostLink: "Avvia la tua istanza",
  },
  partners: {
    body: "Hai un canale, una newsletter o una community sull'AI? Il programma partner di {{appName}} ti paga una quota ricorrente su ogni pagamento che porti.",
    link: "Scopri il programma partner",
  },
  cta: {
    title: "Scegli un modello e inizia a chattare",
    subtitle:
      "Inizia senza registrarti con fino a {{guestCredits}} crediti gratuiti al mese.",
    chat: "Prova la chat AI senza censura",
    models: "Confronta tutti i modelli",
  },
};
