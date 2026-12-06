import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Facturation",
  },
  post: {
    title: "Rapprochement des coûts fournisseur",
    titleShort: "Coûts fournisseur",
    description:
      "Récupère le coût réel OpenRouter des requêtes terminées avant l'arrivée de leur coût (arrêtées, échouées, renvoyées) et indique lesquelles figurent dans le registre des crédits. Aucun utilisateur n'est facturé ici.",
    container: {
      title: "Rapprochement des coûts fournisseur",
      description: "Consulter les coûts de génération en attente",
    },
    fields: {
      batchSize: {
        label: "Requêtes max.",
        description: "Nombre maximal de requêtes traitées par passage",
      },
      dryRun: {
        label: "Simulation",
        description:
          "Compter les requêtes dues sans rien consulter ni modifier",
      },
    },
    response: {
      claimed: "Requêtes dues",
      settled: "Coût connu",
      lookedUp: "Consultées chez OpenRouter",
      retrying: "Nouvel essai plus tard",
      notFound: "Jamais facturées",
      failed: "Consultation abandonnée",
      ledgered: "Dans le registre",
      absorbedCostUsd: "Coût hors registre ($)",
      executionTimeMs: "Durée d'exécution (ms)",
    },
    success: {
      title: "Coûts rapprochés",
      description: "Coûts de génération en attente consultés",
    },
  },
  errors: {
    failed: "Échec du rapprochement des coûts fournisseur : {{error}}",
    server: {
      title: "Erreur de rapprochement",
      description: "Le rapprochement des coûts fournisseur a échoué",
    },
  },
  task: {
    name: "Rapprochement des coûts fournisseur",
    description:
      "Toutes les 10 minutes : récupère le coût réel OpenRouter des requêtes terminées sans coût",
  },
};
