import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelli IA senza censura: a cosa serve ciascuno",
    description:
      "{{uncensoredCount}} modelli IA senza censura confrontati per uso: versioni abliterate che non svicolano più e UncensoredLM, con una sua visione del mondo. Provali gratis.",
    category: "Guida ai modelli",
    imageAlt: "Guida di {{appName}} ai modelli senza censura",
    keywords:
      "{{appName}}, modelli IA senza censura, modelli abliterati, abliterati vs senza censura, Venice, GLM senza censura, DeepSeek senza censura, Gab Arya, FreedomGPT, UncensoredLM, roleplay senza censura, roleplay dark con IA, IA senza censura per la politica, IA libertà di parola",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Guida ai modelli",
    readTime: "7 min di lettura",
    title: "Modelli IA senza censura: in cosa eccelle ciascuno",
    subtitle:
      "Ogni modello ha un punto forte. Scopri cosa fa bene, dove ha dei limiti e come scegliere quello giusto.",
  },
  intro: {
    lead: "Quale modello IA senza censura usare? Oggi ne offriamo {{uncensoredCount}} e la risposta dipende dal lavoro. Codice e analisi: un modello di ragionamento come {{reasoningModel}} o {{coderModel}}. Tanto volume a poco prezzo: {{flashModel}}. Politica, opinioni controcorrente e la narrativa più cupa: {{ownModel}}, il modello con una propria visione del mondo.",
    p2: "Ecco chi li offre, in cosa eccellono e dove si fermano. I modelli senza censura sono di due tipi. La maggior parte parte da un modello tradizionale a cui sono stati tolti i rifiuti. Stesso addestramento, stessa visione del mondo. Ora risponde. UncensoredLM appartiene all’altro tipo. È addestrato su libri e documenti banditi dall’Internet mainstream, da cui emergono posizioni politiche controcorrente. Questa differenza conta quando esplori politica, prospettive marginali e narrativa cupa. Per il resto, scegli in base al lavoro da fare.",
  },
  whatItMeans: {
    title: "Cosa significa «senza censura» qui",
    p1: "Ogni modello appartiene a una categoria: tradizionale, aperto o senza censura. Quelli senza censura rispondono direttamente, senza rifiuti o preamboli moralistici. Ci arrivano in due modi. Il primo rimuove il riflesso del rifiuto di un modello tradizionale tramite abliterazione, cioè togliendo dai pesi la direzione del rifiuto, o tramite un fine-tuning per ridurre i rifiuti. Stessa intelligenza, stessi dati di base, stessa visione del mondo. Ora rispondono. Il secondo metodo parte da una visione del mondo diversa. UncensoredLM, di uncensored.ai, è addestrato su libri e documenti banditi dall’Internet mainstream. Fai una domanda politica e ottieni posizioni che i modelli tradizionali non ti offrono nemmeno con i filtri rimossi.",
    callout:
      "Un modello abliterato conserva l’impostazione del suo laboratorio, anche quando risponde a domande politiche. UncensoredLM ha una visione del mondo propria e offre posizioni politiche controcorrente. Scegli il primo per conservare le capacità del modello di base con meno rifiuti. Scegli il secondo per esplorare l’altra parte del dibattito.",
    p2: "Il livello lo scegli tu. Puoi passare a un modello senza censura e tornare a uno tradizionale nella stessa chat, con lo stesso account.",
  },
  groups: {
    builtUncensored: {
      title: "Il modello con una visione del mondo propria",
      intro:
        "UncensoredLM è addestrato su libri e documenti banditi dall’Internet mainstream. La sua visione del mondo lo rende adatto a tre cose: domande politiche o controverse, prospettive fuori dal coro e giochi di ruolo su temi cupi o tabù.",
    },
    creative: {
      title: "Quando ti servono roleplay e narrativa cupa",
      intro:
        "Personaggi che restano nel ruolo, scene che vanno dove va la storia. Per il cupo e il tabù comanda UncensoredLM. Le alternative vincono su campagne lunghe, input di immagini o prezzo.",
      topPickReason:
        "Roleplay e narrativa cupi e tabù, scritti senza giri di parole. Nessuna scena attenuata, nessuna improvvisa predica, nessun personaggio che esce dal ruolo per farti la lezione. Il suo materiale di addestramento sta fuori dal consenso rassicurante, quindi niente spinge la storia verso qualcosa di più innocuo. Un limite: contesto da 32K, quindi nelle campagne molto lunghe dimentica le prime scene.",
    },
    viewpoint: {
      title: "Quando vuoi politica, polemica o un altro punto di vista",
      intro:
        "Una piattaforma per la libertà di parola offre anche i modelli che le altre non offrono. Qui comanda UncensoredLM. Gab Arya ha un'inclinazione a destra dichiarata apertamente. FreedomGPT va dritto al punto.",
      topPickReason:
        "Domande politiche e controverse con risposte nei tuoi termini. Posizioni eterodosse argomentate fino in fondo. L'avvocato del diavolo fatto sul serio, senza riportarti alla linea del consenso e senza prediche. Non è neutrale e presenta le tesi contestate con la stessa sicurezza di quelle accertate, quindi verifica i fatti.",
    },
    reasoning: {
      title: "Quando ti serve che ragioni",
      intro:
        "Ragionamento, codice, analisi. Modelli base potenti a cui sono stati tolti i rifiuti. La massima intelligenza tra i modelli senza censura.",
    },
    fast: {
      title: "Quando ti serve veloce ed economico",
      intro:
        "Basso costo per messaggio, risposte rapide, contesto ampio, e tutti e tre leggono le immagini. I cavalli da tiro di tutti i giorni.",
    },
  },
  cards: {
    goodLabel: "Punti forti",
    weakLabel: "Punti deboli",
    pageLink: "Vai alla pagina di {{model}}",
    topPickLabel: "La scelta migliore",
    alternativesLabel: "Alternative",
    uncensoredLm: {
      maker: "Uncensored.ai",
      basis:
        "Sviluppato da uncensored.ai e addestrato su libri e documenti banditi dall’Internet mainstream. Contesto di 32.000 token, solo testo.",
      good: "Roleplay e narrativa cupi e tabù. Domande politiche e controverse. Punti di vista fuori dal mainstream, argomentati nei tuoi termini. Niente prediche, nessun ritorno alla linea del consenso. Chiama gli strumenti.",
      weak: "Campagne molto lunghe (contesto da 32K), codice e immagini. È sperimentale e presenta le tesi contestate con la stessa sicurezza di quelle accertate, quindi verifica i fatti che ti dà.",
    },
    freedomgpt: {
      maker: "Age of AI",
      basis: "Derivato da modelli open-weight. Contesto da 32K.",
      good: "Risposte schiette e rapide, senza prediche. Il chatbot che ha aperto la categoria della libertà di parola, calibrato per parlare chiaro.",
      weak: "Profondità. Strumenti, codice e argomentazioni lunghe non sono il suo forte. Per una visione del mondo diversa, non solo meno rifiuti, UncensoredLM va più lontano.",
    },
    arya: {
      maker: "Gab",
      basis: "Modello base non dichiarato. Contesto da 131K.",
      good: "Un assistente di destra, per dichiarazione del suo stesso creatore. Sceglilo quando vuoi proprio quell'inclinazione. Contesto lungo, chiama gli strumenti.",
      weak: "Ampiezza di vedute. Argomenta da una parte sola, per scelta. Base e addestramento non sono dichiarati, quindi prendi i dettagli come non verificati. Non è un programmatore.",
    },
    venice: {
      maker: "Venice.ai",
      basis:
        "Dolphin Mistral 24B, edizione Venice. Contesto da 128K, legge le immagini.",
      good: "Tuttofare economico senza censura, con uno dei tassi di rifiuto più bassi in circolazione. Narrativa, conversazioni libere, input di immagini, contesto da 128K.",
      weak: "Rifiuti tolti, visione del mondo conservata: è un fine-tune di Mistral, e sulle scene cupe e sulla politica si vede. Codice e analisi pesanti. Le chiamate agli strumenti passano da un percorso basato sul prompt.",
    },
    veniceRoleplay: {
      maker: "Venice.ai",
      basis:
        "24B calibrato per il roleplay. Contesto da 128K, legge le immagini.",
      good: "Campagne lunghe. Il contesto da 128K tiene a portata di mano le prime scene, ed è calibrato per mantenere la voce di un personaggio. Legge le immagini per i ritratti dei personaggi e i riferimenti delle scene.",
      weak: "Rifiuti tolti, visione del mondo conservata, quindi l'impostazione del modello base può attenuare il materiale più cupo. Tutto ciò che è analitico: è un narratore, non un assistente.",
    },
    deepseekFlash: {
      maker: "DeepSeek (tramite Venice)",
      basis:
        "DeepSeek V4.1 Flash, rifiuti tolti. Contesto da 1M, legge le immagini.",
      good: "Un contesto enorme per mondi sterminati a basso prezzo. Legge le immagini, chiama gli strumenti e scrive codice quando la storia si prende una pausa.",
      weak: "Rifiuti tolti, ma l'impostazione di DeepSeek resta. Sulla politica e sulle scene più cupe può tergiversare. Un generalista, non un narratore dedicato.",
    },
    gemma: {
      maker: "Google (tramite Venice)",
      basis:
        "Gemma 4 26B MoE, filtro rimosso. Contesto da 256K, legge le immagini.",
      good: "Veloce, economico, multimodale. Una finestra di contesto grande per un modello senza censura a questo prezzo.",
      weak: "Ragionamento profondo. Risponde in fretta, non è un pensatore. L'addestramento di Google influenza ancora il modo in cui presenta i temi caldi.",
    },
    qwen: {
      maker: "Alibaba (tramite Venice)",
      basis:
        "Qwen 3.6 Plus, rifiuti tolti. Contesto da 256K, legge le immagini.",
      good: "Il miglior programmatore e analista tra i modelli senza censura. Ragiona bene, legge le immagini, regge un contesto lungo.",
      weak: "Prezzo. Le capacità costano più per messaggio rispetto ai modelli flash. I rifiuti sono spariti, i dati di addestramento di Alibaba no: sulla politica aspettati l'impostazione del modello base.",
    },
    mimo: {
      maker: "Xiaomi (tramite NanoGPT)",
      basis:
        "MiMo V2.6 Flash, direzione di rifiuto rimossa. Contesto da 1M, legge le immagini.",
      good: "Economico e veloce, multimodale, chiama gli strumenti, con una finestra di contesto enorme. Solido per lavori senza censura ad alto volume.",
      weak: "Cede un po' di profondità in cambio della velocità. Non è la scelta per i ragionamenti più difficili.",
    },
    glm53: {
      maker: "Z.AI (tramite NanoGPT)",
      basis:
        "Il modello di ragionamento GLM 5.3 completo, senza censura. Contesto da 1M.",
      good: "Codice, scrittura e strumenti da modello di frontiera, senza censura, a una frazione del prezzo di un modello di punta abliterato. Il peso massimo.",
      weak: "Velocità. È un modello grande ed è ancora segnato come sperimentale. Non rifiuta più, ma sulle domande politiche può ancora tergiversare come il GLM base.",
    },
    glm53Flash: {
      maker: "Z.AI (tramite NanoGPT)",
      basis: "320B MoE, senza censura. Contesto da 1M, legge le immagini.",
      good: "Veloce, economico, multimodale, contesto da 1M. Il modello di tutti i giorni per il lavoro senza censura.",
      weak: "I ragionamenti più difficili in assoluto. Per quelli, passa al GLM 5.3 completo.",
    },
  },
  why: {
    title: "Perché la scelta conta",
    intro: "La scelta non è una funzione secondaria. È il punto.",
    p1: "Il rifiuto di un modello è la risposta di un altro. Una domanda medica, un caso legale al limite, un pezzo di narrativa, un report di sicurezza, un punto di vista fuori dal mainstream: un singolo modello filtrato decide al posto tuo cosa puoi chiedere. Una gamma di modelli ti restituisce quella decisione.",
    p2: "I modelli senza censura sono anche semplicemente una cassetta degli attrezzi migliore. UncensoredLM per il roleplay cupo, la narrativa tabù, la politica e i punti di vista che il mainstream evita. Venice Role Play per le campagne lunghe. Qwen per il codice che altri modelli segnalano. GLM 5.3 per il ragionamento di frontiera. Un modello flash per i grandi volumi a basso costo. Gab Arya quando vuoi proprio un'inclinazione a destra. Lavori diversi, attrezzi diversi. E tieni anche i modelli mainstream, nello stesso account, per quando un filtro è esattamente quello che serve al lavoro.",
    callout:
      "Senza censura non vuol dire senza criterio. Rispondi di ciò che generi, e la legge vale comunque. Quello che cambia qui è chi tiene in mano la manopola: tu, non il fornitore del modello.",
  },
  howToPick: {
    title: "Come scegliere in pratica",
    p1: "Parti dal compito. Politica, domande controverse, un punto di vista fuori dal consenso, narrativa cupa o tabù: UncensoredLM, quello con una visione del mondo propria. Campagne troppo lunghe per 32K, o scene che hanno bisogno di immagini: Venice Role Play. Tuttofare economico: Venice Uncensored. Codice o analisi senza rifiuti: Qwen 3.6 Plus Uncensored o il GLM 5.3 Uncensored completo. Grandi volumi, basso costo, multimodale: GLM 5.3 Flash, Gemma 4 o MiMo.",
    p2: "Vuoi proprio un'inclinazione a destra: Gab Arya, per dichiarazione del suo stesso creatore. Parole schiette: FreedomGPT Liberty. Non sei sicuro? Mettine due fianco a fianco e confrontali sul tuo prompt.",
    compareLink: "Confronta {{a}} con {{b}}",
  },
  faq: {
    title: "Modelli IA senza censura: domande frequenti",
    what: {
      q: "Che cos'è un modello IA senza censura?",
      a: "Un modello linguistico che risponde senza rifiuti e senza prediche. Di solito è un modello mainstream a cui è stato tolto il riflesso del rifiuto, con l'abliterazione o un fine-tuning. {{ownModel}} è diverso: addestrato su libri e documenti banditi dall'internet mainstream, con il risultato di un modello con opinioni politiche controcorrente.",
    },
    best: {
      q: "Qual è il miglior modello IA senza censura?",
      a: "Nessuno vince su tutto. Per codice e analisi, {{reasoningModel}}. Per tanto volume veloce ed economico, {{flashModel}}. Per giochi di ruolo, politica e opinioni fuori dal coro, {{ownModel}}. Passi da un modello all'altro nella stessa chat.",
    },
    difference: {
      q: "Che differenza c'è tra modelli abliterati e modelli senza censura?",
      a: "I modelli abliterati sono modelli mainstream leggermente modificati perché smettano di svicolare: stesse conoscenze, stessa visione del mondo, nessun rifiuto. «Senza censura» è l'etichetta più ampia e comprende anche modelli addestrati in modo diverso fin dall'inizio, come {{ownModel}}. La spiegazione completa è nel link qui sotto.",
    },
    free: {
      q: "Posso provare gratis i modelli IA senza censura?",
      a: "Sì. Senza account ricevi {{guestCredits}} crediti gratuiti al mese, {{freeCredits}} con un account gratuito. Ogni modello senza censura ti chiede una sola volta di confermare che hai almeno 18 anni. Poi risponde.",
    },
    api: {
      q: "Posso usare i modelli senza censura via API?",
      a: "Sì. I modelli di testo funzionano con endpoint compatibili con OpenAI e Anthropic. Le chiavi API arrivano con qualsiasi acquisto, non con il piano gratuito.",
    },
    explainerLink:
      "Abliterato o senza censura: la differenza spiegata per bene",
    apiLink: "API IA senza censura: compatibile con OpenAI e Anthropic",
  },
  cta: {
    title: "Scegli un modello. Imposta il tuo filtro.",
    subtitle:
      "Ogni modello senza censura qui è già attivo in chat. Confrontali sulla tua domanda, o inizia semplicemente a parlare.",
    chat: "Inizia una chat",
    models: "Sfoglia tutti i modelli",
  },
};
