import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "De {{from}} a {{through}}",
  asOf: "Até {{day}}",
  fiscalPeriod: "Período contábil {{period}}",
  comparison: "Comparação com {{dates}}",
  comparisonUnavailable: "Sem dados para comparação",
  readAt: "Consulta em {{time}} UTC",
  watermarkUnavailable: "Sem data de corte para lançamentos e revisão",
  account: "Conta",
  debitCredit: "Débito {{debit}} · Crédito {{credit}}",
  ledgerTitle: "Lançamentos deste item",
  accountCode: "Conta {{code}}",
  operatingPopulation:
    "Lançamentos contabilizados, exceto os de encerramento e seus estornos",
  postedPopulation: "Lançamentos contabilizados, incluindo estornos",
  originalCurrency: "Somente moeda original {{currency}}",
  loadingEvidence: "Consultando o razão contábil…",
  reconciled: "Os lançamentos fecham com o valor do relatório",
  noEntries: "Nenhum lançamento neste recorte",
  originalAmount: "Valor na moeda original: {{amount}}",
  bookedRate: "Taxa de câmbio contabilizada {{rate}}",
  mismatch:
    "O total do razão difere do valor do relatório. Atualize o relatório e tente de novo.",
  evidenceUnavailable: "Faltam lançamentos no razão para comprovar este valor.",
  retryEvidence: "Consultar o razão de novo",
  profitLossQuestion: "A empresa {{company}} teve lucro?",
  balanceSheetQuestion:
    "Quais são os bens e as obrigações da empresa {{company}}?",
  trialBalanceQuestion: "Os débitos e créditos da empresa {{company}} fecham?",
  profit: "As receitas superaram as despesas em {{amount}}.",
  loss: "As despesas superaram as receitas em {{amount}}.",
  breakEven: "As receitas e as despesas ficaram no mesmo valor.",
  revenueExplanation:
    "Vendas e outras receitas, descontados os reembolsos e estornos.",
  expenseExplanation:
    "Despesas contabilizadas, descontados os reembolsos e estornos.",
  balanceMatches: "O ativo é igual à soma do passivo e do patrimônio líquido.",
  balanceMismatch:
    "O ativo difere da soma do passivo e do patrimônio líquido. Confira os lançamentos.",
  trialMatches: "Os totais de débito e de crédito são iguais.",
  trialMismatch:
    "Os totais de débito e de crédito são diferentes. Confira os lançamentos.",
};
