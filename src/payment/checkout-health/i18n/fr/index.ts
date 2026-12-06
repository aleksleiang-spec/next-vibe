import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Santé des paiements",
    titleShort: "Santé paiements",
    description:
      "Prévient hi@ et thea@ quand des paiements s’ouvrent sans que personne ne paie : 5 ou plus en 12 heures sans aucun encaissement, ou 24 heures sans paiement réussi. Un mail au plus toutes les 12 heures.",
    tag: "Paiements",
    container: {
      title: "Santé des paiements",
      description: "Paiements ouverts et encaissés, hors renouvellements",
    },
    fields: {
      dryRun: {
        label: "Simulation",
        description: "Montrer ce qui serait envoyé, sans mail",
      },
    },
    response: {
      checkoutsStarted: "Paiements ouverts (12 h)",
      checkoutsPaid: "Paiements encaissés (12 h)",
      hoursSinceLastPaid: "Heures depuis le dernier paiement encaissé",
      alertDelivery: "Alerte",
    },
    errors: {
      unauthorized: {
        title: "Non connecté",
        description: "Connectez-vous en admin pour lancer ce contrôle",
      },
      forbidden: {
        title: "Accès refusé",
        description: "Seuls les admins peuvent lancer ce contrôle",
      },
      server: {
        title: "Erreur serveur",
        description: "Le contrôle n’a pas pu lire les paiements",
      },
      unknown: {
        title: "Erreur inconnue",
        description: "Un problème est survenu",
      },
      validation: {
        title: "Saisie invalide",
        description: "Vérifiez la valeur de simulation",
      },
    },
    success: {
      title: "Paiements contrôlés",
      description: "Paiements ouverts et encaissés comparés",
    },
  },
  task: {
    name: "Santé des paiements",
    description:
      "Toutes les 30 minutes : alerte quand les paiements ne passent plus",
  },
};
