import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} in {{count}} fatti",
  intro:
    "La versione breve. Ogni numero viene letto in tempo reale dal nostro catalogo modelli e dal listino prezzi.",
  facts: {
    what: "{{appName}} è una piattaforma di chat AI senza censura: {{modelCount}} modelli di chat da {{labCount}} laboratori in un solo account ({{currentCount}} attuali: {{mainstream}} mainstream, {{open}} open, {{uncensored}} senza censura), più {{mediaCount}} modelli di immagini, video, musica e voce con gli stessi crediti.",
    filter:
      "Il livello di filtro lo scegli tu: il modello per chat, persino per messaggio. I modelli senza censura si sbloccano dopo una conferma una tantum di maggiore età (18+), senza nessun livello di rifiuti nostro in aggiunta. I modelli mainstream mantengono i filtri del loro produttore.",
    kinds:
      "Due tipi di senza censura. {{refusalsRemoved}} modelli sono modelli mainstream o open a cui sono stati tolti i rifiuti (abliterati o con fine-tuning): stesso addestramento, rispondono e basta. UncensoredLM è addestrato su libri e documenti banditi dall'internet mainstream, e il risultato è un modello con opinioni politiche controcorrente.",
    kindsRefusalsOnly:
      "Qui senza censura significa modelli mainstream o open a cui sono stati tolti i rifiuti (abliterati o con fine-tuning): stesso addestramento, rispondono e basta.",
    free: "Gratis ogni mese, senza carta: {{guestCredits}} crediti senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con un account gratuito e l'iscrizione alla newsletter confermata.",
    plans:
      "Piani: {{planList}} al mese, da {{subCredits}} crediti. 1 credito = {{creditValue}}, e ogni pagina modello mostra il prezzo per messaggio.",
    packs:
      "I pacchetti di crediti ({{packPrice}} per {{packCredits}} crediti) ricaricano un abbonamento attivo e non scadono mai.",
    api: "API: endpoint compatibili con OpenAI e Anthropic per chat, immagini, video, voce e musica su {{apiBaseUrl}}. Qualsiasi piano la sblocca, da {{apiSubPrice}} al mese. I crediti gratuiti no.",
    payment: "Pagamento: {{payment}}.",
    privacy:
      "Privacy: account, chat e file stanno sui nostri server in Germania. Le chat in incognito restano nel tuo browser. Nessun tracker di terze parti, nessun pixel pubblicitario.",
    openSource:
      "Fondato nel {{foundedYear}}. Open source: MIT per l'app, GPL-3.0 per il core del framework next-vibe. Self-hosting con git clone, bun install e vibe dev. La configurazione avviene nel browser.",
  },
  payment: {
    stripe: "carta tramite Stripe",
    whop: "carta tramite Whop",
    nowpayments: "cripto tramite NOWPayments",
    nowpaymentsCards: "cripto e carta tramite NOWPayments",
  },
};
