import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "kredity",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Vrátený podvodný nákup",
      chargeback: "Chargeback",
      duplicateGrant: "Duplicitné pripísanie",
      correction: "Oprava",
    },
  },
  post: {
    title: "Odobrať kredity",
    titleShort: "Odobrať kredity",
    description:
      "Vezmite kredity z účtu späť: celý zvyšok jedného balíka alebo zadanú sumu, odpočítanú najprv z najnovších balíkov. Zostatok nikdy neklesne pod 0. Každé odobratie sa zapíše do knihy pohybov aj do auditného záznamu.",
    fields: {
      userId: {
        label: "ID účtu",
        description: "Účet, ktorému kredity odoberáte",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID balíka",
        description:
          "Odoberie všetko, čo v balíku zostalo. Nechajte prázdne, ak chcete odobrať sumu.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Suma",
        description:
          "Koľko kreditov vziať späť, od najnovších balíkov. Nechajte prázdne, ak zadávate ID balíka.",
        placeholder: "500",
      },
      reason: {
        label: "Dôvod",
        description: "Uloží sa k pohybu aj do auditného záznamu",
      },
      note: {
        label: "Poznámka",
        description:
          "Voliteľný kontext pre audit, napríklad ID refundácie alebo tiketu",
        placeholder: "Refundácia Whop r_123",
      },
    },
    response: {
      revokedCredits: "Odobraté",
      requestedCredits: "Požadované",
      unrecoveredCredits: "Už minuté",
      balanceAfter: "Zostatok potom",
      packs: "Vyprázdnené balíky",
      packId: "Balík",
      revoked: "Odobraté",
      remaining: "Zostáva v balíku",
      message: "Výsledok",
    },
    widget: {
      hint: "S ID balíka sa vyprázdni presne ten balík, so sumou sa odpočítava najprv z najnovších. Provízie z odporúčaní sa menia len vtedy, keď zadáte ich balík.",
      submit: "Odobrať kredity",
      back: "Späť",
      done: "Odobratých {{revoked}} z {{requested}} kreditov. Zostatok teraz: {{balance}}.",
      partial:
        "{{unrecovered}} kreditov už bolo minutých a nedali sa vziať späť.",
      nothing: "Nie je čo odobrať: balíky sú už prázdne.",
    },
  },
  errors: {
    validation: {
      title: "Neplatný vstup",
      description: "Skontrolujte ID účtu, ID balíka a sumu",
    },
    unauthorized: {
      title: "Neprihlásený",
      description: "Prihláste sa ako admin, aby ste mohli odoberať kredity",
    },
    forbidden: {
      title: "Len pre adminov",
      description: "Kredity môžu odoberať len admini",
    },
    notFound: {
      title: "Nenájdené",
      description: "Účet alebo balík neexistuje",
    },
    conflict: {
      title: "Konflikt",
      description: "Zostatok sa medzitým zmenil. Skúste to znova.",
    },
    server: {
      title: "Chyba servera",
      description: "Kredity sa nepodarilo odobrať",
    },
    network: {
      title: "Chyba siete",
      description: "Požiadavka sa nedostala na server",
    },
    unknown: {
      title: "Neznáma chyba",
      description: "Niečo nečakane zlyhalo",
    },
    unsavedChanges: {
      title: "Neuložené zmeny",
      description: "Najprv zmeny uložte alebo zahoďte",
    },
    chooseOne: "Zadajte ID balíka alebo sumu, nie oboje",
    userNotFound: "Účet {{userId}} neexistuje",
    packNotFound: "Balík {{packId}} nepatrí k tomuto účtu",
    noActor: "Za týmto odobratím nestojí žiadny prihlásený admin",
  },
  success: {
    title: "Kredity odobraté",
    description: "Kniha pohybov a zostatok sú aktualizované",
  },
};
