import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Chargement",
  firstRun: "Aucune donnée pour le moment",
  filteredEmpty: "Aucun résultat avec ces filtres",
  failed: "Impossible de charger cette page",
  retry: "Réessayer",
  cached: "Affichage des données enregistrées",
  cachedAt: "Enregistrées le {{time}}",
  stale: "Cette source a du retard",
  partial: "Les données de cette source sont incomplètes",
  asOf: "Données au {{time}}",
  queueZero: "Rien à traiter",
};
