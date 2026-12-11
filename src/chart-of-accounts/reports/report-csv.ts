import { encodeJournalCsv } from "./journal-export/csv";

interface CsvCell {
  value: string;
  numeric?: boolean;
}

export interface ReportCsvResult {
  filename: string;
  content: string;
}

export function formatCsvAmount(value: number): string {
  const fixed = value.toFixed(4);
  return fixed.replace(/(\.\d{2})00$/u, "$1").replace(/(\.\d{3})0$/u, "$1");
}

function currencySlug(currency: string): string {
  const cleaned = currency
    .trim()
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "");
  return cleaned || "cur";
}

export function slugifyReportCompany(name: string | null | undefined): string {
  const cleaned = (name ?? "company")
    .normalize("NFKD")
    .replaceAll(/[\u0300-\u036f]/gu, "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-+|-+$/gu, "");
  return cleaned.slice(0, 48) || "company";
}

export function buildTrialBalanceCsv(params: {
  companyName?: string | null;
  asOfDate: string;
  currency: string;
  headers: {
    company: string;
    asOf: string;
    currency: string;
    code: string;
    account: string;
    debits: string;
    credits: string;
    balance: string;
    total: string;
  };
  accounts: readonly {
    code?: string | null;
    accountId: string;
    name: string;
    debitTotal: number;
    creditTotal: number;
    balance: number;
  }[];
  totalDebits: number;
  totalCredits: number;
}): ReportCsvResult | null {
  const company = params.companyName ?? "";
  const rows: CsvCell[][] = [
    ...params.accounts.map((acct) => [
      { value: company },
      { value: params.asOfDate },
      { value: params.currency },
      { value: acct.code ?? acct.accountId },
      { value: acct.name },
      { value: formatCsvAmount(acct.debitTotal), numeric: true },
      { value: formatCsvAmount(acct.creditTotal), numeric: true },
      { value: formatCsvAmount(acct.balance), numeric: true },
    ]),
    [
      { value: company },
      { value: params.asOfDate },
      { value: params.currency },
      { value: "" },
      { value: params.headers.total },
      { value: formatCsvAmount(params.totalDebits), numeric: true },
      { value: formatCsvAmount(params.totalCredits), numeric: true },
      {
        value: formatCsvAmount(params.totalDebits - params.totalCredits),
        numeric: true,
      },
    ],
  ];
  const content = encodeJournalCsv(
    [
      params.headers.company,
      params.headers.asOf,
      params.headers.currency,
      params.headers.code,
      params.headers.account,
      params.headers.debits,
      params.headers.credits,
      params.headers.balance,
    ],
    rows,
  );
  if (!content) {
    return null;
  }
  return {
    filename: `trial-balance-${slugifyReportCompany(params.companyName)}-${currencySlug(params.currency)}-${params.asOfDate}.csv`,
    content,
  };
}

export function buildBalanceSheetCsv(params: {
  companyName?: string | null;
  asOfDate: string;
  currency: string;
  headers: {
    company: string;
    asOf: string;
    currency: string;
    section: string;
    code: string;
    account: string;
    balance: string;
  };
  sections: readonly {
    label: string;
    totalLabel: string;
    total: number;
    items: readonly { code: string; name: string; balance: number }[];
    extraLine?: { label: string; amount: number };
  }[];
}): ReportCsvResult | null {
  const company = params.companyName ?? "";
  const rows: CsvCell[][] = params.sections.flatMap((section) => [
    ...section.items.map((item) => [
      { value: company },
      { value: params.asOfDate },
      { value: params.currency },
      { value: section.label },
      { value: item.code },
      { value: item.name },
      { value: formatCsvAmount(item.balance), numeric: true },
    ]),
    ...(section.extraLine
      ? [
          [
            { value: company },
            { value: params.asOfDate },
            { value: params.currency },
            { value: section.label },
            { value: "" },
            { value: section.extraLine.label },
            { value: formatCsvAmount(section.extraLine.amount), numeric: true },
          ],
        ]
      : []),
    [
      { value: company },
      { value: params.asOfDate },
      { value: params.currency },
      { value: section.label },
      { value: "" },
      { value: section.totalLabel },
      { value: formatCsvAmount(section.total), numeric: true },
    ],
  ]);
  const content = encodeJournalCsv(
    [
      params.headers.company,
      params.headers.asOf,
      params.headers.currency,
      params.headers.section,
      params.headers.code,
      params.headers.account,
      params.headers.balance,
    ],
    rows,
  );
  if (!content) {
    return null;
  }
  return {
    filename: `balance-sheet-${slugifyReportCompany(params.companyName)}-${currencySlug(params.currency)}-${params.asOfDate}.csv`,
    content,
  };
}

export function buildProfitLossCsv(params: {
  companyName?: string | null;
  fromDate: string;
  toDate: string;
  currency: string;
  headers: {
    company: string;
    from: string;
    to: string;
    currency: string;
    section: string;
    code: string;
    account: string;
    amount: string;
  };
  revenueLabel: string;
  revenueTotalLabel: string;
  revenue: readonly {
    code?: string | null;
    accountId: string;
    name: string;
    amount: number;
  }[];
  totalRevenue: number;
  expensesLabel: string;
  expensesTotalLabel: string;
  expenses: readonly {
    code?: string | null;
    accountId: string;
    name: string;
    amount: number;
  }[];
  totalExpenses: number;
  summarySectionLabel: string;
  summaryRows: readonly { label: string; amount: number }[];
}): ReportCsvResult | null {
  const company = params.companyName ?? "";
  const makeRow = (
    section: string,
    code: string,
    account: string,
    amount: number,
  ): CsvCell[] => [
    { value: company },
    { value: params.fromDate },
    { value: params.toDate },
    { value: params.currency },
    { value: section },
    { value: code },
    { value: account },
    { value: formatCsvAmount(amount), numeric: true },
  ];

  const rows: CsvCell[][] = [
    ...params.revenue.map((item) =>
      makeRow(
        params.revenueLabel,
        item.code ?? item.accountId,
        item.name,
        item.amount,
      ),
    ),
    makeRow(
      params.revenueLabel,
      "",
      params.revenueTotalLabel,
      params.totalRevenue,
    ),
    ...params.expenses.map((item) =>
      makeRow(
        params.expensesLabel,
        item.code ?? item.accountId,
        item.name,
        item.amount,
      ),
    ),
    makeRow(
      params.expensesLabel,
      "",
      params.expensesTotalLabel,
      params.totalExpenses,
    ),
    ...params.summaryRows.map((row) =>
      makeRow(params.summarySectionLabel, "", row.label, row.amount),
    ),
  ];

  const content = encodeJournalCsv(
    [
      params.headers.company,
      params.headers.from,
      params.headers.to,
      params.headers.currency,
      params.headers.section,
      params.headers.code,
      params.headers.account,
      params.headers.amount,
    ],
    rows,
  );
  if (!content) {
    return null;
  }
  return {
    filename: `profit-loss-${slugifyReportCompany(params.companyName)}-${currencySlug(params.currency)}-${params.fromDate}-to-${params.toDate}.csv`,
    content,
  };
}
