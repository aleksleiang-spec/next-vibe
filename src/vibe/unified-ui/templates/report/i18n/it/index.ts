import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "Dal {{from}} al {{through}}",
  asOf: "Al {{day}}",
  fiscalPeriod: "Periodo contabile {{period}}",
  comparison: "Confronto con {{dates}}",
  comparisonUnavailable: "Dati di confronto non disponibili",
  readAt: "Consultazione del {{time}} UTC",
  watermarkUnavailable:
    "Date di aggiornamento di registrazioni e verifiche non disponibili",
  account: "Conto",
  debitCredit: "Dare {{debit}} · Avere {{credit}}",
  ledgerTitle: "Registrazioni di questa voce",
  accountCode: "Conto {{code}}",
  operatingPopulation:
    "Movimenti contabilizzati, escluse le chiusure e i relativi storni",
  postedPopulation: "Movimenti contabilizzati, inclusi gli storni",
  originalCurrency: "Solo valuta originaria {{currency}}",
  loadingEvidence: "Lettura del libro mastro…",
  reconciled: "Le registrazioni quadrano con il prospetto",
  noEntries: "Nessuna registrazione nell’ambito selezionato",
  originalAmount: "Importo in valuta originaria: {{amount}}",
  bookedRate: "Tasso di cambio registrato {{rate}}",
  mismatch:
    "Il totale del libro mastro differisce dal prospetto. Aggiorna il prospetto e riprova.",
  evidenceUnavailable:
    "Mancano alcune registrazioni del libro mastro che giustificano questo importo.",
  retryEvidence: "Rileggi il libro mastro",
  profitLossQuestion: "{{company}} ha chiuso in utile?",
  balanceSheetQuestion: "Quali beni e debiti ha {{company}}?",
  trialBalanceQuestion: "Dare e avere quadrano per {{company}}?",
  profit: "I ricavi hanno superato i costi di {{amount}}.",
  loss: "I costi hanno superato i ricavi di {{amount}}.",
  breakEven: "Ricavi e costi si sono equivalsi.",
  revenueExplanation: "Vendite e altri ricavi al netto di rimborsi e storni.",
  expenseExplanation: "Costi contabilizzati al netto di rimborsi e storni.",
  balanceMatches:
    "L’attivo corrisponde alla somma di passività e patrimonio netto.",
  balanceMismatch:
    "L’attivo differisce dalla somma di passività e patrimonio netto. Verifica le registrazioni.",
  trialMatches: "I totali di dare e avere quadrano.",
  trialMismatch:
    "I totali di dare e avere differiscono. Verifica le registrazioni.",
};
