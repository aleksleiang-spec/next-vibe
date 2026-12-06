import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "Toutes les expériences",
      modelStarterV1: "Prompts de départ modèle (v1)",
      pricingGuestSignupV1: "Carte invité tarifs (v1)",
      lowCreditPackNudgeV1: "Rappel pack solde bas (v1)",
      guestCreditWallV1: "Aide au plafond crédits invité (v1)",
    },
    gateStatus: {
      underpowered: "Échantillon insuffisant",
      instrumentationAlert: "Alerte mesure",
      winner: "Gagnant",
      retire: "Arrêter",
      keepRunning: "Poursuivre",
    },
  },
  get: {
    title: "Expériences de croissance",
    titleShort: "Expériences",
    description:
      "Suivi quotidien et cumulé des expériences actives : expositions humaines, clics CTA, résultats matures, test SRM et intervalles à 95 %.",
    fields: {
      experiment: {
        label: "Expérience",
        description: "Filtrer sur un pilote ou afficher les deux ensemble.",
      },
      startedAt: {
        label: "Lancement (UTC)",
        description:
          "Horodatage ISO-8601 UTC. Par défaut le déploiement du 2026-11-28 à 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Lancement (UTC)",
      queriedAt: "Consulté (UTC)",
      experiments: "Résumé des expériences",
      daily: "Ventilation quotidienne UTC",
    },
    errors: {
      unauthorized: {
        title: "Non autorisé",
        description: "Connectez-vous en tant qu'administrateur.",
      },
      validation: {
        title: "Paramètres invalides",
        description: "Fournissez un filtre valide et une date ISO-8601.",
      },
      server: {
        title: "Échec du rapport",
        description: "Impossible de calculer le rapport des expériences.",
      },
      unknown: {
        title: "Erreur inconnue",
        description: "Erreur inattendue lors du chargement des résultats.",
      },
      network: {
        title: "Erreur réseau",
        description: "Serveur inaccessible.",
      },
      forbidden: {
        title: "Accès interdit",
        description: "Accès administrateur requis.",
      },
      notFound: {
        title: "Aucune donnée",
        description: "Aucune donnée trouvée pour cette requête.",
      },
      unsavedChanges: {
        title: "Modifications non enregistrées",
        description: "Appliquez ou annulez les filtres.",
      },
      conflict: {
        title: "Conflit",
        description: "Les données ont changé. Actualisez le rapport.",
      },
    },
    success: {
      title: "Expériences chargées",
      description: "Métriques calculées.",
    },
  },
  widget: {
    loading: "Chargement des métriques...",
    empty: "Aucune exposition enregistrée depuis {{startedAt}}.",
    summaryTitle: "Comparaison des variantes",
    dailyTitle: "Détail quotidien (UTC)",
    colExperiment: "Expérience",
    colArm: "Variante",
    colDay: "Jour UTC",
    colRaw: "Brut",
    colHuman: "Humains",
    colCrossovers: "Croisements",
    colClicks: "Clics CTA",
    colMature24h: "Matures 24h",
    colModelUse24h: "Usage modèle 24h",
    colChat24h: "Premier chat 24h",
    colMature7d: "Matures 7j",
    colSignups7d: "Inscriptions (7j / obs.)",
    colPaidObs: "Paiements (obs.)",
    colPackBuyers: "Acheteurs de packs (7j / obs.)",
    colPackNetUsd: "Packs net USD",
    colPackRefunds: "Remboursements packs",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Écart {{lift}} (IC 95 % {{low}} à {{high}})",
    noLiftYet: "Pas encore de résultat mature",
  },
};
