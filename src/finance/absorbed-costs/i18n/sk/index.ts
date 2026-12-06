import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Náklady poskytovateľov, ktoré nesieme sami",
  titleShort: "Nesieme sami",
  description:
    "Čo poskytovatelia vyúčtovali za pokusy o generovanie, ktoré sme žiadnemu používateľovi neúčtovali, podľa dňa UTC a poskytovateľa.",
  tag: "Financie",
  fields: {
    days: {
      label: "Dni",
      description: "Zobrazené dni UTC vrátane dneška (1 až 90)",
    },
  },
  response: {
    windowFrom: "Od (UTC)",
    windowTo: "Do (UTC)",
    totalAbsorbedUsd: "Nesieme sami",
    totalAttempts: "Neúčtované pokusy",
    sharePct: "Podiel na nákladoch pokusov",
    unsettledAttempts: "Čakajú na kontrolu v evidencii",
    days: "Podľa dňa a poskytovateľa",
    models: "Dotknuté modely",
  },
  widget: {
    range: "{{days}} dní",
    loading: "Načítavam náklady, ktoré nesieme sami",
    window: "Od {{from}} do {{to}} (UTC)",
    shareHint:
      "Náklady, ktoré nesieme sami, vydelené nákladmi všetkých skontrolovaných pokusov",
    unsettledHint:
      "Zúčtovacia úloha ich skontroluje približne 2 hodiny po skončení",
    columns: {
      day: "Deň (UTC)",
      provider: "Poskytovateľ",
      model: "Model",
      absorbed: "Nesieme sami",
      attempts: "Pokusy",
      share: "Podiel",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Pokusy: {{attempts}} · podiel: {{share}}",
    empty: {
      title: "V tomto období žiadne náklady, ktoré nesieme sami",
      message:
        "Každý skontrolovaný pokus sa dostal do evidencie používateľa, alebo ešte žiadny nebol zaznamenaný.",
    },
    scope:
      "Nesieme sami: poskytovateľ pokus vyúčtoval, ale žiadny záznam v evidencii ho používateľovi nezaúčtoval. Ide o prerušenia pred prvým chunkom, opakovania cez guard, neúspešné mediálne úlohy a neúčtované embeddingy. Sumy v USD poskytovateľa pred našou prirážkou. Finančné upozornenia a strážca marže ich počítajú popri evidencii.",
  },
  success: {
    title: "Náklady, ktoré nesieme sami, načítané",
    description: "Neúčtované pokusy poskytovateľov podľa dňa a poskytovateľa",
  },
  errors: {
    validation: {
      title: "Skontrolujte obdobie",
      description: "Vyberte 1 až 90 dní.",
    },
    forbidden: {
      title: "Vyžaduje sa prístup administrátora",
      description: "Náklady poskytovateľov vidia iba administrátori.",
    },
    server: {
      title:
        "Náklady poskytovateľov, ktoré nesieme sami, sa nepodarilo načítať",
      description: "Načítajte prehľad znova.",
    },
  },
};
