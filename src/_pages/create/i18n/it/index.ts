import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Generazione AI",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Media Studio",
  navName: "Studio",
  hub: {
    metaTitle: "Studio IA senza censura: immagini, video, voce e musica",
    metaDescription:
      "Crea immagini IA, video, musica, effetti sonori, voci e trascrizioni in un unico studio. Confronta modelli senza censura e mainstream pagando solo per ogni risultato.",
    keywords:
      "studio media IA, generatore di immagini IA senza censura, generatore video IA, generatore di musica IA, sintesi vocale, trascrizione audio",
    title: "Studio media",
    subtitle:
      "{{count}} strumenti. Tutti i grandi modelli, anche quelli senza censura. Paghi per risultato e tieni tutto ciò che crei.",
    from: "Da {{price}}",
    free: "Gratis",
    models: "{{count}} modelli",
    voices: "{{count}} voci",
    open: "Apri",
  },
  asyncProgress:
    "In corso. Video, musica ed effetti sonori richiedono di solito da uno a tre minuti. Vedi l'avanzamento anche nella tua cronologia.",
  ooc: {
    title: "Crediti gratuiti insufficienti",
    need: "Questa generazione costa {{amount}} crediti.",
    description:
      "Un account gratuito riceve {{signedIn}} crediti al mese, {{max}} con la newsletter. Dopo la registrazione torni qui con le stesse impostazioni.",
    signUp: "Registrati gratis",
    defaults: "Impostazioni più economiche",
    haveAccount: "Hai già un account?",
    logIn: "Accedi",
  },
  moreOptions: "Altre opzioni",
  modelDefault: "Automatico",
  model: "Modello",
  voice: "Voce",
  estimate: "Costo stimato",
  credits: "{{amount}} crediti",
  failed: "Generazione fallita",
  historyError: "Impossibile aprire la cronologia dello Studio. Riprova.",
  unavailable: "Al momento nessun modello è disponibile per questo generatore.",
  file: "File audio",
  language: "Lingua della registrazione",
  languageAuto: "Rileva automaticamente",
  needsImage: "Serve un'immagine di partenza",
  commercialUse: {
    compare: "Tutti i modelli per licenza",
    title: "Uso commerciale per modello",
    intro:
      "La licenza di ogni modello decide cosa puoi fare con il risultato, per esempio in una pubblicità o in un progetto per un cliente. Controlla lo stato prima di pubblicare.",
    showAll:
      "Tutti i {{count}} modelli per licenza ({{allowed}} consentono l'uso commerciale)",
  },
  referenceAudio: "URL dell'audio di riferimento",
  durationSeconds: "Durata della registrazione in secondi",
  duration: "Durata",
  ratio: "Proporzioni",
  size: "Dimensione",
  quality: "Qualità",
  reference: "URL dell'immagine di riferimento",
  startImageRequired:
    "Questo modello anima un'immagine. Aggiungi un'immagine iniziale per generare.",
  lastFrame: "URL dell'ultimo fotogramma",
  creating: "Generazione in corso · {{seconds}} s",
  submitImage: "Genera immagine",
  submitVideo: "Genera video",
  submitMusic: "Genera musica",
  submitSound: "Genera suono",
  submitEdit: "Modifica immagine",
  submitUpscale: "Ingrandisci immagine",
  imageModes: {
    label: "Strumenti immagine",
    generate: "Crea",
    edit: "Modifica",
    upscale: "Ingrandisci",
  },
  editSource: "Immagine da modificare",
  upscaleSource: "Immagine da ingrandire",
  sourceHint:
    "Incolla un link diretto a un file PNG, JPEG o WebP, oppure apri un risultato nella cronologia e tocca Modifica o Ingrandisci.",
  noEditModels:
    "Al momento non c'è nessun modello di modifica immagini disponibile.",
  submitSpeech: "Genera voce",
  submitTranscribe: "Trascrivi audio",
  meteredCost: "L'addebito finale si basa sul consumo comunicato dal provider.",
  estimatePending: "Aggiungi l'audio per stimare il costo.",
  needsCredits: "Servono {{amount}} crediti",
  units: {
    image: "{{amount}} crediti / immagine",
    video: "{{amount}} crediti / s",
    music: "{{amount}} crediti / traccia",
    sound: "{{amount}} crediti / s",
    speech: "{{amount}} crediti / 1.000 caratteri",
    transcribe: "{{amount}} crediti / min",
    tokenImage: "≈ {{amount}} crediti / immagine",
  },
  kinds: {
    image: {
      label: "Immagine",
      tab: "Foto",
      pitch:
        "Dal testo all'immagine, il ritocco di una foto o un ingrandimento 4x. Fotorealismo, anime, arte: qualsiasi cosa descrivi.",
      title: "Creare un'immagine",
      metaTitle: "Generatore di immagini IA senza censura | {{appName}}",
      metaDescription:
        "Crea immagini da un testo o modifica foto con modelli senza censura, aperti e mainstream a confronto. Paghi a immagine, con crediti ospite gratis.",
      description:
        "Crea immagini da un testo, modifica una foto o ingrandiscila con modelli senza censura, aperti e mainstream, tutti sullo stesso saldo di crediti.",
      keywords:
        "generatore immagini IA senza censura, arte IA, testo a immagine",
    },
    video: {
      label: "Video",
      tab: "Video",
      pitch:
        "Un testo o un primo fotogramma diventa una clip. Scegli durata, formato e risoluzione.",
      title: "Creare un video",
      metaTitle: "Generatore video IA: i modelli attuali | {{appName}}",
      metaDescription:
        "Trasforma un prompt o un primo fotogramma in una clip con i migliori modelli video, senza filigrana da parte nostra. Scegli durata, formato e risoluzione.",
      description:
        "Trasforma un prompt o un fotogramma di riferimento in una clip video, con pieno controllo su durata, formato e risoluzione.",
      keywords:
        "generatore video IA, generatore video IA senza censura, testo a video, immagine a video",
    },
    music: {
      label: "Musica",
      tab: "Musica",
      pitch:
        "Un brano completo da un prompt: atmosfera, genere, strumenti, durata.",
      title: "Crea musica",
      metaTitle: "Generatore di musica IA: {{appName}}",
      metaDescription:
        "Un brano completo da un prompt: atmosfera, genere, strumenti e durata. Diversi modelli musicali in un unico studio. Paghi a risultato.",
      description:
        "Descrivi l'atmosfera, gli strumenti e la durata della tua traccia.",
      keywords: "generatore di musica IA, testo in musica, canzone IA",
    },
    sound: {
      label: "Suono",
      tab: "Suono",
      pitch:
        "Passi, pioggia, esplosioni, clic dell'interfaccia. Descrivi un suono, ricevi la clip.",
      title: "Crea un effetto sonoro",
      metaTitle: "Generatore di effetti sonori IA | {{appName}}",
      metaDescription:
        "Descrivi un suono e ricevi la clip in pochi secondi: foley, atmosfere, impatti, clic dell'interfaccia. ElevenLabs e modelli aperti a confronto. Paghi al secondo di audio.",
      description: "Descrivi il suono, scegli la durata, scarica la clip.",
      keywords:
        "generatore effetti sonori IA, testo a effetto sonoro, generatore SFX, foley",
    },
    speech: {
      label: "Voce",
      tab: "Voce",
      pitch: "Il tuo testo letto da voci naturali in molte lingue.",
      title: "Dai voce al tuo testo",
      metaTitle: "Sintesi vocale IA: {{appName}}",
      metaDescription:
        "Incolla un testo, scegli una voce, scarica l'audio. Voci IA naturali in molte lingue, da diversi fornitori. Paghi a risultato.",
      description: "Scegli una voce che legga il tuo testo ad alta voce.",
      keywords: "sintesi vocale, voce IA, TTS",
    },
    transcribe: {
      label: "Trascrizione",
      tab: "Testo",
      pitch:
        "Carica una registrazione e ottieni un testo pulito. Scaricalo come file.",
      title: "Trascrivi audio",
      metaTitle: "Trascrizione audio IA online: voce in testo | {{appName}}",
      metaDescription:
        "Carica un audio e trascrivi il parlato in testo pulito scaricabile in decine di lingue. Confronta modelli Whisper e Deepgram online, paghi solo l'uso.",
      description:
        "Trasforma una registrazione in una trascrizione da scaricare.",
      keywords: "trascrizione vocale, trascrizione IA, audio in testo",
    },
  },
  answer: {
    faqTitle: "Domande frequenti",
    table: {
      colModel: "Modello",
      colTier: "Livello di filtro",
      colInput: "Input",
      colCost: "Prezzo",
      imageRequired: "Immagine richiesta",
      textOrImage: "Prompt di testo",
    },
    links: {
      abliterated: "Modelli abliterati online: provali nel browser",
      noSignUp: "Chat IA senza censura e senza registrazione: crediti ospite",
      api: "API IA senza censura: compatibile OpenAI e Anthropic",
      faq: "FAQ sull'IA senza censura: risposte dirette",
    },
    image: {
      heading:
        "Generatore di immagini IA senza censura: modelli, livelli e prezzi",
      lead: "{{appName}} offre {{uncensoredCount}} modelli di immagini IA senza censura accanto a modelli aperti e mainstream, {{modelCount}} in totale, da {{uncensoredPrice}} per immagine senza censura. Niente sfocature. Inizia con {{guestCredits}} crediti ospite gratis al mese, senza registrazione, oppure usa gli stessi modelli tramite l'API immagini /v1 con qualsiasi piano da {{subPrice}} al mese. Con lo stesso saldo, la chat offre modelli abliterati e UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream.",
      tableTitle: "I {{modelCount}} modelli di immagini attuali a confronto",
      guideLink:
        "Guida completa al generatore di immagini IA senza censura: il modello giusto per ogni lavoro",
      faq: {
        uncensored: {
          q: "Quali modelli di immagini sono davvero senza censura?",
          a: "I {{uncensoredCount}} modelli segnati come Senza censura nella tabella qui sopra. Il più economico è {{uncensoredName}}, a {{uncensoredPrice}} per immagine. Si sbloccano dopo una conferma 18+ una tantum.",
        },
        free: {
          q: "Posso usare il generatore di immagini senza censura senza registrarmi?",
          a: "Sì. Gli ospiti ricevono {{guestCredits}} crediti gratis al mese, senza account. Con un account gratuito arrivi a {{freeCredits}} crediti al mese ({{maxCredits}} con la newsletter).",
        },
        api: {
          q: "Questi modelli di immagini sono disponibili via API?",
          a: "Sì. Gli stessi modelli di immagini funzionano sui nostri endpoint /v1/images/generations e /v1/images/edits, compatibili con OpenAI. Qualsiasi acquisto sblocca le chiavi API, piani da {{subPrice}} al mese.",
        },
      },
    },
    video: {
      heading: "C'è un generatore video IA senza censura qui?",
      lead: "Sì, per nudità e scene sensuali. Seedance 2.5 Uncensored e la sua versione veloce Flash mostrano quello che i modelli video tradizionali rifiutano, dopo una conferma una tantum della maggiore età. Il sesso esplicito resta attenuato. Tutti gli altri modelli video passano dai filtri dei rispettivi laboratori e provider. Il video parte da {{cheapestPrice}} al secondo con {{cheapestName}}, senza filigrana da parte nostra. Per contenuti pienamente espliciti con lo stesso saldo, usa i modelli di immagini senza censura o la chat senza censura: modelli abliterati e UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream.",
      tableTitle: "I {{modelCount}} modelli video attuali a confronto",
      guideLink:
        "Confronto completo dei generatori video IA: durata delle clip, audio e fotogrammi",
      faq: {
        uncensored: {
          q: "Esiste un generatore video IA senza censura su {{appName}}?",
          a: "Sì. Seedance 2.5 Uncensored e Seedance 2.5 Flash Uncensored mostrano nudità e scene sensuali dopo una conferma una tantum della maggiore età. Il sesso esplicito esce attenuato. Ogni altro modello video passa dai filtri del suo provider, e i lavori rifiutati non costano nulla.",
        },
        free: {
          q: "Posso provare la generazione video IA senza account?",
          a: "Sì. Gli ospiti hanno {{guestCredits}} crediti gratis al mese, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Il modello più economico al momento è {{cheapestName}}, a {{cheapestCredits}} crediti al secondo.",
        },
        api: {
          q: "Posso generare video tramite API?",
          a: "Sì. Gli stessi modelli video funzionano in modo asincrono su POST /v1/videos, con addebito sugli stessi crediti. Qualsiasi acquisto sblocca le chiavi API, piani da {{subPrice}} al mese.",
        },
      },
    },
  },
};
