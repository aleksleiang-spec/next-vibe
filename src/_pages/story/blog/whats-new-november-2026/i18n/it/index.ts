import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Cosa c'è di nuovo: sei mesi in una pagina ({{appName}})",
    description:
      "Stop vuol dire stop. La voce funziona su iPhone. La tua IA gira su tutte le tue macchine. Self-hosting senza Docker. Un robot di test ha chiuso otto falle.",
    category: "Aggiornamento del prodotto",
    imageAlt: "{{appName}}: aggiornamento di novembre 2026",
    keywords:
      "{{appName}}, aggiornamento prodotto, Hermes, Thea, PGlite, self-host, speech-to-text, test E2E, sicurezza",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Aggiornamento del prodotto",
    readTime: "6 min di lettura",
    title:
      "Sei mesi di novità: più velocità, più sicurezza, su qualsiasi dispositivo.",
    subtitle:
      "Stop vuol dire stop. La voce funziona su iPhone. La tua IA ti segue da una macchina all'altra. Il self-hosting non richiede Docker. E un robot di test ha chiuso otto falle di sicurezza.",
  },
  intro: {
    lead: "L'ultimo aggiornamento risale a maggio. Da allora abbiamo smontato il codice fino all'osso, l'abbiamo ricostruito più semplice e abbiamo passato mesi a correggere i problemi che le persone vere hanno incontrato in produzione.",
    p1: "Niente elenchi da 200 voci. Ecco i cambiamenti che noterai davvero, raggruppati per area.",
  },
  chat: {
    title: "Una chat che obbedisce",
    intro: "Le piccole cose che rendevano la chat lenta o testarda.",
    stop: {
      title: "Stop vuol dire stop",
      body: "Premi stop e i token smettono di comparire all'istante, senza aspettare che il server chiuda tutto. Ora lo stop funziona anche nelle chat in incognito e senza login, dove prima non faceva nulla.",
    },
    input: {
      title: "Un campo di testo su misura per il modello",
      body: "Il campo del messaggio sa quanto spazio resta al modello scelto in questo thread, invece di applicare lo stesso limite a ogni modello.",
    },
    reasoning: {
      title: "I modelli non perdono il filo",
      body: "I blocchi di ragionamento vengono rimandati al modello nel turno successivo invece di essere scartati, così i modelli che ragionano costruiscono su ciò che hanno già capito.",
    },
    queue: {
      title: "Scrivi mentre lavora",
      body: "Invia messaggi mentre l'IA sta ancora rispondendo. Vanno in coda in ordine. Le esecuzioni lunghe di strumenti compattano il contesto strada facendo invece di sbattere contro il limite.",
    },
  },
  voice: {
    title: "Una voce che funziona ovunque",
    intro: "Lo speech-to-text ha ricevuto l'attenzione che meritava.",
    ios: {
      title: "iPhone e iPad sistemati",
      body: "Safari su iOS sospendeva il motore audio, e la dettatura si interrompeva senza avvisare. Ora riprende come deve.",
    },
    long: {
      title: "Registra quanto vuoi",
      body: "Le registrazioni vengono divise in blocchi, quindi la dettatura non è più limitata da un singolo upload.",
    },
    windows: {
      title: "Windows sistemato",
      body: "Una serie di correzioni ha fatto funzionare lo speech-to-text sui desktop Windows.",
    },
  },
  agents: {
    title: "La tua IA, su tutte le tue macchine",
    intro:
      "Thea gira nel cloud. Hermes gira sul tuo computer. Ora lavorano davvero insieme.",
    twoWay: {
      title: "Thread remoti in entrambe le direzioni",
      body: "Passa un thread dal cloud alla tua macchina o viceversa. Se dall'altra parte non c'è una chiave API, il tuo lato subentra e lo esegue in locale.",
      link: "Come si parlano Hermes e Thea",
    },
    coding: {
      title: "Un agente di coding che puoi guardare",
      body: "Thea può avviare un agente di coding interattivo sulla tua macchina, in una vera finestra di terminale. Segue la sessione come un'attività e riporta il risultato.",
      link: "Scopri l'agente di coding",
    },
    tools: {
      title: "Strumenti più affilati",
      body: "Automazione del browser migliore con emulazione dei dispositivi, strumenti desktop su Windows e strumenti SSH per tutti i clienti, non solo per gli admin.",
    },
  },
  selfHost: {
    title: "Il self-hosting è diventato facile",
    intro:
      "Prima, far girare un'istanza tua voleva dire Docker e una toolchain C++. Non più.",
    pglite: {
      title: "Niente Docker",
      body: "Fai puntare DATABASE_URL a un file e il server gira su un Postgres integrato (PGlite). Migrazioni e seed funzionano e basta.",
    },
    windows: {
      title: "Windows alla pari",
      body: "Mesi di correzioni per Windows: percorsi, lock dei file, seeding degli utenti, funzioni del database. Clona, installa, avvia.",
    },
    native: {
      title: "Nessun compilatore",
      body: "L'hashing delle password ora usa binari precompilati: niente node-gyp, niente strumenti di build. Stesso algoritmo, gli hash esistenti restano validi.",
    },
    revive: {
      title: "Si rialza da solo",
      body: "Il server di produzione si riavvia dopo un crash, e un riavvio del database non può più trascinare giù l'app.",
    },
  },
  security: {
    title: "Sicuro di serie",
    intro:
      "Lavoro sulla sicurezza che non vedrai mai, ed è proprio questo il punto.",
    e2e: {
      title: "Un robot testa ogni pagina",
      body: "60 suite end-to-end ora usano le pagine vere in un browser vero. Hanno trovato otto falle di sicurezza, che abbiamo chiuso: da un open redirect a file privati finiti in una cache pubblica.",
      link: "Leggi cosa ha trovato",
    },
    patches: {
      title: "Immagine di base aggiornata",
      body: "Il nostro container scarica le ultime patch di sicurezza di Alpine, compresa la correzione per CVE-2026-111497.",
    },
    toolCalls: {
      title: "Meno chiamate agli strumenti fallite",
      body: "Quando un modello invia JSON malformato per una chiamata a uno strumento, viene riparato invece di far fallire l'intero turno.",
    },
  },
  cta: {
    title: "Guarda tu stesso.",
    subtitle:
      "Ogni cambiamento qui sopra è già attivo su {{appName}} e nel codice open source, se ne fai girare una tua istanza.",
    chat: "Inizia a chattare",
    selfHost: "Ospitalo tu",
  },
};
