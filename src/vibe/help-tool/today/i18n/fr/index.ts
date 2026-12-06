import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Vérifié le {{time}} (UTC)",
  checkedAtLocal: "Vérifié le {{time}}",
  title: "Le point du jour",
  preview: "Le point du jour est indisponible dans l’aperçu d’un rôle.",
  loading: "Chargement du récapitulatif…",
  refreshing: "Actualisation…",
  unavailable: "Le récapitulatif est indisponible pour le moment.",
  retry: "Réessayer",
  operations: {
    title: "État du système",
    scope: "Cette instance",
    briefing:
      "Consultez les erreurs en cours et les tâches planifiées dont la dernière exécution a échoué.",
    errorAlert: "Types d’erreurs non résolues",
    taskAlert: "Tâches planifiées en échec",
    reviewErrors: "Consulter les erreurs",
    reviewTasks: "Consulter les tâches",
    clear: "Aucune erreur en cours ni tâche planifiée en échec.",
    partial: "Certains résultats sont indisponibles.",
  },
  account: {
    title: "Aperçu de votre compte",
    unread: "Notifications non lues",
    latestUnread: "Dernières notifications non lues",
    showingLatest: "{{shown}} plus récentes sur {{total}}",
    notification: "Notification du compte",
    clear: "Vous n’avez aucune notification non lue.",
    open: "Ouvrir les notifications",
  },
};
