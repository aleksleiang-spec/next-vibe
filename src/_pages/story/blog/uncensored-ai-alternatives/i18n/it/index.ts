import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternative a uncensored.ai (2026): modelli, prezzi e API",
    description:
      "Alternative a uncensored.ai: {{appName}} (con UncensoredLM), Venice, NanoGPT, FreedomGPT, Gab AI e LM Studio su modelli, API, media e privacy.",
    category: "Confronto",
    imageAlt: "Le alternative a uncensored.ai a confronto",
    keywords:
      "alternative uncensored.ai, alternativa uncensored.ai, alternativa UncensoredLM, chat IA senza censura, API IA senza censura, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "8 min di lettura",
    title: "Alternative a uncensored.ai con più modelli e media",
    subtitle:
      "{{count}} alternative e {{appName}}, confrontate in base alle pagine ufficiali di prezzi, API e privacy.",
  },
  intro: {
    lead: "uncensored.ai ti dà un solo modello schietto (UncensoredLM) con 32K di contesto e un piano Pro a prezzo fisso. Se ti servono anche modelli di ragionamento abliterati, generazione di immagini o video o un'API standard multimodello, un'app con un solo modello ti va stretta in fretta.",
    p2: "Ecco le alternative vere, verificate sulle loro pagine. Dati dei concorrenti aggiornati al {{date}}, uncensored.ai ricontrollato il {{uaiDate}}. Per trasparenza: dentro {{appName}} usiamo UncensoredLM tramite l'API di uncensored.ai, accanto a {{veniceModels}} modelli Venice e ai modelli mainstream di punta, quindi diciamo chiaramente anche dove vince uncensored.ai.",
  },
  uai: {
    title: "Cosa offre uncensored.ai",
    intro:
      "Dalle pagine e dai bundle ufficiali di uncensored.ai, verificati il {{uaiDate}}.",
    model:
      "Modello: un solo modello (uncensored-lm) con finestra di contesto da 32.768 token. Nessun selettore per modelli abliterati o mainstream.",
    price:
      "Prezzo: piano gratuito con limite giornaliero di risposte (3 al giorno di default). Pro costa {{proPrice}} al mese o {{annualPrice}} all'anno, pubblicizzato a prezzo bloccato a vita.",
    api: "API: formato simile a OpenAI su endpoint Supabase a {{apiPrice}} per richiesta (1 $ = 20 crediti, ricarica minima 5 $), separata dal piano Pro.",
    media:
      "Media: modalità vocale e analisi di immagini o documenti in app. Nessuna generazione di immagini o video pubblicata.",
    privacy:
      "Privacy: dichiara che i dati non sono venduti né ceduti e che le richieste IA includono solo il testo senza nome o email. I dettagli completi sulla conservazione dei dati non erano leggibili il {{uaiDate}}, perché le pagine legali si caricano solo lato client.",
    why: "Perché si cerca un'alternativa: un contesto più ampio, modelli più forti per codice e ragionamento, generazione di immagini e video o un'unica API standard OpenAI e Anthropic per molti modelli.",
  },
  criteria: {
    title: "Cosa confrontare prima di cambiare",
    intro: "Cinque verifiche pratiche decidono la piattaforma giusta.",
    models:
      "Modelli: un unico modello proprietario, oppure pesi abliterati e modelli mainstream di punta nella stessa chat?",
    context:
      "Contesto: 32K token bastano per chat brevi, ma romanzi, codice e roleplay lunghi richiedono da 128K a 1M.",
    api: "API: costo fisso per richiesta rispetto a tariffa a token, più compatibilità reale con SDK OpenAI e Anthropic.",
    media:
      "Media: se ti servono anche immagini senza censura, clip video, voce o trascrizione audio.",
    privacy:
      "Privacy: cronologia in incognito nel browser, tempi di conservazione pubblicati o un runner locale sulla tua GPU.",
  },
  table: {
    title: "Tutte le piattaforme a confronto",
  },
  us: {
    title: "{{appName}}: UncensoredLM più {{modelCount}} modelli in una chat",
    intro:
      "Tieni UncensoredLM e aggiungi modelli abliterati, modelli mainstream di punta e strumenti media con un solo saldo.",
    models:
      "Modelli: {{uncensored}} modelli senza censura accanto a {{mainstream}} mainstream e {{open}} aperti. {{ownModel}} è addestrato su libri e documenti banditi dall'internet mainstream, dando vita a un modello con opinioni politiche controcorrente.",
    switch:
      "Cambia modello nella stessa chat: chiedi a {{ownModel}}, poi verifica codice o fatti con Claude, GPT, Gemini o un modello abliterato da 1M.",
    media:
      "Media integrati: generazione di immagini senza censura, video, sintesi vocale, musica e trascrizione audio con lo stesso saldo di crediti.",
    price:
      "Prezzi: {{guestCredits}} crediti gratis al mese senza account, {{freeCredits}} con account gratuito, {{maxCredits}} con newsletter. Piani da {{subPrice}} al mese.",
    api: "API: OpenAI Chat Completions, Responses e Anthropic Messages su un'unica chiave, sbloccata con qualsiasi piano da {{apiSubPrice}} al mese.",
    weak: "Dove vince uncensored.ai: se usi intensamente ogni giorno solo UncensoredLM, il suo piano Pro fisso da {{proPrice}} e l'app vocale mobile possono costare meno del pagamento a messaggio.",
    versusLink: "{{appName}} vs uncensored.ai: confronto completo",
    ownLink: "Vedi specifiche e prezzo live di {{ownModel}}",
    hubLink: "IA senza censura: tutti i modelli con contesto e prezzo",
  },
  list: {
    title: "Le {{count}} alternative, una per una",
    intro:
      "Verificate sulle pagine ufficiali di ogni piattaforma al {{date}}. Modelli, regole di filtro, privacy e prezzi aggiornati.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelli:",
    filter: "Filtro:",
    privacy: "Privacy:",
    price: "Prezzo:",
    priceValue: "Gratis: {{free}}. A pagamento: {{plans}}.",
    pro: "Punto forte:",
    con: "Limite:",
    forWho: "Sceglila se:",
    versusLink: "{{appName}} vs {{name}}: confronto completo",
    visit: "Visita {{name}}",
  },
  privacy: {
    title: "Privacy: promesse in cloud contro controllo locale",
    intro:
      "Controlla dove viene salvata la cronologia e quale server elabora i prompt.",
    uai: "uncensored.ai rimuove i dati dell'account dalle richieste al modello e usa E2EE tra utenti, mentre l'API richiede account e crediti.",
    us: "Su {{appName}} le chat in incognito restano nella memoria locale del browser, senza registrazione. Se svuoti i dati del browser, la conversazione sparisce.",
    transit:
      "Ogni servizio ospitato invia il prompt al server che esegue il modello. Solo un runner locale come LM Studio o Ollama tiene tutto sul tuo PC.",
    callout:
      "La cronologia locale nel browser evita database esterni, ma il server di inferenza riceve comunque il prompt per generare la risposta.",
  },
  faq: {
    title: "Domande frequenti",
    best: {
      q: "Qual è la migliore alternativa a uncensored.ai?",
      a: "Se vuoi tenere UncensoredLM aggiungendo modelli abliterati, IA mainstream, immagini, video e API OpenAI/Anthropic in un solo posto, {{appName}} è il passaggio più diretto. Per privacy in browser con fine-tune propri scegli Venice, per pagamento a token in crypto NanoGPT, per il controllo offline LM Studio.",
    },
    sameModel: {
      q: "Posso usare ancora UncensoredLM su un'altra piattaforma?",
      a: "Sì. {{appName}} integra {{ownModel}} direttamente accanto a {{uncensored}} modelli senza censura e {{mainstream}} mainstream, così cambi modello nella stessa chat senza due abbonamenti.",
    },
    free: {
      q: "Quale alternativa ha un piano gratuito migliore?",
      a: "uncensored.ai offre di default 3 risposte gratis al giorno. {{appName}} offre {{guestCredits}} crediti gratis al mese senza account, {{freeCredits}} con account e {{maxCredits}} con newsletter. LM Studio è gratuito sulla tua GPU.",
    },
    api: {
      q: "Quale alternativa offre un'API senza censura migliore?",
      a: "uncensored.ai addebita {{apiPrice}} a richiesta per un solo modello 32K su endpoint custom. {{appName}}, Venice, NanoGPT e OpenRouter offrono API standard compatibili OpenAI su decine di modelli, e {{appName}} supporta anche Anthropic Messages.",
    },
    media: {
      q: "Le alternative generano anche immagini o video?",
      a: "Sì. {{appName}}, Venice e NanoGPT includono generazione di immagini, video e audio insieme alla chat senza censura, mentre uncensored.ai si concentra su testo e voce.",
    },
    private: {
      q: "Posso provare un'alternativa senza registrarmi?",
      a: "Sì. Su {{appName}} inizi subito in incognito con {{guestCredits}} crediti gratis e cronologia locale nel browser. LM Studio e Ollama girano in locale senza account.",
    },
    kindsLink: "Abliterati, fine-tuned o dati propri: i tre approcci",
    apiLink: "API IA senza censura: compatibile con OpenAI e Anthropic",
  },
  cta: {
    title: "Tieni UncensoredLM. Aggiungi Claude, GPT e i modelli abliterati.",
    subtitle:
      "{{guestCredits}} crediti gratis al mese senza registrazione. Prova {{ownModel}}, modelli abliterati e IA di punta in una sola scheda.",
    start: "Avvia chat in incognito",
    models: "Vedi i modelli senza censura",
  },
};
