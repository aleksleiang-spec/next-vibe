import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytique",
  },
  enums: {
    groupBy: {
      landingPage: "Page d'arrivée",
      signupPage: "Page d'inscription",
      firstModel: "Premier modèle",
    },
  },
  get: {
    title: "Pages d'arrivée",
    titleShort: "Pages d'arrivée",
    description:
      "Inscriptions et premiers achats par première page d'arrivée, page d'inscription ou premier modèle sur une période. Préfixe de langue et paramètres retirés : /de-DE/story et /en-US/story comptent comme /story.",
    fields: {
      groupBy: {
        label: "Regrouper par",
        description:
          "Première page d'arrivée, page où l'inscription a eu lieu, ou modèle du premier message de chat.",
      },
      limit: {
        label: "Lignes",
        description:
          "Nombre de lignes, classées par inscriptions (30 par défaut).",
      },
    },
    response: {
      window: "Période",
      groupByUsed: "Regroupé par",
      limitUsed: "Lignes",
      kpis: "Totaux",
      rows: "Lignes",
    },
    errors: {
      unauthorized: {
        title: "Non autorisé",
        description: "Connectez-vous en admin.",
      },
      validation: {
        title: "Filtres invalides",
        description:
          "Vérifiez la période, le regroupement et le nombre de lignes.",
      },
      server: {
        title: "Rapport en échec",
        description: "Le rapport des pages d'arrivée n'a pas pu être calculé.",
      },
      unknown: {
        title: "Erreur inconnue",
        description: "Une erreur s'est produite.",
      },
      network: {
        title: "Erreur réseau",
        description: "Serveur injoignable.",
      },
      forbidden: {
        title: "Accès refusé",
        description: "Réservé aux admins.",
      },
      notFound: {
        title: "Introuvable",
        description: "Aucune donnée de rapport.",
      },
      unsavedChanges: {
        title: "Modifications non appliquées",
        description: "Appliquez ou annulez vos filtres.",
      },
      conflict: {
        title: "Conflit",
        description: "Les données ont changé. Rechargez.",
      },
    },
    success: {
      title: "Rapport prêt",
      description: "Rapport des pages d'arrivée chargé.",
    },
  },
  widget: {
    loading: "Comptage des inscriptions par page...",
    subtitle:
      "Quelle page a amené les comptes qui s'inscrivent et paient. Une ligne par page, toutes langues confondues.",
    dimension: {
      landingPage: "Page d'arrivée",
      signupPage: "Page d'inscription",
      firstModel: "Premier modèle",
    },
    none: {
      landingPage: "Aucune page d'arrivée enregistrée",
      signupPage: "Aucune page d'inscription enregistrée",
      firstModel: "Aucun modèle enregistré",
    },
    signups: "Inscriptions",
    signupsHint: "Comptes créés sur la période",
    paidSignups: "Inscrits payants",
    paidSignupsHint: "Inscriptions de la période qui ont déjà payé",
    firstPurchases: "Premiers achats",
    firstPurchasesHint:
      "Premier paiement sur la période, quelle que soit la date d'inscription",
    payRate: "Taux de paiement",
    coverage: "Attribuées",
    coverageHint: "Inscriptions avec une page enregistrée",
    coverageModelHint:
      "Inscriptions avec un premier modèle enregistré. Enregistré depuis le 05/12/2026.",
    tableTitle: "Top {{count}} par {{dimension}}",
    tableSubtitle:
      "Classé par inscriptions. Taux de paiement = inscrits payants / inscriptions de la même ligne.",
    empty: "Aucune inscription ni premier achat sur cette période.",
  },
};
