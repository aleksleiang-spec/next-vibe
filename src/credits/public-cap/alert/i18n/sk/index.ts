import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Upozornenie na limit bezplatných kreditov",
  action: "Skontrolovať čerpanie",
  description:
    "Keď sa vyčerpá 80 % alebo 100 % denného limitu bezplatných kreditov, Thea pošle prevádzkovému tímu e-mail.",
  alertsSent: "Odoslané upozornenia",
  success: {
    title: "Čerpanie je skontrolované",
    description: "Kontrola sa skončila.",
  },
  errors: {
    failed: {
      title: "Čerpanie sa nepodarilo skontrolovať",
      description: "Príčinu nájdete v záznamoch servera.",
    },
  },
};
