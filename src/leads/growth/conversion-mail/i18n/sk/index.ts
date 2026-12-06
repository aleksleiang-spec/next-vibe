import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Ops upozornenia",
  template: {
    signup: {
      name: "Nová registrácia (ops)",
      description:
        "Ops mail ku každému novému účtu: zdroj, vstupná stránka, cesta registrácie a rizikové signály.",
    },
    subscription: {
      name: "Nové predplatné (ops)",
      description:
        "Ops mail k novým, vráteným, presunutým a zmeneným plánom so zdrojom a tržbami.",
    },
    pack: {
      name: "Nákup balíka kreditov (ops)",
      description:
        "Ops mail ku každému predaju balíka so zdrojom a celkovými tržbami.",
    },
  },
  title: {
    signup: "Nová registrácia",
    subscriptionNew: "Nové predplatné",
    subscriptionReturning: "Vracajúci sa predplatiteľ",
    subscriptionRenewal: "Predplatné obnovené",
    subscriptionSwitch: "Plán presunutý k novému poskytovateľovi",
    subscriptionChange: "Zmena plánu",
    pack: "Predaný balík kreditov",
  },
  subject: {
    signup:
      "Nová registrácia: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nové predplatné: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Návrat predplatného: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Obnovenie: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Presun: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Zmena plánu: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Balík: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Kto",
    source: "Odkiaľ prišiel",
    value: "Hodnota",
    risk: "Riziko",
  },
  row: {
    user: "Používateľ",
    offer: "Kúpil",
    payment: "Platba",
    previous: "Predtým",
    firstSource: "Prvý kontakt",
    landing: "Vstupná stránka",
    referrer: "Odkazujúca stránka",
    lastCampaign: "Posledný kontakt z kampane",
    lastPage: "Posledná stránka pred platbou",
    signupPath: "Registrácia",
    localeCountry: "Jazyk / krajina",
    device: "Zariadenie",
    timeline: "Časová os",
    purchases: "Predchádzajúce nákupy",
    revenue: "Celkové tržby",
    balance: "Zostatok kreditov",
    firstModel: "Prvý model",
    topModel: "Najpoužívanejší model",
    abuse: "Signály",
    admin: "Admin",
  },
  value: {
    signupAt: "registrácia {{date}}",
    paymentVia: "{{amount}} cez {{provider}}",
    none: "žiadne",
    unknown: "neznáme",
    noLanding: {
      api: "registrácia cez API alebo skript, bez návštevy v prehliadači",
      noVisit: "žiadna návšteva v prehliadači nezaznamenaná",
      noLead: "žiadny prepojený lead",
    },
    direct: "Priamo",
    firstVisit: "prvá návšteva {{date}}",
    signup: "registrácia +{{duration}}",
    payment: "platba +{{duration}}",
    purchases: "{{count}} pred týmto",
    topModel: "{{model}} ({{credits}} kreditov)",
    openUser: "Otvoriť používateľa",
    openBilling: "Fakturácia",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "vyhľadávač",
    ai: "AI asistent",
    referral: "odporúčací kód",
    campaign: "kampaň",
    website: "web",
    direct: "priamo",
  },
  abuse: {
    disposable: "jednorazová e-mailová doména",
    sharedNetwork: "zdieľa sieť s {{count}} ďalšími účtami",
    hosting: "hostingová / VPN sieť (ASN {{asn}})",
  },
  footer: "Interný ops mail. Žiadne IP adresy, e-mail maskovaný.",
};
