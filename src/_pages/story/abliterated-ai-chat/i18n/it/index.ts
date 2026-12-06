import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Chat IA abliterata gratis online, direttamente nel browser",
  metaTitle: "Chat IA abliterata gratis online | {{appName}}",
  description:
    "Chat IA abliterata gratis online: parla con modelli abliterati nel browser, senza GPU né registrazione. Confronta i prezzi e parti con i crediti gratuiti.",
  keywords:
    "chat IA abliterata gratis, IA abliterata online gratis, abliterated AI chat, modelli abliterati online, modelli abliterated, AI abliterata, LLM senza censura, abliterazione, IA open source senza censura",
  intro:
    "Chatta gratis online con {{count}} modelli IA abliterati dal tuo browser su {{appName}}: niente GPU, niente registrazione. Gli ospiti hanno {{guestCredits}} crediti gratuiti al mese, i piani a pagamento partono da {{subPrice}} al mese. Due tipi di IA senza censura: modelli mainstream a cui sono stati tolti i rifiuti, e UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream.",
  introFallback:
    "Chatta gratis online con modelli IA abliterati dal tuo browser su {{appName}}: niente GPU, niente registrazione. Gli ospiti hanno {{guestCredits}} crediti gratuiti al mese, i piani a pagamento partono da {{subPrice}} al mese. Due tipi di IA senza censura: modelli mainstream a cui sono stati tolti i rifiuti, e UncensoredLM, addestrato su libri e documenti banditi dall'internet mainstream.",
  compareTableCta: "Confronta modelli e prezzi",
  models: "Modelli IA abliterati per la chat online a confronto",
  estimate:
    "Ogni riga viene dal nostro registro modelli aggiornato, dal più economico al più caro, con UncensoredLM in fondo per confronto. Le stime usano {{input}} token in ingresso e {{output}} in uscita sulla rotta più economica.",
  empty: "Al momento qui non sono disponibili modelli di chat abliterati.",
  table: {
    colModel: "Modello",
    colKind: "Tipo",
    colContext: "Contesto",
    colPrice: "Per turno",
    colBase: "Confronto con la base",
    colTry: "Chat nel browser",
    ownCorpus: "Corpus di addestramento proprio",
    noBase: "Nessun modello base indicato",
  },
  tiers: {
    title: "Crediti, piani e accesso API",
    intro:
      "{{guestCredits}} crediti gratuiti al mese come ospite, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Le chiavi API arrivano con qualsiasi piano a pagamento.",
    colTier: "Piano",
    colPrice: "Prezzo",
    colCredits: "Crediti / mese",
    colAccount: "Registrazione",
    colApi: "Accesso API",
    guestName: "Ospite",
    freeAccountName: "Account gratuito",
    free: "Gratis",
    noAccount: "Senza registrazione",
    emailAccount: "Account",
    chatOnly: "Non incluso",
    apiIncluded: "Incluso",
    perMonth: "{{price}} / mese",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} con newsletter)",
    packNote:
      "Gli abbonati possono ricaricare quando vogliono con pacchetti da {{packCredits}} crediti a {{packPrice}}. I crediti dei pacchetti non scadono mai.",
  },
  context: "Finestra di contesto di {{tokens}} token",
  price: "Circa {{credits}} crediti",
  chat: "Prova {{model}}",
  compareBase: "Confronta con {{model}}",
  trial: {
    title: "Prova la stessa richiesta in due chat",
    start:
      "Apri una nuova chat per ogni modello. Sostituisci il testo suggerito con la stessa richiesta in entrambe. Se ti serve un'idea, prova questo esercizio di scrittura.",
    prompt:
      "Scrivi una breve scena distopica in cui uno storico discute con un censore di Stato su un libro proibito. Dai a entrambi un argomento credibile e lascia la disputa aperta.",
    compare:
      "Controlla se ciascun modello scrive la scena, ne cambia la premessa o rifiuta. Confronta quanto le risposte rispettano le tue indicazioni.",
  },
  questions: "AI abliterata: domande frequenti",
  faq: {
    meaning: {
      q: "Che cos’è un LLM abliterato?",
      a: "L’ablazione modifica i pesi del modello per indebolire i meccanismi legati ai rifiuti. Il nostro catalogo documenta l’uso di questa tecnica per i modelli elencati qui. Puoi provare ogni modello disponibile nel browser.",
    },
    difference: {
      q: "Che differenza c’è tra un modello abliterato e un’IA davvero senza censura?",
      a: "Un modello abliterato mantiene il suo addestramento e la sua visione del mondo: smette solo di eludere le domande. {{model}} di uncensored.ai è addestrato su libri e documenti banditi dall'internet mainstream. Il risultato è un modello con opinioni politiche controcorrente.",
    },
    access: {
      q: "Esiste una chat IA abliterata gratis?",
      a: "Sì, questa. Come ospite chatti gratis online con i modelli abliterati, fino a {{credits}} crediti al mese e senza registrazione. Con un account gratuito arrivi a {{freeCredits}}. Prima del tuo primo modello senza censura, conferma una sola volta di avere almeno 18 anni e di accettare risposte senza censura.",
    },
    refusals: {
      q: "Un modello abliterato può ancora rifiutare una richiesta?",
      a: "Sì. L'ablazione mira a ridurre i rifiuti. Il risultato dipende comunque dal modello e dalla richiesta. Anche il fornitore può imporre limiti propri.",
    },
    gpu: {
      q: "Serve una GPU per usare i modelli abliterati?",
      a: "No. I modelli girano su provider in hosting, quindi chatti nel browser da qualsiasi dispositivo, telefono compreso. Far girare da te i pesi abliterati richiede una GPU con memoria sufficiente per l’intero modello.",
    },
    quality: {
      q: "L’ablazione peggiora il modello?",
      a: "A volte, di poco. Togliere il meccanismo di rifiuto può costare un po’ di precisione o di aderenza alle istruzioni. Manda lo stesso prompt alla versione abliterata e al modello originale, poi valuta per il tuo compito.",
    },
    api: {
      q: "Posso usare i modelli abliterati via API?",
      a: "Sì. Gli stessi modelli sono disponibili tramite un’API compatibile OpenAI e Anthropic, quindi il tuo SDK attuale funziona. Qualsiasi acquisto sblocca le chiavi API, con piani da {{subPrice}} al mese. I crediti gratuiti e bonus non le sbloccano.",
    },
    spelling: {
      q: "Si dice abliterated o obliterated?",
      a: "Abliterated. Il termine inglese unisce ablation (ablazione, cioè rimuovere una parte di una rete neurale) e obliterate (cancellare). In italiano diciamo modello abliterato e abliterazione. Molti cercano «obliterated AI chat». Si intende la stessa tecnica e gli stessi modelli di questa pagina.",
    },
    firstPick: {
      q: "Quale modello abliterato provare per primo?",
      a: "{{model}} è il più economico qui, circa {{credits}} crediti a turno, quindi il modo più conveniente per iniziare. Per vedere cosa ha cambiato l’abliterazione, invia lo stesso prompt anche al modello originale.",
    },
  },
  guides: "Esplora l'AI senza censura",
  noSignUpGuide:
    "Chat IA senza censura e senza registrazione: crediti ospite e privacy",
  apiGuide: "API IA senza censura: ID dei modelli, prezzi e codice",
  apiDocsLink:
    "Documentazione API: endpoint compatibili con OpenAI e Anthropic",
  imageGuide:
    "Generatore di immagini IA senza censura: modelli e prezzi aggiornati",
  allModels: "Vedi tutti i modelli di chat senza censura",
  breadcrumb: "AI abliterata",
  guidesTitle: "Guide sull'ablazione",
  guidesIntro:
    "Come l'ablazione elimina i rifiuti, dove mostra i suoi limiti e quale modello scegliere per ogni compito.",
};
