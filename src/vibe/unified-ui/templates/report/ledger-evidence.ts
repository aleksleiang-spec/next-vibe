import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { apiClient } from "next-vibe/unified-ui/hooks/store";

import accountDefinition from "@/chart-of-accounts/account/[accountId]/get/definition";
import {
  AccountType,
  JournalSourceType,
  ledgerEntryStatuses,
  LineType,
} from "@/chart-of-accounts/enum";
import journalDefinition, {
  type CoaJournalEntryGetResponseOutput,
} from "@/chart-of-accounts/journal/[entryId]/get/definition";
import ledgerDefinition, {
  type CoaLedgerResponseOutput,
} from "@/chart-of-accounts/ledger/[accountId]/definition";

import {
  buildLedgerBinding,
  exactReportUnits,
  type ReportAccount,
  type ReportScope,
} from "./model";

type LedgerLine = CoaLedgerResponseOutput["lines"][number];
type JournalEntry = CoaJournalEntryGetResponseOutput["result"];

interface BoundLedgerLine {
  line: LedgerLine;
  entry: JournalEntry;
}

interface EvidenceRow {
  id: string;
  entryId: string;
  entryNumber: string;
  date: Date;
  description: string | null;
  sourceType: string;
  status: string;
  units: bigint;
  original?: { amount: number; currency: string; rate: number | null };
}

export type LedgerEvidence =
  | { kind: "unavailable" | "changed" }
  | {
      kind: "reconciled";
      rows: EvidenceRow[];
      debit: bigint;
      credit: bigint;
      balance: bigint;
    };

function reconcileLedger(
  scope: ReportScope,
  account: ReportAccount,
  population: readonly BoundLedgerLine[],
): LedgerEvidence {
  // For an automatic report, an included foreign original proves functional
  // valuation. If all rows are in the report currency, require both possible
  // bases to agree on each row.
  const functional =
    !scope.originalCurrency &&
    population.some(({ line }) => line.currency !== scope.currency);
  const rows: EvidenceRow[] = [];
  let debit = BigInt(0);
  let credit = BigInt(0);
  for (const { line, entry } of population) {
    if (scope.originalCurrency && line.currency !== scope.originalCurrency) {
      continue;
    }
    const units = exactReportUnits(line.amount);
    const functionalUnits =
      line.functionalAmount === null
        ? units
        : exactReportUnits(line.functionalAmount);
    const functionalCurrency =
      line.functionalAmount === null ? line.currency : line.functionalCurrency;
    if (
      units === null ||
      units < BigInt(0) ||
      (!scope.originalCurrency &&
        (functional
          ? functionalCurrency !== scope.currency ||
            functionalUnits === null ||
            functionalUnits < BigInt(0)
          : line.functionalAmount !== null &&
            (functionalUnits !== units ||
              functionalCurrency !== scope.currency)))
    ) {
      return { kind: "unavailable" };
    }
    const value = functional ? functionalUnits : units;
    if (value === null) {
      return { kind: "unavailable" };
    }
    const isDebit = line.type === LineType.DEBIT;
    if (isDebit) {
      debit += value;
    } else if (line.type === LineType.CREDIT) {
      credit += value;
    } else {
      return { kind: "unavailable" };
    }
    rows.push({
      id: line.id,
      entryId: line.entryId,
      entryNumber: line.entryNumber,
      date: line.date,
      description: line.description ?? entry.description,
      sourceType: entry.sourceType,
      status: entry.status,
      units: isDebit !== account.creditNormal ? value : -value,
      original:
        functional && line.currency !== scope.currency
          ? {
              amount: line.amount,
              currency: line.currency,
              rate: line.exchangeRate,
            }
          : undefined,
    });
  }
  const balance = account.creditNormal ? credit - debit : debit - credit;
  if (
    balance !== exactReportUnits(account.balance) ||
    (account.debit !== undefined &&
      debit !== exactReportUnits(account.debit)) ||
    (account.credit !== undefined &&
      credit !== exactReportUnits(account.credit))
  ) {
    return { kind: "changed" };
  }
  return { kind: "reconciled", rows, debit, credit, balance };
}

const PAGE_SIZE = 100;
// The legacy ledger GET takes an inclusive date pair. A balance report has
// no opening cutoff, so start at the earliest supported calendar day.
const START_OF_LEDGER = "0001-01-01";
const JOURNAL_READ_BATCH = 8;

type EntryReader = (id: string) => Promise<JournalEntry | null>;

function isLedgerEntry(entry: JournalEntry): boolean {
  return ledgerEntryStatuses.some((status) => status === entry.status);
}

/** Match the profit-and-loss population's exclusion of closings and their reversal lineage. */
async function isClosing(
  entry: JournalEntry,
  readEntry: EntryReader,
): Promise<boolean | null> {
  const visited = new Set([entry.id]);
  let current = entry;
  while (
    current.sourceType !== JournalSourceType.PERIOD_CLOSE &&
    current.reversalOfId
  ) {
    const parentId = current.reversalOfId;
    if (visited.has(parentId)) {
      return false;
    }
    const parent = await readEntry(parentId);
    if (!parent || parent.companyId !== current.companyId) {
      return null;
    }
    if (!isLedgerEntry(parent) || parent.date > current.date) {
      return false;
    }
    visited.add(parentId);
    current = parent;
  }
  return current.sourceType === JournalSourceType.PERIOD_CLOSE;
}

