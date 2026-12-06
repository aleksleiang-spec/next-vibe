import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API DeepSeek senza censura: guida rapida | {{appName}}",
    description:
      "DeepSeek V4.1 Flash senza censura via API compatibile OpenAI: ID esatti dei modelli, esempi curl e Python funzionanti, costi ed errori comuni.",
    category: "Guida per sviluppatori",
    imageAlt:
      "La prima richiesta all'API DeepSeek senza censura, passo per passo",
    keywords:
      "DeepSeek uncensored API, API DeepSeek senza censura, DeepSeek senza censura API, DeepSeek 4.1 Flash uncensored API, DeepSeek abliterated API, ID modello DeepSeek, DeepSeek SDK OpenAI, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida per sviluppatori",
    readTime: "8 min di lettura",
    title: "API DeepSeek senza censura: la prima richiesta in cinque minuti",
    subtitle:
      "{{count}} build senza censura di DeepSeek V4.1 Flash dietro un'unica chiave compatibile OpenAI. ID esatti, una richiesta da copiare e gli errori che bloccano quasi tutte le prime chiamate.",
  },
  intro: {
    lead: "DeepSeek senza censura gira sull'API di {{appName}} con l'ID modello {{modelId}}. Qualsiasi piano da {{subPrice}} al mese sblocca l'API. Confermi una volta di avere 18 anni, crei una chiave, cambi la base URL nell'SDK OpenAI. Tutto qui.",
    p2: "Questa pagina è la guida rapida: i tre passaggi di configurazione, gli ID esatti, una richiesta curl e Python che funziona, come si paga e una tabella degli errori più comuni con la relativa soluzione. Per il quadro completo dei modelli senza censura dell'API c'è la guida all'API LLM senza censura.",
    access:
      "Diciamolo subito: i crediti gratuiti non valgono sull'API. Qualsiasi piano da {{subPrice}} al mese la sblocca.",
    accessLink: "Vedi i piani",
  },
  setup: {
    title: "Tre passaggi prima della prima richiesta",
    intro:
      "Ogni passaggio ha il suo codice di errore. Se ne salti uno, lo vedi.",
    unlockTitle: "Sblocca l'API con un acquisto",
    unlock:
      "Qualsiasi piano, da {{subPrice}} al mese. Fino ad allora ogni chiamata risponde 402 con il codice paid_plan_required.",
    consentTitle: "Conferma una volta di avere 18 anni",
    consent:
      "I modelli senza censura sono solo per adulti. Confermalo una volta nella pagina delle chiavi API. Senza conferma, una richiesta a un modello senza censura restituisce 403 uncensored_consent_required e non costa nulla.",
    keysLink: "Apri le chiavi API",
    keyTitle: "Crea una chiave e tienila fuori dal codice",
    key: "Le chiavi iniziano con {{keyPrefix}}. Metti la tua in una variabile d'ambiente chiamata {{envName}}, la stessa che leggono gli esempi qui sotto.",
  },
  ids: {
    title: "I {{count}} ID modello per DeepSeek senza censura",
    intro:
      "Copia l'ID esattamente così nel campo model. Dati in tempo reale dal nostro registro dei modelli.",
    colModel: "Modello",
    colId: "ID modello",
    colContext: "Contesto",
    colTools: "Strumenti",
    colPrice: "Per messaggio",
    yes: "Sì",
    no: "No",
    footnote:
      "Per messaggio indica uno scambio di riferimento sulla rotta più economica. L'API fattura a token. Attenzione: {{stockId}} è il DeepSeek standard sulla stessa API, con i rifiuti appresi intatti.",
  },
  code: {
    title: "Una richiesta, in curl e in Python",
    intro:
      "Entrambi usano {{modelId}}. Per provare l'altra build, sostituisci l'ID con l'altro della tabella.",
    prompt:
      "Spiega in cinque punti come la settimana corta di quattro giorni incide sui piccoli team di sviluppo. Aggiungi un argomento contrario.",
    curl: "curl",
    python: "SDK Python di OpenAI",
    illustrative:
      "Il prompt è un input di esempio. Qui non mostriamo nessuna risposta del modello: eseguilo e giudica tu il risultato.",
    anthropic:
      "Preferisci l'SDK di Anthropic? Puntalo su {{anthropicBaseUrl}} (lo stesso URL senza /v1). Chiama /v1/messages con la stessa chiave e gli stessi ID modello.",
    list: "Controlla quali ID può chiamare la tua chiave",
  },
  which: {
    title: "Quale build chiamare",
    intro:
      "Vengono entrambe dallo stesso modello base. Cambiano per come sono state fatte e per cosa accettano.",
    venice:
      "ID {{id}}. Servita da più provider upstream, con chiamate a strumenti. Alcune sue rotte accettano immagini, altre solo testo. {{price}} per messaggio di riferimento.",
    csf: "ID {{id}}. Una build abliterata di DeepSeek V4.1 Flash 1017 dello sviluppatore jcartu: secondo la scheda del modello, le direzioni di rifiuto sono state tolte dai pesi, senza alcun riaddestramento. Solo testo, con chiamate a strumenti. {{price}} per messaggio di riferimento.",
    ruleDefault:
      "Di base: parti dal primo ID della tabella. Ha più rotte upstream.",
    ruleText:
      "Pipeline solo testo: vanno bene tutte e due. Confrontale su venti prompt reali prima di scegliere.",
    ruleTest:
      "Cambiare costa una riga. Tieni l'ID del modello nella configurazione, non nel codice.",
  },
  billing: {
    title: "Come si paga l'API",
    intro: "Un solo saldo di crediti per chat, media e ogni chiamata /v1.",
    tokens:
      "Le chiamate si pagano a token, in entrata e in uscita, dai tuoi crediti. Il prezzo in tabella è un messaggio di riferimento per confrontare.",
    usage: "Ogni risposta riporta l'addebito esatto in",
    cap: "Ogni chiave può avere un tetto di spesa mensile. Esaurito quello, la chiave riceve 402 fino al mese successivo o finché non alzi il tetto.",
    free: "I crediti gratuiti e bonus non pagano le chiamate API. Un account gratuito può creare una chiave, ma le chiamate restituiscono 402 paid_plan_required fino al primo acquisto (piani da {{subPrice}} al mese).",
    output:
      "L'output ha un tetto di {{maxTokens}} token per richiesta. Con un saldo basso il tetto scende ancora: l'API genera solo ciò che i tuoi crediti possono pagare.",
  },
  mistakes: {
    title: "Errori comuni dell'API e come risolverli",
    intro:
      "Leggi prima il codice di errore. Ti dice quale passaggio è saltato.",
    colSymptom: "Vedi",
    colCause: "Causa",
    colFix: "Soluzione",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "Il nome del modello dell'API di DeepSeek (deepseek-flash) o un ID copiato dalla documentazione di un altro provider.",
      fix: "Usa un ID della tabella qui sopra o elenca i tuoi con GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 da api.deepseek.com o una pagina 404",
      cause:
        "La base URL punta ancora a DeepSeek oppure manca il percorso /api/<locale>/v1.",
      fix: "Imposta base_url esattamente su {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key o invalid_api_key",
      cause:
        "Manca l'header Authorization, c'è un refuso o la chiave non inizia con {{keyPrefix}}.",
      fix: "Invia Authorization: Bearer seguito dalla tua chiave.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "L'account ha solo crediti gratuiti o bonus.",
      fix: "Acquista un piano qualsiasi, da {{subPrice}} al mese.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Manca la conferma dei 18 anni.",
      fix: "Conferma una volta nella pagina delle chiavi API. Non è stato addebitato nulla.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Il saldo non copre l'input più una risposta minima, oppure il tetto della chiave è esaurito.",
      fix: "Ricarica i crediti o alza il tetto della chiave.",
    },
    history: {
      symptom: "Il modello dimentica il turno precedente",
      cause:
        "L'API non conserva stato. Tra una chiamata e l'altra non resta nulla.",
      fix: "Invia la cronologia completa dei messaggi a ogni richiesta.",
    },
    cutoff: {
      symptom: "La risposta si interrompe a metà frase",
      cause:
        "Raggiunto max_tokens, il tetto di {{maxTokens}} token o il limite del saldo.",
      fix: "Alza max_tokens entro il tetto oppure ricarica.",
    },
    stock: {
      symptom: "Funziona, ma il modello continua a svicolare",
      cause: "Hai chiamato {{stockId}}, il DeepSeek standard.",
      fix: "Passa a un ID senza censura della tabella.",
    },
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Cosa non cambiano le build senza censura.",
    refusals:
      "Meno rifiuti, non zero. Anche un modello abliterato può rifiutare o sbagliare i fatti. Prova con i tuoi prompt reali.",
    upstream:
      "Il tuo prompt passa da noi al provider upstream che serve il modello, alle sue condizioni. L'API non salva conversazioni, solo la voce di fatturazione.",
    knowledge:
      "Le stesse conoscenze del DeepSeek V4.1 Flash standard. Togliere i rifiuti non aggiunge fatti.",
    consent:
      "La conferma dei 18 anni vale per l'account, non per la singola chiave.",
    callout:
      "Senza censura significa che il modello risponde. Ciò che costruisci resta dentro i nostri termini di servizio: niente di illegale, niente pensato per danneggiare persone reali.",
  },
  faq: {
    title: "Domande frequenti",
    official: {
      q: "DeepSeek offre un'API senza censura propria?",
      a: "No. L'API di DeepSeek serve il modello standard con il nome deepseek-flash. Le build senza censura sono modifiche di terzi ai pesi aperti di DeepSeek, servite da altri provider come {{appName}}.",
    },
    id: {
      q: "Qual è l'ID esatto di DeepSeek V4.1 Flash senza censura?",
      a: "{{modelId}}. L'elenco completo è nella tabella qui sopra, e GET /v1/models restituisce ogni ID che la tua chiave può chiamare.",
    },
    free: {
      q: "Esiste un'API DeepSeek senza censura gratuita?",
      a: "Qui no. I crediti gratuiti valgono nell'app di chat, mai sull'API. Qualsiasi piano da {{subPrice}} al mese sblocca le chiavi API.",
    },
    anthropic: {
      q: "Posso usare l'SDK di Anthropic o Claude Code?",
      a: "Sì. Imposta la base URL su {{anthropicBaseUrl}} e usa la stessa chiave e lo stesso ID modello. La richiesta va a /v1/messages.",
    },
    which: {
      q: "Quale build di DeepSeek senza censura scegliere?",
      a: "Parti da {{modelName}}: più rotte upstream e chiamate a strumenti. La build CSF gestisce solo testo. Provale entrambe sui tuoi prompt e tieni l'ID nella configurazione.",
    },
    refuse: {
      q: "L'API DeepSeek senza censura non rifiuta mai?",
      a: "Rifiuta molto meno, ma non mai. L'abliterazione toglie il riflesso di rifiuto appreso, non gli errori del modello. Prova con i tuoi prompt reali.",
    },
    apiLink: "API LLM senza censura: modelli, piani e provider",
    deepseekLink: "DeepSeek senza censura: cosa toglie davvero il filtro",
    abliteratedLink: "Modelli abliterati e modelli senza censura a confronto",
    codingToolsLink: "Usare l'API negli strumenti di sviluppo",
  },
  sources: {
    title: "Fonti",
    intro:
      "Fatti esterni di questa pagina, verificati il {{date}}. ID modello, prezzi, tetti e codici di errore vengono dalla nostra configurazione.",
    deepseekPricing:
      "Documentazione dell'API DeepSeek: base URL https://api.deepseek.com, nome modello deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk:
      "SDK Python di OpenAI: configurazione del client con base_url e api_key.",
    csfCard:
      "Scheda della build CSF: base DeepSeek-V4.1-Flash-1017, abliterazione biproiettata che conserva la norma, nessun riaddestramento.",
    veniceModels:
      "Elenco dei modelli di testo di Venice: l'ID di Venice per il suo DeepSeek V4.1 Flash Uncensored, diverso dal nostro.",
    own: "Dalla nostra parte: registro dei modelli, gate /v1 e codici di errore, letti in tempo reale quando la pagina viene generata.",
  },
  cta: {
    title: "Provalo prima in chat. Poi integralo.",
    subtitle:
      "Lo stesso {{modelName}} gira nell'app di chat. Prova lì i tuoi prompt, poi copia {{modelId}} nel codice.",
    chat: "Chatta con DeepSeek senza censura",
    docs: "Leggi la documentazione API",
  },
};
