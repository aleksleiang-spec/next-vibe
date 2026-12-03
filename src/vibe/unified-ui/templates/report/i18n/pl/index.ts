import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "Od {{from}} do {{through}}",
  asOf: "Stan na {{day}}",
  fiscalPeriod: "Okres księgowy {{period}}",
  comparison: "Porównanie z {{dates}}",
  comparisonUnavailable: "Brak danych do porównania",
  readAt: "Odczytano {{time}} UTC",
  watermarkUnavailable: "Brak informacji o aktualności księgowań i weryfikacji",
  account: "Konto",
  debitCredit: "Wn {{debit}} · Ma {{credit}}",
  ledgerTitle: "Zapisy dziennika dla tej pozycji",
  accountCode: "Konto {{code}}",
  operatingPopulation: "Zapisy zaksięgowane bez zamknięcia okresu i jego storn",
  postedPopulation: "Zapisy zaksięgowane wraz ze stornami",
  originalCurrency: "Tylko waluta pierwotna {{currency}}",
  loadingEvidence: "Pobieranie zapisów konta…",
  reconciled: "Zapisy księgowe sumują się do kwoty w sprawozdaniu",
  noEntries: "Brak księgowań w wybranym zakresie",
  originalAmount: "Kwota w walucie pierwotnej: {{amount}}",
  bookedRate: "Kurs zastosowany przy księgowaniu {{rate}}",
  mismatch:
    "Suma zapisów różni się od kwoty w sprawozdaniu. Odśwież sprawozdanie i spróbuj ponownie.",
  evidenceUnavailable:
    "Księga nie zwróciła wszystkich zapisów składających się na tę kwotę.",
  retryEvidence: "Pobierz zapisy ponownie",
  profitLossQuestion: "Czy {{company}} osiągnęła zysk?",
  balanceSheetQuestion: "Jaki majątek i jakie zobowiązania ma {{company}}?",
  trialBalanceQuestion: "Czy obroty Wn i Ma w {{company}} są równe?",
  profit: "Przychody były o {{amount}} wyższe od kosztów.",
  loss: "Koszty były o {{amount}} wyższe od przychodów.",
  breakEven: "Przychody i koszty były równe.",
  revenueExplanation:
    "Sprzedaż i pozostałe przychody po uwzględnieniu zwrotów i storn.",
  expenseExplanation: "Koszty zaksięgowane po uwzględnieniu zwrotów i storn.",
  balanceMatches: "Aktywa odpowiadają sumie zobowiązań i kapitału własnego.",
  balanceMismatch:
    "Aktywa różnią się od sumy zobowiązań i kapitału własnego. Sprawdź księgowania.",
  trialMatches: "Sumy obrotów Wn i Ma są równe.",
  trialMismatch: "Sumy obrotów Wn i Ma są różne. Sprawdź księgowania.",
};
