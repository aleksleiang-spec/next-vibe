import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "Su {{appName}} puoi chattare con {{modelCountClaim}} modelli di {{providerCount}} laboratori, tra modelli di uso comune, aperti e senza censura. Decidi tu il filtro per ogni conversazione e paghi a consumo con i crediti. Il codice è aperto e puoi ospitare la piattaforma sul tuo server.",
  intro:
    "Modelli di chat, immagini, video, musica, voce e trascrizione con un unico saldo di crediti. Usali nel browser, da riga di comando, come server MCP o tramite un'API compatibile con OpenAI e Anthropic. Costruito su next-vibe, un framework TypeScript open source in cui una sola definizione di endpoint diventa interfaccia web, comando CLI, strumento AI e strumento MCP.",
  facts: {
    heading: "Dettagli",
    models:
      "Modelli: {{modelCount}} modelli di chat ({{currentCount}} attuali: {{mainstream}} mainstream, {{open}} open, {{uncensored}} senza censura; più {{legacyCount}} precedenti) da {{providerCount}} laboratori, più {{mediaCount}} modelli di immagini, video, musica, voce e trascrizione.",
    free: "Crediti gratuiti ogni mese: {{guest}} senza account, {{signedIn}} con un account gratuito, {{max}} con un account gratuito e l'iscrizione alla newsletter confermata. Nessuna carta richiesta.",
    paid: "Piani a pagamento: {{plans}}. Ogni piano è disponibile anche con fatturazione annuale al prezzo di {{yearMonths}} mesi (Starter: {{subYearPrice}} all’anno). Gli abbonati possono ricaricare con un pacchetto da {{packCredits}} crediti per {{packPrice}}, pagato una sola volta. I crediti del pacchetto non scadono mai.",
    planItem: "{{name}}: {{price}} al mese per {{credits}} crediti",
    credit:
      "1 credito = {{creditValue}}. Ogni pagina modello indica il prezzo per messaggio.",
    api: "API: formati OpenAI Chat Completions, OpenAI Responses e Anthropic Messages su un unico URL di base ({{apiBaseUrl}}). La stessa chiave chiama {{mediaCount}} modelli media tramite endpoint in formato OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (video e musica girano come job asincroni). Embedding di testo per ricerca e RAG: /v1/embeddings. Serve un account a pagamento: qualsiasi piano, da {{subPrice}} al mese. Gli account gratuiti ricevono HTTP 402. Nessun limite fisso di richieste: ogni richiesta viene scalata dai tuoi crediti, con un'ampia protezione anti-abuso.",
    uncensored:
      "Livello senza censura: due tipi di modelli. I modelli abliterati sono modelli mainstream a cui sono stati tolti i rifiuti dai pesi, quindi rispondono invece di eludere. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e il risultato è un modello con opinioni politiche controcorrente. Il livello senza censura richiede una conferma una tantum di maggiore età (18+).",
    consent:
      "Conferma 18+ e filtri: al primo modello senza censura, {{appName}} chiede una sola volta se la persona ha almeno 18 anni e accetta che questi modelli possano scrivere contenuti offensivi o falsi. La risposta resta salvata nell’account (o nella sessione ospite fino alla registrazione) e vale per chat, generazione di immagini e API. I modelli mainstream e aperti non la richiedono. {{appName}} non aggiunge livelli di rifiuto né filtri sui contenuti ai modelli senza censura.",
    uncensoredLineup:
      "Modelli senza censura disponibili ora ({{count}}, dal più economico): {{models}}.",
    lineupItem: "{{name}} ({{credits}} crediti per messaggio)",
    selfHost:
      "Self-hosting: clona il repository, installa con Bun e avvialo. La configurazione avviene nel browser. Guida: {{url}}",
    openSource:
      "Open source: il codice dell'app è con licenza MIT, il core del framework next-vibe è GPL-3.0. Codice sorgente: {{repoUrl}}",
    referral:
      "Programma referral: {{direct}}% di commissione ricorrente sui pagamenti dei referral, più un pool del {{upline}}% condiviso su {{levels}} livelli superiori. Pagamento in crediti o in BTC/USDC, pagamento minimo {{minPayout}}.",
    languages:
      "Lingue del sito: inglese ({{en}}), tedesco ({{de}}), polacco ({{pl}}), francese ({{fr}}), italiano ({{it}}), spagnolo ({{es}}), slovacco ({{sk}}), hindi ({{hi}}), portoghese ({{pt}}) e indonesiano ({{id}}).",
    founded:
      "Fondazione: {{foundedYear}}. Basato sul framework open source next-vibe.",
  },
  languages: {
    heading: "Lingue e pagine locali",
    uncensoredHub: "IA senza censura",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Inglese",
      de: "Tedesco",
      pl: "Polacco",
      fr: "Francese",
      it: "Italiano",
      es: "Spagnolo",
      sk: "Slovacco",
      hi: "Hindi",
      pt: "Portoghese",
      id: "Indonesiano",
    },
  },
  pages: {
    heading: "Pagine principali",
    home: "Home",
    homeDesc:
      "chat IA senza censura: modelli tradizionali, aperti e senza censura con un unico saldo crediti",
    models: "Modelli",
    modelsDesc:
      "ogni modello con prezzo per messaggio, finestra di contesto, livello di contenuto e confronti testa a testa",
    modelsCompare: "Confronti tra modelli",
    modelsCompareDesc:
      "prezzo, contesto e livello di contenuto a confronto tra due modelli di chat",
    modelsChangelog: "Changelog modelli",
    modelsChangelogDesc:
      "registro datato di nuovi modelli, ritiri, cambi di prezzo e di livello",
    pricing: "Prezzi",
    pricingDesc:
      "crediti gratuiti, i {{planCount}} piani e il pacchetto di ricarica",
    api: "Documentazione API",
    apiDesc:
      "URL di base, autenticazione, endpoint chat e media, esempi di codice",
    blog: "Blog",
    blogDesc: "guide, confronti tra modelli e note di sviluppo",
    partners: "Partner",
    partnersDesc: "programma per creator, newsletter e directory",
    earn: "Programma referral",
    earnDesc: "come funzionano commissioni e pagamenti",
    selfHost: "Self-hosting",
    selfHostDesc: "esegui la tua istanza sul tuo hardware",
    framework: "Framework next-vibe",
    frameworkDesc: "lo stack open source dietro {{appName}}",
    refusalIndex: "Indice dei rifiuti",
    refusalIndexDesc:
      "le stesse domande a ogni modello, ogni settimana: chi risponde, chi tergiversa, chi rifiuta",
    skills: "Skill",
    skillsDesc:
      "specialisti e personaggi pronti all'uso, ognuno con il proprio prompt, modello e strumenti",
    help: "Aiuto",
    helpDesc: "FAQ e contatti",
  },
  answers: {
    heading: "Risposte rapide",
    intro:
      "Risposte brevi alle domande che le persone fanno sull'AI senza censura. Ognuna rimanda alla risposta completa con tabelle e fonti.",
    more: "Risposta completa",
  },
  compare: {
    heading: "Confronti",
  },
  blog: {
    heading: "Articoli del blog",
  },
  optional: {
    heading: "Facoltativo",
    full: "Versione completa",
    fullDesc: "questo file più l'elenco completo dei modelli",
    sitemap: "Mappa del sito",
    sitemapDesc: "ogni pagina pubblica in ogni lingua",
    about: "Chi siamo",
    privacy: "Informativa sulla privacy",
    terms: "Termini di servizio",
    imprint: "Note legali",
  },
  full: {
    chatHeading: "Modelli di chat",
    chatIntro:
      "Modelli di chat attuali. Il prezzo per messaggio si riferisce a un normale turno di chat ({{inputTokens}} token di input, {{outputTokens}} token di output) sul fornitore più economico.",
    chatLine:
      "{{lab}}, {{tier}}, contesto di {{context}} token, circa {{credits}} crediti per messaggio",
    legacyHeading: "Modelli di chat precedenti, ancora disponibili",
    legacySuccessor: "sostituito da {{successor}}",
    mediaHeading: "Modelli media",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "generazione di immagini",
      video: "generazione di video",
      audio: "generazione di musica",
      tts: "sintesi vocale",
      stt: "trascrizione vocale",
    },
  },
};
