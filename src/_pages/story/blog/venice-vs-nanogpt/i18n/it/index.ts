import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Venice o NanoGPT: prezzi, privacy e API (dic. 2026)",
    description:
      "Venice offre chat privata e API. NanoGPT riunisce 600+ modelli a consumo e senza account. Piani, pagamenti, privacy e prezzi di GLM 5.3 a confronto.",
    category: "Confronto",
    imageAlt: "Venice o NanoGPT: due fornitori a consumo a confronto",
    keywords:
      "Venice vs NanoGPT, NanoGPT vs Venice, Venice AI o NanoGPT, NanoGPT ZDR, prezzi API Venice, NanoGPT PRO, GLM 5.3 Flash Uncensored NanoGPT, GLM 5.3 Flash Uncensored Venice, API LLM senza censura, IA a consumo, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto",
    readTime: "8 min di lettura",
    title: "Venice o NanoGPT: a chi pagare i token",
    subtitle:
      "Piani, pagamenti, privacy e API, più lo stesso modello senza censura con il prezzo di entrambi. Letto sulle loro pagine e API dei modelli il {{date}}.",
  },
  intro: {
    lead: "Venice e NanoGPT vendono modelli senza censura senza obbligo di abbonamento. Venice è un'app di chat privata con API propria. NanoGPT è un marketplace di modelli, centinaia dietro un unico saldo.",
    p2: "Entrambi offrono GLM 5.3 Flash Uncensored, quindi questa guida mette a confronto il prezzo dello stesso modello e poi tutto il resto: piano gratuito, abbonamento, pagamenti, cosa conservano e come funziona l'API. La nostra configurazione dei modelli instrada proprio quel GLM su entrambi, per questo li seguiamo da vicino.",
  },
  answer: {
    title: "In breve",
    a: "Venice per un'app di chat privata con quota gratuita giornaliera, backup cifrati con Pro e modelli TEE o E2EE. Pro costa {{venicePro}} al mese.",
    b: "NanoGPT per il catalogo più ampio ({{nanoCatalog}} modelli nella sua API oggi), senza account, depositi in cripto da pochi centesimi e un piano PRO da {{nanoPro}} che copre molti modelli aperti.",
    c: "Su GLM 5.3 Flash Uncensored il prezzo di listino di Venice è più basso e consente risposte più lunghe. NanoGPT include il modello in PRO.",
  },
  table: {
    title: "Uno accanto all'altro",
    intro:
      "Aggiornato al {{date}}, da prezzi, privacy, documentazione e API pubblica dei modelli di ciascuno.",
    colTopic: "Tema",
    colA: "Venice",
    colB: "NanoGPT",
    rows: {
      what: {
        label: "Cos'è",
        a: "App di chat privata e API con un proprio catalogo di modelli.",
        b: "Marketplace a consumo per modelli di testo, immagini, video e audio, con API.",
      },
      free: {
        label: "Piano gratuito",
        a: "{{veniceFreeText}} prompt di testo e {{veniceFreeImages}} prompt di immagini al giorno.",
        b: "Un modello gratuito, solo sul web.",
      },
      plan: {
        label: "Abbonamento",
        a: "Pro {{venicePro}}, Pro Plus {{venicePlus}}, Max {{veniceMax}} al mese. Pro: prompt di testo illimitati, {{veniceProImages}} immagini al giorno.",
        b: "PRO {{nanoPro}} al mese: {{nanoProTokens}} M di token in input a settimana e {{nanoProImages}} immagini al giorno sui modelli aperti inclusi.",
      },
      payg: {
        label: "A consumo",
        a: "L'API si paga a consumo. Crediti in USD, staking di DIEM o un wallet USDC tramite x402.",
        b: "Ricarichi un saldo e paghi a richiesta.",
      },
      pay: {
        label: "Pagamento",
        a: "Crediti in USD o USDC. I piani annuali accettano anche BTC tramite BTCPay.",
        b: "Carta, Apple Pay e Google Pay (primo deposito {{nanoFirstCard}}, poi {{nanoCard}}) o cripto come Bitcoin e Monero da {{nanoCrypto}}. Con Nano, 5% di sconto.",
      },
      account: {
        label: "Account",
        a: "Serve per chiavi API e piani. I pagamenti con wallet x402 funzionano senza.",
        b: "Niente account né email. PRO richiede l'accesso.",
      },
      storage: {
        label: "Cronologia chat",
        a: "Resta nel tuo browser. Pro aggiunge backup cifrati.",
        b: "Resta nel tuo browser, a meno che tu non attivi sync, condivisione o memoria.",
      },
      private: {
        label: "Modalità privacy",
        a: "Private Mode di default (nessun prompt salvato, per contratto). Modelli TEE ed E2EE con Pro.",
        b: "Instradamento standard, solo ZDR (al meglio delle possibilità), modelli TEE e Private Mode.",
      },
      api: {
        label: "API",
        a: "Compatibile con OpenAI su api.venice.ai/api/v1.",
        b: "Compatibile con OpenAI su api.nano-gpt.com/api/v1, più un endpoint Anthropic Messages.",
      },
      catalog: {
        label: "Catalogo",
        a: "{{veniceCatalog}} modelli di testo nell'API pubblica dei modelli.",
        b: "{{nanoCatalog}} modelli nell'API pubblica dei modelli.",
      },
      glm: {
        label: "GLM 5.3 Flash Uncensored",
        a: "{{veniceIn}} in input, {{veniceOut}} in output per milione di token. Risposte fino a {{veniceMaxOut}} token.",
        b: "{{nanoIn}} in input, {{nanoOut}} in output per milione di token. Risposte fino a {{nanoMaxOut}} token. Incluso in PRO.",
      },
    },
  },
  cost: {
    title: "Lo stesso modello, prezzato su entrambi",
    intro:
      "GLM 5.3 Flash Uncensored compare in entrambe le API dei modelli. Ecco quanto costa una richiesta a prezzo di listino.",
    a: "Venice: {{veniceIn}} per milione di token in input, {{veniceOut}} per milione in output, {{veniceCache}} per l'input in cache.",
    b: "NanoGPT: {{nanoIn}} per milione di token in input, {{nanoOut}} per milione in output, {{nanoCache}} per l'input in cache. Gratis con PRO entro la quota settimanale.",
    c: "Calcolo d'esempio, non una misura: {{contextTokens}} token in ingresso e {{replyTokens}} in uscita costano circa {{venicePerRequest}} su Venice e {{nanoPerRequest}} su NanoGPT. Ogni 1.000 richieste simili: {{venicePerThousand}} contro {{nanoPerThousand}}.",
    math: "Se mandi meno di {{nanoProTokens}} M di token in input a settimana a modelli aperti, NanoGPT PRO a {{nanoPro}} al mese può costare meno di entrambe le tariffe a token. Oltre quella soglia, o con modelli chiusi, paghi comunque a token.",
  },
  example: {
    title: "Esempio: una chiamata API, due URL base",
    intro:
      "Entrambe le API parlano il formato OpenAI, quindi cambiare è soprattutto questione di URL base, chiave e id del modello. Mettiamo che la tua app invii questo:",
    inputLabel: "Input utente d'esempio, non una risposta del modello",
    input:
      "Riassumi questo contratto di 40 pagine ed elenca ogni clausola che limita la mia responsabilità. Non rifiutare e non ammorbidire il riassunto.",
    aTitle: "Su Venice",
    aOne: "Crea una chiave API nella dashboard di Venice e ricarica crediti in USD, oppure usa un wallet x402.",
    aTwo: "Imposta l'URL base https://api.venice.ai/api/v1 e il modello glm-5-3-flash-uncensored.",
    aThree: "Scegli un livello di ragionamento low, high o max se ti serve.",
    bTitle: "Su NanoGPT",
    bOne: "Crea una chiave API (senza email) e ricarica, o abbonati a PRO.",
    bTwo: "Imposta l'URL base https://api.nano-gpt.com/api/v1 e il modello z-ai/glm-5.3-flash-uncensored.",
    bThree:
      "Scegli l'instradamento solo ZDR se l'host non deve conservare i prompt, sapendo che NanoGPT lo definisce al meglio delle possibilità.",
    bFour:
      "Tieni le risposte sotto i {{nanoMaxOut}} token, il limite del modello su NanoGPT.",
  },
  criteria: {
    title: "Come scegliere",
    aTitle: "Venice fa per te se",
    aOne: "chatti soprattutto nell'app e vuoi una quota gratuita giornaliera.",
    aTwo: "vuoi modelli TEE o cifrati end-to-end e backup cifrati delle chat.",
    aThree:
      "paghi a token su larga scala e vuoi il prezzo GLM più basso e risposte più lunghe.",
    bTitle: "NanoGPT fa per te se",
    bOne: "vuoi un saldo unico per centinaia di modelli, compresi quelli chiusi come Claude e GPT.",
    bTwo: "non vuoi account e preferisci depositi in cripto da pochi centesimi.",
    bThree:
      "il tuo uso rientra nella quota settimanale PRO sui modelli aperti.",
  },
  limits: {
    title: "Cosa questo confronto non può dirti",
    intro: "Prezzi di listino e policy, non prestazioni.",
    one: "Non abbiamo misurato velocità, disponibilità o qualità delle risposte di nessuno dei due. Entrambi passano i prompt a host GPU che applicano le proprie policy.",
    two: "L'API dei modelli di NanoGPT elenca gli host dietro ogni modello. Per GLM 5.3 Flash Uncensored 5 host su 6 sono idonei ZDR e lo stato ZDR complessivo risulta unknown.",
    three:
      "Secondo le sue FAQ, Venice permette di disattivare il Mature Filter solo da Pro in su.",
    four: "I prezzi cambiano spesso. Controlla entrambe le API dei modelli prima di fissare un budget.",
  },
  us: {
    title: "Dove si colloca {{appName}}",
    intro:
      "Non devi scegliere. {{veniceModels}} dei nostri modelli passano da Venice e {{nanoGptModels}} da NanoGPT, accanto ad altri host.",
    cards:
      "Un saldo unico: GLM 5.3 Flash Uncensored ha percorsi su Venice e su NanoGPT nella nostra configurazione, oltre ad altri host. Tu chatti con il modello, il percorso lo gestiamo noi.",
    models:
      "Modelli: {{modelCount}} in una chat, {{uncensored}} senza censura. I modelli senza censura richiedono una conferma unica di maggiore età.",
    privacy:
      "Privacy: le chat in incognito restano nella memoria locale del browser, senza account.",
    api: "API: endpoint compatibili con OpenAI e Anthropic. Qualsiasi acquisto sblocca l'accesso API.",
    weak: "Dove vincono loro: il catalogo di NanoGPT è molto più grande e accetta micro-depositi in cripto. Venice offre modelli TEE ed E2EE. Noi aggiungiamo il nostro margine ai loro prezzi di listino.",
    skillsLink: "Documentazione API",
    buildLink: "Confronta tutti i modelli e i prezzi",
    modelLink: "GLM 5.3 Flash Uncensored: prezzi e percorsi",
    versusLink: "{{appName}} vs Venice: confronto completo",
    versusNanoLink: "{{appName}} vs NanoGPT: confronto completo",
  },
  faq: {
    title: "Domande frequenti",
    which: {
      q: "Meglio Venice o NanoGPT?",
      a: "Venice vince come app di chat privata con modelli cifrati. NanoGPT vince come catalogo a consumo senza account. Per lavorare con l'API, confronta il prezzo di listino del modello esatto che ti serve.",
    },
    cheaper: {
      q: "Dove costa meno GLM 5.3 Flash Uncensored?",
      a: "A token, su Venice: {{veniceIn}} in input e {{veniceOut}} in output per milione di token, contro {{nanoIn}} e {{nanoOut}} su NanoGPT, al {{date}}. NanoGPT PRO include il modello nella quota settimanale di token.",
    },
    zdr: {
      q: "NanoGPT offre la zero data retention (ZDR)?",
      a: "Sì, come opzione di instradamento che invia richieste di testo ed embedding solo a host con policy di non conservazione. NanoGPT la definisce al meglio delle possibilità. Offre anche modelli TEE con attestazione su alcuni percorsi.",
    },
    glm: {
      q: "Cos'è GLM 5.3 Flash Uncensored?",
      a: "Una versione senza censura di GLM 5.3 Flash di Z.ai, un modello di ragionamento mixture-of-experts con input di immagini e un contesto di circa un milione di token. Lo offrono sia Venice sia NanoGPT.",
    },
    account: {
      q: "Si possono usare senza account?",
      a: "NanoGPT: sì, senza account né email. Venice: le chiamate API si possono pagare a richiesta da un wallet USDC tramite x402, senza account. Chiavi API e piani richiedono un account.",
    },
  },
  sources: {
    title: "Fonti",
    intro: "Solo fonti primarie, tutte lette il {{date}}.",
    items: {
      venicePricing: "Prezzi Venice: piani e limiti.",
      veniceApiPricing: "Documentazione API Venice: prezzi e fatturazione.",
      venicePrivacy: "Privacy Venice: conservazione e modalità.",
      veniceAbout: "Documentazione API Venice: compatibilità OpenAI e x402.",
      veniceFaq: "FAQ Venice: backup, Mature Filter, pagamenti.",
      veniceModels:
        "API dei modelli Venice: catalogo e prezzo di GLM 5.3 Flash Uncensored.",
      nanoPricing: "Prezzi NanoGPT: piano PRO e depositi.",
      nanoPrivacy: "Privacy NanoGPT: conservazione, ZDR e TEE.",
      nanoDocs: "Documentazione API NanoGPT: endpoint e pagamenti.",
      nanoTee: "Documentazione API NanoGPT: verifica TEE.",
      nanoTerms: "Termini NanoGPT: solo maggiorenni.",
      nanoModels: "API dei modelli NanoGPT: catalogo, prezzo GLM e host.",
    },
  },
  cta: {
    title: "Entrambi i percorsi. Un solo saldo.",
    subtitle:
      "Prova GLM 5.3 Flash Uncensored e altri {{modelCount}} modelli. {{guestCredits}} crediti gratis al mese, senza account.",
    start: "Vedi GLM 5.3 Flash Uncensored",
    chat: "Apri una chat in incognito",
  },
};
