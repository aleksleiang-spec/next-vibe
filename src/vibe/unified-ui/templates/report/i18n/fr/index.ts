import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "Du {{from}} au {{through}}",
  asOf: "Au {{day}}",
  fiscalPeriod: "Période comptable {{period}}",
  comparison: "Comparaison avec la période suivante : {{dates}}",
  comparisonUnavailable: "Aucune donnée de comparaison",
  readAt: "Lecture le {{time}} UTC",
  watermarkUnavailable:
    "Dates d’arrêté des écritures et du contrôle indisponibles",
  account: "Compte",
  debitCredit: "Débit {{debit}} · Crédit {{credit}}",
  ledgerTitle: "Écritures de cette ligne",
  accountCode: "Compte {{code}}",
  operatingPopulation:
    "Mouvements comptabilisés hors clôture et contrepassations de clôture",
  postedPopulation: "Mouvements comptabilisés, contrepassations comprises",
  originalCurrency: "Devise d’origine uniquement : {{currency}}",
  loadingEvidence: "Lecture du grand livre…",
  reconciled: "Les écritures correspondent au montant de l’état",
  noEntries: "Aucune écriture dans ce périmètre",
  originalAmount: "Montant en devise d’origine : {{amount}}",
  bookedRate: "Taux de change comptabilisé : {{rate}}",
  mismatch:
    "Le total du grand livre diffère de l’état. Actualisez l’état et réessayez.",
  evidenceUnavailable:
    "Il manque des écritures du grand livre pour justifier ce montant.",
  retryEvidence: "Relire le grand livre",
  profitLossQuestion: "{{company}} a-t-elle dégagé un bénéfice ?",
  balanceSheetQuestion: "Que possède et que doit {{company}} ?",
  trialBalanceQuestion:
    "Les débits et les crédits de {{company}} s’équilibrent-ils ?",
  profit: "Les produits ont dépassé les charges de {{amount}}.",
  loss: "Les charges ont dépassé les produits de {{amount}}.",
  breakEven: "Les produits et les charges étaient à égalité.",
  revenueExplanation:
    "Ventes et autres produits, après déduction des remboursements et contrepassations.",
  expenseExplanation:
    "Charges comptabilisées, après déduction des remboursements et contrepassations.",
  balanceMatches:
    "L’actif correspond à la somme du passif et des capitaux propres.",
  balanceMismatch:
    "L’actif diffère de la somme du passif et des capitaux propres. Vérifiez les écritures.",
  trialMatches: "Les totaux du débit et du crédit sont égaux.",
  trialMismatch:
    "Les totaux du débit et du crédit diffèrent. Vérifiez les écritures.",
};
