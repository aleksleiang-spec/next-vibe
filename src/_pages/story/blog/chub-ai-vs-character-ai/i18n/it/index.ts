import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI o Character.AI: chi lascia andare i tuoi personaggi?",
    description:
      "Chub usa i campi aperti delle card Tavern e ammette l'NSFW. Character.AI vieta il porno e non esporta card. Formati, pubblicazione, privacy e trasloco.",
    category: "Confronto",
    imageAlt:
      "Chub AI o Character.AI: portabilità dei personaggi, pubblicazione e privacy",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI o Character.AI, esportare personaggio Character.AI, scaricare dati Character.AI, card personaggio Chub, Tavern Card V2, spostare personaggi da Character.AI, chat con personaggi senza censura, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "8 min di lettura",
    title: "Chub AI o Character.AI: da dove i tuoi personaggi possono uscire",
    subtitle:
      "Formati delle card, pubblicazione, regole sui contenuti per adulti e privacy, dalla documentazione e dal centro assistenza delle due piattaforme al {{date}}.",
  },
  intro: {
    lead: "Su un personaggio puoi lavorare per mesi. La vera domanda non è quale sito chatta meglio oggi. È se quel personaggio verrà con te quando cambiano regole o prezzi.",
    p2: "Chub AI costruisce i personaggi con gli stessi campi del formato aperto delle card Tavern, letto da SillyTavern e RisuAI. Character.AI ha un formato suo e lo tiene sulla piattaforma. Questa guida le confronta su portabilità, pubblicazione, contenuti per adulti e privacy, con un esempio pratico di trasloco di un personaggio.",
  },
  answer: {
    title: "In breve",
    a: "Chub AI se vuoi gioco di ruolo per adulti e personaggi su campi di card aperti. I suoi modelli Mars costano {{mars}} al mese, oppure colleghi la tua chiave API.",
    b: "Character.AI se vuoi una grande app generalista con voci e zero configurazione, e accetti le sue regole: niente contenuti pornografici e verifica dell'età per tutti.",
    c: "Se conta la portabilità, tieni una copia di ogni personaggio in un file tuo, qualunque sito usi.",
  },
  table: {
    title: "Uno accanto all'altro",
    intro:
      "Aggiornato al {{date}}, dalla documentazione di Chub e dal centro assistenza di Character.AI.",
    colTopic: "Tema",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Cos'è",
        a: "Piattaforma di personaggi e frontend di chat. Si definisce senza censura.",
        b: "App generalista per chattare con personaggi, su web, iOS e Android.",
      },
      adult: {
        label: "Contenuti per adulti",
        a: "Ammessi. Ogni personaggio è classificato SFW o NSFW.",
        b: "I contenuti pornografici violano i termini e, per dirla con Character.AI, non saranno mai supportati.",
      },
      age: {
        label: "Verifica dell'età",
        a: "La documentazione non indica un'età minima.",
        b: "Tutti gli utenti fanno la verifica dell'età tramite Persona. Sotto i 18 anni c'è una modalità lettura senza chat con i personaggi.",
      },
      models: {
        label: "Modelli",
        a: "I modelli Mars di Chub, o la tua chiave per OpenAI, Anthropic, OpenRouter, Google o NovelAI, o un backend locale Kobold o Ooba.",
        b: "Gli stili di chat proprietari di Character.AI, come PipSqueak 2 su ogni piano e DeepSqueak e LongSqueak su quelli a pagamento.",
      },
      price: {
        label: "Prezzo",
        a: "Gratis con un backend tuo. Mars: {{mars}} al mese, messaggi illimitati.",
        b: "Gratis con messaggi illimitati e pubblicità. lite e c.ai+ aggiungono stili premium, memoria e meno o zero pubblicità. c.ai+ costa {{caiPlus}} all'anno.",
      },
      format: {
        label: "Formato del personaggio",
        a: "Campi della card Tavern: descrizione, scenario, dialoghi d'esempio, system prompt, character book. I campi V2 richiedono l'opzione Use V2 Spec.",
        b: "Formato proprietario. Il campo Definition contiene fino a {{definitionChars}} caratteri e scegli tu se gli altri possono vederlo.",
      },
      publish: {
        label: "Pubblicazione",
        a: "Pubblico, Non in elenco (solo link) o Privato.",
        b: "Pubblico, Non in elenco (solo link) o Privato. Modificabile in qualsiasi momento.",
      },
      export: {
        label: "Portare via i dati",
        a: "Le chat si esportano in JSONL per SillyTavern, PNG o testo.",
        b: "Richiedi l'export dei dati dell'account. Servono {{exportWeeks}} settimane e il link per il download vale {{linkDays}} giorni.",
      },
      training: {
        label: "Addestramento sulle chat",
        a: "La privacy policy di Chub non si è caricata per noi, quindi nessuna affermazione.",
        b: "Il contenuto delle chat serve ad addestrare i modelli. Chi è nel SEE o nel Regno Unito può disattivarlo nelle impostazioni.",
      },
    },
  },
  cost: {
    title: "Come portare fuori un personaggio",
    intro: "Gli stessi tre passi valgono per entrambe. Cambia solo il primo.",
    a: "Recupera il testo grezzo. Su Chub apri l'editor e copia i campi della definizione, oppure esporta la chat in JSONL per SillyTavern. Su Character.AI copia la tua Definition, oppure chiedi l'export dei dati e aspetta {{exportWeeks}} settimane.",
    b: "Mettilo in una card. Un file Character Card V2 o V3 (JSON, o PNG con i dati all'interno) è ciò che leggono SillyTavern, RisuAI e Chub. Nome, descrizione, personalità, scenario, primo messaggio e dialogo d'esempio passano uno a uno.",
    c: "Conserva il file. Una card sul tuo disco sopravvive a rincari, nuove regole e account cancellati.",
    math: "Character.AI importa lorebook in JSON o testo semplice fino a {{lorebookMb}} MB, ma non documenta alcun export dei personaggi. Chub documenta l'export delle chat, non il download del file della card: controlla la pagina del personaggio prima di contarci.",
  },
  example: {
    title: "Esempio: un personaggio, due piattaforme",
    intro:
      "Mettiamo che tu abbia scritto questo personaggio e lo voglia su entrambi i siti, più un backup:",
    inputLabel: "Input utente d'esempio, non una risposta del modello",
    input:
      "Suor Ilse, monaca archivista in un'abbazia allagata, scambia libri proibiti con pettegolezzi. Parla per frasi brevi e asciutte. Saluto: Stai gocciolando sui miei manoscritti.",
    aTitle: "Su Chub AI",
    aOne: "Create Character, compili descrizione, scenario, messaggio iniziale e dialoghi d'esempio, poi lo classifichi SFW o NSFW.",
    aTwo: "Scegli Pubblico, Non in elenco o Privato, poi Mars o la tua chiave API.",
    aThree:
      "I tuoi campi seguono già la struttura della card Tavern, quindi lo stesso testo entra pari pari in SillyTavern o RisuAI.",
    bTitle: "Su Character.AI",
    bOne: "Crei il personaggio, scrivi saluto e Definition, scegli una voce.",
    bTwo: "Tieni la Definition libera da contenuti sessuali: la piattaforma non li ammette.",
    bThree:
      "Decidi se la Definition è visibile agli altri. Se la nascondi, solo tu potrai copiarla in seguito.",
    bFour: "Incolla lo stesso testo in un tuo file card come backup.",
  },
  criteria: {
    title: "Come scegliere",
    aTitle: "Chub AI fa per te se",
    aOne: "scrivi narrativa per adulti o cupa e non vuoi filtri di contenuto sui tuoi personaggi.",
    aTwo: "usi già SillyTavern o RisuAI e vuoi gli stessi campi card ovunque.",
    aThree:
      "vuoi scegliere il modello, anche con la tua chiave API o in locale.",
    bTitle: "Character.AI fa per te se",
    bOne: "vuoi un'app mobile curata, voci e un pubblico enorme per i personaggi pubblici.",
    bTwo: "le tue storie restano dentro le sue regole sui contenuti.",
    bThree: "ti va bene che i tuoi personaggi restino su Character.AI.",
  },
  limits: {
    title: "Cosa questo confronto non può dirti",
    intro: "Riportiamo solo ciò che le piattaforme pubblicano. Qualcosa manca.",
    one: "Privacy policy e termini di Chub si caricano solo tramite uno script del browser e non ci hanno restituito testo, quindi la conservazione delle chat su Chub qui non è verificata.",
    two: "La documentazione di Chub non descrive il download del file della card. Molti utenti ne segnalano uno sulle pagine dei personaggi; noi non l'abbiamo verificato.",
    three:
      "I prezzi mensili e quello di lite di Character.AI non comparivano in forma leggibile sulla pagina pubblica dei piani. Citiamo solo il prezzo annuale di c.ai+.",
    four: "Copiare il personaggio pubblico di un altro su un altro sito dipende dal suo permesso e dai termini dei siti. I tuoi personaggi li sposti liberamente.",
  },
  us: {
    title: "Dove si colloca {{appName}}",
    intro:
      "Portabile per scelta. {{modelCount}} modelli in una chat, {{uncensored}} senza censura.",
    cards:
      "Card in entrata: importa una Character Card V1, V2 o V3 in .json o .png. Lorebook e script nella card non vengono importati e nulla viene eseguito.",
    models:
      "Character.AI in entrata: incolla un link pubblico di Character.AI o Talkie. Copiamo ciò che la pagina mostra in pubblico (nome, avatar, saluto, descrizione, definizione, tag) e citiamo l'autore originale. Serve l'accesso.",
    privacy:
      "Card in uscita: esporta qualsiasi tuo personaggio come Character Card V2 in PNG e JSON, per SillyTavern, RisuAI o Chub.",
    api: "Pubblicazione: Privato, Non in elenco o Pubblico, come su entrambe le piattaforme. I modelli senza censura richiedono una conferma unica di maggiore età e le chat in incognito restano nel browser.",
    weak: "Dove vincono gli altri: la libreria di card di Chub e il catalogo pubblico di Character.AI sono entrambi molto più grandi del nostro, e Character.AI ha un'app mobile più rifinita.",
    skillsLink: "Sfoglia personaggi e skill",
    buildLink: "Crea o importa un personaggio",
    modelLink: "Guida: gioco di ruolo IA senza censura",
    versusLink: "{{appName}} vs Character.AI: confronto completo",
  },
  faq: {
    title: "Domande frequenti",
    which: {
      q: "Meglio Chub AI o Character.AI?",
      a: "Per il gioco di ruolo per adulti e i formati card aperti, Chub AI. Per un'app generalista con voci e regole sui contenuti rigide, Character.AI. Rispondono a esigenze diverse.",
    },
    export: {
      q: "Posso esportare un personaggio da Character.AI?",
      a: "Character.AI non documenta alcun export in formato card. Puoi richiedere i dati dell'account, che richiedono {{exportWeeks}} settimane, o copiare a mano la Definition del tuo personaggio.",
    },
    move: {
      q: "Come sposto un personaggio da Character.AI a Chub o SillyTavern?",
      a: "Copia nome, saluto e Definition in una nuova card. Il saluto diventa il primo messaggio, la Definition descrizione e dialogo d'esempio. Poi importa la card dove ti serve.",
    },
    adult: {
      q: "Character.AI permette l'NSFW?",
      a: "No. Il centro assistenza dice che i contenuti pornografici violano i termini e non saranno supportati. Chub ammette personaggi NSFW e classifica ognuno come SFW o NSFW.",
    },
    private: {
      q: "Character.AI si addestra sulle mie chat?",
      a: "Sì, secondo il centro assistenza il contenuto delle chat serve ad addestrare i modelli. Chi è nel SEE o nel Regno Unito può disattivare Improve the Model for Everyone nelle impostazioni.",
    },
  },
  sources: {
    title: "Fonti",
    intro: "Solo fonti primarie, tutte lette il {{date}}.",
    items: {
      chubStart: "Documentazione Chub: per iniziare.",
      chubApi: "Documentazione Chub: connessioni API e prezzo di Mars.",
      chubCreate:
        "Documentazione Chub: creazione dei personaggi, visibilità e campi V2.",
      chubLore: "Documentazione Chub: lorebook.",
      chubChat: "Documentazione Chub: pagina della chat ed export.",
      chubThirdParty: "Documentazione Chub: modelli Chub in altre interfacce.",
      caiNsfw: "Assistenza Character.AI: What about NSFW?",
      caiAge: "Assistenza Character.AI: verifica dell'età.",
      caiPlans: "Character.AI: pagina dei piani.",
      caiLite: "Assistenza Character.AI: About (c.ai) lite.",
      caiDefinition: "Assistenza Character.AI: Character Definition.",
      caiSharing: "Assistenza Character.AI: condivisione e visibilità.",
      caiDownload: "Assistenza Character.AI: scaricare i tuoi dati.",
      caiLorebook: "Assistenza Character.AI: importare lorebook.",
      caiTraining:
        "Assistenza Character.AI: impostazioni di addestramento del modello.",
      cardV2: "Specifica Character Card V2.",
      cardV3: "Specifica Character Card V3 (bozza).",
    },
  },
  cta: {
    title: "I tuoi personaggi. I tuoi file.",
    subtitle:
      "Importa una card, scegli un modello, chatta. {{guestCredits}} crediti gratis al mese, senza account per provare.",
    start: "Inizia un gioco di ruolo",
    chat: "Apri una chat in incognito",
  },
};
