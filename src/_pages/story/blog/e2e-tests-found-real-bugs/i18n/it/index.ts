import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un robot ha premuto tutti i pulsanti. Ha trovato otto falle.",
    description:
      "Un framework di test end-to-end che apre le pagine in un browser reale e copre ogni endpoint usato dai clienti. Ecco i bug veri che ha scovato.",
    category: "Ingegneria",
    imageAlt: "Test end-to-end che usano {{appName}} in un browser vero",
    keywords:
      "E2E testing, Playwright, security, SSRF, open redirect, next-vibe, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Ingegneria",
    readTime: "7 min di lettura",
    title: "Un robot ha premuto tutti i pulsanti. Ha trovato otto falle.",
    subtitle:
      "Siamo passati dai singoli componenti alle pagine intere. Un browser vero, un server vero e clic veri su tutti gli endpoint accessibili ai clienti.",
  },
  intro: {
    lead: "Il codice aveva superato il controllo dei tipi, il lint e i test unitari, eppure sono passati dei bug. Un modulo ignorava la conferma della password, i link alle fatture non funzionavano e il feed mostrava thread cancellati.",
    p1: "Tutti stavano nello spazio tra i pezzi. La funzione era a posto. La pagina intorno no. Così abbiamo costruito un framework di test che si interessa a una sola cosa: ciò che un cliente vede e invia davvero.",
  },
  why: {
    title: "Perché testare la pagina vera?",
    intro:
      "Ogni livello di test trova un tipo diverso di bug. Solo l'ultimo vede quello che vedono i tuoi utenti.",
    unit: {
      label: "Test unitario",
      title: "Controlla una funzione",
      body: "Veloce ed economico. Non vede i collegamenti: URL sbagliato, nome di campo sbagliato, un pulsante che non invia mai nulla.",
    },
    api: {
      label: "Test API",
      title: "Controlla una richiesta",
      body: "Dimostra che il server risponde. Non dimostra mai che la pagina invii quella richiesta o mostri la risposta.",
    },
    e2e: {
      label: "End-to-end",
      title: "Controlla l'intero percorso",
      body: "Apre la pagina in Chromium, scrive come una persona, clicca su invia e legge la risposta direttamente dalla rete. Se funziona qui, funziona per i clienti.",
    },
  },
  how: {
    title: "Come funziona il test harness",
    intro:
      "Playwright pilotato da bun test, costruito sopra le definizioni degli endpoint di next-vibe. La definizione conosce già ogni campo, quindi il test non deve conoscerli.",
    step1: {
      title: "Apri la pagina vera",
      body: "Il test apre una pagina vera, come /user/login o /story/framework. Aspetta che React prenda il controllo del modulo prima di digitare.",
    },
    step2: {
      title: "Compila con valori tipizzati",
      body: "Passi valori, non selettori. I driver dei campi leggono la definizione e usano l'interfaccia visibile: digitano, scelgono un'opzione dalla sua etichetta, allegano un file.",
    },
    step3: {
      title: "Intercetta la chiamata sulla rete",
      body: "L'invio restituisce la verità: corpo della richiesta, stato e risposta. Il test harness verifica che la richiesta contenga esattamente ciò che è stato digitato.",
    },
    step4: {
      title: "Registra una volta, riproduci per sempre",
      body: "Alla prima esecuzione di ogni test registriamo le chiamate ai provider a pagamento di modelli IA, immagini, musica e video. Poi riproduciamo le chiamate registrate. Niente costi a sorpresa e risultati ripetibili.",
    },
    step5: {
      title: "Report di copertura",
      body: "Un report di copertura conta ogni endpoint pubblico: un successo e un rifiuto per ciascuno. I buchi si vedono, non si indovinano.",
    },
    codeCaption: "Una spec completa. Niente selettori, niente mock.",
  },
  numbers: {
    title: "Il tabellone",
    suites: "suite di test",
    covered: "endpoint pubblici coperti del tutto",
    security: "falle di sicurezza chiuse",
    note: "Gli endpoint rimanenti richiedono chiavi a pagamento dei provider di ricerca, scraping e voce prima di poter essere registrati.",
  },
  security: {
    title: "Le falle di sicurezza che ha trovato",
    intro:
      "Nessuna è emersa dal controllo dei tipi o dai test unitari. Sono emerse tutte nel momento in cui un browser vero ha percorso il flusso vero.",
    openRedirect: {
      title: "Open redirect su /track",
      body: "Chiunque poteva creare un link che passava dal nostro dominio per finire su qualsiasi sito. Ora le destinazioni esterne richiedono una firma HMAC.",
    },
    ssrf: {
      title: "SSRF tramite URL forniti dagli utenti",
      body: "Gli URL che passi all'IA potevano puntare a indirizzi interni. Ora una protezione risolve il DNS e controlla ogni passaggio di redirect.",
    },
    ssrCache: {
      title: "Cache del server condivisa tra richieste",
      body: "La cache delle query del rendering lato server poteva portare i dati di un utente nella pagina di un altro. Ora è isolata per singola richiesta.",
    },
    systemPrompt: {
      title: "Il debug del prompt di sistema leggeva qualsiasi thread",
      body: "Un endpoint di debug non verificava a chi appartenesse il thread. Ora lo fa.",
    },
    publicFeed: {
      title: "Il feed pubblico mostrava thread nascosti",
      body: "I thread nascosti e cancellati comparivano nel feed pubblico. Ora vengono esclusi.",
    },
    loginOptions: {
      title: "Le opzioni di login rivelavano gli account",
      body: "La risposta delle opzioni di login rivelava se un'email aveva un account. Ora non lo fa più.",
    },
    resetPassword: {
      title: "Il reset ignorava la conferma",
      body: "Il passaggio di conferma del reset della password ignorava il campo di conferma. Ora le password diverse vengono rifiutate.",
    },
    privateFiles: {
      title: "File privati in cache pubblica",
      body: "I file privati venivano serviti con Cache-Control: public, quindi le cache condivise potevano conservarli. Ora sono privati.",
    },
  },
  broken: {
    title: "E le cose che semplicemente non funzionavano",
    intro: "Questi bug passavano inosservati e creavano problemi agli utenti:",
    items: {
      attachments:
        "Gli URL degli allegati in chat e le segnalazioni di errore del client restituivano 404.",
      permissions:
        "I permessi della radice non venivano mai caricati: i clienti non potevano pubblicare in Shared.",
      embed: "Il montaggio del widget embed non funzionava.",
      invoices: "I link alle fatture nelle email restituivano 404.",
      models: "La pagina dei modelli era inutilizzabile.",
      music: "La generazione musicale su OpenRouter falliva.",
      fixtures:
        "Lo scope delle fixture di test lasciava passare chiamate live a pagamento.",
      pglite:
        "I database PGlite locali restituivano le righe sbagliate da INSERT…RETURNING.",
      pagination: "La paginazione per i visitatori su /tools non funzionava.",
    },
    footer:
      "E una lunga serie di stringhe non tradotte e di correzioni ai widget.",
  },
  closing: {
    title: "Cosa cambia per te",
    p1: "Ogni pagina che usi per iscriverti, accedere, pagare, chattare, generare o abbonarti ora ha un test che la apre in un browser vero e fa quello che fai tu. Quando cambiamo qualcosa, il robot la ripercorre prima di te.",
    p2: "Il framework è incluso in next-vibe. Se ci costruisci sopra, i tuoi endpoint ricevono lo stesso test harness gratis.",
  },
  cta: {
    title: "Leggi il test harness. Usalo sul tuo codice.",
    subtitle:
      "Il framework E2E è open source e fa parte di next-vibe. Un file spec per funzione, accanto alla definizione.",
    github: "Guarda su GitHub",
    framework: "Scopri next-vibe",
  },
};
