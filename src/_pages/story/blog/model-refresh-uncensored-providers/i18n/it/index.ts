import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Nuovi modelli IA senza censura e provider | {{appName}}",
    description:
      "Claude 5.5, GPT-6, Gemini 4, Grok e nuovi modelli senza censura via NanoGPT e Venice, più generazione di immagini senza censura su {{appName}}. Gratis.",
    category: "Aggiornamento dei modelli",
    imageAlt: "Aggiornamento dei modelli di {{appName}} a novembre 2026",
    keywords:
      "{{appName}}, Claude Opus 5.5, GPT-6, Gemini 4 Argon, Grok 4.7, IA senza censura, Venice, NanoGPT, Lustify, Chroma",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Aggiornamento dei modelli",
    readTime: "5 min di lettura",
    title: "I nuovi modelli sono qui. La gamma senza censura si amplia.",
    subtitle:
      "Tutte le principali famiglie passano alla generazione successiva. Si aggiunge un secondo fornitore senza censura. E per la prima volta puoi generare immagini senza censura.",
  },
  intro: {
    lead: "Il catalogo è di nuovo aggiornato. Sono disponibili {{modelCount}} modelli, di cui {{uncensoredCount}} senza censura.",
    p2: "Non devi fare niente. Avevi fissato un modello più vecchio? Le tue chat passano da sole al suo successore.",
  },
  filter: {
    title: "Cosa significa «senza censura» qui",
    intro: "Tre livelli. Scegli tu.",
    p1: "Ogni modello ha un livello di contenuto. I modelli mainstream mantengono i filtri del loro fornitore. I modelli aperti sono più permissivi. I modelli senza censura rispondono senza la predica. E sono di due tipi. Quasi tutti sono modelli esistenti a cui sono stati tolti i rifiuti: stesso addestramento, stessa visione del mondo, smettono solo di schivare. UncensoredLM è l'altro tipo: addestrato su libri e documenti banditi dall'internet mainstream, con una visione del mondo propria.",
    p2: "Nessuno sceglie il livello al posto tuo. Un modello mainstream per il lavoro, uno senza censura per la domanda a cui nessun altro risponde: stessa chat, stesso account.",
    mainstream: "Mainstream",
    open: "Aperto",
    uncensored: "Senza censura",
    mainstreamBody:
      "I filtri del fornitore restano attivi. La scelta sicura per il lavoro.",
    openBody: "Meno rifiuti, ma ancora qualche paletto.",
    uncensoredBody: "Niente prediche, niente teatrini di rifiuto. Decidi tu.",
    countLabel: "{{count}} attivi",
  },
  lineup: {
    title: "La nuova formazione",
    intro:
      "Raggruppati per famiglia. Le scelte più vecchie di queste famiglie ora puntano alle nuove versioni.",
    claude: "Claude",
    claudeNote:
      "La nuova generazione di Anthropic, dal ragionamento profondo alle risposte veloci.",
    gpt: "GPT",
    gptNote: "La famiglia GPT-6 di OpenAI. Ogni livello ha una variante Pro.",
    gemini: "Gemini",
    geminiNote:
      "Il modello di punta di Google più un cavallo da tiro veloce ed economico.",
    grok: "Grok",
    grokNote: "L'ultimo di xAI: classificato come aperto, non mainstream.",
    openModels: "Modelli aperti",
    openModelsNote: "Kimi, DeepSeek, GLM e MiniMax: potenti e meno filtrati.",
  },
  uncensored: {
    title: "Il senza censura ha fatto un vero salto",
    intro: "Più modelli, due fornitori e le immagini.",
    veniceTitle: "Venice: la spina dorsale, ampliata",
    veniceBody:
      "Venice fa girare la maggior parte del nostro catalogo senza censura. Il suo modello di punta è passato a {{veniceModel}}, ed è arrivata un'intera formazione:",
    nanoTitle: "NanoGPT: una seconda strada",
    nanoBody:
      "Il nuovo fornitore serve {{glm}} e {{glmFlash}} con un contesto da 1M di token, offre una seconda strada verso {{deepseek}} accanto a Venice e porta il suo {{mimoAbliterated}}. Se un fornitore inciampa, l'altro può subentrare.",
    imagesTitle: "I primi modelli di immagini senza censura",
    imagesBody:
      "{{lustify}} e {{chroma}}, tramite Venice. Un credito per immagine. Tutti i modelli di immagini precedenti erano mainstream o aperti.",
    warning:
      "{{model}} è il modello meno limitato che abbiamo mai offerto. Sta dietro il livello di contenuto senza censura. Lo ottieni solo se lo scegli.",
  },
  underTheHood: {
    title: "Sotto il cofano",
    intro: "Per chi vuole sapere come funziona davvero il cambio.",
    successorsTitle: "Le vecchie scelte seguono il loro successore",
    successorsBody:
      "Gli id dei modelli più vecchi ora sono segnati come legacy: nascosti dal selettore, ma ancora risolvibili. Le scelte fissate e le skill salvate seguono una mappa dei successori fino al modello attuale, ma solo se quel successore può davvero essere servito per te. Altrimenti resta la tua scelta originale. Nessuno scambio silenzioso con un modello che non c'entra.",
    pricesTitle: "Prezzi sempre aggiornati",
    pricesBody:
      "Ora aggiorniamo prezzi, finestre di contesto e modalità di Venice e NanoGPT senza usare chiavi API. Il vecchio modello Venice si era disattivato perché mancavano i prezzi. Se succede di nuovo, non passerà inosservato.",
    toolsTitle: "Chiamate agli strumenti, senza finzioni",
    toolsBody:
      "I modelli NanoGPT hanno le chiamate native agli strumenti. Nei nostri test Venice Uncensored ignorava gli strumenti nativi, quindi mantiene un percorso basato sul prompt che funziona.",
  },
  cta: {
    title: "Scegli un modello. Imposta il tuo filtro.",
    subtitle:
      "Ogni modello qui sopra è già attivo in chat. Confrontali fianco a fianco, o inizia semplicemente a parlare.",
    chat: "Inizia una chat",
    models: "Sfoglia tutti i modelli",
  },
};
