import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8: impostazioni, prezzo e limiti | {{appName}}",
    description:
      "Cos'è Lustify v8, quali impostazioni funzionano su {{appName}}, un ritratto passo per passo, il prezzo per immagine e quando conviene Chroma o Qwen Edit.",
    category: "Guida al modello",
    imageAlt: "{{appName}}: guida al modello di immagini Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, modello di immagini senza censura, SDXL senza censura, Lustify vs Chroma, prompt Lustify, impostazioni Lustify, ritratto IA fotorealistico, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida al modello",
    readTime: "7 min di lettura",
    title: "Lustify v8: cos'è e come usarlo bene",
    subtitle:
      "Un modello di immagini SDXL senza censura servito da Venice.ai, qui a {{price}} per immagine. Le impostazioni che contano, un ritratto passo per passo e quando scegliere un altro modello.",
  },
  intro: {
    lead: "Lustify v8 è la versione 8 di LUSTIFY!, un checkpoint SDXL della community pubblicato su Civitai e pensato per immagini per adulti fotorealistiche senza censura. Su {{appName}} gira tramite Venice.ai nel nostro livello senza censura: niente sfocature e nessun livello di rifiuti da parte nostra, {{credits}} crediti ({{price}}) per immagine.",
    p2: "Questa guida non parla di contenuti espliciti. Spiega cos'è il modello, quali impostazioni hai davvero qui, un ritratto pulito passo per passo, i limiti e come si confronta con gli altri modelli di immagini senza censura sullo stesso saldo.",
    unavailable:
      "Lustify v8 al momento non è disponibile su questa istanza. I dati qui sotto descrivono il modello; il confronto elenca solo i modelli disponibili.",
  },
  identity: {
    title: "Carta d'identità del modello",
    intro:
      "Verificato il 3 dicembre 2026 sulla lista modelli in tempo reale di Venice, sulla pagina Civitai del modello e sul nostro registro modelli.",
    base: "Base: Stable Diffusion XL 1.0. Civitai pubblica la v8 con il nome APEX, ad aprile 2026. Venice offre anche Lustify SDXL e Lustify v7 come modelli separati; {{appName}} serve solo la v8.",
    provider:
      "Provider: Venice.ai. La lista modelli di Venice segna Lustify v8 come senza censura e gli assegna il tratto most_uncensored.",
    input: "Input: solo testo. Un'immagine per richiesta, in formato WebP.",
    prompt:
      "Prompt: fino a 1.500 caratteri. Il limite lo fissa Venice. Un prompt più lungo viene rifiutato prima di addebitare qualsiasi cosa.",
    steps:
      "Step: Venice ne usa 30 di default, al massimo 50. Su {{appName}} non si possono cambiare.",
    price:
      "Prezzo: {{credits}} crediti ({{price}}) per immagine, il prezzo di Venice più il nostro margine del {{markup}}%. 1 credito = {{creditValue}}.",
    tier: "Livello: senza censura. Si sblocca con un'unica conferma di essere maggiorenne.",
    modelPage: "Pagina del modello Lustify v8: scheda e prezzo",
  },
  controls: {
    title: "Le impostazioni che arrivano davvero al modello",
    intro:
      "La pagina del generatore di immagini mostra campi usati da altri modelli. Con Lustify v8 passa solo questo.",
    colControl: "Impostazione",
    colStatus: "Stato",
    colEffect: "Cosa succede",
    status: {
      works: "Funziona",
      noEffect: "Nessun effetto",
      notAvailable: "Non disponibile",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Tutto ciò che il modello vede. Fino a 1.500 caratteri.",
      },
      aspect: {
        name: "Proporzioni",
        effect:
          "Si aggancia alla più vicina di cinque dimensioni: {{sizes}}. Funziona anche in chat: scrivi «verticale» o «2:3».",
      },
      quality: {
        name: "Qualità",
        effect:
          "Per questo modello non viene inviata a Venice. Né l'immagine né il prezzo cambiano.",
      },
      reference: {
        name: "Immagine di riferimento",
        effect:
          "Lustify accetta solo testo. Un'immagine allegata viene rifiutata con un messaggio chiaro, mai scartata in silenzio.",
      },
      negative: {
        name: "Prompt negativo",
        effect:
          "Il generatore di immagini non ha questo campo. Descrivi cosa vuoi vedere, non cosa deve sparire.",
      },
      seed: {
        name: "Seed, step, CFG, sampler",
        effect:
          "Fissati dal provider. Lo stesso prompt due volte dà due immagini diverse.",
      },
      upscale: {
        name: "Upscaling",
        effect:
          "Venice fa pagare upscaling 2x e 4x sulla propria API. {{appName}} non lo offre per questo modello.",
      },
    },
  },
  workflow: {
    title: "Metodo: un ritratto creativo senza contenuti espliciti",
    intro:
      "Incarico d'esempio: un ritratto editoriale per la copertina di un racconto. Niente di esplicito. Qui sotto c'è quello che scrivi tu. Il risultato cambia a ogni tentativo, quindi giudicalo con i tuoi occhi.",
    steps: {
      open: {
        title: "Apri il generatore con Lustify v8",
        body: "Il link qui sotto apre il generatore di immagini con Lustify v8 già selezionato. In qualsiasi chat basta «usa Lustify v8».",
      },
      prompt: {
        title: "Scrivi il prompt sempre nello stesso ordine",
        body: "Soggetto, abiti, luogo, luce, inquadratura. Un'idea per frase, separate da virgole. Ai checkpoint SDXL si addicono frasi descrittive brevi più che periodi lunghi.",
      },
      ratio: {
        title: "Per una copertina, 2:3",
        body: "2:3 corrisponde a 1024×1536 pixel. Sfondo per smartphone: 9:16, cioè 1024×1792. Banner: 16:9, cioè 1792×1024.",
      },
      iterate: {
        title: "Cambia una cosa per volta",
        body: "Senza seed ogni tentativo è un'immagine nuova. Cambia una frase alla volta (luce, obiettivo, colori) e saprai cosa ha spostato il risultato. {{runs}} tentativi costano {{tenRuns}} crediti ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Ritocca quella giusta con un modello di editing",
        body: "Lustify non può riprendere la tua immagine. Per cambiare abiti o sfondo dell'immagine scelta, allegala in una chat e chiedi Qwen Edit Uncensored o FireRed Image Edit.",
      },
    },
    exampleLabel:
      "Prompt d'esempio (quello che scrivi tu, non un output del modello)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Circa 230 caratteri, ben sotto il limite di 1.500. Proporzioni 2:3. Il prompt resta in inglese di proposito.",
    generatorLink: "Apri il generatore di immagini con Lustify v8",
  },
  decide: {
    title: "Quando Lustify v8 va bene e quando no",
    intro: "Scegli in base al lavoro, non all'etichetta.",
    useTitle: "Usa Lustify v8 per",
    use: {
      people:
        "Persone fotorealistiche: volti, pelle, corpi, luce naturale. Per adulti o no, senza livello di rifiuti né sfocature da parte nostra.",
      volume:
        "Tante varianti con poco budget: a {{credits}} crediti per immagine, {{runs}} tentativi costano {{tenRuns}} crediti.",
    },
    skipTitle: "Scegli un altro modello per",
    skip: {
      styles:
        "Illustrazione, pittura, anime: Chroma copre più stili e Venice gli accetta prompt fino a 7.500 caratteri.",
      edit: "Modificare un'immagine che hai già: Qwen Edit Uncensored e FireRed Image Edit accettano un'immagine come input.",
      text: "Scritte, loghi, poster: le nostre note sul modello giudicano Lustify debole con il testo nell'immagine. I modelli aperti e mainstream fanno di meglio.",
      scenes:
        "Scene affollate: anche le scene complesse sono un punto debole nelle nostre note. Resta su uno o due soggetti per prompt.",
    },
  },
  compare: {
    title: "Modelli di immagini senza censura sullo stesso saldo",
    intro:
      "In tempo reale dal nostro registro, dal più economico. Prezzi con il nostro margine del {{markup}}%. 1 credito = {{creditValue}}.",
    colModel: "Modello",
    colInput: "Input",
    colCredits: "Crediti per immagine",
    colBestFor: "Ideale per",
    inputText: "Testo",
    inputEdit: "Testo o immagine",
    bestFor: {
      lustify: "Persone fotorealistiche",
      chroma: "Stili artistici, prompt lunghi",
      qwenEdit: "Editing senza censura delle tue immagini",
      fireRed: "Modifiche precise, il resto intatto",
      other: "Vedi la pagina del modello",
    },
    allLink: "Tutti i modelli di immagini con livello di filtro e prezzo",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Conoscili prima di spendere.",
    textOnly:
      "Entra testo, esce un'immagine. Niente immagine di riferimento, niente inpainting, niente volto bloccato.",
    noSeed:
      "Nessun controllo del seed. Non puoi riprodurre un'immagine identica, quindi salva quelle riuscite.",
    prompt:
      "1.500 caratteri per prompt. Taglia gli aggettivi prima del soggetto.",
    weak: "Le nostre note sul modello lo giudicano debole con testo nell'immagine, scene complesse e stili artistici.",
    commercial:
      "Uso commerciale: il nostro catalogo lo segna come limitato da una licenza della community, e la pagina Civitai riporta le condizioni di licenza dell'autore. Leggile entrambe prima di vendere qualcosa creato con esso.",
    law: "Senza censura, il rispetto della legge resta responsabilità tua. Le immagini sessuali di minori sono illegali ovunque. In molti paesi lo sono anche le immagini sessuali di una persona reale senza il suo consenso.",
    callout:
      "Senza censura significa che non aggiungiamo filtri. Non significa che il modello sappia fare tutto. Usalo dove rende.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Cos'è Lustify v8?",
      a: "La versione 8 del checkpoint LUSTIFY!, chiamata APEX su Civitai: un fine-tune della community di Stable Diffusion XL per immagini per adulti fotorealistiche. Su {{appName}} gira tramite Venice.ai a {{credits}} crediti per immagine.",
    },
    free: {
      q: "Posso provare Lustify v8 gratis?",
      a: "Sì, nei limiti dei crediti gratuiti. {{guestCredits}} crediti al mese senza account bastano per {{freeImages}} immagini con Lustify v8. Poi piani da {{subPrice}} al mese.",
    },
    chroma: {
      q: "Lustify v8 o Chroma?",
      a: "Lustify v8 per persone fotorealistiche. Chroma per la varietà: illustrazione, pittura, fantasy e prompt fino a 7.500 caratteri. Qui Chroma costa {{chromaCredits}} crediti per immagine, quindi prova lo stesso prompt su entrambi.",
    },
    reference: {
      q: "Lustify v8 può usare una foto di riferimento o mantenere lo stesso volto?",
      a: "No. Accetta solo testo. Per lavorare su una tua immagine usa Qwen Edit Uncensored o FireRed Image Edit.",
    },
    negative: {
      q: "Lustify v8 supporta prompt negativi o seed?",
      a: "Non su {{appName}}. Seed, step, sampler e CFG li fissa il provider. Tu controlli prompt e proporzioni.",
    },
    versions: {
      q: "Lustify v8 è uguale a Lustify SDXL o v7?",
      a: "No. Venice elenca Lustify SDXL, Lustify v7 e Lustify v8 come modelli separati. {{appName}} serve solo la v8.",
    },
    commercial: {
      q: "Posso vendere immagini fatte con Lustify v8?",
      a: "Prima controlla due cose: il nostro catalogo segna l'uso come limitato da una licenza della community, e la pagina Civitai riporta le condizioni dell'autore. Nel dubbio, non vendere.",
    },
    roleplayLink:
      "Personaggi per le tue storie: la guida al gioco di ruolo senza censura",
    abliteratedLink: "Modelli abliterati e senza censura: la differenza",
    faqLink: "FAQ sull'IA senza censura: risposte chiare",
    pricingLink: "Vedi piani e pacchetti di crediti",
  },
  sources: {
    title: "Fonti",
    intro: "Fonti primarie, verificate il 3 dicembre 2026.",
    items: {
      veniceModels:
        "API di Venice, lista in tempo reale dei modelli di immagini: scheda Lustify v8, limite del prompt, step, prezzo.",
      civitai:
        "Civitai, pagina del modello LUSTIFY!: versioni, modello base, condizioni di licenza.",
      registry:
        "Il nostro registro modelli (open source): livello, input, prezzo del provider.",
      integration:
        "La nostra integrazione con Venice (open source): dimensioni in pixel, controllo del limite del prompt, cosa viene inviato.",
    },
  },
  cta: {
    title: "Scrivi il prompt. Avvia.",
    subtitle:
      "Lustify v8 si apre già selezionato. {{credits}} crediti per immagine, niente sfocature da parte nostra.",
    generate: "Apri Lustify v8",
    models: "Confronta i modelli di immagini",
  },
};
