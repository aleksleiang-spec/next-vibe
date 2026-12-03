import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "Del {{from}} al {{through}}",
  asOf: "Al {{day}}",
  fiscalPeriod: "Período contable {{period}}",
  comparison: "Comparación con {{dates}}",
  comparisonUnavailable: "Sin datos para comparar",
  readAt: "Consulta del {{time}} UTC",
  watermarkUnavailable: "Sin fecha de corte para los asientos y la revisión",
  account: "Cuenta",
  debitCredit: "Debe {{debit}} · Haber {{credit}}",
  ledgerTitle: "Asientos de esta partida",
  accountCode: "Cuenta {{code}}",
  operatingPopulation:
    "Movimientos contabilizados, sin el cierre ni sus reversiones",
  postedPopulation: "Movimientos contabilizados, incluidas las reversiones",
  originalCurrency: "Solo moneda original {{currency}}",
  loadingEvidence: "Consultando el mayor de la cuenta…",
  reconciled: "Los asientos cuadran con el importe del informe",
  noEntries: "No hay asientos en este rango",
  originalAmount: "Importe en moneda original: {{amount}}",
  bookedRate: "Tipo de cambio contabilizado {{rate}}",
  mismatch:
    "El total del mayor difiere del informe. Actualiza el informe y vuelve a intentarlo.",
  evidenceUnavailable:
    "Faltan asientos del mayor para justificar este importe.",
  retryEvidence: "Volver a consultar el mayor",
  profitLossQuestion: "¿Obtuvo beneficios {{company}}?",
  balanceSheetQuestion: "¿Qué bienes y obligaciones tiene {{company}}?",
  trialBalanceQuestion: "¿Coinciden el debe y el haber de {{company}}?",
  profit: "Los ingresos superaron los gastos en {{amount}}.",
  loss: "Los gastos superaron los ingresos en {{amount}}.",
  breakEven: "Los ingresos y los gastos fueron iguales.",
  revenueExplanation:
    "Ventas y otros ingresos, descontando devoluciones y reversiones.",
  expenseExplanation:
    "Gastos contabilizados, descontando devoluciones y reversiones.",
  balanceMatches:
    "El activo coincide con la suma del pasivo y el patrimonio neto.",
  balanceMismatch:
    "El activo difiere de la suma del pasivo y el patrimonio neto. Revisa los asientos.",
  trialMatches: "El total del debe coincide con el del haber.",
  trialMismatch:
    "Los totales del debe y del haber difieren. Revisa los asientos.",
};
