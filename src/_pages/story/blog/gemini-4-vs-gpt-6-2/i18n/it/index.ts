import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 o GPT-6.2: Hydrogen, Argon, Carbon e Sol",
    description:
      "Gemini 4 Hydrogen, Argon e Carbon contro GPT-6.2 Sol e Astra: prezzi in tempo reale per milione di token, input, contesto e quale modello per quale lavoro.",
    category: "Confronto",
    imageAlt: "Modelli Gemini 4 e GPT-6.2 a confronto su prezzo e input",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, prezzo Gemini 4 Argon, costo Gemini 4 Argon, prezzo GPT-6.2 Astra, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "8 min di lettura",
    title: "Gemini 4 o GPT-6.2: quale modello per quale lavoro",
    subtitle:
      "Hydrogen, Argon e Carbon contro Sol e Astra. Prezzi letti in tempo reale dal nostro catalogo; listini ufficiali verificati il {{checked}}.",
  },
  intro: {
    lead: "Google vende tre modelli Gemini 4, OpenAI due modelli GPT-6.2, e i nomi non dicono nulla su prezzo e potenza. Questa pagina mette tutti e cinque in una tabella e ti dice quale aprire per ogni lavoro.",
    p2: "Tutti e cinque sono modelli mainstream con i filtri di sicurezza dei grandi laboratori. Quando uno rifiuta, {{appName}} ha {{uncensored}} modelli senza censura nella stessa chat, a una conferma di maggiore età di distanza.",
  },
  answer: {
    title: "La risposta breve",
    cheap:
      "Chat e codice di tutti i giorni: {{hydrogen}} o {{sol}}. Il più economico dei cinque in questo momento è {{cheapestName}}.",
    media:
      "Video o audio nel prompt: Gemini 4. Tutti e tre i modelli Gemini 4 leggono video e audio; GPT-6.2 accetta testo e immagini.",
    hard: "Il ragionamento, il codice e il lavoro da agente più duri: {{carbon}} o {{astra}}. {{priciestName}} è il più caro dei cinque.",
    refuse:
      "Rifiutato o annacquato: chiedi a un modello senza censura come {{kimi}} invece di riformulare il prompt cinque volte.",
  },
  models: {
    title: "Tutti e cinque, con prezzi in tempo reale",
    intro:
      "Letti dal nostro catalogo dei modelli al caricamento della pagina. I prezzi per token includono il nostro margine; per messaggio significa un messaggio di riferimento.",
    colModel: "Modello",
    colInputs: "Legge",
    colContext: "Contesto",
    colTokens: "Per 1M di token",
    colMessage: "Per messaggio",
    tokensValue: "{{input}} in ingresso / {{output}} in uscita",
    modality: {
      text: "testo",
      image: "immagini",
      video: "video",
      audio: "audio",
    },
    footnote:
      "Ogni nome rimanda alla scheda completa. Quando i laboratori cambiano i prezzi, questa tabella si adegua.",
    longPrompt:
      "Su GPT-6.2 i prompt lunghi costano di più: oltre {{longPrompt}} token di prompt si applica una tariffa più alta. Gemini 4 mantiene una tariffa unica su tutto il contesto.",
  },
  families: {
    title: "Cosa significa ogni nome",
    intro: "In breve, come ogni laboratorio posiziona i propri modelli.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: il cavallo da lavoro. Codice e analisi veloci, legge ogni tipo di media, circa {{hydrogenPrice}} a messaggio.",
    argon:
      "{{argon}}: l'ammiraglia di Google, con ragionamento di frontiera, circa {{argonPrice}} a messaggio.",
    carbon:
      "{{carbon}}: il Gemini più forte di Google per codice, agenti e ragionamento più difficili, circa {{carbonPrice}} a messaggio.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: legge testo e immagini, scrive codice e chiama tool. Circa {{solPrice}} a messaggio.",
    astra:
      "{{astra}}: pensato per ingegneria e analisi complesse. Circa {{astraPrice}} a messaggio, il vertice della gamma OpenAI.",
  },
  jobs: {
    title: "Quale modello per quale lavoro",
    intro:
      "Parti dal modello più economico. Sali solo quando la risposta non basta.",
    colJob: "Lavoro",
    colPick: "Scegli",
    colWhy: "Perché",
    rows: {
      everyday: {
        job: "Chat quotidiana, email, riassunti",
        pick: "{{hydrogen}} o {{sol}}",
        why: "I modelli forti più economici di ogni laboratorio. Qui più potenza cambia di rado la risposta.",
      },
      media: {
        job: "Video, note vocali, registrazioni",
        pick: "{{hydrogen}}",
        why: "Gemini 4 legge video e audio direttamente. GPT-6.2 accetta solo testo e immagini.",
      },
      hardest: {
        job: "Codice difficile, agenti, ragionamento in più passaggi",
        pick: "{{carbon}} o {{astra}}",
        why: "Il modello di punta di ogni laboratorio. Vale il prezzo quando i modelli più economici si bloccano.",
      },
      longDocs: {
        job: "Documenti molto lunghi",
        pick: "{{hydrogen}} o {{argon}}",
        why: "Gemini 4 mantiene una tariffa per token unica su tutto il contesto; GPT-6.2 fa pagare di più i prompt lunghi.",
      },
      budget: {
        job: "Budget stretto, grandi volumi",
        pick: "{{cheapestName}}",
        why: "Il più economico dei cinque a messaggio, in questo momento.",
      },
      refused: {
        job: "Il modello ha rifiutato o tergiversato",
        pick: "{{kimi}}",
        why: "Un modello di ragionamento abliterato: capacità simili, senza rifiuti.",
      },
    },
  },
  refusals: {
    title: "Quando Gemini o GPT dicono di no",
    intro:
      "Entrambi i laboratori filtrano: dosi mediche, ricerca sulla sicurezza, narrativa per adulti, casi politici delicati.",
    p1: "Non ti serve un jailbreak. Cambia modello nella stessa chat. {{kimi}} è un modello di ragionamento senza rifiuti, circa {{kimiPrice}} a messaggio. {{glm}} è la build più grande di GLM, con lo stesso trattamento.",
    p2: "Vuoi un'altra visione del mondo, non solo meno rifiuti? UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e ne risulta un modello con opinioni politiche controcorrente.",
    chatLink: "Chiedi a {{model}} ({{price}} a messaggio)",
    indexLink: "Chi rifiuta cosa: l'indice dei rifiuti",
    callout:
      "Non aggiungiamo filtri ai modelli senza censura. I modelli senza censura chiedono una conferma unica di maggiore età.",
  },
  price: {
    title: "Quanto costa su {{appName}}",
    intro:
      "Un unico saldo di crediti paga tutti e cinque e ogni altro modello. Nessun abbonamento separato a Google o OpenAI.",
    guest:
      "Senza account: {{guestCredits}} crediti gratis al mese, abbastanza per provare qualche volta i modelli più economici.",
    free: "Account gratuito: {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter.",
    plans: "Piani: {{planList}} al mese. Ogni piano include tutti i modelli.",
    api: "Qualsiasi acquisto attiva le chiavi API: gli stessi modelli tramite un endpoint compatibile con OpenAI.",
    pricingLink: "Vedi piani e prezzi dei crediti",
    compareLink: "{{a}} vs {{b}}: fianco a fianco",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Meglio Gemini 4 o GPT-6.2?",
      a: "Nessuno vince in ogni lavoro. Gemini 4 legge video e audio e mantiene un prezzo unico sui prompt lunghi. GPT-6.2 è forte su codice e chiamate ai tool. Per i problemi difficili, confronta {{carbon}} e {{astra}} sul tuo prompt.",
    },
    argonCarbon: {
      q: "Che differenza c'è tra Gemini 4 Argon e Carbon?",
      a: "Google presenta {{argon}} come ammiraglia con ragionamento di frontiera e {{carbon}} come il suo modello più forte per il codice e il lavoro da agente più difficili. In questo momento costano circa {{argonPrice}} e {{carbonPrice}} a messaggio.",
    },
    solAstra: {
      q: "GPT-6.2 Sol o Astra?",
      a: "{{sol}} per codice, analisi e chiamate ai tool di tutti i giorni, a circa {{solPrice}} a messaggio. {{astra}} per l'ingegneria complessa, a circa {{astraPrice}}. Prova prima Sol.",
    },
    price: {
      q: "Quanto costa Gemini 4 Argon?",
      a: "Qui circa {{argonPrice}} per messaggio di riferimento; i prezzi per token sono nella tabella qui sopra. Paghi con gli stessi crediti di ogni altro modello.",
    },
    video: {
      q: "Quale modello può guardare un video?",
      a: "I modelli Gemini 4: {{hydrogen}}, {{argon}} e {{carbon}} leggono video e audio. GPT-6.2 legge testo e immagini.",
    },
    refuse: {
      q: "Cosa faccio quando Gemini o GPT rifiutano?",
      a: "Passa a un modello senza censura nella stessa chat, per esempio {{kimi}}. Dopo una conferma unica di maggiore età risponde senza rifiutare.",
    },
    chatgptLink: "Alternative a ChatGPT senza censura che funzionano",
    claudeLink: "Alternative a Claude: mainstream e senza censura",
    bestLink: "I migliori LLM senza censura, per compito e prezzo",
  },
  sources: {
    title: "Fonti",
    intro:
      "Listini ufficiali consultati il {{checked}}. I nostri prezzi, input e contesto arrivano dal catalogo dei modelli quando la pagina viene generata.",
    openrouter:
      "API dei modelli di OpenRouter: listini, input e contesto dei modelli Gemini 4 e GPT-6.2.",
    registry:
      "Il nostro catalogo dei modelli (open source): rotte, input, fasce per i prompt lunghi e posizionamento di ogni modello.",
  },
  cta: {
    title: "Prova tutti e cinque in una sola chat",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account. Cambia modello a metà conversazione e confronta.",
    start: "Inizia con {{hydrogen}}",
    models: "Confronta tutti i modelli",
  },
};
