import { AccountType, AccountTypeDB } from "../enum";
import {
  type AccountBook,
  type Aggregation,
  type Findings,
  nominal,
} from "./aggregate";
import type { WorksheetOutput } from "./definition";
import type { FiscalRange } from "./ledger";
import {
  type BlockerCode,
  type CheckCode,
  decimal,
  type sides,
  wholeEuros,
} from "./model";
import { type FormCode, statementRule, technicalAccount } from "./profile";

const ZERO = BigInt(0);
type Side = (typeof sides)[number];

interface Value {
  exact: bigint;
  whole: bigint;
  accounts: Set<string>;
}

type Rows = Map<number, Value>;

interface RowTerm {
  row: number;
  subtract?: boolean;
}

function term(row: number, subtract = false): RowTerm {
  return { row, subtract };
}

function subtotal(
  rows: Rows,
  row: number,
  terms: RowTerm[],
  required = false,
): Value {
  const value: Value = { exact: ZERO, whole: ZERO, accounts: new Set() };
  let used = false;
  for (const { row: dependency, subtract } of terms) {
    const source = rows.get(dependency);
    if (!source) {
      continue;
    }
    used = true;
    value.exact += subtract ? -source.exact : source.exact;
    value.whole += subtract ? -source.whole : source.whole;
    for (const id of source.accounts) {
      value.accounts.add(id);
    }
  }
  if (used || required) {
    rows.set(row, value);
  }
  return value;
}

function sum(
  rows: Rows,
  row: number,
  dependencies: number[],
  required = false,
): Value {
  return subtotal(
    rows,
    row,
    dependencies.map((dependency) => term(dependency)),
    required,
  );
}

// Source: Finančná správa eForms 301/302 column headings and printed formulae;
// MF/15464/2013-74 §§2–3, MF/23378/2014-74 §§2–3, MF/23377/2014-74 §§2–3.
// Formulae follow the authority's order. Unmapped leaf rows remain blank;
// absent balances cannot be turned into entries to absorb rounding differences.
function totals(
  code: FormCode,
  balance: Rows,
  income: Rows,
): { assets: Value; result: Value; profit: Value } {
  if (code === "UZMUJv14") {
    sum(balance, 21, [22, 23]);
    sum(balance, 14, [15, 16, 17, 21]);
    const assets = sum(balance, 1, [2, 14], true);
    sum(balance, 26, [27, 28]);
    sum(balance, 38, [39, 40, 41, 42]);
    sum(balance, 34, [35, 36, 37, 38, 43, 44, 45]);
    const result = subtotal(
      balance,
      33,
      [term(1), ...[26, 29, 30, 31, 32, 34].map((row) => term(row, true))],
      true,
    );
    sum(balance, 25, [26, 29, 30, 31, 32, 33]);
    sum(balance, 24, [25, 34], true);
    sum(income, 1, [2, 3, 4, 5, 6, 7]);
    sum(income, 8, [9, 10, 11, 12, 13, 14, 15, 16, 17]);
    subtotal(income, 18, [term(1), term(8, true)]);
    subtotal(income, 19, [
      term(2),
      term(9, true),
      term(3),
      term(4),
      term(5),
      term(10, true),
      term(11, true),
    ]);
    sum(income, 20, [21, 22, 23, 24, 25, 26]);
    sum(income, 27, [28, 29, 30, 31, 32, 33]);
    subtotal(income, 34, [term(20), term(27, true)]);
    sum(income, 35, [18, 34]);
    const profit = subtotal(
      income,
      38,
      [term(35), term(36, true), term(37, true)],
      true,
    );
    return { assets, result, profit };
  }
  sum(balance, 71, [72, 73]);
  sum(balance, 33, [34, 41, 53, 66, 71]);
  const assets = sum(balance, 1, [2, 33, 74], true);
  sum(balance, 81, [82, 83, 84]);
  sum(balance, 97, [98, 99]);
  sum(balance, 122, [123, 127, 128, 129, 130, 131, 132, 133, 134, 135]);
  sum(balance, 101, [102, 118, 121, 122, 136, 139, 140]);
  const result = subtotal(
    balance,
    100,
    [
      term(1),
      ...[81, 85, 86, 87, 90, 93, 97, 101, 141].map((row) => term(row, true)),
    ],
    true,
  );
  sum(balance, 80, [81, 85, 86, 87, 90, 93, 97, 100]);
  sum(balance, 79, [80, 101, 141], true);
  // §2(15) net turnover. The export review must confirm the covered sales
  // are the entire statutory turnover of this business in both periods.
  sum(income, 1, [3, 4, 5], true);
  sum(income, 2, [3, 4, 5, 6, 7, 8, 9]);
  sum(income, 15, [16, 17, 18, 19]);
  sum(income, 10, [11, 12, 13, 14, 15, 20, 21, 24, 25, 26]);
  subtotal(income, 27, [term(2), term(10, true)]);
  subtotal(income, 28, [
    ...[3, 4, 5, 6, 7].map((row) => term(row)),
    ...[11, 12, 13, 14].map((row) => term(row, true)),
  ]);
  sum(income, 29, [30, 31, 35, 39, 42, 43, 44]);
  sum(income, 45, [46, 47, 48, 49, 52, 53, 54]);
  subtotal(income, 55, [term(29), term(45, true)]);
  sum(income, 56, [27, 55]);
  sum(income, 57, [58, 59]);
  const profit = subtotal(
    income,
    61,
    [term(56), term(57, true), term(60, true)],
    true,
  );
  return { assets, result, profit };
}

