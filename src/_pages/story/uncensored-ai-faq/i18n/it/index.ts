import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ IA senza censura: modelli, prezzi e API | {{appName}}",
    description:
      "IA senza censura spiegata chiaro: modelli migliori, abliterati vs fine-tune, crediti gratis senza account, prezzi reali, privacy, API e self-hosting.",
    category: "FAQ",
    imageAlt: "Domande sull'AI senza censura, con le risposte",
    keywords:
      "FAQ AI senza censura, migliore chat AI senza censura, miglior chatbot senza censura, ChatGPT senza restrizioni, ChatGPT senza censura, abliterato vs senza censura, cosa significa abliterato, AI senza censura gratis, API AI senza censura, AI senza censura self-hosted, IA senza censura, uncensored AI FAQ, UncensoredLM, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "La migliore chat AI senza censura, ChatGPT senza restrizioni, abliterato o senza censura, prezzi e API. Ogni domanda, una risposta in una frase.",
  linkLabel: "FAQ AI senza censura: risposte dirette",
  footerLabel: "FAQ AI senza censura",
  back: "AI senza censura",
  hero: {
    category: "FAQ",
    readTime: "5 min di lettura",
    updated: "Aggiornato il {{date}}",
    title: "AI senza censura: risposte dirette",
    subtitle:
      "Le domande che le persone fanno sulla chat AI senza censura, con la risposta già nella prima frase. Ogni numero di questa pagina viene letto in tempo reale dal nostro catalogo di modelli e dal listino prezzi.",
  },
  lead: "{{appName}} è una piattaforma di chat AI senza censura con {{modelCount}} modelli di chat da {{labCount}} laboratori, {{uncensored}} dei quali nella categoria senza censura. Gli ospiti ricevono {{guestCredits}} crediti gratis al mese senza account. I piani a pagamento partono da {{subPrice}} al mese.",
  disclosure:
    "Trasparenza: questo è il nostro sito. Quando un'altra piattaforma è più adatta a un compito, lo diciamo. I dati sulle piattaforme vengono dal nostro confronto con fonti.",
  toc: "In questa pagina",
  readMore: "Per saperne di più",
  best: {
    q: "Qual è la migliore chat AI senza censura?",
    a: "Dipende dal compito. Per tanti modelli senza censura e mainstream in un'unica chat nel browser, con crediti gratis e senza registrazione: {{appName}}. Per un'app incentrata sulla privacy con modelli senza censura propri: Venice.ai. Per pagare a consumo su un catalogo enorme: NanoGPT. Per il roleplay con personaggi: Janitor AI o SillyTavern. Per la privacy totale sul tuo hardware: Ollama o LM Studio.",
    tableIntro:
      "Le piattaforme più confrontate, con prezzi e filtri presi dalle loro pagine. Il confronto completo ne copre {{platformCount}}.",
    link: "Confronto completo: {{platformCount}} piattaforme AI senza censura, con fonti",
  },
  different: {
    q: "Cosa rende diverso {{appName}}?",
    a: "Modelli mainstream, abliterati e davvero senza censura in un solo account, e il livello di filtro lo scegli tu a ogni chat. {{modelCount}} modelli di chat da {{labCount}} laboratori, gli stessi modelli tramite un'API compatibile con OpenAI e Anthropic, e tutta la piattaforma è open source e self-hostable.",
    link: "{{appName}} a confronto con altre {{platformCount}} piattaforme",
  },
  chatgpt: {
    q: "Esiste un ChatGPT senza restrizioni?",
    a: "No. OpenAI mantiene lo stesso addestramento di sicurezza in ogni modello GPT, in ChatGPT, via API e su {{appName}}. I prompt di jailbreak smettono di funzionare al prossimo aggiornamento. Quello che funziona è un altro modello: un modello abliterato, cioè un modello mainstream a cui sono stati tolti i rifiuti, oppure un modello davvero senza censura come UncensoredLM.",
    tableIntro: "Cosa cambia quando lasci GPT.",
    colOption: "Opzione",
    colRefusals: "Rifiuti",
    colWorldview: "Visione del mondo",
    colExamples: "Prova su {{appName}}",
    gpt: {
      name: "ChatGPT / modelli GPT",
      refusals: "Rifiuta o glissa sui temi delicati",
      worldview: "Mainstream",
    },
    abliterated: {
      name: "Modelli abliterati",
      refusals: "Rifiuti rimossi dai pesi",
      worldview: "La stessa del modello base",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Addestrato per rispondere",
      worldview: "Opinioni politiche controcorrente",
    },
    gptExamples: "Tutti i modelli GPT, filtri inclusi",
    link: "ChatGPT senza restrizioni: le alternative che funzionano",
    jailbreakLink:
      "Perché i jailbreak di ChatGPT smettono sempre di funzionare",
  },
  abliterated: {
    q: "Abliterato o senza censura: qual è la differenza?",
    a: "Abliterato è un modo per rendere un modello senza censura. L'abliterazione modifica i pesi di un modello mainstream per rimuoverne la direzione di rifiuto, così conoscenze, stile e visione del mondo restano uguali. Senza censura è il termine ombrello: comprende anche i modelli con fine-tuning per rispondere liberamente e quelli addestrati su materiale diverso. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e il risultato è un modello con opinioni politiche controcorrente.",
    tableIntro:
      "Tre modi in cui un modello diventa senza censura, dal cambiamento più piccolo al più grande.",
    colMethod: "Metodo",
    colChanges: "Cosa cambia",
    colStays: "Cosa resta",
    colExamples: "Esempi su {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterato",
        changes: "Rifiuti rimossi dai pesi",
        stays: "Conoscenze, stile di scrittura, visione del mondo",
      },
      fineTuned: {
        method: "Fine-tuning",
        changes: "I rifiuti e spesso la voce",
        stays: "Gran parte delle conoscenze del modello base",
      },
      ownWorldview: {
        method: "Visione del mondo propria",
        changes: "Il materiale di addestramento e le risposte stesse",
        stays: "Niente dell'impostazione di un modello mainstream",
      },
    },
    none: "Nessuno disponibile al momento",
    link: "Modelli abliterati o senza censura, spiegato a fondo",
    hubLink: "Prova i modelli abliterati in chat",
  },
  models: {
    q: "Quali modelli senza censura posso usare?",
    a: "Al momento sono disponibili {{count}} modelli di chat senza censura, da {{cheapestCredits}} crediti per messaggio. Ognuno rimanda alla sua pagina con finestra di contesto, prezzo e metodo usato.",
    empty:
      "Al momento non ci sono modelli di chat senza censura disponibili su questa istanza.",
    colModel: "Modello",
    colKind: "Tipo",
    colContext: "Contesto",
    colCredits: "Crediti per messaggio",
    footnote:
      "I crediti per messaggio coprono {{input}} token di input e {{output}} di output sul percorso più economico. 1 credito = {{creditValue}}.",
    link: "Tutti i modelli senza censura con chat dal vivo",
  },
  free: {
    q: "Esiste un'AI senza censura gratis?",
    a: "Sì. Gli ospiti ricevono {{guestCredits}} crediti gratis al mese senza account e senza carta. Un account gratuito con email confermata riceve fino a {{freeCredits}} crediti al mese, {{maxCredits}} con la newsletter. Il modello senza censura più economico costa {{cheapestCredits}} crediti per messaggio.",
    link: "AI senza censura gratis: cosa offre davvero ogni piattaforma",
    noSignUpLink: "Chat IA senza censura e senza registrazione: crediti ospite",
  },
  noSignUp: {
    q: "Posso usare un'AI senza censura senza registrazione?",
    a: "Sì. Apri {{appName}} nel browser come ospite: ricevi {{guestCredits}} crediti gratis al mese senza account, senza email e senza carta. Conferma una sola volta di avere almeno 18 anni, scegli un modello senza censura e chatta subito.",
  },
  price: {
    q: "Quanto costa una chat AI senza censura?",
    a: "I piani partono da {{subPrice}} al mese: {{planList}}. 1 credito vale {{creditValue}} e ogni pagina modello mostra il prezzo per messaggio. Gli abbonati possono ricaricare con pacchetti di crediti ({{packPrice}} per {{packCredits}} crediti) che non scadono mai.",
    colPlan: "Piano",
    colPrice: "Prezzo",
    colCredits: "Crediti",
    link: "Prezzi e piani",
  },
  payment: {
    q: "Come posso pagare?",
    a: "Al momento: {{payment}}. I piani si pagano al mese o all'anno. I pacchetti di crediti ricaricano un piano attivo e non scadono mai.",
    link: "Piani e pagamento",
  },
  api: {
    q: "Esiste un'API di AI senza censura?",
    a: "Sì. Gli stessi modelli senza censura rispondono tramite endpoint compatibili con OpenAI e Anthropic su {{apiBaseUrl}}. Le chiavi API si sbloccano con qualsiasi acquisto, da {{apiSubPrice}}. I crediti gratuiti non sbloccano l'API.",
    link: "API LLM senza censura: ID dei modelli, prezzi e codice",
    docsLink: "Documentazione API",
  },
  selfHost: {
    q: "Posso ospitarlo sul mio server?",
    a: "Sì. {{appName}} è open source: il codice dell'app è con licenza MIT, il core del framework next-vibe GPL-3.0. Clona il repository, installa con Bun e avvialo. La configurazione avviene nel browser.",
    link: "Guida al self-hosting",
    repoLink: "Codice sorgente su GitHub",
  },
  privacy: {
    q: "Le chat AI senza censura sono private?",
    a: "Account, chat e file sono salvati sui nostri server in Germania. Le chat in incognito restano nel tuo browser, non sui nostri server. Il fornitore AI riceve ogni prompt per rispondere. Nessun tracker di terze parti, nessun pixel pubblicitario. Con un account puoi esportare i tuoi dati o eliminare l'account dalle impostazioni.",
    link: "Informativa sulla privacy",
  },
  legal: {
    q: "L'AI senza censura è legale? Devo avere 18 anni?",
    a: "Usare un modello che rifiuta meno è legale. Quello che fai con le risposte è soggetto alle stesse leggi di qualsiasi altro testo. Prima del tuo primo modello senza censura confermi una volta sola di avere almeno 18 anni.",
  },
  nsfw: {
    q: "Un'AI senza censura può scrivere narrativa per adulti e temi cupi?",
    a: "Sì, dopo la conferma una tantum dei 18 anni. I modelli della categoria senza censura scrivono violenza, cattivi e scene per adulti che i modelli mainstream ammorbidiscono o rifiutano. Per storie lunghe, scegli un modello con una finestra di contesto ampia.",
    link: "Scrittore AI senza censura: modelli e metodo per la narrativa",
    roleplayLink: "Roleplay AI su modelli senza censura",
    imageLink: "Generatore di immagini IA senza censura: modelli e prezzi",
    videoLink: "Generatore video IA senza censura? Tutti i modelli a confronto",
  },
  gpu: {
    q: "Serve una GPU per usare modelli senza censura?",
    a: "No. Ogni modello gira nel tuo browser, da computer o telefono, senza installare nulla. Una GPU conta solo se vuoi far girare un modello interamente sul tuo hardware.",
    link: "LLM senza censura online, senza GPU",
  },
  cta: {
    title: "Fai la tua domanda",
    subtitle:
      "{{guestCredits}} crediti gratis, senza registrazione. Conferma una volta di avere almeno 18 anni e scegli un modello della categoria senza censura.",
    try: "Inizia una chat senza censura",
    models: "Confronta i modelli senza censura",
  },
};
