import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leady",
    analytics: "analytika",
  },
  enums: {
    groupBy: {
      landingPage: "Vstupná stránka",
      signupPage: "Stránka registrácie",
      firstModel: "Prvý model",
    },
  },
  get: {
    title: "Vstupné stránky",
    titleShort: "Vstupné stránky",
    description:
      "Registrácie a prvé nákupy podľa prvej vstupnej stránky, stránky registrácie alebo prvého modelu za zvolené obdobie. Bez jazykovej predpony a parametrov: /de-DE/story aj /en-US/story sa rátajú ako /story.",
    fields: {
      groupBy: {
        label: "Zoskupiť podľa",
        description:
          "Prvá vstupná stránka, stránka, kde prebehla registrácia, alebo model prvej správy v chate.",
      },
      limit: {
        label: "Riadky",
        description:
          "Koľko riadkov vrátiť, zoradených podľa registrácií (predvolene 30).",
      },
    },
    response: {
      window: "Obdobie",
      groupByUsed: "Zoskupené podľa",
      limitUsed: "Riadky",
      kpis: "Súčty",
      rows: "Riadky",
    },
    errors: {
      unauthorized: {
        title: "Neprihlásený",
        description: "Prihláste sa ako admin.",
      },
      validation: {
        title: "Neplatné filtre",
        description: "Skontrolujte obdobie, zoskupenie a počet riadkov.",
      },
      server: {
        title: "Prehľad zlyhal",
        description: "Prehľad vstupných stránok sa nepodarilo vypočítať.",
      },
      unknown: {
        title: "Neznáma chyba",
        description: "Niečo sa pokazilo.",
      },
      network: {
        title: "Chyba siete",
        description: "Server je nedostupný.",
      },
      forbidden: {
        title: "Prístup zamietnutý",
        description: "Len pre adminov.",
      },
      notFound: {
        title: "Nenájdené",
        description: "Žiadne údaje pre prehľad.",
      },
      unsavedChanges: {
        title: "Neuložené zmeny",
        description: "Použite alebo zahoďte zmeny filtrov.",
      },
      conflict: {
        title: "Konflikt",
        description: "Údaje sa zmenili. Načítajte znova.",
      },
    },
    success: {
      title: "Prehľad pripravený",
      description: "Prehľad vstupných stránok načítaný.",
    },
  },
  widget: {
    loading: "Rátame registrácie na stránku...",
    subtitle:
      "Ktorá stránka priviedla účty, ktoré sa registrujú a platia. Jeden riadok na stránku naprieč všetkými jazykmi.",
    dimension: {
      landingPage: "Vstupná stránka",
      signupPage: "Stránka registrácie",
      firstModel: "Prvý model",
    },
    none: {
      landingPage: "Vstupná stránka nezaznamenaná",
      signupPage: "Stránka registrácie nezaznamenaná",
      firstModel: "Model nezaznamenaný",
    },
    signups: "Registrácie",
    signupsHint: "Účty vytvorené v období",
    paidSignups: "Platiace registrácie",
    paidSignupsHint: "Registrácie z obdobia, ktoré už zaplatili",
    firstPurchases: "Prvé nákupy",
    firstPurchasesHint: "Prvá platba v období bez ohľadu na dátum registrácie",
    payRate: "Podiel platiacich",
    coverage: "Priradené",
    coverageHint: "Registrácie so zaznamenanou stránkou",
    coverageModelHint:
      "Registrácie so zaznamenaným prvým modelom. Zaznamenáva sa od 5. 12. 2026.",
    tableTitle: "Top {{count}} podľa: {{dimension}}",
    tableSubtitle:
      "Zoradené podľa registrácií. Podiel platiacich = platiace registrácie / registrácie v tom istom riadku.",
    empty: "V tomto období žiadne registrácie ani prvé nákupy.",
  },
};
