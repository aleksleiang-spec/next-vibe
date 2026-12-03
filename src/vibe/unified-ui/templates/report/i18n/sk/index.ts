import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "Od {{from}} do {{through}}",
  asOf: "Stav k {{day}}",
  fiscalPeriod: "Účtovné obdobie {{period}}",
  comparison: "Porovnanie s {{dates}}",
  comparisonUnavailable: "Porovnávacie údaje chýbajú",
  readAt: "Načítané {{time}} UTC",
  watermarkUnavailable: "Chýba údaj o stave účtovania a kontroly",
  account: "Účet",
  debitCredit: "Má dať {{debit}} · Dal {{credit}}",
  ledgerTitle: "Účtovné zápisy k tejto položke",
  accountCode: "Účet {{code}}",
  operatingPopulation: "Zaúčtované pohyby bez uzávierky a jej storn",
  postedPopulation: "Zaúčtované pohyby vrátane storn",
  originalCurrency: "Len pôvodná mena {{currency}}",
  loadingEvidence: "Načítava sa hlavná kniha…",
  reconciled: "Súčet zápisov súhlasí so sumou vo výkaze",
  noEntries: "Vo vybranom rozsahu nie sú žiadne zápisy",
  originalAmount: "Suma v pôvodnej mene: {{amount}}",
  bookedRate: "Zaúčtovaný kurz {{rate}}",
  mismatch:
    "Suma v hlavnej knihe sa líši od výkazu. Obnov výkaz a skús to znova.",
  evidenceUnavailable:
    "Na doloženie tejto sumy chýbajú zápisy z hlavnej knihy.",
  retryEvidence: "Načítaj zápisy znova",
  profitLossQuestion: "Dosiahla spoločnosť {{company}} zisk?",
  balanceSheetQuestion: "Čo spoločnosť {{company}} vlastní a čo dlhuje?",
  trialBalanceQuestion:
    "Rovnajú sa v spoločnosti {{company}} obraty na stranách Má dať a Dal?",
  profit: "Výnosy prevýšili náklady o {{amount}}.",
  loss: "Náklady prevýšili výnosy o {{amount}}.",
  breakEven: "Výnosy a náklady boli rovnaké.",
  revenueExplanation: "Tržby a ostatné výnosy po odpočítaní vratiek a storn.",
  expenseExplanation: "Zaúčtované náklady po odpočítaní vratiek a storn.",
  balanceMatches: "Majetok sa rovná súčtu záväzkov a vlastného imania.",
  balanceMismatch:
    "Majetok sa líši od súčtu záväzkov a vlastného imania. Skontroluj zápisy.",
  trialMatches: "Obraty na stranách Má dať a Dal sa rovnajú.",
  trialMismatch: "Obraty na stranách Má dať a Dal sa líšia. Skontroluj zápisy.",
};
