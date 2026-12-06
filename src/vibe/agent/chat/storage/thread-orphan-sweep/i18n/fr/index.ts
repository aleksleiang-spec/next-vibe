import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Maintenance",
  },
  post: {
    title: "Fichiers des discussions supprimées",
    titleShort: "Nettoyage des fichiers",
    description:
      "Repère les fichiers dont la discussion n'existe plus et les supprime. Toujours pour les discussions marquées supprimées, sur demande explicite pour les fichiers non rattachés.",
    container: {
      title: "Fichiers des discussions supprimées",
      description: "Vérifier ou supprimer les fichiers restants",
    },
    fields: {
      dryRun: {
        label: "Simulation",
        description: "Compter les fichiers orphelins sans rien supprimer",
      },
      includeUntracked: {
        label: "Inclure les non rattachés",
        description:
          "Supprimer aussi les fichiers de compte dans les dossiers qu'aucune discussion, aucun résultat Studio ni aucune tâche API ne référence",
      },
      minAgeDays: {
        label: "Âge minimum (jours)",
        description:
          "Les fichiers non rattachés doivent avoir au moins cet âge",
      },
      maxNamespaces: {
        label: "Dossiers max. par passage",
        description: "Arrêter la suppression après ce nombre de dossiers",
      },
    },
    response: {
      namespacesScanned: "Dossiers analysés",
      storedThreads: "Discussions existantes",
      tombstonedOrphans: "Discussions supprimées avec fichiers",
      untrackedOrphans: "Dossiers non rattachés",
      skipped: "Dossiers ignorés",
      filesMatched: "Fichiers orphelins",
      bytesMatched: "Octets orphelins",
      namespacesDeleted: "Dossiers vidés",
      filesDeleted: "Fichiers supprimés",
      bytesDeleted: "Octets supprimés",
      failed: "Échecs",
      limitReached: "Limite atteinte",
      scanComplete: "Analyse complète",
      executionTimeMs: "Durée (ms)",
    },
    success: {
      title: "Nettoyage terminé",
      description: "Le nettoyage des fichiers est terminé",
    },
  },
  errors: {
    failed: "Échec du nettoyage des fichiers : {{error}}",
    server: {
      title: "Erreur de nettoyage",
      description: "Le nettoyage des fichiers a échoué",
    },
  },
  task: {
    name: "Fichiers des discussions supprimées",
    description:
      "Suppression quotidienne des fichiers des discussions supprimées sur cette instance",
  },
};
