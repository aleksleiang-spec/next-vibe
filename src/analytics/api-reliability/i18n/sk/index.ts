import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Spoľahlivosť",
  },

  get: {
    title: "Spoľahlivosť API",
    titleShort: "Spoľahlivosť API",
    description:
      "Úspešnosť, latencia a triedy chýb požiadaviek /v1 podľa modelu a API kľúča.",
    hours: "Obdobie (hodiny)",
    since: "Od",
    empty: "V tomto období nie sú žiadne požiadavky /v1.",
    successRateHint:
      "Do úspešnosti sa nezapočítavajú chyby na strane klienta (chybná požiadavka, chýbajúci kľúč, žiadne kredity).",
    totals: {
      requests: "Požiadavky",
      ok: "Úspešné",
      successRate: "Úspešnosť",
      p50Ms: "p50 celkovo",
      p95Ms: "p95 celkovo",
      ttftP50Ms: "p50 prvý token",
      ttftP95Ms: "p95 prvý token",
      latency: "p50 / p95 celkovo",
      firstToken: "p50 / p95 prvý token",
      credits: "Účtované kredity",
    },
    sections: {
      models: "Podľa modelu",
      keys: "Podľa API kľúča",
      errors: "Chyby podľa triedy",
    },
    columns: {
      model: "Model",
      provider: "Poskytovateľ",
      key: "API kľúč",
      user: "Účet",
      requests: "Požiadavky",
      successRate: "Úspešnosť",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 prvý token",
      ttftP95Ms: "p95 prvý token",
      retries: "Opakovania",
      topErrorClass: "Najčastejšia chyba",
      status: "Stav",
      errorClass: "Trieda",
      errorCode: "Kód",
      count: "Počet",
      credits: "Kredity",
    },
    success: {
      title: "Prehľad načítaný",
      description: "Výsledky /v1 za zvolené obdobie.",
    },
  },

  cleanup: {
    title: "Zmazať staré záznamy výsledkov /v1",
    titleShort: "Čistenie výsledkov",
    description:
      "Zmaže záznamy výsledkov požiadaviek /v1 staršie ako doba uchovávania.",
    taskName: "Čistenie výsledkov /v1",
    taskDescription:
      "Denne: zmaže záznamy výsledkov /v1 po uplynutí doby uchovávania.",
    deleted: "Zmazané záznamy",
    retentionDays: "Uchovávanie (dni)",
    success: {
      title: "Vyčistené",
      description: "Staré záznamy výsledkov boli zmazané.",
    },
  },

  capAlert: {
    title: "Upozornenie na denný limit poskytovateľa",
    titleShort: "Upozornenie na limit",
    description:
      "Pošle e-mail tímu ops, keď kľúč poskytovateľa dosiahne 80 % alebo 100 % denného limitu výdavkov. Jeden e-mail na poskytovateľa, prah a deň v UTC.",
    taskName: "Upozornenie na denný limit poskytovateľa",
    taskDescription:
      "Každých 15 minút: porovná dnešné výdavky z ledgera pre každého poskytovateľa s denným limitom jeho kľúča.",
    alertsSent: "Odoslané upozornenia",
    providersChecked: "Skontrolovaní poskytovatelia",
    success: {
      title: "Limity skontrolované",
      description: "Výdavky poskytovateľov sa porovnali s dennými limitmi.",
    },
  },

  errors: {
    validation: {
      title: "Neplatný vstup",
      description: "Skontrolujte hodnoty a skúste to znova.",
    },
    network: {
      title: "Chyba siete",
      description: "Požiadavka sa nedostala na server.",
    },
    unauthorized: {
      title: "Vyžaduje sa prihlásenie",
      description: "Pokračujte prihlásením ako admin.",
    },
    forbidden: {
      title: "Bez prístupu",
      description: "Len pre adminov.",
    },
    notFound: {
      title: "Nenájdené",
      description: "Nič sa nenašlo.",
    },
    server: {
      title: "Chyba servera",
      description: "Údaje o výsledkoch sa nepodarilo načítať ani zmeniť.",
    },
    unknown: {
      title: "Neznáma chyba",
      description: "Stalo sa niečo neočakávané.",
    },
    unsavedChanges: {
      title: "Neuložené zmeny",
      description: "Najprv zmeny uložte alebo zahoďte.",
    },
    conflict: {
      title: "Konflikt",
      description: "Údaje sa medzitým zmenili.",
    },
  },
};
