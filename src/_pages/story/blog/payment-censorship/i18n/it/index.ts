import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Censura dei pagamenti: via le carte, ma non abbiamo ceduto",
    description:
      "Il nostro processore ha bollato un'IA per la libertà di parola come contenuto adulto. Non abbiamo censurato nulla. Carte attive in 4,5 ore.",
    category: "Dietro le quinte",
    imageAlt:
      "Censura dei pagamenti: come {{appName}} ha tenuto i suoi modelli senza censura dopo il blocco dei pagamenti con carta",
    keywords:
      "censura dei pagamenti, censura finanziaria, censura dei processori di pagamento, deplatforming, IA libertà di parola, IA senza censura, pagamenti in crypto, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Dietro le quinte",
    readTime: "5 min di lettura",
    title: "Non serviva una legge. Gli è bastato spegnerci le carte.",
    subtitle:
      "Il nostro processore di carte ha deciso che un'IA per la libertà di parola è contenuto per adulti. Ci siamo rifiutati di castrare i nostri modelli per riavere il pulsante di pagamento. Quattro ore e mezza dopo, le carte funzionavano di nuovo.",
  },
  intro: {
    lead: "La sera del 27 novembre il nostro processore di carte ha spento tutti i pagamenti con carta verso unbottled.ai. Nessun tribunale. Nessuna legge. Nessun preavviso a cui poter rispondere. Solo un'etichetta: contenuti per adulti. Quattro ore e mezza dopo, le carte funzionavano di nuovo. Senza toccare un solo modello.",
    p2: "Non è una storia strappalacrime. È un avvertimento. Se costruisci qualcosa che permette agli adulti di pensare, scrivere o fare domande senza un accompagnatore, prima o poi tocca anche a te.",
  },
  verdict: {
    title: "Contenuti per adulti, perché non si rifiuta",
    p1: "unbottled.ai è una piattaforma IA generalista. Chat, immagini, video, musica, voce, un'API. Modelli mainstream accanto a modelli senza censura. Gli adulti scelgono da soli il proprio livello di filtro, e i modelli senza censura stanno dietro una conferma 18+ da dare una volta sola. Ecco tutto il crimine.",
    p2: "Per quanto possiamo capire, non ci hanno segnalato per ciò che pubblichiamo. Ci hanno segnalato per ciò che la nostra IA si rifiuta di rifiutare. Un modello che risponde a una domanda scomoda invece di farti la predica finisce, agli occhi dell'industria dei pagamenti, nello stesso calderone del porno. Pensateci un attimo.",
    callout:
      "Un chatbot che ti risponde ora è contenuto per adulti. Non è una regola di sicurezza. È una regola sulla parola.",
  },
  killswitch: {
    title: "La censura passa dai circuiti di pagamento",
    p1: "Ecco come funziona oggi la censura online. Nessuno ti chiude il sito. Nessuno ti porta in tribunale. Nessuno deve difendere la decisione in pubblico. Un'azienda di pagamenti preme un interruttore e i tuoi utenti non possono più pagarti. Puoi continuare a pubblicare. Solo che non sopravvivi.",
    p2: "Non serve una legge. Hanno l'interruttore. Una manciata di giganti dei pagamenti sta tra ogni adulto e ogni prodotto che quell'adulto vuole comprare, e decide quali idee hanno diritto a guadagnare. Nessun voto. Nessun ricorso degno di questo nome. Nessuna trasparenza. Solo un codice di categoria.",
    p3: "È la mia opinione, e dal 27 novembre è anche la mia esperienza diretta. I processori di pagamento sono i veri moderatori di contenuti di internet. Solo che non devono mai chiamarla moderazione.",
  },
  offer: {
    title: "L'accordo sul tavolo",
    p1: "Quella stessa sera il nostro agente IA delle operazioni ha incaricato un agente di ricerca di leggere le regole pubblicate da 26 fornitori di pagamento. Il quadro era chiarissimo. La maggior parte dei processori mainstream ci avrebbe accettato se avessimo cancellato i modelli di immagini espliciti e riscritto le pagine per sembrare innocui. Alcuni vietano del tutto i companion IA. Uno vieta la parola «uncensored» nel marketing.",
    p2: "Senza censura non è il nostro marketing. È il prodotto. Così la scelta stava in una riga: castrare unbottled per riavere il pulsante di pagamento, oppure trovare un processore che ci accetti così come siamo.",
    p3: "Abbiamo scelto la seconda. Nessuno ha cancellato un modello, aggiunto un livello di rifiuto o ammorbidito una frase. Siamo passati a un nuovo processore che ci accetta così come siamo, e teniamo pronte delle alternative perché nessuna singola azienda possa rifarcelo.",
  },
  timeline: {
    title: "Una notte, dall'inizio alla fine",
    intro:
      "Orari in UTC, dal nostro log operativo. Il turno di notte l'hanno fatto gli agenti IA.",
    pause: {
      time: "27 nov, 20:46",
      title: "Carte bloccate",
      body: "I pagamenti con carta falliscono a livello di account. Il nostro agente IA delle operazioni apre un incidente e lancia tre agenti: trovare un nuovo processore, tenere aperte le crypto, preparare il ricorso.",
    },
    fallback: {
      time: "27 nov, 21:02",
      title: "Le crypto passano in testa",
      body: "Il checkout mette le crypto al primo posto e spiega perché, in ogni lingua. Le crypto non sono mai passate dal processore di carte, quindi non si sono fermate nemmeno per un secondo.",
    },
    move: {
      time: "27 nov, 21:24",
      title: "Una via d'uscita per gli abbonati",
      body: "Un trasferimento con un clic per gli abbonati esistenti: stesso piano, ogni giorno pagato conservato, niente addebitato due volte.",
    },
    sandbox: {
      time: "27 nov, 22:52",
      title: "Il nuovo processore funziona",
      body: "Un piano di prova e un pacchetto di crediti di prova pagati da cima a fondo. Ogni evento di pagamento riprodotto due volte, crediti accreditati una volta sola.",
    },
    live: {
      time: "28 nov, 01:19",
      title: "Le carte sono tornate",
      body: "Attivo su entrambi i server. Circa quattro ore e mezza dopo che ci avevano premuto l'interruttore.",
    },
  },
  stats: {
    title: "Cosa ha ottenuto il loro interruttore",
    intro: "Niente di ciò che volevano.",
    items: {
      hours: { value: "4,5 h", label: "dal blocco alle carte di nuovo attive" },
      models: { value: "0", label: "modelli rimossi o ammorbiditi" },
      move: { value: "1 clic", label: "per spostare il proprio piano" },
      credits: {
        value: "Secondi",
        label: "dal pagamento ai crediti sul tuo account",
      },
    },
  },
  refuse: {
    title: "Senza censura resta senza censura",
    p1: "Senza censura, su unbottled, significa che non aggiungiamo filtri sui contenuti né livelli di rifiuto nostri. Non è cambiato per un pulsante di pagamento e non cambierà per il prossimo. Una piattaforma che butta via i suoi principi appena le toccano i soldi non ha mai avuto principi. Aveva una strategia di prezzo.",
    p2Before: "Ti eri abbonato con carta prima del 28 novembre? La tua",
    subscriptionLink: "pagina dell'abbonamento",
    p2After:
      "ha il trasferimento con un clic. I giorni già pagati vengono con te.",
    p3Before: "Vuoi vedere cosa volevano far sparire? Parti dai",
    uncensoredLink: "modelli senza censura",
    p3After: ". Fai la domanda che gli altri chatbot schivano.",
  },
  cta: {
    title: "Questo non possono spegnerlo.",
    subtitle:
      "Carta o crypto, crediti in pochi secondi. Modelli senza censura e mainstream fianco a fianco. Il tuo filtro, la tua scelta.",
    chat: "Chiedi qualcosa di vero",
    plans: "Scegli un piano",
  },
};
