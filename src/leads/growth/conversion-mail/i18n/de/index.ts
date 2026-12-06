import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Ops-Benachrichtigungen",
  template: {
    signup: {
      name: "Neue Registrierung (Ops)",
      description:
        "Ops-Mail zu jedem neuen Konto: Quelle, Einstiegsseite, Registrierungsweg und Risikosignale.",
    },
    subscription: {
      name: "Neues Abo (Ops)",
      description:
        "Ops-Mail zu neuen, wiederkehrenden, umgezogenen und geänderten Abos mit Herkunft und Umsatz.",
    },
    pack: {
      name: "Credit-Paket-Kauf (Ops)",
      description:
        "Ops-Mail zu jedem Credit-Paket-Verkauf mit Herkunft und Gesamtumsatz.",
    },
  },
  title: {
    signup: "Neue Registrierung",
    subscriptionNew: "Neues Abo",
    subscriptionReturning: "Wiederkehrender Abonnent",
    subscriptionRenewal: "Abo verlängert",
    subscriptionSwitch: "Abo zu neuem Anbieter umgezogen",
    subscriptionChange: "Abo geändert",
    pack: "Credit-Paket verkauft",
  },
  subject: {
    signup:
      "Neue Registrierung: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Neues Abo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Wieder-Abo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Verlängerung: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Umzug: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Planwechsel: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Paket: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Wer",
    source: "Herkunft",
    value: "Wert",
    risk: "Risiko",
  },
  row: {
    user: "Nutzer",
    offer: "Gekauft",
    payment: "Zahlung",
    previous: "Vorher",
    firstSource: "Erstkontakt",
    landing: "Einstiegsseite",
    referrer: "Verweis",
    lastCampaign: "Letzter Kampagnenkontakt",
    lastPage: "Letzte Seite vor dem Kauf",
    signupPath: "Registrierung",
    localeCountry: "Sprache / Land",
    device: "Gerät",
    timeline: "Zeitachse",
    purchases: "Frühere Käufe",
    revenue: "Gesamtumsatz",
    balance: "Credit-Guthaben",
    firstModel: "Erstes Modell",
    topModel: "Meistgenutztes Modell",
    abuse: "Signale",
    admin: "Admin",
  },
  value: {
    signupAt: "Registrierung {{date}}",
    paymentVia: "{{amount}} über {{provider}}",
    none: "keine",
    unknown: "unbekannt",
    noLanding: {
      api: "API- oder Skript-Signup, kein Browserbesuch",
      noVisit: "kein Browserbesuch erfasst",
      noLead: "kein Lead verknüpft",
    },
    direct: "Direkt",
    firstVisit: "Erstbesuch {{date}}",
    signup: "Registrierung +{{duration}}",
    payment: "Zahlung +{{duration}}",
    purchases: "{{count}} vor diesem",
    topModel: "{{model}} ({{credits}} Credits)",
    openUser: "Nutzer öffnen",
    openBilling: "Abrechnung",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "Suche",
    ai: "KI-Assistent",
    referral: "Empfehlungscode",
    campaign: "Kampagne",
    website: "Webseite",
    direct: "direkt",
  },
  abuse: {
    disposable: "Wegwerf-Maildomain",
    sharedNetwork: "teilt ein Netzwerk mit {{count}} anderen Konten",
    hosting: "Hosting- / VPN-Netz (ASN {{asn}})",
  },
  footer: "Interne Ops-Mail. Keine IP-Adressen, E-Mail maskiert.",
};