export async function readLedgerEvidence(
  scope: ReportScope,
  account: ReportAccount,
  user: JwtPayloadType,
  logger: EndpointLogger,
  locale: CountryLanguage,
  signal: AbortSignal,
): Promise<LedgerEvidence> {
  const binding = buildLedgerBinding(scope, account);
  if (
    !binding?.record ||
    binding.scope.kind !== "company" ||
    !binding.currency ||
    binding.target.path.join("/") !== ledgerDefinition.GET.path.join("/")
  ) {
    return { kind: "unavailable" };
  }
  const accountId = binding.record.id;
  const accountRead = await apiClient.fetch(
    accountDefinition.GET,
    logger,
    user,
    undefined,
    { accountId },
    locale,
  );
  if (
    !accountRead.success ||
    accountRead.data.result.id !== accountId ||
    accountRead.data.result.companyId !== binding.scope.companyId
  ) {
    return { kind: "unavailable" };
  }
  const accountType = accountRead.data.result.type;
  const nominal =
    accountType === AccountType.REVENUE || accountType === AccountType.EXPENSE;
  if (
    (scope.kind === "profit-loss" && !nominal) ||
    (scope.kind === "balance-sheet" && nominal)
  ) {
    return { kind: "unavailable" };
  }
  const debitNormal =
    accountType === AccountType.ASSET || accountType === AccountType.EXPENSE;
  if (account.creditNormal === debitNormal) {
    return { kind: "unavailable" };
  }

  const request = ledgerDefinition.GET.requestSchema.safeParse({
    dateFrom: binding.interval?.from.slice(0, 10) ?? START_OF_LEDGER,
    dateTo: scope.through,
    page: 1,
    pageSize: PAGE_SIZE,
  });
  if (!request.success) {
    return { kind: "unavailable" };
  }

  const entries = new Map<string, Promise<JournalEntry | null>>();
  const readEntry: EntryReader = (entryId) => {
    if (signal.aborted) {
      return Promise.resolve(null);
    }
    const existing = entries.get(entryId);
    if (existing) {
      return existing;
    }
    const pending = apiClient
      .fetch(
        journalDefinition.GET,
        logger,
        user,
        undefined,
        { entryId },
        locale,
      )
      .then((response) =>
        response.success && response.data.result.id === entryId
          ? response.data.result
          : null,
      );
    entries.set(entryId, pending);
    return pending;
  };

  const population: BoundLedgerLine[] = [];
  const lineIds = new Set<string>();
  let totalCount: number | undefined;
  for (
    let page = 1;
    totalCount === undefined || lineIds.size < totalCount;
    page += 1
  ) {
    if (signal.aborted) {
      return { kind: "unavailable" };
    }
    const response = await apiClient.fetch(
      ledgerDefinition.GET,
      logger,
      user,
      { ...request.data, page },
      { accountId },
      locale,
    );
    if (!response.success) {
      return { kind: "unavailable" };
    }
    totalCount ??= response.data.totalCount;
    if (
      totalCount !== response.data.totalCount ||
      response.data.lines.length !==
        Math.min(PAGE_SIZE, totalCount - lineIds.size)
    ) {
      return { kind: "changed" };
    }
    for (const line of response.data.lines) {
      if (lineIds.has(line.id)) {
        return { kind: "changed" };
      }
      lineIds.add(line.id);
    }

    // The ledger supplies the posted account lines and their ordering.
    // Read their authorized journal metadata in small batches to recover
    // fiscal period, source and the closing lineage used by profit and loss.
    const candidates = response.data.lines.filter(
      (line) =>
        !scope.originalCurrency || line.currency === scope.originalCurrency,
    );
    for (
      let index = 0;
      index < candidates.length;
      index += JOURNAL_READ_BATCH
    ) {
      const batch = candidates.slice(index, index + JOURNAL_READ_BATCH);
      const journal = await Promise.all(
        batch.map(async (line) => ({
          line,
          entry: await readEntry(line.entryId),
        })),
      );
      for (const { line, entry } of journal) {
        if (
          !entry ||
          entry.companyId !== scope.companyId ||
          !isLedgerEntry(entry)
        ) {
          return { kind: "unavailable" };
        }
        const sameLine =
          entry.date.getTime() === line.date.getTime() &&
          entry.lines.some(
            (item) =>
              item.lineId === line.id &&
              item.accountId === accountId &&
              item.lineType === line.type &&
              item.amount === line.amount &&
              item.currency === line.currency,
          );
        if (!sameLine) {
          return { kind: "changed" };
        }
        if (scope.periodId && entry.periodId !== scope.periodId) {
          continue;
        }
        const closing =
          scope.kind === "profit-loss"
            ? await isClosing(entry, readEntry)
            : false;
        if (closing === null) {
          return { kind: "unavailable" };
        }
        if (!closing) {
          population.push({ line, entry });
        }
      }
    }
  }
  return reconcileLedger(scope, account, population);
}
