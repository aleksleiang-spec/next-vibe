import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Rapprocher NOWPayments",
    titleShort: "Rapprocher crypto",
    description:
      "Relit chez NOWPayments les paiements crypto non réglés et les termine par le même chemin qu'une IPN signée.",
    tag: "Paiements",
    container: {
      title: "Rapprocher NOWPayments",
      description:
        "Les commandes avec un ID de paiement enregistré sont vérifiées chez NOWPayments",
    },
    fields: {
      lookbackDays: {
        label: "Historique (jours)",
        description: "Uniquement les commandes des derniers jours",
      },
      limit: {
        label: "Commandes max.",
        description: "Nombre maximal de paiements lus par exécution",
      },
      dryRun: {
        label: "Simulation",
        description: "Compter seulement, ne rien modifier",
      },
    },
    response: {
      checkedCount: "Commandes vérifiées",
      updatedCount: "Commandes mises à jour",
      failedCount: "Requêtes échouées",
      dryRun: "Simulation",
    },
    errors: {
      unauthorized: {
        title: "Non autorisé",
        description: "Connectez-vous en tant qu'administrateur",
      },
      forbidden: {
        title: "Interdit",
        description:
          "Seuls les administrateurs peuvent rapprocher les paiements",
      },
      server: {
        title: "Erreur serveur",
        description: "Les paiements NOWPayments n'ont pas pu être rapprochés",
      },
      unknown: {
        title: "Erreur inconnue",
        description: "Une erreur est survenue",
      },
      validation: {
        title: "Saisie invalide",
        description: "Vérifiez les valeurs des jours et de la limite",
      },
    },
    success: {
      title: "Paiements rapprochés",
      description:
        "Les commandes crypto non réglées ont été vérifiées chez NOWPayments",
    },
  },
  task: {
    name: "Rapprocher NOWPayments",
    description:
      "Toutes les heures : les commandes crypto non réglées avec un ID de paiement enregistré sont relues chez NOWPayments",
  },
};
