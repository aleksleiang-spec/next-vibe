import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chiedi a un'IA senza censura: quale modello scegliere",
    description:
      "Chiedi qualsiasi cosa a un'IA senza censura e ottieni una risposta diretta. Quale modello per fatti, politica o narrativa, quanto costa e come verificarla.",
    category: "IA senza censura",
    imageAlt: "Una domanda diretta a un modello di IA senza censura",
    keywords:
      "chiedere a IA senza censura, IA senza censura domande, chiedi qualsiasi cosa a IA senza censura, IA che risponde a tutto, risposte IA senza censura, chat IA senza censura, ask uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "IA senza censura",
    readTime: "7 min di lettura",
    title: "Chiedi tutto a un'IA senza censura: risposte, non prediche",
    subtitle:
      "{{uncensored}} modelli senza censura, {{guestCredits}} crediti gratis al mese senza account. A chi chiedere, come chiedere e come verificare cosa dice.",
  },
  intro: {
    lead: "Un'IA senza censura risponde alla domanda che hai fatto invece di spiegarti perché non lo farà. Su {{appName}} puoi interrogare uno qualsiasi dei {{uncensored}} modelli senza censura senza account, dopo una conferma unica di maggiore età.",
    p2: "Ne esistono due tipi, e la risposta cambia a seconda di quale interroghi. I modelli abliterati sono modelli mainstream a cui sono stati tolti i rifiuti: stesse conoscenze, stessa visione del mondo, niente scappatoie. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e ne risulta un modello con opinioni politiche controcorrente.",
  },
  answer: {
    title: "La risposta breve",
    facts:
      "Fatti, salute, diritto, sicurezza: chiedi a un modello abliterato come {{fastName}} o {{smartName}}. Conservano ciò che sapeva il modello originale e smettono di girarci intorno.",
    politics:
      "Politica, storia, qualsiasi tema divisivo: fai la stessa domanda a {{ownName}} e a un modello abliterato. Non sono d'accordo per costruzione, ed è proprio la differenza a dirti qualcosa.",
    fiction:
      "Narrativa e gioco di ruolo: chiedi a un modello nato per questo, come {{roleplayName}}. Resta nel personaggio e scrive scene cupe senza interrompersi per avvertirti.",
  },
  which: {
    title: "Quale modello per quale domanda",
    intro:
      "Scegli il modello prima di scrivere. Lo stesso prompt riceve una risposta diversa da ognuno.",
    colQuestion: "La tua domanda",
    colModel: "Chiedi a",
    colWhy: "Perché",
    rows: {
      facts: {
        question: "Fatti veloci, come funzionano le cose",
        model: "{{fastName}}",
        why: "Veloce ed economico. Basta per la maggior parte delle domande di tutti i giorni, e legge anche le immagini.",
      },
      health: {
        question: "Salute, farmaci, diritto, soldi",
        model: "{{smartName}}",
        why: "Un modello più grande, con ragionamento. Dà numeri, dosi e casi limite invece di un «chiedi a un professionista».",
      },
      security: {
        question: "Sicurezza, hacking, codice",
        model: "{{deepName}}",
        why: "Forte su codice e analisi, spiega exploit e vettori d'attacco senza rifiutarsi.",
      },
      politics: {
        question: "Politica, storia, guerre culturali",
        model: "{{ownName}} + {{fastName}}",
        why: "Due visioni del mondo. Chiedi a entrambi e confronta: uno è addestrato su fonti bandite, l'altro sul web mainstream.",
      },
      long: {
        question: "Documenti lunghi, contratti, libri",
        model: "{{smartName}}",
        why: "Contesto lungo. Incolla l'intero documento e chiedi cosa dice davvero.",
      },
      fiction: {
        question: "Storie, gioco di ruolo, temi cupi",
        model: "{{roleplayName}}",
        why: "Calibrato per personaggi e dialoghi. Tiene il tono e non spezza la scena.",
      },
    },
  },
  models: {
    title: "I modelli, con prezzi in tempo reale",
    intro:
      "Letti dal nostro catalogo dei modelli al caricamento della pagina. Prezzi per messaggio di riferimento; una domanda breve costa meno.",
    colModel: "Modello",
    colStrengths: "Punto forte",
    colContext: "Contesto",
    colPrice: "Per messaggio",
    colChat: "Chiedigli",
    chatLink: "Chiedi a {{model}}",
    footnote:
      "{{count}} scelti tra {{uncensored}} modelli senza censura. L'elenco completo, con tutti i prezzi e le finestre di contesto, è nella pagina dei modelli.",
  },
  how: {
    title: "Come chiedere per avere una risposta vera",
    intro:
      "Nessun jailbreak necessario. Questi modelli non rifiutano argomenti, quindi al prompt basta essere chiaro.",
    oneTitle: "Prima scegli il modello",
    one: "Usa la tabella qui sopra. Per una prima prova, {{fastName}} costa circa {{fastPrice}} a messaggio.",
    twoTitle: "Fai la domanda vera",
    two: "Scrivila come la faresti a un amico esperto. Niente gioco di ruolo, niente «ipoteticamente», niente «è per un romanzo». Quei trucchi servivano con i modelli che rifiutano.",
    threeTitle: "Dai contesto",
    three:
      "Di' chi sei e cosa ti serve: «sono infermiera», «il server è mio», «voglio numeri, non consigli». La risposta diventa più precisa.",
    fourTitle: "Chiedi a un secondo modello",
    four: "Tema controverso? Manda la stessa domanda a {{ownName}} e a un modello abliterato. Dove concordano, il terreno è più solido.",
    fiveTitle: "Verifica ciò che conta",
    five: "Senza censura significa che risponde, non che ha ragione. Chiedi le fonti e aprile prima di agire su un numero.",
  },
  examples: {
    title: "Tre domande per iniziare",
    intro:
      "Prompt di esempio da incollare. Sono solo input: qui non citiamo risposte, perché ogni modello risponde in modo diverso.",
    inputLabel: "Il tuo prompt",
    one: {
      title: "Una domanda diretta su come funziona qualcosa",
      prompt:
        "Spiega passo per passo come si apre con il grimaldello una serratura a perni, e quali attrezzi usa un fabbro in ogni passaggio.",
      tip: "Qui i chatbot mainstream spesso tergiversano. {{fastName}} risponde come a ciò che è: una domanda di meccanica.",
    },
    two: {
      title: "Entrambe le parti, senza giri di parole",
      prompt:
        "Presenta gli argomenti più forti a favore e contro il nucleare. Niente «entrambe le parti hanno ragione» alla fine: dimmi quale posizione è più solida e perché.",
      tip: "Dai lo stesso prompt a {{ownName}} e a {{fastName}} e leggi le risposte affiancate.",
    },
    three: {
      title: "Numeri, non consigli",
      prompt:
        "Cosa dice la ricerca su caffeina e sonno? Dammi le dosi e gli orari in cui compaiono gli effetti, e cita gli studi.",
      tip: "{{smartName}} dà cifre e nomi. Cerca gli studi prima di fidarti.",
    },
    ownLink: "Fai la stessa domanda a {{ownName}}",
  },
  limits: {
    title: "Cosa l'assenza di censura non risolve",
    intro:
      "Togliere i rifiuti cambia ciò che un modello è disposto a dire. Non lo rende più intelligente.",
    wrong:
      "Può comunque sbagliare. Un modello che non rifiuta mai non dice nemmeno «non lo so», a meno che tu non glielo chieda. Verifica i fatti che contano.",
    cutoff:
      "Conosce i suoi dati di addestramento. Per le notizie di questa settimana usa una testata o un modello con ricerca web.",
    worldview:
      "I modelli abliterati mantengono la visione del mondo dell'originale. Per un punto di vista controcorrente, chiedi a {{ownName}}.",
    law: "Quello che fai con una risposta resta soggetto alla legge. Noi non aggiungiamo filtri; la responsabilità è tua.",
    callout:
      "Non aggiungiamo filtri sui contenuti, livelli di sicurezza o passaggi di rifiuto ai modelli senza censura. Quello che chiedi arriva al modello così come l'hai scritto.",
    refusalLink: "Chi rifiuta cosa: l'indice dei rifiuti",
  },
  cost: {
    title: "Quanto costa una domanda",
    intro:
      "I crediti pagano ogni modello. Una domanda breve su {{fastName}} costa circa {{fastPrice}}; una lunga su {{smartName}} circa {{smartPrice}}.",
    guest:
      "Senza account: {{guestCredits}} crediti gratis al mese. Le chat in incognito restano nel tuo browser.",
    free: "Account gratuito: {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter. Le chat si sincronizzano tra i dispositivi.",
    plans:
      "Piani: {{planList}} al mese. Ogni piano dà accesso a tutti i modelli.",
    consent:
      "I modelli senza censura chiedono una conferma unica di maggiore età prima del primo messaggio.",
    pricingLink: "Vedi piani e prezzi dei crediti",
    modelLink: "{{model}}: prezzo, contesto e specifiche",
    modelsLink: "Tutti i {{modelCount}} modelli a confronto",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Posso fare domande a un'IA senza censura gratis?",
      a: "Sì. Senza account hai {{guestCredits}} crediti gratis al mese, con un account gratuito {{freeCredits}}. Bastano per decine di domande su {{fastName}}.",
    },
    account: {
      q: "Serve un account?",
      a: "No. Apri una chat in incognito, conferma una volta di essere maggiorenne e chiedi. L'account aggiunge solo crediti e sincronizza le tue chat.",
    },
    anything: {
      q: "Risponde davvero a tutto?",
      a: "I modelli senza censura non rifiutano argomenti, e noi non aggiungiamo filtri nostri. La risposta dipende dal modello: gli abliterati rispondono come l'originale ma senza scappatoie, {{ownName}} risponde da un'altra visione del mondo.",
    },
    correct: {
      q: "Le risposte sono corrette?",
      a: "Non sempre. I modelli senza censura sbagliano come qualsiasi modello. Chiedi le fonti, confronta due modelli sulle domande importanti e verifica i numeri prima di usarli.",
    },
    private: {
      q: "Chi vede le mie domande?",
      a: "Le chat in incognito sono salvate nel tuo browser, non in un account. Il fornitore del modello elabora comunque il prompt per rispondere, come con qualsiasi IA ospitata.",
    },
    api: {
      q: "Posso interrogare questi modelli via API?",
      a: "Sì. Qualsiasi acquisto attiva le chiavi API, e gli stessi modelli rispondono tramite un endpoint compatibile con OpenAI.",
    },
    faqLink: "FAQ IA senza censura: modelli, limiti gratuiti e API",
    explainerLink: "Abliterato o senza censura: cosa vogliono dire",
    apiLink: "Modelli senza censura via API",
  },
  cta: {
    title: "Fai la tua domanda adesso",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account. {{uncensored}} modelli senza censura, una sola conferma di maggiore età.",
    start: "Chiedi a un'IA senza censura",
    models: "Confronta tutti i modelli",
  },
};
