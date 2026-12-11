import { AccountType, LineType, PeriodStatus } from "../enum";
import type {
  BookAccount,
  BookLine,
  FiscalPeriods,
  FiscalRange,
  StatementBook,
} from "./ledger";
import type { BlockerCode } from "./model";
import { technicalAccount } from "./profile";

export interface AccountBook extends BookAccount {
  debit: bigint;
  credit: bigint;
  balance: bigint;
  movement: bigint;
  activity: boolean;
}

export type Findings = (code: BlockerCode, reference: string) => void;

function positiveUnits(value: string | null): value is string {
  return value !== null && /^[1-9]\d*$/u.test(value);
}

export function bookedUnits(
  line: BookLine,
  currency: string | null,
): bigint | null {
  if (
    !currency ||
    !positiveUnits(line.originalUnits) ||
    !/^[A-Z]{3}$/u.test(line.originalCurrency ?? "")
  ) {
    return null;
  }
  if (
    line.originalCurrency === currency &&
    ((line.functionalUnits === null && line.functionalCurrency === null) ||
      (line.functionalUnits === line.originalUnits &&
        line.functionalCurrency === currency))
  ) {
    return BigInt(line.originalUnits);
  }
  if (
    line.originalCurrency !== currency &&
    line.functionalCurrency === currency &&
    positiveUnits(line.functionalUnits) &&
    line.exchangeRate !== null &&
    /^\d+(?:\.\d+)?$/u.test(line.exchangeRate) &&
    Number(line.exchangeRate) > 0
  ) {
    return BigInt(line.functionalUnits);
  }
  return null;
}

export function nominal(account: BookAccount): boolean {
  return (
    account.type === AccountType.REVENUE || account.type === AccountType.EXPENSE
  );
}

export interface Aggregation {
  accounts: Map<string, AccountBook>;
  raw: bigint;
  complete: boolean;
}

export function aggregateBook(
  book: StatementBook,
  range: FiscalRange,
  periods: FiscalPeriods,
  column: "currentWindow" | "previousWindow",
  proof: { complete: boolean; openingIds: ReadonlySet<string> },
  currency: string | null,
  isSlovak: boolean,
  finding: Findings,
): Aggregation {
  const accounts = new Map<string, AccountBook>();
  const entries = new Map<
    string,
    { count: number; balance: bigint; valued: boolean }
  >();
  let raw = BigInt(0);
  let hasCurrentEntries = false;
  let complete = periods.complete && proof.complete && currency !== null;
  for (const period of periods.selected) {
    if (period.status === PeriodStatus.OPEN) {
      finding("open", period.name);
    }
  }
  const selectedPeriodIds = new Set(periods.selected.map(({ id }) => id));
  for (const draft of book.drafts) {
    if (
      selectedPeriodIds.has(draft.periodId) ||
      (draft.date >= range.from && draft.date <= range.through)
    ) {
      finding("draft", draft.id);
    }
  }

  for (const line of book.entries) {
    const inPeriod = line.date >= range.from && line.date <= range.through;
    const inWindow = line[column];
    if (
      (!inPeriod && selectedPeriodIds.has(line.periodId)) ||
      (inPeriod && !inWindow)
    ) {
      finding("journal", line.entryId);
      complete = false;
    }
    if (!inWindow) {
      continue;
    }
    const turnover =
      inPeriod && line.operating && !proof.openingIds.has(line.entryId);
    const entry = entries.get(line.entryId) ?? {
      count: 0,
      balance: BigInt(0),
      valued: true,
    };
    entries.set(line.entryId, entry);
    if (
      !line.account ||
      !line.bookedPeriodId ||
      !line.lineId ||
      (line.direction !== LineType.DEBIT && line.direction !== LineType.CREDIT)
    ) {
      finding("journal", line.entryId);
      complete = false;
      entry.valued = false;
      continue;
    }
    const account = accounts.get(line.account.id) ?? {
      ...line.account,
      templateId: line.templateId,
      templateCode: line.templateCode,
      templateCountry: line.templateCountry,
      debit: BigInt(0),
      credit: BigInt(0),
      balance: BigInt(0),
      movement: BigInt(0),
      activity: false,
    };
    accounts.set(account.id, account);
    entry.count++;
    const value = bookedUnits(line, currency);
    if (value === null) {
      finding(
        "valuation",
        `${line.entryNumber} · ${line.lineId} · ${line.originalCurrency ?? ""}`,
      );
      complete = false;
      entry.valued = false;
      continue;
    }
    const isDebit = line.direction === LineType.DEBIT;
    const signed = isDebit ? value : -value;
    entry.balance += signed;
    raw += signed;
    if (line.financialPosition) {
      account.balance += signed;
    }
    if (turnover && !(isSlovak && technicalAccount(account))) {
      account.debit += isDebit ? value : BigInt(0);
      account.credit += isDebit ? BigInt(0) : value;
      account.activity = true;
      account.movement += signed;
      hasCurrentEntries = true;
    }
  }

  for (const [entryId, entry] of entries) {
    if (entry.valued && (entry.count < 2 || entry.balance !== BigInt(0))) {
      finding("journal", entryId);
    }
  }
  if (!hasCurrentEntries) {
    finding("empty", range.through);
    complete = false;
  }
  if (raw !== BigInt(0)) {
    finding("trial", range.through);
  }
  return { accounts, raw, complete };
}
