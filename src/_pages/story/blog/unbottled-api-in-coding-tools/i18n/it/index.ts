import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Codex CLI e Claude Code su ogni modello: {{appName}} API",
    description:
      "Codex CLI, Claude Code, OpenCode, Continue, Aider e Cline con una chiave {{appName}}. Claude, GPT, DeepSeek, GLM e modelli senza censura. Una base URL.",
    category: "Guida per sviluppatori",
    imageAlt: "L'API di {{appName}} dentro gli strumenti di programmazione",
    keywords:
      "{{appName}}, Codex CLI, Claude Code, OpenCode, Continue, Aider, Cline, API compatibile OpenAI, Responses API, Anthropic Messages API, agente di coding, modelli senza censura, provider personalizzato",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida per sviluppatori",
    readTime: "8 min di lettura",
    title: "Una chiave per tutti i modelli, anche con Codex e Claude Code.",
    subtitle:
      "Codex CLI e Claude Code ora si collegano direttamente a {{appName}}, accanto a OpenCode, Continue, Aider e Cline. Una base URL, una chiave, un comando per strumento.",
  },
  intro: {
    lead: "Il tuo agente di coding è legato ai modelli di un solo fornitore. Vuoi il parere di un altro laboratorio, un modello più economico per il lavoro di fatica o un modello che non rifiuta? Vuol dire un altro account, un'altra chiave, un'altra fattura.",
    p2: "{{appName}} parla tutti e tre i formati usati dagli agenti di coding: OpenAI chat completions, OpenAI Responses API e Anthropic Messages API. Niente da installare in mezzo. Collega uno strumento una volta, poi passa da Claude a GPT, DeepSeek, GLM, Kimi, Qwen e ai modelli senza censura cambiando un solo id di modello.",
    access:
      "Prima di iniziare: l'API richiede un account a pagamento. È inclusa in ogni piano, da {{subPrice}} al mese. I crediti gratuiti e bonus non bastano.",
    accessLink: "Vedi i piani con accesso API",
  },
  why: {
    title: "Perché farlo",
    oneKey:
      "Una chiave, un saldo. Niente account separati da Anthropic, OpenAI, DeepSeek, Moonshot e Z.ai.",
    uncensored:
      "Modelli senza censura nel tuo editor. Ricerca sulla sicurezza, prompt di red teaming, strumenti per la narrativa, dati che fanno scattare i filtri mainstream. Il livello di filtro lo scegli tu, non il fornitore.",
    switch:
      "Il modello giusto per ogni compito. Un modello di frontiera per il refactoring difficile, un modello flash per rinominare e preparare i test. Stessa configurazione, id diverso.",
    billing:
      "Stessi crediti dell'app di chat, stessi prezzi. Ogni risposta riporta quanto è costata.",
  },
  setup: {
    title: "Ottieni una chiave e una base URL",
    intro:
      "Due valori. Ogni strumento qui sotto ha bisogno esattamente di questi.",
    p1: "Crea una chiave in Impostazioni > Chiavi API. Inizia con sk-unb- e viene mostrata una sola volta.",
    shortcut:
      "La via più rapida: appena crei una chiave, la pagina delle chiavi API mostra tutti i blocchi qui sotto con la chiave già inserita. Scegli lo strumento, copia, esegui.",
    baseUrlLabel: "Base URL",
    baseUrlNote:
      "Per gli strumenti in stile OpenAI: Codex, OpenCode, Continue, Aider, Cline. La lingua nel percorso cambia solo la lingua dei messaggi di errore.",
    anthropicBaseUrlLabel: "Base URL Anthropic",
    anthropicBaseUrlNote:
      "Per Claude Code e gli SDK di Anthropic. Stesso URL senza /v1: aggiungono loro /v1/messages.",
    p2: "Tieni la chiave in una variabile d'ambiente, mai in un file che finisce in un commit. La chiamata curl dimostra che la chiave funziona ed elenca ogni id di modello che il tuo account può chiamare, con dimensione del contesto, supporto agli strumenti e prezzi in crediti.",
  },
  compat: {
    title: "Ogni strumento si collega direttamente",
    intro:
      "Gli agenti di coding parlano tre formati di protocollo diversi. Li serviamo tutti e tre, con la stessa chiave e gli stessi modelli.",
    codex: "Codex CLI: OpenAI Responses API.",
    claudeCode: "Claude Code: Anthropic Messages API.",
    chat: "OpenCode, Continue, Aider, Cline: OpenAI chat completions.",
    other:
      "Qualsiasi altro strumento con un campo per la base URL funziona allo stesso modo: base URL, chiave, id del modello.",
  },
  wire: {
    responses: "Responses API",
    messages: "Messages API",
    chat: "Chat completions",
  },
  codex: {
    intro:
      "L'agente da terminale di OpenAI. Legge il tuo repo, esegue comandi, modifica file.",
    p1: "Codex parla la Responses API, e noi pure. L'unico comando definisce il provider in linea: niente da modificare, niente da installare. Per l'uso quotidiano, aggiungi la configurazione una volta e avvia Codex con il profilo.",
    p2: 'Cambia modello con -m o con la riga del modello nel profilo. Lascia wire_api = "responses": le versioni attuali di Codex non accettano altro.',
  },
  claudeCode: {
    intro:
      "L'agente da terminale di Anthropic. Pianifica, modifica, lancia i test, avvia subagenti.",
    p1: "Claude Code legge il gateway dalle variabili d'ambiente. ANTHROPIC_BASE_URL è la base URL senza /v1. ANTHROPIC_MODEL imposta il modello principale. I default OPUS e SONNET coprono il selettore dei modelli e la plan mode, il default HAIKU sposta i lavori in background, come i titoli delle sessioni, su un modello economico, e CLAUDE_CODE_SUBAGENT_MODEL copre i subagenti. CLAUDE_CODE_MAX_CONTEXT_TOKENS comunica a Claude Code la dimensione reale del contesto di un modello non Claude, così compatta al momento giusto.",
    p2: "Vuoi proprio Claude? Togli le righe dei modelli. Claude Code chiede i suoi soliti id Claude e noi li indirizziamo al nostro modello Claude corrispondente, fatturato in crediti.",
    p3: "Claude Code manda un prompt di sistema enorme, oltre 30k token di input anche per un compito banale. Un modello predefinito economico tiene bassa la spesa.",
  },
  opencode: {
    intro:
      "Agente da terminale open source con una TUI e una modalità headless.",
    p1: "Salva la configurazione come opencode.json nel tuo progetto, oppure come ~/.config/opencode/opencode.json per tutti i progetti. La chiave resta nel tuo ambiente. Aggiungi alla mappa models qualsiasi id preso da GET /v1/models, poi scegline uno con /models nella TUI.",
    gotcha:
      "Prima aggiorna OpenCode. Le vecchie build 1.0.x scaricano il pacchetto @ai-sdk/openai-compatible più recente e vanno in crash dopo la prima chiamata a uno strumento con DecimalError: Invalid argument. La 1.19.5 esegue la stessa configurazione senza problemi.",
  },
  continue: {
    intro:
      "Assistente di programmazione per VS Code e JetBrains, più la CLI cn.",
    p1: "secrets.UNBOTTLED_API_KEY viene letto dal tuo ambiente. Aggiungi -p con un prompt per un'esecuzione headless. L'estensione per l'IDE legge ~/.continue/config.yaml: metti lì la stessa voce del modello.",
  },
  aider: {
    intro: "Pair programming nel terminale, commit inclusi.",
    p1: "Un comando, nessun file di configurazione. Aider vuole openai/ davanti all'id del modello e lo toglie prima di chiamarci. --edit-format diff mantiene piccole le modifiche; senza, Aider torna a rimandare file interi per gli id di modello che non conosce. Indica i file da modificare sulla riga di comando, come sempre con Aider.",
  },
  cline: {
    intro: "Agente di coding autonomo, in VS Code e come CLI.",
    p1: "Due comandi con la CLI di Cline: salvi il provider una volta, poi esegui cline. Base URL, chiave e id del modello sono gli stessi tre valori di sempre.",
  },
  models: {
    title: "Quale modello per quale lavoro",
    intro:
      "Tutti questi modelli chiamano strumenti, cosa che agli agenti serve. Gli id sono quelli da mettere nella configurazione.",
    strong: {
      title: "Problemi difficili",
      body: "Grandi refactoring, codebase sconosciuti, debug in più passaggi. Prezzi in crediti più alti, meno strade sbagliate.",
    },
    cheap: {
      title: "Economici e veloci",
      body: "Rinominare, test, codice ripetitivo, lavori in background. Una frazione del prezzo di un modello di frontiera. Un buon default per gli agenti che mandano prompt grandi.",
    },
    uncensored: {
      title: "Senza censura",
      body: "Stesso flusso di lavoro dell'agente, nessun riflesso di rifiuto. Analisi di exploit, strumenti di red teaming, pipeline di narrativa per adulti, scraper per cui gli altri modelli ti fanno la predica. La responsabilità di ciò che costruisci resta tua.",
    },
    listNote:
      "Gli id cambiano man mano che i modelli vengono sostituiti. GET /v1/models è la fonte di verità: se un id non compare per la tua chiave, l'API restituisce 404 model_not_found. L'unica mappatura riguarda Claude Code: i suoi id Claude integrati vanno al nostro Claude più recente della stessa famiglia.",
  },
  gotchas: {
    title: "Gli intoppi che abbiamo incontrato",
    intro: "Così non devi incontrarli tu.",
    localeUrl:
      "Copia la base URL esattamente, /api/<locale>/v1 compreso. Senza la lingua ricevi un redirect che alcuni client ignorano. Senza /api ricevi una pagina HTML invece di JSON.",
    anthropicUrl:
      "A Claude Code va data la base URL senza /v1. Con /v1 chiama /v1/v1/messages e riceve un 404.",
    modelId:
      "Usa l'id esatto di GET /v1/models, per esempio {{model}}. Aider vuole openai/ davanti. Gli id Claude integrati in Claude Code vengono mappati per te sul nostro Claude più recente della stessa famiglia. Qualsiasi altro id sconosciuto restituisce 404 model_not_found.",
    paid: "HTTP 402 con paid_plan_required significa che l'account non ha ancora un piano né un acquisto di crediti. Qualsiasi piano risolve.",
    tools:
      "Un modello senza supporto agli strumenti restituisce 400 tools_not_supported appena l'agente invia strumenti. Controlla supports_tools in GET /v1/models.",
    rateLimit:
      "Nessun limite fisso di richieste. Ogni chiamata scala i crediti dal tuo saldo, con un'ampia protezione anti-abuso contro i loop fuori controllo. I 429 dei provider vengono inoltrati con l'header Retry-After così il tuo agente può attendere e riprovare.",
  },
  cta: {
    title: "Collegato con un solo comando.",
    subtitle:
      "Crea una chiave, copia il blocco del tuo strumento, scegli un modello. La documentazione API copre ogni endpoint, campo, codice di errore e dettaglio dello streaming.",
    key: "Crea una chiave API",
    docs: "Leggi la documentazione API",
  },
};
