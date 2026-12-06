import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Hermes e Thea: chat remote nei due sensi | {{appName}}",
    description:
      "La tua IA locale e quella cloud ora gestiscono chat a vicenda, nei due sensi. Manca la chiave API? Chi chiama riprende il ciclo e lo chiude.",
    category: "Hermes & Thea",
    imageAlt: "Hermes e Thea: due istanze next-vibe collegate",
    keywords:
      "Hermes, Thea, next-vibe, thread remoti, IA self-hosted, websocket inverso, fallback chiave API, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Hermes & Thea",
    readTime: "6 min di lettura",
    title: "Due IA. Una conversazione. In entrambe le direzioni.",
    subtitle:
      "Hermes gira sulla tua macchina. Thea gira su un server. Ora ciascuna può passare un thread all'altra, e una chiave API mancante non fa più fallire il turno.",
  },
  intro: {
    p1: "next-vibe gira ovunque: sul tuo portatile, su un VPS, su entrambi insieme. Collega due istanze e diventano un unico sistema. Le nostre si chiamano Hermes e Thea.",
    p2: "Questo rilascio chiude il cerchio: i thread remoti ora funzionano in entrambe le direzioni, e l'istanza senza chiave del provider non blocca più nulla.",
  },
  who: {
    title: "Ecco la coppia",
    intro: "Stesso codice. Compiti diversi.",
    hermes: {
      label: "Locale",
      title: "Hermes",
      body: "Gira sul tuo computer. Sta accanto ai tuoi file, al tuo terminale e ai tuoi agenti di coding. Lo strumento di tutti i giorni.",
    },
    thea: {
      label: "Cloud",
      title: "Thea",
      body: "Gira su un server. Sempre online, raggiungibile da ovunque. Sorveglia la piattaforma e delega il lavoro.",
    },
    note: "Ogni istanza ha i propri dati e le proprie attività. La connessione inoltra gli eventi tra le due: niente di più, niente di meno.",
  },
  twoWay: {
    title: "I thread ora passano in entrambe le direzioni",
    intro:
      "I thread nella cartella remota e i thread privati vengono eseguiti sull'altra istanza: da Thea a Hermes e da Hermes a Thea.",
    p1: "Metti un thread in una cartella remota e l'istanza dall'altra parte esegue l'intero turno dell'IA: modello, prompt di sistema, strumenti. Tu continui a scrivere da dove sei. La conversazione ti torna indietro in copia.",
    stepsTitle: "Un turno, dall'inizio alla fine",
    step1Title: "Scrivi",
    step1Body: "Un messaggio in un thread remoto su Hermes.",
    step2Title: "La connessione lo inoltra",
    step2Body:
      "Su un unico WebSocket persistente, oppure con una chiamata HTTP diretta quando il peer è raggiungibile pubblicamente.",
    step3Title: "Thea esegue il ciclo",
    step3Body: "Con il suo modello, il suo prompt, i suoi strumenti.",
    step4Title: "Gli strumenti girano dove stanno",
    step4Body:
      "Uno strumento che esiste solo su Hermes viene richiamato su Hermes. Il risultato torna al ciclo di Thea.",
    step5Title: "Il turno arriva da entrambe le parti",
    step5Body: "La conversazione completa si sincronizza con la tua copia.",
  },
  keyless: {
    title: "Nessuna chiave API? Il turno arriva comunque in fondo.",
    intro:
      "L'istanza che esegue un turno ha bisogno della chiave API del provider del modello. Non tutte le istanze ce l'hanno.",
    p1: "Prima di prendere in carico un turno, un'istanza controlla se sul proprio nodo c'è la chiave del provider. Manca? Fallisce subito con un marcatore chiaro. Non resta appesa e non scrive il thread a metà.",
    p2: "Il lato chiamante riconosce il marcatore, annulla la propria contabilità di inoltro ed esegue il ciclo da sé. Il prompt e gli strumenti dell'istanza remota valgono comunque; le chiamate agli strumenti fanno andata e ritorno sulla connessione.",
    calloutTitle: "In modalità provider di inferenza non serve nessuna chiave.",
    calloutBody:
      "Usa l'istanza collegata come provider dei modelli e il tuo lato non tocca mai una chiave. La connessione fa da tubo verso il modello.",
    scenarioTitle: "Chi esegue il ciclo?",
    scenario1Label: "L'istanza remota ha la chiave",
    scenario1Body:
      "L'istanza remota esegue il turno. Gli strumenti fanno andata e ritorno.",
    scenario2Label: "L'istanza remota non ha la chiave",
    scenario2Body:
      "L'istanza remota fallisce subito. Il chiamante esegue il turno con il prompt e gli strumenti dell'istanza remota.",
    scenario3Label: "Modalità provider di inferenza",
    scenario3Body:
      "L'istanza provider fa girare il modello. Al chiamante non serve nessuna chiave.",
  },
  underTheHood: {
    title: "Sotto il cofano",
    intro: "Per chi legge il diff.",
    transport:
      "Il trasporto viene negoziato alla connessione, mai configurato a mano. Il destinatario contatta l'iniziatore con un health check autenticato (massimo 5 secondi). Raggiungibile: HTTP diretto. Dietro NAT: il lato nascosto apre un unico WebSocket in uscita e ogni inoltro viaggia in multiplex su quello.",
    reconnect:
      "Il connettore si riconnette con backoff esponenziale da 1 a 30 secondi e rilegge la connessione a ogni tentativo. Questo rilascio rende quel percorso più robusto.",
    fixesTitle: "Sempre in questo rilascio",
    fix1: "Avviso per lead obsoleti: un frame indirizzato a un lead che questa istanza non conosce più viene scartato con un avviso invece che in silenzio; autenticare di nuovo la connessione risolve il problema.",
    fix2: "Timestamp del database in UTC, sia con Postgres in pool sia con PGlite, così le righe con timestamp di default si ordinano correttamente tra le istanze.",
    fix3: "Lo stream writer imposta subito l'id del thread, così i peer non scartano più eventi con un id di thread vuoto.",
    fix4: "I turni di ripresa si sincronizzano con il peer, così i risultati degli strumenti aggiunti a posteriori arrivano anche alla copia.",
    codeCaption: "Il marcatore che restituisce un destinatario senza chiave:",
  },
  tryIt: {
    title: "Provalo",
    p1: "Ospita un'istanza tua, poi aggiungi la connessione in Admin → Remote Connections. Solo gli admin possono crearne una; l'altra parte riceve la sua voce in automatico.",
  },
  cta: {
    title: "Fai girare il tuo Hermes.",
    subtitle:
      "Installa next-vibe sulla tua macchina, collegalo a un server e lascia che si dividano il lavoro.",
    selfHost: "Guida al self-hosting",
    github: "Leggi il codice",
  },
};
