import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Stav platieb",
    titleShort: "Stav platieb",
    description:
      "Pošle mail na hi@ a thea@, keď sa platby otvárajú, ale nikto nezaplatí: aspoň 5 za 12 hodín bez úhrady alebo 24 hodín bez zaplatenej platby. Najviac jeden mail za 12 hodín.",
    tag: "Platby",
    container: {
      title: "Stav platieb",
      description: "Začaté a zaplatené platby, bez obnovení",
    },
    fields: {
      dryRun: {
        label: "Skúšobný beh",
        description: "Ukáže, čo by sa poslalo, bez mailu",
      },
    },
    response: {
      checkoutsStarted: "Začaté platby (12 h)",
      checkoutsPaid: "Zaplatené platby (12 h)",
      hoursSinceLastPaid: "Hodiny od poslednej zaplatenej platby",
      alertDelivery: "Upozornenie",
    },
    errors: {
      unauthorized: {
        title: "Neprihlásený",
        description: "Prihláste sa ako admin",
      },
      forbidden: {
        title: "Prístup zamietnutý",
        description: "Kontrolu platieb môžu spustiť len admini",
      },
      server: {
        title: "Chyba servera",
        description: "Kontrola nedokázala načítať platby",
      },
      unknown: {
        title: "Neznáma chyba",
        description: "Niečo sa pokazilo",
      },
      validation: {
        title: "Neplatný vstup",
        description: "Skontrolujte hodnotu skúšobného behu",
      },
    },
    success: {
      title: "Platby skontrolované",
      description: "Začaté a zaplatené platby porovnané",
    },
  },
  task: {
    name: "Stav platieb",
    description:
      "Každých 30 minút: upozornenie, keď sa platby prestanú dokončovať",
  },
};
