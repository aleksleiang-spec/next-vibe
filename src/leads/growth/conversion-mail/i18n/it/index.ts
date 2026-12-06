import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Notifiche ops",
  template: {
    signup: {
      name: "Nuova registrazione (ops)",
      description:
        "Mail ops per ogni nuovo account: fonte, pagina di arrivo, percorso di registrazione e segnali di rischio.",
    },
    subscription: {
      name: "Nuovo abbonamento (ops)",
      description:
        "Mail ops per piani nuovi, di ritorno, migrati e modificati con fonte e ricavi.",
    },
    pack: {
      name: "Acquisto pacchetto crediti (ops)",
      description:
        "Mail ops per ogni vendita di pacchetti con fonte e ricavi totali.",
    },
  },
  title: {
    signup: "Nuova registrazione",
    subscriptionNew: "Nuovo abbonamento",
    subscriptionReturning: "Abbonato di ritorno",
    subscriptionRenewal: "Abbonamento rinnovato",
    subscriptionSwitch: "Piano migrato a un nuovo provider",
    subscriptionChange: "Cambio piano",
    pack: "Pacchetto crediti venduto",
  },
  subject: {
    signup:
      "Nuova registrazione: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nuovo abbo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Ritorno abbo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Rinnovo: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Migrazione: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Cambio piano: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Pacchetto: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Chi",
    source: "Da dove arriva",
    value: "Valore",
    risk: "Rischio",
  },
  row: {
    user: "Utente",
    offer: "Acquistato",
    payment: "Pagamento",
    previous: "Prima",
    firstSource: "Primo contatto",
    landing: "Pagina di arrivo",
    referrer: "Referrer",
    lastCampaign: "Ultimo contatto da campagna",
    lastPage: "Ultima pagina prima del pagamento",
    signupPath: "Registrazione",
    localeCountry: "Lingua / paese",
    device: "Dispositivo",
    timeline: "Cronologia",
    purchases: "Acquisti precedenti",
    revenue: "Ricavi totali",
    balance: "Saldo crediti",
    firstModel: "Primo modello",
    topModel: "Modello più usato",
    abuse: "Segnali",
    admin: "Admin",
  },
  value: {
    signupAt: "registrazione {{date}}",
    paymentVia: "{{amount}} tramite {{provider}}",
    none: "nessuno",
    unknown: "sconosciuto",
    noLanding: {
      api: "registrazione via API o script, nessuna visita da browser",
      noVisit: "nessuna visita da browser registrata",
      noLead: "nessun lead collegato",
    },
    direct: "Diretto",
    firstVisit: "prima visita {{date}}",
    signup: "registrazione +{{duration}}",
    payment: "pagamento +{{duration}}",
    purchases: "{{count}} prima di questo",
    topModel: "{{model}} ({{credits}} crediti)",
    openUser: "Apri utente",
    openBilling: "Fatturazione",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "motore di ricerca",
    ai: "assistente IA",
    referral: "codice referral",
    campaign: "campagna",
    website: "sito web",
    direct: "diretto",
  },
  abuse: {
    disposable: "dominio email usa e getta",
    sharedNetwork: "condivide la rete con altri {{count}} account",
    hosting: "rete hosting / VPN (ASN {{asn}})",
  },
  footer: "Mail ops interna. Nessun indirizzo IP, email mascherata.",
};
