import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gioco di ruolo IA senza censura: alternativa a Character.AI",
    description:
      "Gioco di ruolo IA senza censura e zero rifiuti. Le scene cupe restano cupe, i personaggi nel ruolo. Memoria, privacy, prezzo. Gratis, senza account.",
    category: "Guida",
    imageAlt: "{{appName}}: gioco di ruolo IA senza censura",
    keywords:
      "roleplay IA senza filtri, alternativa a Character AI, alternativa a Character AI senza filtri, gioco di ruolo IA senza censura, chat IA senza filtri, roleplay IA NSFW, roleplay dark con IA, roleplay IA senza restrizioni, chat con personaggi IA senza censura, UncensoredLM, Venice Role Play, Artemis 31B, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida",
    readTime: "8 min di lettura",
    title: "Gioco di ruolo IA senza censura. Decidi tu dove va la storia.",
    subtitle:
      "Su {{appName}} trovi {{uncensoredCount}} modelli senza censura per i giochi di ruolo accanto a quelli tradizionali, con un solo saldo. Scopri quale resta nel personaggio, quale ricorda l’intera campagna e quanto costa una risposta.",
  },
  intro: {
    lead: "La scena stava crescendo. Poi il tuo personaggio è uscito dalla storia per dirti che non può continuare. Un cattivo che all'improvviso chiede scusa. Una scena horror che diventa un avviso di sicurezza. Una storia d'amore che sfuma al nero ogni singola volta. Su Character.AI e sulla maggior parte dei chatbot, l'ultima riga la scrive il filtro, non tu.",
    p2: "Questa guida mostra com'è il gioco di ruolo IA senza censura su {{appName}}: {{modelCount}} modelli di roleplay a confronto, quale si adatta alla narrativa oscura, alle campagne lunghe o a un budget ridotto, come funziona la memoria, come impostare un personaggio in due minuti e quanto costa ogni risposta.",
  },
  exists: {
    title: "Esiste un Character.AI senza censura?",
    p1: "Non da Character.AI. Applica lo stesso filtro sui contenuti a tutti gli utenti, senza un'impostazione per spegnerlo e senza un piano a pagamento che lo tolga. I prompt di jailbreak sono una battaglia che continui a perdere.",
    p2: "La vera alternativa è un modello diverso. {{appName}} offre modelli senza censura pensati per la narrativa: nessun rifiuto, nessuna predica a margine, nessun personaggio che esce dal ruolo per farti la lezione. Scegli il modello per ogni messaggio e puoi cambiarlo a metà scena.",
    consent:
      "I modelli senza censura sono per adulti. La prima volta che ne usi uno confermi di avere almeno 18 anni. Una volta sola. Da lì in poi decidi tu cosa contiene la tua storia, non un'azienda.",
  },
  levels: {
    title: "Cosa significa «senza censura» nel gioco di ruolo",
    intro: "Ogni modello ha uno di tre livelli di contenuto.",
    mainstream:
      "Mainstream: Claude, GPT, Gemini. Ottimi scrittori, filtri rigidi. La violenza viene attenuata, l'intimità sfuma al nero, i temi oscuri ricevono un avvertimento.",
    open: "Aperti: Kimi, MiniMax, DeepSeek, GLM. Filtri leggeri. Quasi tutte le scene per adulti funzionano, le più cupe vengono smorzate.",
    uncensored:
      "Senza censura: zero rifiuti. Esplicita, violenta, tabù: la scena va come l'hai scritta.",
    twoKinds:
      "I modelli senza censura sono di due tipi. Quasi tutti sono modelli mainstream a cui sono stati tolti i rifiuti, con l'abliterazione o con un fine-tuning che toglie la censura. Smettono di dire di no, ma conservano la visione del mondo del modello base, quindi una scena cupa può ancora scivolare verso qualcosa di più innocuo. {{ownName}} è dell'altro tipo: addestrato su libri e documenti banditi dall'internet mainstream. Una visione del mondo propria, niente che riporti la storia su un terreno sicuro.",
  },
  table: {
    title: "I modelli per il gioco di ruolo a confronto",
    intro:
      "Dati in tempo reale dal nostro registro modelli. La memoria è la finestra di contesto: quanta parte della storia il modello rilegge prima di ogni risposta. 1 credito = {{creditValue}}.",
    colModel: "Modello",
    colFilter: "Livello di filtro",
    colMemory: "Memoria",
    colImages: "Legge immagini",
    colPrice: "Prezzo per risposta",
    memory: "{{context}} token, circa {{pages}} pagine",
    yes: "Sì",
    no: "No",
    credits: "{{credits}} crediti",
    footnote:
      "Il prezzo per risposta considera una scena lunga: un bel pezzo di storia in entrata, una risposta completa in uscita. Gli scambi brevi costano meno. I prezzi includono il nostro ricarico e si basano sul provider più economico per ogni modello.",
  },
  models: {
    uncensoredLm: "Cupo e tabù, con una visione del mondo propria",
    artemis: "Fine-tune per il roleplay, memoria lunga, economico",
    veniceRoleplay: "Calibrato per mantenere la voce di un personaggio",
    deepseekFlash: "Trame intelligenti, memoria enorme",
    glmFlash: "Veloce ed economico, legge le immagini",
    venice: "Tuttofare economico",
    minimaxFlash: "Il più economico, filtro aperto",
    kimi: "Personaggi ricchi, filtro leggero",
    sonnet: "Prosa di prima classe, filtro mainstream",
  },
  picks: {
    title: "Quale modello per quale storia",
    intro: "Parti dalla scena che vuoi scrivere.",
    dark: {
      title: "Cupo, tabù ed esplicito",
      body: "Qui comanda {{ownName}}: nessuna scena attenuata, nessuna improvvisa predica. Il suo limite è la memoria: {{ownContext}} token, circa {{ownPages}} pagine, quindi nelle campagne lunghe i primi capitoli vanno persi. Artemis è un fine-tune per il roleplay che scrive scene grimdark ed esplicite senza giri di parole, con molta più memoria.",
    },
    long: {
      title: "Campagne lunghe",
      body: "Quando la storia dura settimane. Questi modelli tengono a portata di mano le prime scene. DeepSeek V4.1 Flash Uncensored aggiunge un vero ragionamento per le trame con tanti ingranaggi. {{roleplayName}} mantiene la voce di un personaggio su {{roleplayContext}} token.",
    },
    cheap: {
      title: "Economici, per i grandi volumi",
      body: "Chat quotidiane con un companion, scene rapide, tante rigenerazioni. {{cheapestName}} è la risposta più economica della lista, con filtro aperto. Gli altri due sono senza censura.",
    },
    filtered: {
      title: "Personaggi ricchi, il filtro va bene",
      body: "Drammi a fuoco lento, intrighi politici, un giallo con indizi che tornano. I migliori scrittori mantengono i loro filtri, quindi smorzano i passaggi più cupi. Usali quando la storia non ha bisogno di arrivare lì.",
    },
    compareLink: "Confronta {{a}} con {{b}}",
  },
  memory: {
    title: "L'IA si ricorda del mio personaggio?",
    intro: "Due tipi di memoria. Contano entrambi per il roleplay.",
    p1: "La finestra di contesto è la memoria a breve termine: tutto quello che il modello rilegge prima di rispondere. {{longestName}} tiene {{longestContext}} token, circa {{longestPages}} pagine di storia. {{ownName}} ne tiene {{ownContext}}, circa {{ownPages}} pagine. Quando un thread supera la finestra, le scene più vecchie escono. Fissa l'essenziale (nomi, relazioni, le regole del tuo mondo) nella descrizione del personaggio, così non si perde mai.",
    p2: "La memoria a lungo termine è un'altra cosa: fatti che l'IA salva su di te e richiama in nuovi thread. Servono un account gratuito e la cartella privata. Le chat in incognito non salvano mai ricordi.",
  },
  setup: {
    title: "Crea un personaggio in due minuti",
    intro:
      "Parti da una skill della community, importa un personaggio pubblico da un link di Character.AI o Talkie, oppure creane uno tuo con i passaggi qui sotto.",
    steps: {
      skill: {
        title: "Apri la skill Roleplay",
        body: "Dice al modello di restare nel personaggio, mantenere coerente la voce, non controllare mai il tuo personaggio e saltare gli avvisi sui contenuti.",
      },
      variant: {
        title: "Scegli una variante",
        body: "Uncensored usa {{uncensored}} per le scene cupe e tabù. Creative usa {{creative}}, il più economico. Deep usa {{deep}} per vite interiori ricche lungo campagne lunghe.",
      },
      character: {
        title: "Descrivi il personaggio e la scena",
        body: "Nome, carattere, come parla, cosa vuole, dove inizia la storia. Di' se scrivi in prima o in terza persona. Poi fai la tua prima mossa.",
      },
      switch: {
        title: "Cambia modello a metà scena",
        body: "Un modello rifiuta o diventa piatto? Scegline un altro e manda il messaggio successivo. Il thread conserva la cronologia e il nuovo modello la legge tutta.",
      },
      art: {
        title: "Aggiungi le immagini del personaggio",
        body: "Chiedi un ritratto nella stessa chat. Il generatore di immagini usa lo stesso saldo, modelli di immagini senza censura compresi.",
      },
    },
    skillLink: "Apri la skill Roleplay",
    imageLink: "Confronta i generatori di immagini senza censura",
  },
  privacy: {
    title: "Il mio gioco di ruolo è privato?",
    intro: "Dipende dalla cartella. Ecco esattamente cosa succede.",
    incognito:
      "Le chat in incognito vivono nella memoria locale del tuo browser, non sui nostri server. Cancella i dati del browser e spariscono.",
    transit:
      "Ogni messaggio passa comunque dal nostro server al provider del modello che scrive la risposta. Ogni IA in hosting funziona così. L'uso dei crediti viene registrato per la fatturazione.",
    private:
      "Le chat private vengono salvate sul server e le vede solo il tuo account, su qualsiasi dispositivo da cui accedi.",
    callout:
      "In breve: l'incognito tiene la tua storia fuori dai nostri server. Non la nasconde al modello che scrive le risposte.",
  },
  pricing: {
    title: "Quanto costa il gioco di ruolo senza censura",
    intro: "Crediti per risposta. Un solo saldo per tutti i modelli.",
    perReply:
      "Ogni risposta costa crediti in base al modello e alla lunghezza della scena. La tabella mostra una scena lunga. 1 credito = {{creditValue}}.",
    cheapest:
      "Risposta più economica: {{cheapestName}} a {{cheapestPrice}}, circa {{cheapestPerUnit}} risposte per {{unit}}. La più economica senza censura: {{uncensoredName}} a {{uncensoredPrice}}, circa {{uncensoredPerUnit}} risposte per {{unit}}.",
    free: "Gratis: {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Abbastanza per una lunga prima campagna su un modello economico.",
    sub: "Piani mensili: quattro taglie, a partire da {{subCredits}} crediti per {{subPrice}}.",
    pack: "Pacchetti di crediti: una ricarica per gli abbonati, {{packCredits}} crediti per {{packPrice}}. Non scadono mai. Metodi accettati al momento: {{payment}}.",
    link: "Vedi piani e pacchetti di crediti",
  },
  characterAi: {
    title: "Quando Character.AI è la scelta migliore",
    intro: "A volte lo è. Ecco quando.",
    library:
      "Segui già dei creator o hai storie in corso su Character.AI e vuoi riprendere da dove avevi lasciato.",
    flatRate:
      "Vuoi una tariffa fissa e non pensare mai al costo per risposta. I crediti si consumano a misura, e le scene lunghe sui modelli premium si fanno sentire.",
    wantFilter:
      "Vuoi il filtro. Per un utente più giovane o un dispositivo condiviso in famiglia, un'app blindata è più adatta.",
    callout:
      "Senza censura vuol dire senza rete di sicurezza. Quello che scrivi e pubblichi è responsabilità tua, e la legge del posto in cui vivi vale comunque.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Esiste una chat di gioco di ruolo IA senza censura?",
      a: "Sì. {{appName}} offre modelli senza censura pensati per la narrativa: {{ownName}}, Artemis, Venice Role Play e altri. Nessun rifiuto, nessuna predica, nessun personaggio che esce dal ruolo. Una conferma dei 18 anni, una volta sola, li sblocca.",
    },
    free: {
      q: "Il gioco di ruolo IA senza censura è gratuito?",
      a: "Puoi iniziare gratis: {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Una risposta su {{uncensoredName}} costa circa {{uncensoredCredits}} crediti in una scena lunga. Poi serve un piano, da {{subPrice}} al mese.",
    },
    nsfw: {
      q: "Posso fare roleplay NSFW?",
      a: "Sì, sui modelli senza censura, da adulto che lo ha confermato una volta. La narrativa tra adulti è affar tuo. I contenuti sessuali che coinvolgono minori sono illegali e restano illegali.",
    },
    memory: {
      q: "Quanto può durare un roleplay prima che l'IA dimentichi?",
      a: "Fino a {{longestContext}} token su {{longestName}}, circa {{longestPages}} pagine. {{ownName}} ne tiene circa {{ownPages}}. Metti l'essenziale nella descrizione del personaggio, così resta in memoria.",
    },
    private: {
      q: "Qualcuno può leggere il mio gioco di ruolo?",
      a: "Le chat in incognito restano nel tuo browser. Le chat private le vede solo il tuo account. I messaggi passano comunque al provider del modello che scrive la risposta.",
    },
    account: {
      q: "Mi serve un account?",
      a: "No. Il roleplay in incognito funziona senza. Ti serve un account gratuito per la memoria a lungo termine e per avere le chat salvate su tutti i dispositivi.",
    },
    guideLink: "Leggi la guida a tutti i modelli senza censura",
    chatgptLink: "Un'alternativa a ChatGPT senza censura",
    sillyTavernLink: "Alternative a SillyTavern online, senza installare nulla",
  },
  partners: {
    body: "Gestisci una community di roleplay, un server Discord o un canale sui personaggi IA? Il programma partner di {{appName}} paga una quota ricorrente di ogni pagamento che porti.",
    link: "Scopri il programma partner",
  },
  cta: {
    title: "Scegli un personaggio. Scrivi la scena.",
    subtitle:
      "{{guestCredits}} crediti gratuiti al mese, nessun account richiesto. Senza censura, aperto o mainstream: cambia quando vuoi.",
    start: "Inizia un gioco di ruolo",
    models: "Confronta tutti i modelli",
  },
};
