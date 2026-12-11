import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Alert o limicie darmowych kredytów",
  action: "Sprawdź zużycie",
  description:
    "Thea wysyła e-mail do zespołu, gdy zużycie darmowych kredytów dojdzie do 80% lub 100% dziennego limitu.",
  alertsSent: "Wysłane alerty",
  success: {
    title: "Zużycie sprawdzone",
    description: "Sprawdzanie dobiegło końca.",
  },
  errors: {
    failed: {
      title: "Nie udało się sprawdzić zużycia",
      description: "Sprawdź przyczynę w logach serwera.",
    },
  },
};
