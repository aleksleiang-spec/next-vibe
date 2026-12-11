import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Warnung zum Gratislimit",
  action: "Verbrauch prüfen",
  description:
    "Sobald 80 % oder 100 % des Gratis-Tageslimits erreicht sind, schickt Thea dem Betriebsteam eine E-Mail.",
  alertsSent: "Gesendete Warnungen",
  success: {
    title: "Verbrauch geprüft",
    description: "Die Prüfung ist abgeschlossen.",
  },
  errors: {
    failed: {
      title: "Verbrauch konnte nicht geprüft werden",
      description: "Die Ursache steht im Serverprotokoll.",
    },
  },
};
