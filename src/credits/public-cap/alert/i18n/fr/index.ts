import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Alerte de quota gratuit",
  action: "Vérifier la consommation",
  description:
    "Thea envoie un e-mail à l’équipe technique dès que la consommation de crédits gratuits atteint 80 % ou 100 % du plafond quotidien.",
  alertsSent: "Alertes envoyées",
  success: {
    title: "Consommation vérifiée",
    description: "La vérification est terminée.",
  },
  errors: {
    failed: {
      title: "Impossible de vérifier la consommation",
      description:
        "Consultez les journaux du serveur pour en connaître la cause.",
    },
  },
};