function mappingReason(account: AccountBook): BlockerCode {
  if (
    account.templateCountry !== "SK" ||
    account.code !== account.templateCode
  ) {
    return "mapping";
  }
  if (account.code === "431") {
    return "allocation";
  }
  if (/^(3|4[567])/u.test(account.code)) {
    return "maturity";
  }
  if (
    /^(0|1|29)/u.test(account.code) ||
    ["505", "547", "551", "553", "592"].includes(account.code)
  ) {
    return "correction";
  }
  return "mapping";
}

interface AccountMapping {
  side: Side | null;
  row: number | null;
  blocker: BlockerCode | null;
}

interface MappedBook {
  balance: Rows;
  income: Rows;
  mapping: Map<string, AccountMapping>;
  checks: Record<CheckCode, bigint | null>;
  complete: boolean;
}

function mapBook(
  range: FiscalRange,
  book: Aggregation,
  code: FormCode | null,
  isSlovak: boolean,
  finding: Findings,
): MappedBook {
  const balance: Rows = new Map();
  const income: Rows = new Map();
  const mapping = new Map<string, AccountMapping>();
  let assets = ZERO;
  let financing = ZERO;
  let ledgerResult = ZERO;
  for (const account of book.accounts.values()) {
    const active = nominal(account)
      ? account.activity
      : account.balance !== ZERO || account.activity;
    if (isSlovak && technicalAccount(account)) {
      if (account.balance !== ZERO) {
        mapping.set(account.id, {
          side: null,
          row: null,
          blocker: "allocation",
        });
        finding("allocation", account.code);
      }
      continue;
    }
    const sign =
      account.type === AccountType.ASSET || account.type === AccountType.EXPENSE
        ? 1
        : -1;
    const value =
      (nominal(account) ? account.movement : account.balance) * BigInt(sign);
    if (nominal(account)) {
      if (code && account.balance !== account.movement) {
        finding("allocation", account.code);
      }
      ledgerResult -= account.movement;
    } else if (account.type === AccountType.ASSET) {
      assets += value;
    } else {
      financing += value;
    }
    // Account 431 records the disposition of the previous result. A verified,
    // fully allocated balance leaves no separate statutory closing item.
    const allocated =
      isSlovak &&
      account.code === "431" &&
      account.templateCode === "431" &&
      account.templateCountry === "SK" &&
      account.type === AccountType.EQUITY &&
      account.balance === ZERO;
    if (!code || !active || allocated) {
      continue;
    }
    const rule = statementRule(account, code);
    const oppositeBalance =
      (rule?.nonnegative && value < ZERO) ||
      (account.code === "429" && value > ZERO);
    const blocker = !rule
      ? mappingReason(account)
      : oppositeBalance
        ? "sign"
        : null;
    if (!rule || blocker) {
      if (blocker) {
        mapping.set(account.id, { side: null, row: null, blocker });
        finding(blocker, account.code);
      }
      continue;
    }
    mapping.set(account.id, { side: rule.side, row: rule.row, blocker: null });
    const target = rule.side === "balance" ? balance : income;
    const row = target.get(rule.row) ?? {
      exact: ZERO,
      whole: ZERO,
      accounts: new Set(),
    };
    row.exact += value;
    row.whole = wholeEuros(row.exact);
    row.accounts.add(account.id);
    target.set(rule.row, row);
  }

  const residual = assets - financing;
  const checks: Record<CheckCode, bigint | null> = {
    trial: book.complete ? book.raw : null,
    balance: book.complete ? residual - ledgerResult : null,
    result:
      book.complete &&
      code &&
      ![...mapping.values()].some((item) => item.blocker)
        ? ZERO
        : null,
  };
  if (checks.balance !== null && checks.balance !== ZERO) {
    finding("balance", range.through);
  }
  if (code && book.complete) {
    const figures = totals(code, balance, income);
    if (checks.result !== null) {
      checks.result = figures.result.exact - figures.profit.exact;
      if (checks.result !== ZERO || figures.profit.exact !== ledgerResult) {
        finding("result", range.through);
      }
      if (
        figures.result.whole !== figures.profit.whole ||
        figures.profit.whole !== wholeEuros(ledgerResult) ||
        figures.assets.whole !== wholeEuros(assets)
      ) {
        finding("rounding", range.through);
      }
    }
  }
  return { balance, income, mapping, checks, complete: book.complete };
}

