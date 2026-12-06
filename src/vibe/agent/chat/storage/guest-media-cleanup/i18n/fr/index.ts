import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Maintenance",
  },
  post: {
    title: "Nettoyage des fichiers incognito et invités",
    titleShort: "Conservation des fichiers",
    description:
      "Les fichiers des chats incognito et des outils utilisés en mode invité sont supprimés au bout de quatre mois. Le même délai s’applique aux fichiers incognito créés avec une session ouverte.",
    container: {
      title: "Nettoyage des fichiers incognito et invités",
      description: "Lancer ou prévisualiser le nettoyage",
    },
    fields: {
      batchSize: {
        label: "Suppressions max.",
        description:
          "Nombre maximum de fichiers supprimés par exécution. Le reste attend la prochaine exécution.",
      },
      dryRun: {
        label: "Simulation",
        description:
          "Compter et journaliser ce qui serait supprimé, sans rien supprimer",
      },
    },
    response: {
      cutoff: "Date limite",
      namespacesScanned: "Espaces de noms analysés",
      storedThreadNamespaces: "Fils enregistrés ignorés",
      filesScanned: "Fichiers analysés",
      eligibleFiles: "Fichiers à supprimer",
      eligibleBytes: "Octets à supprimer",
      filesDeleted: "Fichiers supprimés",
      bytesDeleted: "Octets supprimés",
      skippedTooNew: "Conservés : dans la durée de conservation",
      skippedUserOwned: "Conservés : appartiennent à un compte",
      skippedUnowned: "Conservés : sans propriétaire",
      skippedAccountLead: "Conservés : fichiers Studio liés à un compte",
      deferred: "Reportés à la prochaine exécution",
      failed: "Échecs",
      rowsDeleted: "Entrées Studio supprimées",
      scanComplete: "Analyse terminée",
      executionTimeMs: "Temps d'exécution (ms)",
    },
    success: {
      title: "Nettoyage terminé",
      description: "Vérification de la durée de conservation terminée",
    },
  },
  errors: {
    scheduledOnly:
      "Seule la tâche planifiée en production peut supprimer ces fichiers.",
    failed: "Le nettoyage des fichiers a échoué: {{error}}",
    server: {
      title: "Erreur de nettoyage",
      description: "Le nettoyage des fichiers a échoué",
    },
  },
  task: {
    name: "Nettoyage des fichiers incognito et invités",
    description:
      "Supprime chaque jour les fichiers dont le délai de conservation est écoulé, dans les chats incognito et les outils utilisés en mode invité.",
  },
};
