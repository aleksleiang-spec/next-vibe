import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  related: "Guide e confronti sul tema",
  topics: {
    home: {
      title: "Chat AI senza censura: scegli il modello",
      description:
        "Avvia una chat AI senza censura nel browser con crediti ospite gratuiti. Scegli il modello e conserva la cronologia in incognito sul tuo dispositivo.",
      heading: "Come si avvia una chat senza censura?",
      answer:
        "Apri una chat in incognito e scegli un modello senza censura. Conferma una sola volta di avere almeno 18 anni. Puoi usare i crediti da ospite senza creare un account.",
      link: "Apri la chat AI senza censura",
    },
    guest: {
      title: "Chat AI senza censura e senza account",
      description:
        "Prova l’AI senza censura senza fornire email o carta. Scopri come funzionano i crediti ospite, dove resta la cronologia e quando serve un account.",
      heading: "Cosa faccio se esaurisco i crediti da ospite?",
      answer:
        "I crediti da ospite si rinnovano ogni mese. Puoi aspettare il rinnovo o aprire un account gratuito per ricevere altri crediti. La cronologia in incognito resta in questo browser.",
      link: "Chatta senza registrarti",
    },
    api: {
      title: "API LLM senza censura con gli SDK OpenAI e Anthropic",
      description:
        "Usa modelli senza censura con gli SDK di OpenAI o Anthropic. Trovi gli ID, i costi per token, una richiesta di esempio e i passaggi per ottenere la chiave.",
      heading: "Come invio la prima richiesta API?",
      answer:
        "Con un acquisto attivi l’accesso API. Crea una chiave, imposta l’indirizzo qui sotto nel tuo SDK e usa un ID della tabella. Prima di chiamare un modello senza censura, conferma una volta di avere almeno 18 anni.",
      link: "Usa l’API LLM senza censura",
    },
    platforms: {
      title: "Confronta le AI senza censura: chat, API e prezzi",
      description:
        "Confronta i servizi AI senza censura per chat da ospite, giochi di ruolo e API. Verifica prezzi, modelli e quali dati conserva ogni servizio.",
      heading: "Da quale piattaforma conviene partire?",
      answer:
        "Per una prova nel browser, cerca un servizio con accesso da ospite. Se sviluppi un’app, verifica gli ID dei modelli, la fatturazione e l’accesso API. Per lavorare in locale, scegli modelli con pesi scaricabili.",
      link: "Confronta le piattaforme AI senza censura",
    },
    gpt5: {
      title: "OpenAI GPT-5: scheda del modello e successore",
      description:
        "Consulta le specifiche del GPT-5 originale di OpenAI e scopri quale modello lo ha sostituito su {{appName}}. Confronta contesto, input supportati e costi.",
      heading: "Posso ancora scegliere il GPT-5 originale?",
      answer:
        "No. Su {{appName}} GPT-5 è stato ritirato: chat e chiamate API che lo richiedono passano al successore indicato sopra. Qui restano le specifiche originali come riferimento. Per una chat senza censura, scegli un modello senza censura dall’elenco.",
      link: "Consulta la scheda di GPT-5 e del successore",
    },
    lustify: {
      title: "Lustify v8: immagini senza censura e costo per immagine",
      description:
        "Genera immagini senza censura da testo con Lustify v8. Verifica il prezzo per immagine, gli input supportati e come creare un ritratto nel browser.",
      heading: "Cosa serve a Lustify v8 per creare un’immagine?",
      answer:
        "Descrivi a parole il soggetto, la luce e l’inquadratura. Lustify v8 genera un’immagine per richiesta. Per partire da una foto esistente, scegli un modello di fotoritocco.",
      link: "Vedi il modello Lustify v8 e il suo prezzo",
    },
    venice: {
      title: "Venice Uncensored 1.2: chat, ID API e prezzo",
      description:
        "Prova Venice Uncensored 1.2 in chat. Controlla prezzo, contesto e ID per l’API e scopri quando scegliere la variante Role Play.",
      heading: "Quale versione di Venice mi conviene usare?",
      answer:
        "Usa Venice Uncensored 1.2 per le conversazioni e le prime stesure. Per dialoghi lunghi nei panni di un personaggio, scegli la variante Role Play. Per le richieste API, copia l’ID riportato nella scheda.",
      link: "Consulta la scheda di Venice Uncensored 1.2",
    },
    deepseek: {
      title: "DeepSeek R1 o V4 Pro? Confronta prezzi e contesto",
      description:
        "Confronta DeepSeek R1 e V4 Pro per costo, contesto e ragionamento. Scopri cosa sostituisce R1 su {{appName}} e dove trovare DeepSeek senza censura.",
      heading: "Posso ancora usare DeepSeek R1?",
      answer:
        "Su {{appName}} R1 è stato ritirato: chat e chiamate API che lo richiedono ora girano su DeepSeek V4.1 Flash. Per ragionamenti lunghi scegli V4 Pro, con 1 milione di token di contesto contro i 164.000 di R1. Per risposte senza censura usa DeepSeek V4.1 Flash Uncensored.",
      link: "Confronta DeepSeek R1 e V4 Pro",
    },
    wan30: {
      title: "Wan 3.0 senza censura? Cosa permette e costo per clip",
      description:
        "Wan 3.0 di Alibaba trasforma testo o un’immagine in video con audio nativo, fino a 30 secondi. Scopri i filtri su {{appName}} e quanto costa una clip.",
      heading: "Wan 3.0 è davvero senza censura?",
      answer:
        "Su {{appName}} no. Wan 3.0 rientra nella nostra fascia Aperti: non aggiungiamo filtri nostri, ma il provider che lo eroga mantiene la sua moderazione, e un lavoro rifiutato non costa nulla. Venice.ai indica le proprie varianti di Wan 3.0 come senza censura, ma noi non facciamo passare Wan 3.0 da Venice. Per contenuti espliciti, usa i modelli di immagine senza censura.",
      link: "Wan 3.0: filtri e costo per clip",
    },
    seedance25: {
      title: "Seedance 2.5 Flash senza censura? Filtri e prezzo",
      description:
        "Seedance 2.5 Flash di ByteDance crea video con audio da testo o da un’immagine, fino a 30 secondi in 480p o 720p. Scopri quali filtri si applicano e il prezzo.",
      heading: "Seedance 2.5 Flash è senza censura?",
      answer:
        "No. Seedance 2.5 Flash passa da Venice.ai e rientra nella nostra fascia Aperti. Non aggiungiamo filtri, la moderazione del provider resta attiva e un lavoro rifiutato non costa nulla. Venice non indica le sue varianti di Seedance come senza censura. Oggi su {{appName}} non trovi video espliciti.",
      link: "Seedance 2.5 Flash: filtri e prezzo",
    },
    seedream45: {
      title: "Seedream 4.5: regole NSFW, costo per immagine, editing",
      description:
        "Seedream 4.5 di ByteDance genera e modifica immagini da testo e foto di riferimento. Scopri i limiti NSFW, il costo per immagine e le alternative senza censura.",
      heading: "Seedream 4.5 può creare immagini NSFW?",
      answer:
        "Non in modo affidabile. Seedream 4.5 rientra nella nostra fascia Aperti: filtri leggeri, e sia ByteDance sia l’host applicano le proprie regole sui contenuti, quindi i prompt espliciti possono essere rifiutati a monte. Noi non aggiungiamo altri filtri. Per immagini esplicite, passa a Lustify v8 o Chroma nella fascia Senza censura. Seedream 5.5 è la versione più recente di questo modello.",
      link: "Seedream 4.5: limiti NSFW e prezzo",
    },
    liberty: {
      title: "FreedomGPT Liberty: chatta online senza l’app",
      description:
        "Chatta con FreedomGPT Liberty dal browser, senza app né account FreedomGPT. Confrontalo con altri modelli senza censura e vedi il prezzo per messaggio.",
      heading: "Questa è l’app di FreedomGPT?",
      answer:
        "No. {{appName}} usa Liberty, il modello di FreedomGPT, tramite l’API di FreedomGPT, così puoi chattarci dal browser senza l’app né un account FreedomGPT. FreedomGPT non dice su quale modello si basi Liberty. Rientra nella nostra fascia Senza censura: conferma una volta di avere almeno 18 anni, poi confronta le sue risposte con altri modelli senza censura nello stesso thread.",
      link: "FreedomGPT Liberty nel browser",
    },
    arya: {
      title: "Gab AI Arya: chat online, ID API e prezzo",
      description:
        "Chatta con Gab AI Arya dal browser o richiamalo via API come gab-ai-arya. Confronta le sue risposte con UncensoredLM e i modelli mainstream nello stesso thread.",
      heading: "Posso usare Arya tramite API?",
      answer:
        "Sì. L’API di Gab richiede un piano Plus attivo. Su {{appName}} basta un acquisto qualsiasi per accedere all’API compatibile con OpenAI, dove Arya risponde con l’ID modello gab-ai-arya, servito tramite l’API di Gab. Nel browser, conferma una volta di avere almeno 18 anni e interroga Arya accanto ad altri modelli nella stessa chat.",
      link: "Gab AI Arya: chat e API",
    },
    fable52: {
      title: "Claude Fable 5.2: specifiche, prezzo e ID API",
      description:
        "Claude Fable 5.2 è il modello di ragionamento di punta di Anthropic, con 1M di token di contesto. Vedi prezzo per messaggio, input e ID API, poi chatta online.",
      heading: "Che cos’è Claude Fable 5.2?",
      answer:
        "Il modello di ragionamento di punta di Anthropic, pensato per sintesi approfondite e pianificazione a lungo termine. Su {{appName}} sostituisce Fable 5.1: chat e chiamate API che indicano Fable 5.1 o Fable 5 girano su 5.2. Legge testo e immagini, usa strumenti e gestisce 1M di token di contesto. Il suo ID API è claude-fable-5.2. Mantiene i filtri di Anthropic; scegli un modello senza censura se vuoi risposte senza questi limiti.",
      link: "Claude Fable 5.2: scheda e prezzo",
    },
    deepseekR1: {
      title: "DeepSeek R1: scheda, sostituto e chat online",
      description:
        "DeepSeek R1 è il modello di ragionamento aperto di gennaio 2025. Scheda, chi risponde oggi alle richieste R1 su {{appName}} e quando scegliere V4 Pro.",
      heading: "Cos’è DeepSeek R1 e cosa l’ha sostituito?",
      answer:
        "Il modello di ragionamento a pesi aperti che DeepSeek ha lanciato a gennaio 2025: 671 miliardi di parametri, 164.000 token di contesto, solo testo. Su {{appName}} è un modello legacy: chat e chiamate API che chiedono R1 girano su DeepSeek V4.1 Flash, la scelta economica per tutti i giorni. Per ragionamenti lunghi scegli DeepSeek V4 Pro, con 1 milione di token di contesto. Per risposte senza rifiuti, DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1: scheda e sostituto",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro online: contesto 1M, ID API deepseek-v4-pro",
      description:
        "Chatta con DeepSeek V4 Pro online o chiamalo come deepseek-v4-pro: MoE da 1.600 miliardi di parametri, contesto 1M, strumenti. Il Pro attuale di DeepSeek.",
      heading: "Esiste DeepSeek V4.1 Pro o un V4 Pro senza censura?",
      answer:
        "No, nessuno dei due. V4 Pro è l’attuale modello Pro di DeepSeek: un mixture-of-experts da 1.600 miliardi di parametri con licenza MIT, 1 milione di token di contesto, chiamate a strumenti, solo testo. Rientra nella nostra fascia Aperti: non aggiungiamo filtri, ma l’addestramento di DeepSeek influenza ancora alcune risposte. Una versione senza censura di V4 Pro non esiste; per risposte senza rifiuti usa DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro: contesto 1M e API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored: abliterato, online",
      description:
        "Chatta online con DeepSeek V4.1 Flash Uncensored: DeepSeek abliterato con 1M di contesto, input di immagini e ID API venice-deepseek-v4.1-flash-uncensored.",
      heading: "Cos’è DeepSeek V4.1 Flash Uncensored?",
      answer:
        "La versione abliterata di DeepSeek V4.1 Flash firmata Venice.ai: il modello mainstream, leggermente modificato perché smetta di svicolare. Stesso addestramento, stessa visione del mondo: l’impostazione di DeepSeek pesa ancora sulle risposte politiche. Legge immagini, chiama strumenti e gestisce 1 milione di token di contesto. ID API: venice-deepseek-v4.1-flash-uncensored. Confermi una sola volta di avere almeno 18 anni. L’alternativa senza censura più economica è GLM 5.3 Flash Uncensored.",
      link: "DeepSeek V4.1 Flash Uncensored nel browser",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored: GLM abliterato, chat e API",
      description:
        "GLM 5.3 Flash Uncensored è il GLM di Z.AI senza rifiuti: MoE da 320 miliardi, 1M di contesto, legge immagini e usa strumenti. Chat online o via API.",
      heading: "Cos’è GLM 5.3 Flash Uncensored?",
      answer:
        "Il GLM 5.3 Flash di Z.AI, abliterato: niente più rifiuti, stesso addestramento e stessa visione del mondo, politica compresa. Un mixture-of-experts da 320 miliardi di parametri che legge immagini, chiama strumenti e gestisce 1 milione di token di contesto, servito da Venice.ai, NanoGPT e altri host. ID API: glm-5.3-flash-uncensored. Confermi una sola volta di avere almeno 18 anni. Per il ragionamento più duro passa a GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored: chat e API",
    },
  },
};
