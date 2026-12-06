import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Fiabilité",
  },

  get: {
    title: "Fiabilité de l'API",
    titleShort: "Fiabilité API",
    description:
      "Taux de réussite, latence et types d'échec des requêtes /v1, par modèle et par clé API.",
    hours: "Période (heures)",
    since: "Depuis",
    empty: "Aucune requête /v1 sur cette période.",
    successRateHint:
      "Le taux de réussite exclut les erreurs côté client (requête invalide, clé manquante, crédits épuisés).",
    totals: {
      requests: "Requêtes",
      ok: "Réussies",
      successRate: "Taux de réussite",
      p50Ms: "p50 total",
      p95Ms: "p95 total",
      ttftP50Ms: "p50 premier token",
      ttftP95Ms: "p95 premier token",
      latency: "p50 / p95 total",
      firstToken: "p50 / p95 premier token",
      credits: "Crédits facturés",
    },
    sections: {
      models: "Par modèle",
      keys: "Par clé API",
      errors: "Échecs par type",
    },
    columns: {
      model: "Modèle",
      provider: "Fournisseur",
      key: "Clé API",
      user: "Compte",
      requests: "Requêtes",
      successRate: "Réussite",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 premier token",
      ttftP95Ms: "p95 premier token",
      retries: "Relances",
      topErrorClass: "Échec principal",
      status: "Statut",
      errorClass: "Type",
      errorCode: "Code",
      count: "Nombre",
      credits: "Crédits",
    },
    success: {
      title: "Rapport chargé",
      description: "Résultats /v1 pour la période choisie.",
    },
  },

  cleanup: {
    title: "Supprimer les anciens résultats /v1",
    titleShort: "Purge des résultats",
    description:
      "Supprime les lignes de résultats des requêtes /v1 plus anciennes que la durée de conservation.",
    taskName: "Purge des résultats /v1",
    taskDescription:
      "Chaque jour : supprime les lignes de résultats /v1 au-delà de la durée de conservation.",
    deleted: "Lignes supprimées",
    retentionDays: "Conservation (jours)",
    success: {
      title: "Purge terminée",
      description: "Les anciennes lignes de résultats ont été supprimées.",
    },
  },

  capAlert: {
    title: "Alerte plafond journalier fournisseur",
    titleShort: "Alerte plafond",
    description:
      "Prévient l'équipe ops par mail dès qu'une clé fournisseur atteint 80 % ou 100 % de son plafond de dépenses journalier. Un mail par fournisseur, seuil et jour UTC.",
    taskName: "Alerte plafond journalier fournisseur",
    taskDescription:
      "Toutes les 15 minutes : compare les dépenses du jour inscrites au registre, par fournisseur, au plafond journalier de sa clé.",
    alertsSent: "Alertes envoyées",
    providersChecked: "Fournisseurs vérifiés",
    success: {
      title: "Plafonds vérifiés",
      description:
        "Les dépenses des fournisseurs ont été comparées aux plafonds journaliers.",
    },
  },

  errors: {
    validation: {
      title: "Saisie invalide",
      description: "Vérifiez les valeurs et réessayez.",
    },
    network: {
      title: "Erreur réseau",
      description: "La requête n'a pas atteint le serveur.",
    },
    unauthorized: {
      title: "Connexion requise",
      description: "Connectez-vous en tant qu'admin pour continuer.",
    },
    forbidden: {
      title: "Accès refusé",
      description: "Réservé aux admins.",
    },
    notFound: {
      title: "Introuvable",
      description: "Aucun résultat.",
    },
    server: {
      title: "Erreur serveur",
      description: "Impossible de charger ou de modifier les résultats.",
    },
    unknown: {
      title: "Erreur inconnue",
      description: "Un problème inattendu est survenu.",
    },
    unsavedChanges: {
      title: "Modifications non enregistrées",
      description: "Enregistrez ou annulez d'abord vos modifications.",
    },
    conflict: {
      title: "Conflit",
      description: "Les données ont changé entre-temps.",
    },
  },
};
