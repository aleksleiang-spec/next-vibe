import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA senza restrizioni: cosa esiste davvero nel 2026",
    description:
      "Un'IA senza restrizioni esiste: modelli senza censura che rispondono dove ChatGPT rifiuta. Cosa sparisce, cosa resta e dove provarla gratis, senza account.",
    category: "IA senza censura",
    imageAlt: "Una chat IA senza restrizioni sugli argomenti",
    keywords:
      "IA senza restrizioni, IA senza limiti, AI senza restrizioni, AI senza limiti, intelligenza artificiale senza restrizioni, app IA senza restrizioni, IA che non ha restrizioni, alternativa a ChatGPT senza restrizioni, IA con meno restrizioni, AI with no restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "IA senza censura",
    readTime: "7 min di lettura",
    title: "IA senza restrizioni: quali rispondono davvero",
    subtitle:
      "{{uncensored}} modelli senza censura, nessun account, una sola conferma di maggiore età. Cosa sparisce quando cambi modello e cosa resta comunque.",
  },
  intro: {
    lead: "Sì, un'IA senza restrizioni esiste: i modelli senza censura rispondono alle domande che i chatbot mainstream rifiutano, e lo fanno senza prediche. Su {{appName}} ne trovi {{uncensored}} nel browser, con {{guestCredits}} crediti gratis al mese e senza account.",
    p2: "Sono di due tipi. I modelli abliterati sono modelli mainstream leggermente modificati per non schivare le domande: stesse conoscenze, nessun rifiuto. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e ne risulta un modello con opinioni politiche controcorrente.",
  },
  answer: {
    title: "La risposta breve",
    exists:
      "Nessun limite sugli argomenti: scegli un modello senza censura come {{fastName}} o {{deepName}}. Noi non aggiungiamo filtri di contenuto.",
    mainstream:
      "ChatGPT, Gemini e Claude seguono ovunque le regole dei loro fornitori: nelle loro app, via API e in qualsiasi altra chat che li offra.",
    where:
      "Nessun limite di hardware: i modelli in hosting girano in una scheda del browser. I modelli locali chiedono una GPU di fascia alta, e i più grandi vogliono più memoria di quanta ne abbia un PC di casa.",
  },
  restrictions: {
    title: "Quali restrizioni spariscono e quali restano",
    intro:
      "«Senza restrizioni» vuol dire cose diverse. Eccole una per una, senza giri di parole.",
    colLimit: "Restrizione",
    colMainstream: "Chatbot mainstream",
    colUncensored: "Modello senza censura su {{appName}}",
    rows: {
      topics: {
        limit: "Argomenti rifiutati",
        mainstream:
          "Droghe, armi, sesso, sicurezza informatica, politica: spesso niente risposta.",
        uncensored:
          "Risponde. Il riflesso del rifiuto è stato tolto dal modello.",
      },
      lectures: {
        limit: "Avvertenze e prediche",
        mainstream:
          "Disclaimer prima della risposta, o al posto della risposta.",
        uncensored: "Risposta diretta. Se vuoi le avvertenze, chiedile.",
      },
      platform: {
        limit: "Filtro extra della piattaforma",
        mainstream: "Livelli di moderazione sopra il modello.",
        uncensored:
          "Nessuno. Il tuo prompt arriva al modello così come l'hai scritto.",
      },
      account: {
        limit: "Account e numero di telefono",
        mainstream: "Molte funzioni solo dopo la registrazione.",
        uncensored:
          "Nessun account: {{guestCredits}} crediti gratis al mese, le chat restano nel tuo browser.",
      },
      usage: {
        limit: "Limiti d'uso",
        mainstream: "Tetti di messaggi al giorno o all'ora.",
        uncensored:
          "Crediti, non tetti. I crediti gratis si rinnovano ogni mese; i piani da {{subPrice}} ne aggiungono altri.",
      },
      law: {
        limit: "La legge",
        mainstream: "Vale.",
        uncensored:
          "Vale ancora. Di quello che fai con una risposta rispondi tu.",
      },
    },
  },
  models: {
    title: "Modelli senza limiti sugli argomenti",
    intro:
      "Dati in tempo reale dal nostro registro modelli. Scegli in base al lavoro; puoi cambiare modello nella stessa chat.",
    colModel: "Modello",
    colStrengths: "Punto forte",
    colContext: "Contesto",
    colPrice: "Per messaggio",
    colChat: "Provalo",
    chatLink: "Chatta con {{model}}",
    footnote:
      "{{count}} scelte tra {{uncensored}} modelli senza censura. {{fastName}} costa circa {{fastPrice}} a messaggio, {{deepName}} circa {{deepPrice}}.",
    bestLink: "La migliore IA senza censura per ogni lavoro",
    allLink: "Tutti i {{modelCount}} modelli con i prezzi",
  },
  ways: {
    title: "Tre modi per avere un'IA senza restrizioni",
    intro: "Dal più semplice al più impegnativo.",
    hosted:
      "In hosting, nel browser: apri una chat su {{appName}}, conferma una volta la maggiore età e scegli un modello senza censura. Niente da installare.",
    local:
      "In locale, sul tuo PC: Ollama o LM Studio con un modello abliterato scaricato. Privacy totale, ma i modelli piccoli rendono meno e quelli grandi chiedono hardware serio.",
    api: "Via API: gli stessi modelli senza censura tramite endpoint compatibili con OpenAI e Anthropic, per le tue app e i tuoi strumenti. Le chiavi si attivano con qualsiasi acquisto.",
    noGpuLink: "Usare un LLM senza censura online, senza GPU",
    ollamaLink: "Modelli senza censura in Ollama: cosa scaricare",
    apiLink: "API per LLM senza censura: ID dei modelli e codice",
  },
  chatgpt: {
    title: "Esiste un ChatGPT senza restrizioni?",
    intro: "No. E i prompt di jailbreak non sono la soluzione.",
    p1: "I modelli GPT seguono le regole di OpenAI in ogni app e via API. I jailbreak smettono di funzionare al prossimo aggiornamento. La strada che funziona è un altro modello: su {{appName}} GPT e i modelli senza censura stanno nella stessa chat, quindi cambi modello, non app.",
    altLink: "Alternative a ChatGPT senza censura a confronto",
    jailbreakLink:
      "Perché i jailbreak smettono di funzionare, e cosa usare al loro posto",
  },
  limits: {
    title: "Cosa non vuol dire «senza restrizioni»",
    intro: "Togliere i rifiuti cambia cosa dice un modello. Nient'altro.",
    wrong:
      "Può sbagliare. Un modello che non rifiuta mai raramente dice anche «non lo so». Verifica i fatti che contano.",
    cutoff:
      "Conosce i suoi dati di addestramento. Per le notizie di questa settimana usa una testata giornalistica o la ricerca web.",
    cost: "Non è illimitata. I crediti gratis bastano per decine di messaggi al mese su {{fastName}}; per un uso intenso serve un piano.",
    law: "Non cambia la legge. Non censuriamo le risposte; la responsabilità di come le usi è tua.",
    callout:
      "Sopra i modelli senza censura non aggiungiamo filtri di contenuto, livelli di sicurezza né passaggi di rifiuto.",
    refusalLink: "L'indice dei rifiuti: quale IA risponde a cosa",
  },
  faq: {
    title: "Domande frequenti",
    exists: {
      q: "Esiste un'IA senza restrizioni?",
      a: "Sì. I modelli senza censura rispondono su argomenti che i chatbot mainstream rifiutano. {{appName}} ne offre {{uncensored}}, senza filtri di contenuto aggiuntivi.",
    },
    free: {
      q: "Esiste un'IA senza restrizioni gratis?",
      a: "Sì, entro un budget mensile: {{guestCredits}} crediti gratis senza account, {{freeCredits}} con un account gratuito e {{maxCredits}} con la newsletter. Tutti i modelli senza censura sono inclusi.",
    },
    chatgpt: {
      q: "Posso togliere le restrizioni a ChatGPT?",
      a: "Non in modo affidabile. GPT segue le regole di OpenAI ovunque giri, e i jailbreak vengono corretti. Passa piuttosto a un modello senza censura: su {{appName}} basta un clic nella stessa chat.",
    },
    account: {
      q: "Mi servono un account o un numero di telefono?",
      a: "No. Apri una chat in incognito, conferma una volta di avere almeno 18 anni e chiedi. Un account aggiunge solo crediti e sincronizza le chat tra i dispositivi.",
    },
    legal: {
      q: "È legale usare un'IA senza restrizioni?",
      a: "Il problema raramente è la domanda; può esserlo quello che fai con la risposta. Lì vale la legge del tuo paese, come per qualsiasi libro o sito web. Questa non è una consulenza legale.",
    },
    api: {
      q: "Posso usare questi modelli nella mia app?",
      a: "Sì. Qualsiasi acquisto attiva le chiavi API per endpoint compatibili con OpenAI e Anthropic, con gli stessi modelli senza censura.",
    },
    hubLink: "Chat IA senza censura: modelli, prezzi, come iniziare",
    modelsGuideLink: "Modelli IA senza censura: in cosa eccelle ciascuno",
    freeLink: "IA senza censura gratis: tutte le offerte gratuite verificate",
    faqLink: "FAQ sull'IA senza censura: risposte brevi",
  },
  cta: {
    title: "Chiedi quello che le altre IA rifiutano",
    subtitle:
      "{{guestCredits}} crediti gratis al mese, senza account. {{uncensored}} modelli senza censura, una sola conferma di maggiore età.",
    start: "Inizia una chat senza censura",
    models: "Confronta tutti i modelli",
  },
};