function amount(value: bigint | null | undefined): string | null {
  return value === null || value === undefined ? null : decimal(value);
}

export function prepareWorksheet(
  current: { range: FiscalRange; book: Aggregation },
  previous: { range: FiscalRange; book: Aggregation },
  code: FormCode | null,
  isSlovak: boolean,
  finding: Findings,
): Pick<WorksheetOutput, "accounts" | "ledgerTotals" | "rows" | "checks"> {
  const currentMapped = mapBook(
    current.range,
    current.book,
    code,
    isSlovak,
    finding,
  );
  const previousMapped = mapBook(
    previous.range,
    previous.book,
    code,
    isSlovak,
    finding,
  );
  const accounts = new Map([
    ...previous.book.accounts,
    ...current.book.accounts,
  ]);
  const accountRows = [...accounts.values()]
    .toSorted((a, b) => a.code.localeCompare(b.code))
    .map(({ id, code: accountCode, name }) => {
      const now = current.book.accounts.get(id);
      const before = previous.book.accounts.get(id);
      const mapping =
        currentMapped.mapping.get(id) ?? previousMapped.mapping.get(id);
      return {
        id,
        code: accountCode,
        name,
        current:
          now && current.book.complete
            ? decimal(nominal(now) ? now.movement : now.balance)
            : null,
        previous:
          before && previous.book.complete
            ? decimal(nominal(before) ? before.movement : before.balance)
            : null,
        currentDebit: current.book.complete ? amount(now?.debit) : null,
        currentCredit: current.book.complete ? amount(now?.credit) : null,
        previousDebit: previous.book.complete ? amount(before?.debit) : null,
        previousCredit: previous.book.complete ? amount(before?.credit) : null,
        side: mapping?.side ?? null,
        row: mapping?.row ?? null,
        mappingBlocker:
          currentMapped.mapping.get(id)?.blocker ??
          previousMapped.mapping.get(id)?.blocker ??
          null,
      };
    });

  const showRows = (side: Side): WorksheetOutput["rows"] => {
    const rows = new Set([
      ...currentMapped[side].keys(),
      ...previousMapped[side].keys(),
    ]);
    return [...rows]
      .toSorted((a, b) => a - b)
      .map((row) => {
        const now = currentMapped.complete
          ? currentMapped[side].get(row)
          : undefined;
        const before = previousMapped.complete
          ? previousMapped[side].get(row)
          : undefined;
        return {
          side,
          row,
          current: amount(now?.exact),
          previous: amount(before?.exact),
          currentWhole: now?.whole.toString() ?? null,
          previousWhole: before?.whole.toString() ?? null,
          currentTrace: [...(now?.accounts ?? [])],
          previousTrace: [...(before?.accounts ?? [])],
        };
      });
  };
  const summarize = (
    book: Aggregation,
    type: (typeof AccountTypeDB)[number],
  ): { amount: string | null; trace: string[] } => {
    const trace: string[] = [];
    let total = ZERO;
    if (book.complete) {
      for (const account of book.accounts.values()) {
        if (account.type !== type || (isSlovak && technicalAccount(account))) {
          continue;
        }
        const raw = nominal(account) ? account.movement : account.balance;
        total +=
          type === AccountType.ASSET || type === AccountType.EXPENSE
            ? raw
            : -raw;
        trace.push(account.id);
      }
    }
    return { amount: book.complete ? decimal(total) : null, trace };
  };
  const ledgerTotals = AccountTypeDB.map((type) => {
    const now = summarize(current.book, type);
    const before = summarize(previous.book, type);
    return {
      type,
      current: now.amount,
      previous: before.amount,
      currentTrace: now.trace,
      previousTrace: before.trace,
    };
  });
  const check = (checkCode: CheckCode): WorksheetOutput["checks"][number] => ({
    code: checkCode,
    current: amount(currentMapped.checks[checkCode]),
    previous: amount(previousMapped.checks[checkCode]),
  });
  return {
    accounts: accountRows,
    ledgerTotals,
    rows: [...showRows("balance"), ...showRows("income")],
    checks: [check("trial"), check("balance"), check("result")],
  };
}
