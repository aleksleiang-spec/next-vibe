import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "IA senza censura: modelli che rispondono davvero, nel browser",
  metaTitle: "Chat IA senza censura online: gratis | {{appName}}",
  description:
    "Chat IA senza censura nel browser senza registrazione e con crediti gratis. Scegli modelli abliterati o UncensoredLM, confronta i costi e inizia subito.",
  keywords:
    "AI senza censura, IA senza censura, intelligenza artificiale senza censura, ChatGPT senza filtri, chat AI senza censura gratis, AI senza filtri, AI senza limiti, AI abliterata",
  intro:
    "Una chat IA senza censura usa modelli che rispondono invece di rifiutare. Chatti nel browser come ospite: crediti gratuiti, nessuna registrazione, una sola conferma dei 18 anni. Niente prediche. Sei tu a decidere cosa leggere.",
  tryModel: "Prova {{model}}",
  chooseModel: "Confronta i modelli",
  choose:
    "Per una domanda breve, parti dai modelli più economici in cima alla lista. Per documenti o conversazioni lunghe, scegli una finestra di contesto più ampia: il modello potrà lavorare su più testo alla volta.",
  start:
    "Apri la chat del modello che hai scelto. Quando ti viene chiesto, conferma di avere almeno 18 anni e accetta le condizioni. Poi sostituisci la domanda di esempio con la tua.",
  models: "Modelli di IA senza censura",
  order:
    "I modelli sono in ordine di costo stimato crescente. La stima considera {{input}} token in ingresso e {{output}} in uscita alla tariffa disponibile più bassa. Le conversazioni lunghe possono costare di più.",
  empty:
    "Al momento su questa istanza non sono disponibili modelli di chat senza censura.",
  context: "Finestra di contesto: {{tokens}} token",
  price: "Crediti stimati a messaggio: {{credits}}",
  chat: "Chatta con {{model}}",
  questions: "AI senza censura: le domande più frequenti",
  faq: {
    cost: {
      q: "Quanto costa la chat IA senza censura?",
      a: "Prima vengono i crediti gratuiti, ogni mese. Poi i piani costano {{planList}} al mese, a partire da {{subCredits}} crediti. I pacchetti di crediti ({{packPrice}} per {{packCredits}} crediti) ricaricano un piano attivo e non scadono mai.",
      cheapest:
        "Il modello senza censura più economico, {{model}}, costa circa {{credits}} crediti a messaggio: con il piano da {{subPrice}} hai circa {{messages}} messaggi.",
    },
    models: {
      q: "Quali modelli IA senza censura posso usare?",
      a: "Modelli di chat senza censura attivi adesso ({{count}}), dal più economico: {{models}}. La pagina di ogni modello riporta il prezzo a messaggio, la finestra di contesto e che tipo di modello senza censura è.",
    },
    ownFilter: {
      q: "{{appName}} filtra i modelli senza censura?",
      a: "No. Sui modelli senza censura non aggiungiamo nessun livello di rifiuto e nessun filtro sui contenuti. I modelli mainstream come GPT e Claude mantengono i filtri del produttore, e solo il produttore può toglierli.",
    },
    consent: {
      q: "Come funziona la conferma 18+?",
      a: "La prima volta che scegli un modello senza censura, {{appName}} ti chiede una sola cosa: hai almeno 18 anni e accetti che questi modelli possano scrivere contenuti offensivi o falsi? La risposta resta salvata nel tuo account, oppure nella sessione ospite finché non ti registri. Vale per chat, generazione di immagini e API. I modelli mainstream e aperti non la richiedono. Puoi revocarla quando vuoi.",
    },
    access: {
      q: "Posso usare un’AI senza censura gratis?",
      a: "Come ospite puoi ricevere fino a {{credits}} crediti gratuiti al mese. Il numero di messaggi dipende dal modello e dalla lunghezza della conversazione.",
    },
    noSignUp: {
      q: "Posso usare un’AI senza censura senza registrazione?",
      a: "Sì. Da ospite ricevi fino a {{credits}} crediti gratuiti al mese senza account, senza email e senza carta. Conferma una sola volta di avere almeno 18 anni, scegli un modello senza censura e chatta subito dal browser.",
    },
    outOfCredits: {
      q: "Cosa succede quando esaurisco i crediti da ospite?",
      a: "Puoi aspettare il mese successivo oppure creare un account gratuito e verificare il tuo indirizzo email. Dopo la verifica puoi ricevere fino a {{credits}} crediti gratuiti al mese. I crediti che hai già usato come ospite nello stesso mese contano per quel totale.",
    },
    chatgpt: {
      q: "Esiste un ChatGPT senza censura?",
      a: "No. I modelli GPT di OpenAI mantengono i loro filtri ovunque, anche qui. I prompt di jailbreak reggono solo fino al prossimo aggiornamento. La strada affidabile è un altro modello: scegline uno dalla categoria senza censura e fai la tua domanda direttamente.",
    },
    kinds: {
      q: "Abliterato o davvero senza censura: che differenza c’è?",
      a: "I modelli abliterati sono modelli mainstream a cui sono stati tolti i rifiuti. Stesso addestramento, stessa visione del mondo: rispondono e basta. {{model}} è il vero modello senza censura: addestrato su libri e documenti banditi dall’internet mainstream, con il risultato di opinioni politiche controcorrente. La scheda di ogni modello indica a quale tipo appartiene.",
    },
    filters: {
      q: "Cosa significa qui chat AI senza censura?",
      a: "Qui scegli un modello della categoria senza censura. I modelli più diffusi, come GPT, mantengono i propri filtri. Anche un modello senza censura può rifiutare una richiesta o sbagliare. Verifica tu i fatti importanti.",
    },
    privacy: {
      q: "Le mie chat restano private?",
      a: "Le chat in incognito restano nel tuo browser, non sui nostri server. Il fornitore di AI riceve ogni messaggio per poter rispondere. Nessun tracker di terze parti, nessun pixel pubblicitario. Con un account esporti i tuoi dati in JSON o elimini l’account dalle impostazioni.",
    },
    legal: {
      q: "Un’AI senza censura è legale?",
      a: "Usare un modello che rifiuta meno non è vietato. Quello che fai con le risposte o che pubblichi resta soggetto alle stesse leggi di qualsiasi altro testo. Prima del primo modello senza censura confermi una sola volta di avere almeno 18 anni.",
    },
    local: {
      q: "Mi serve una scheda grafica per usare questi modelli?",
      a: "Bastano un browser e una connessione a internet. Il fornitore elabora la tua domanda. Per eseguire un modello interamente sul tuo computer devi installarlo in locale.",
    },
    askAnything: {
      q: "Posso chiedere qualsiasi cosa a un’IA senza censura?",
      a: "Puoi fare qualsiasi domanda. I modelli del livello senza censura saltano le solite formule di rifiuto, quindi la maggior parte delle domande riceve una risposta diretta. Un modello può comunque rifiutare o sbagliare, quindi verifica i fatti importanti. Quello che fai con le risposte è una tua responsabilità.",
    },
    online: {
      q: "Funziona online, senza app?",
      a: "Sì. Ogni modello gira nel browser, da computer o da telefono. Niente da installare, nessuna GPU. Dopo qualsiasi acquisto, gli stessi modelli sono disponibili anche tramite un’API compatibile con OpenAI.",
    },
    pick: {
      q: "Quale chatbot IA senza censura scegliere?",
      a: "Per una domanda veloce, parti da {{cheapest}}, il modello più economico dell’elenco. Per documenti lunghi, scegli un modello con una finestra di contesto di {{context}}.",
      aWorldview:
        "Per una domanda veloce, parti da {{cheapest}}, il modello più economico dell’elenco. Per documenti lunghi, scegli un modello con una finestra di contesto di {{context}}. Per risposte fuori dall’opinione dominante, prova {{model}}: addestrato su libri e documenti banditi dall’internet mainstream, con il risultato di opinioni politiche controcorrente.",
    },
  },
  guides: "Confronta modelli e piattaforme",
  chatgptGuide: "Alternativa a ChatGPT senza censura",
  abliteratedChat: "Chatta con un modello abliterato",
  compare: "Confronta le piattaforme di chat AI senza censura",
  benchmark: "Scopri come i modelli rispondono alle stesse domande",
  breadcrumb: "AI senza censura",
  guidesTitle: "Guide: IA senza censura",
  guidesIntro:
    "Quale modello per quale compito, cosa cambia l'abliterazione in un modello e come chattare o usare un'API senza GPU né account.",
  comparisons: "Confronti diretti",
  comparisonsIntro:
    "Due modelli per pagina, fianco a fianco. Guarda dove differiscono prima di scegliere.",
  versus: "{{a}} vs {{b}}",
};
