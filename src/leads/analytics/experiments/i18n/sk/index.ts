import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Všetky experimenty",
      modelStarterV1: "Štartovacie prompty modelov (v1)",
      pricingGuestSignupV1: "Karta hosťa na cenníku (v1)",
      lowCreditPackNudgeV1: "Upozornenie na balík pri nízkom zostatku (v1)",
      guestCreditWallV1: "Pomoc pri limite kreditov hosťa (v1)",
    },
    gateStatus: {
      underpowered: "Malá vzorka",
      instrumentationAlert: "Upozornenie merania",
      winner: "Víťaz",
      retire: "Ukončiť",
      keepRunning: "Pokračovať",
    },
  },
  get: {
    title: "Rastové experimenty",
    titleShort: "Experimenty",
    description:
      "Denné a súhrnné výsledky aktívnych experimentov: ľudské zobrazenia, kliknutia na CTA, dozreté konverzie, test SRM a 95 % intervaly spoľahlivosti.",
    fields: {
      experiment: {
        label: "Experiment",
        description: "Vyberte jeden experiment alebo zobrazte oba.",
      },
      startedAt: {
        label: "Začiatok (UTC)",
        description:
          "Časová značka ISO-8601 UTC. Predvolene nasadenie 2026-11-28 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Začiatok (UTC)",
      queriedAt: "Dotazované (UTC)",
      experiments: "Súhrn experimentov",
      daily: "Denný prehľad UTC",
    },
    errors: {
      unauthorized: {
        title: "Neautorizovaný prístup",
        description: "Prihláste sa ako administrátor.",
      },
      validation: {
        title: "Neplatné parametre",
        description: "Zadajte platný filter a čas začiatku ISO-8601.",
      },
      server: {
        title: "Chyba reportu",
        description: "Nepodarilo sa vypočítať report experimentov.",
      },
      unknown: {
        title: "Neznáma chyba",
        description: "Neočakávaná chyba pri načítaní výsledkov.",
      },
      network: {
        title: "Chyba siete",
        description: "Server nie je dostupný.",
      },
      forbidden: {
        title: "Prístup zamietnutý",
        description: "Vyžaduje sa prístup administrátora.",
      },
      notFound: {
        title: "Žiadne dáta",
        description: "Pre tento dopyt sa nenašli žiadne dáta.",
      },
      unsavedChanges: {
        title: "Neuložené zmeny",
        description: "Použite alebo zahoďte zmeny filtrov.",
      },
      conflict: {
        title: "Konflikt",
        description: "Dáta sa zmenili. Obnovte report.",
      },
    },
    success: {
      title: "Experimenty načítané",
      description: "Metriky experimentov vypočítané.",
    },
  },
  widget: {
    loading: "Načítavam metriky experimentov...",
    empty: "Žiadne zobrazenia od {{startedAt}}.",
    summaryTitle: "Porovnanie variantov",
    dailyTitle: "Denný prehľad (UTC)",
    colExperiment: "Experiment",
    colArm: "Variant",
    colDay: "Deň UTC",
    colRaw: "Hrubé",
    colHuman: "Ľudia",
    colCrossovers: "Prechody",
    colClicks: "Kliknutia CTA",
    colMature24h: "Zrelé 24h",
    colModelUse24h: "Použitie modelu 24h",
    colChat24h: "Prvý chat 24h",
    colMature7d: "Zrelé 7d",
    colSignups7d: "Registrácie (7d / poz.)",
    colPaidObs: "Platby (poz.)",
    colPackBuyers: "Kupujúci balíkov (7d / poz.)",
    colPackNetUsd: "Balíky netto USD",
    colPackRefunds: "Vrátenia balíkov",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Rozdiel {{lift}} (95 % IS {{low}} až {{high}})",
    noLiftYet: "Zatiaľ bez zrelých dát",
  },
};
