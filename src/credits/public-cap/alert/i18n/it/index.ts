import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Avviso sul limite dei crediti gratuiti",
  action: "Controlla il consumo",
  description:
    "Thea invia un’email al team operativo quando il consumo di crediti gratuiti raggiunge l’80% o il 100% del limite giornaliero.",
  alertsSent: "Avvisi inviati",
  success: {
    title: "Consumo verificato",
    description: "Il controllo è terminato.",
  },
  errors: {
    failed: {
      title: "Impossibile controllare il consumo",
      description: "Consulta i log del server per risalire alla causa.",
    },
  },
};
