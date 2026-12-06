import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Janitor AI o SillyTavern: installazione, costi, privacy",
    description:
      "Janitor AI è un sito di personaggi pronto all'uso. SillyTavern è un'app gratuita locale con la tua API. Confronto su setup, costi ed export.",
    category: "Confronto",
    imageAlt:
      "Janitor AI o SillyTavern: chat di personaggi in hosting contro frontend in proprio",
    keywords:
      "Janitor AI vs SillyTavern, SillyTavern vs Janitor AI, Janitor AI o SillyTavern, proxy Janitor AI, costo SillyTavern, prezzo Janitor+, esportare chat Janitor AI, installare SillyTavern, gioco di ruolo senza censura, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "8 min di lettura",
    title: "Janitor AI o SillyTavern: in affitto o casa tua",
    subtitle:
      "Una piattaforma di personaggi in hosting contro un frontend che gestisci tu. Verificato sulle pagine di entrambi i progetti il {{date}}.",
  },
  intro: {
    lead: "Su Janitor AI e su SillyTavern chatti con un personaggio. Le somiglianze finiscono qui. Cambiano chi ospita il servizio, chi paga il modello, dove restano le tue chat e cosa succede quando vuoi andartene.",
    p2: "Janitor AI è un sito con app, milioni di bot pubblici e modelli propri. SillyTavern è software libero e open source (AGPL-3.0) che gira sul tuo computer e dialoga con qualsiasi API di modelli tu colleghi. Questa guida risponde a una sola domanda: quale si adatta al tuo modo di giocare di ruolo. Ogni dato viene dalle pagine dei progetti stessi, lette il {{date}}.",
  },
  answer: {
    title: "In breve",
    a: "Janitor AI se vuoi aprire il browser e iniziare oggi. Gli account gratuiti chattano senza limiti sui modelli standard con circa 9k token di contesto. Janitor+ costa {{monthly}} al mese sull'App Store.",
    b: "SillyTavern se vuoi il controllo e le chat sul tuo disco. Il programma è gratis, ma il modello lo paghi al fornitore a token oppure lo fai girare in locale sul tuo hardware.",
    c: "Entrambi accettano la tua chiave API. Janitor AI la chiama proxy, SillyTavern connessione API. È quella chiave a decidere quale modello scrive e cosa può scrivere.",
  },
  table: {
    title: "Uno accanto all'altro",
    intro:
      "Aggiornato al {{date}}, da pagine di aiuto, documentazione e scheda dello store.",
    colTopic: "Tema",
    colA: "Janitor AI",
    colB: "SillyTavern",
    rows: {
      what: {
        label: "Cos'è",
        a: "Sito in hosting e app mobile con una libreria pubblica di personaggi.",
        b: "Frontend open source (AGPL-3.0) da installare e gestire in proprio. Ultima versione: 1.19.1.",
      },
      setup: {
        label: "Avvio",
        a: "Crei un account e chatti. Modello tuo: ingranaggio, API Settings, nome del modello, URL del proxy e chiave.",
        b: "Installi Node.js e Git, cloni il branch release, avvii Start.bat o start.sh, poi colleghi un'API di modelli.",
      },
      models: {
        label: "Modelli",
        a: "I modelli standard di Janitor, swipe sui modelli migliori con Janitor+, o la tua chiave tramite proxy.",
        b: "Qualsiasi API collegata: OpenAI, Claude, Google, Mistral, OpenRouter, DeepSeek e altre, o in locale KoboldCpp, llama.cpp e Ollama.",
      },
      price: {
        label: "Prezzo",
        a: "Piano gratuito. Janitor+ a {{weekly}} a settimana, {{monthly}} al mese o {{yearly}} all'anno (App Store).",
        b: "Programma gratuito. L'API del modello si paga a token, con un modello locale niente di più.",
      },
      adult: {
        label: "Contenuti per adulti",
        a: "I bot con temi sessuali o romantici vanno marcati Limitless. L'app parte in Safe Mode finché non attivi l'NSFW dal sito.",
        b: "Nessun filtro proprio. Le regole le fissano il modello e il fornitore che colleghi.",
      },
      data: {
        label: "Dove stanno le chat",
        a: "Sui server di Janitor, legate al tuo account.",
        b: "Nella cartella dati della tua installazione (data/default-user di default).",
      },
      export: {
        label: "Export",
        a: "Non abbiamo trovato articoli di aiuto sull'export di chat o personaggi. Eliminare l'account cancella per sempre personaggi, personas e post.",
        b: "Le chat si esportano in .jsonl (reimportabile) o .txt. I personaggi si importano da file e si esportano dalla lista.",
      },
      phone: {
        label: "Telefono",
        a: "App ufficiale per iOS e Android.",
        b: "Nessuna app. Fai girare un server e lo apri nel browser del telefono, con l'accesso remoto configurato da te.",
      },
    },
  },
  cost: {
    title: "Quanto costa davvero",
    intro: "Nessuno dei due nasconde costi. Cambia solo chi ti manda il conto.",
    a: "Janitor AI: gratis, oppure Janitor+ a {{monthly}} al mese per un contesto 5 volte più ampio, risposte prioritarie e swipe mensili sui modelli migliori. Con un proxy tuo paghi anche quel fornitore.",
    b: "SillyTavern: l'app non costa nulla. Ogni risposta costa quanto il fornitore chiede per i token inviati e ricevuti. Tutta la cronologia tenuta nel contesto viene rinviata a ogni risposta.",
    math: "Calcolo d'esempio, non una misura: una risposta che invia {{contextTokens}} token di cronologia e ne riceve {{replyTokens}} costa circa {{perReply}} al prezzo di listino di Venice per GLM 5.3 Flash Uncensored ({{inputPrice}} in ingresso, {{outputPrice}} in uscita per milione di token). Sono circa {{perThousand}} ogni 1.000 risposte. Più contesto o un modello più caro, conto più alto.",
  },
  example: {
    title: "Esempio: un personaggio, due strade",
    intro:
      "Mettiamo che tu voglia una lunga avventura a fuoco lento con un personaggio fisso. Ecco il tipo di impostazione che scriveresti:",
    inputLabel: "Input utente d'esempio, non una risposta del modello",
    input:
      "La capitana Mara Vell, contrabbandiera indebitata con la gilda del porto. Umorismo asciutto, non implora mai. Scenario: sono il nuovo navigatore e ho appena scoperto che il carico è vivo.",
    aTitle: "Su Janitor AI",
    aOne: "Crei il personaggio sul sito e scegli Limited o Limitless in base ai temi.",
    aTwo: "Chatti sul modello predefinito oppure, in API Settings, aggiungi il tuo modello, URL e chiave.",
    aThree:
      "Personaggio e chat restano nel tuo account Janitor. Pensa all'uscita prima che la storia cresca: non c'è un export documentato.",
    bTitle: "Su SillyTavern",
    bOne: "Installi Node.js e Git, cloni il branch release e avvii il server.",
    bTwo: "In API Connections aggiungi la chiave di un fornitore o un backend locale.",
    bThree: "Crei il personaggio o importi un file di card, poi chatti.",
    bFour:
      "Fai il backup della cartella dati. Esporta la chat in .jsonl se vuoi spostarla su un'altra installazione.",
  },
  criteria: {
    title: "Come scegliere",
    aTitle: "Janitor AI fa per te se",
    aOne: "vuoi partire in un minuto, anche da telefono, senza installare nulla.",
    aTwo: "ti piace esplorare una grande libreria pubblica di personaggi altrui.",
    aThree: "non ti pesa che le chat stiano sul server di qualcun altro.",
    bTitle: "SillyTavern fa per te se",
    bOne: "vuoi chat e personaggi come file sul tuo computer.",
    bTwo: "vuoi scegliere qualsiasi modello, locale o cloud, e regolare prompt e preset.",
    bThree: "te la senti di gestire e aggiornare un piccolo server.",
  },
  limits: {
    title: "Cosa questo confronto non può dirti",
    intro:
      "Riportiamo solo ciò che i progetti pubblicano. Alcune cose non le pubblicano.",
    one: "La privacy policy di Janitor AI non si è caricata il giorno della verifica, quindi non diciamo nulla su quanto a lungo conservi le chat.",
    two: "La guida al proxy di Janitor AI usa OpenRouter come esempio. Altri fornitori compatibili con OpenAI possono funzionare, ma la guida non li elenca.",
    three:
      "La documentazione di SillyTavern avverte che il server non è abbastanza sicuro per l'internet aperto. L'accesso remoto è responsabilità tua.",
    four: "La qualità dipende dal modello scelto, non dal frontend. Nessuno dei due strumenti migliora un modello debole.",
  },
  us: {
    title: "Dove si colloca {{appName}}",
    intro:
      "Una terza via: in hosting come Janitor AI, portabile come SillyTavern. {{modelCount}} modelli in una chat, {{uncensored}} senza censura.",
    cards:
      "Card in entrata e in uscita: importa una Character Card V1, V2 o V3 in .json o .png come personaggio tuo ed esporta qualsiasi tuo personaggio come PNG e JSON V2 per SillyTavern. I lorebook non vengono importati.",
    models:
      "Modelli: gli stessi modelli senza censura che collegano gli utenti di SillyTavern, senza incollare chiavi. {{veniceModels}} dei nostri modelli passano da Venice e {{nanoGptModels}} da NanoGPT. I modelli senza censura richiedono una conferma unica di maggiore età.",
    privacy:
      "Privacy: le chat in incognito restano nella memoria locale del browser, senza account.",
    api: "API: endpoint compatibili con OpenAI, quindi SillyTavern può usare i nostri modelli come fonte personalizzata. Qualsiasi acquisto sblocca l'accesso API.",
    weak: "Dove vincono gli altri: Janitor AI ha una libreria pubblica di personaggi molto più grande. SillyTavern offre estensioni, preset e modelli del tutto locali. I lorebook non li importiamo ancora.",
    skillsLink: "Sfoglia personaggi e skill",
    buildLink: "Crea il tuo personaggio",
    modelLink: "GLM 5.3 Flash Uncensored: prezzi e percorsi",
    versusLink: "{{appName}} vs Janitor AI: confronto completo",
  },
  faq: {
    title: "Domande frequenti",
    which: {
      q: "Meglio Janitor AI o SillyTavern per il gioco di ruolo?",
      a: "Le risposte non le scrive nessuno dei due, ma il modello. Janitor AI vince se vuoi zero configurazione e una libreria pubblica di bot. SillyTavern vince se vuoi controllo, qualsiasi modello e chat sul tuo computer.",
    },
    free: {
      q: "SillyTavern è gratis?",
      a: "Sì, il programma è libero e open source con licenza AGPL-3.0. Il modello no, a meno che non lo faccia girare in locale sul tuo hardware. Le API cloud si pagano a token.",
    },
    move: {
      q: "Posso portare i miei personaggi da Janitor AI a SillyTavern?",
      a: "Janitor AI non documenta alcun export di personaggi o chat. Puoi ricreare un personaggio in SillyTavern copiandone la descrizione pubblica in una nuova card. Le card che hai già come file si importano direttamente.",
    },
    private: {
      q: "Quale è più riservato?",
      a: "SillyTavern con un modello locale: nulla lascia il tuo computer. Con un'API cloud, quel fornitore vede i tuoi prompt. Janitor AI conserva le chat sui suoi server, nel tuo account.",
    },
    phone: {
      q: "SillyTavern funziona sul telefono?",
      a: "Non c'è un'app. Fai girare SillyTavern su un computer o un server e lo apri nel browser del telefono, il che richiede un accesso remoto configurato in sicurezza. Janitor AI ha app ufficiali per iOS e Android.",
    },
  },
  sources: {
    title: "Fonti",
    intro: "Solo fonti primarie, tutte lette il {{date}}.",
    items: {
      janitorPlus:
        "Aiuto di Janitor AI: cosa includono Janitor+ e il piano gratuito.",
      janitorStore: "Scheda dell'App Store USA: prezzi di Janitor+.",
      janitorProxy: "Aiuto di Janitor AI: guida rapida al proxy.",
      janitorLimitless: "Aiuto di Janitor AI: Limited e Limitless.",
      janitorApp: "Aiuto di Janitor AI: moderazione nell'app.",
      janitorDelete: "Aiuto di Janitor AI: eliminare l'account.",
      stInstall: "Documentazione SillyTavern: installazione su Windows.",
      stApis: "Documentazione SillyTavern: connessioni API.",
      stChats: "Documentazione SillyTavern: file delle chat ed export.",
      stAdmin: "Documentazione SillyTavern: amministrazione e sicurezza.",
      stReleases: "Release di SillyTavern: versione 1.19.1.",
      veniceModels:
        "API dei modelli Venice: prezzo di GLM 5.3 Flash Uncensored.",
    },
  },
  cta: {
    title: "Niente da installare. Le card vengono con te.",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account e senza chiave API.",
    start: "Inizia un gioco di ruolo",
    chat: "Apri una chat in incognito",
  },
};
