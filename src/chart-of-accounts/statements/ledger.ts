import "server-only";

import { and, asc, eq, gte, inArray, lt, or, type SQL, sql } from "drizzle-orm";

import { excludePeriodClosing } from "@/finance/supplier-evidence/monthly";

import {
  accountingPeriods,
  accountNodes,
  coaTemplateNodes,
  coaTemplates,
  journalEntries,
  journalEntryLines,
} from "../db";
import { JournalEntryStatus, ledgerEntryStatuses } from "../enum";
import type { LedgerTransaction } from "../shared/ledger-write";
import { accountingYearClosings } from "../year-end/db";
import { postingSchema } from "../year-end/model";
import {
  annualOpeningBoundary,
  excludeAnnualClosingJournals,
  excludeAnnualOpeningBridgeLines,
} from "../year-end/report-ledger";

export const ledgerLimit = 12_000;
const dayMs = 86_400_000;

export interface FiscalRange {
  from: string;
  through: string;
}

export function fiscalRange(year: number, month: number): FiscalRange {
  return {
    from: new Date(Date.UTC(year, month - 1, 1)).toISOString().slice(0, 10),
    through: new Date(Date.UTC(year + 1, month - 1, 1) - dayMs)
      .toISOString()
      .slice(0, 10),
  };
}

export function nextDay(date: string): string {
  return new Date(Date.parse(date) + dayMs).toISOString().slice(0, 10);
}

export interface BookLine {
  entryId: string;
  entryNumber: string;
  date: string;
  periodId: string;
  bookedPeriodId: string | null;
  status: (typeof journalEntries.$inferSelect)["status"];
  sourceType: (typeof journalEntries.$inferSelect)["sourceType"];
  sourceId: string | null;
  reversalOfId: string | null;
  operating: boolean;
  currentWindow: boolean;
  previousWindow: boolean;
  financialPosition: boolean;
  annualCandidate: boolean;
  lineId: string | null;
  direction: (typeof journalEntryLines.$inferSelect)["type"] | null;
  originalUnits: string | null;
  originalCurrency: string | null;
  functionalUnits: string | null;
  functionalCurrency: string | null;
  exchangeRate: string | null;
  description: string | null;
  account:
    | (Pick<
        typeof accountNodes.$inferSelect,
        "id" | "code" | "name" | "type" | "subtype"
      > & { system: boolean })
    | null;
  templateId: string | null;
  templateCode: string | null;
  templateCountry: string | null;
}

type FiscalPeriod = Pick<
  typeof accountingPeriods.$inferSelect,
  "id" | "name" | "status"
> &
  FiscalRange;
type AnnualClosing = Pick<
  typeof accountingYearClosings.$inferSelect,
  | "id"
  | "yearStart"
  | "yearEnd"
  | "closingPeriodId"
  | "openingPeriodId"
  | "postings"
  | "snapshot"
>;

export interface StatementBook {
  periods: FiscalPeriod[];
  entries: BookLine[];
  drafts: { id: string; periodId: string; date: string }[];
  closings: AnnualClosing[];
}

export type BookAccount = NonNullable<BookLine["account"]> &
  Pick<BookLine, "templateId" | "templateCode" | "templateCountry">;

export interface FiscalPeriods {
  selected: FiscalPeriod[];
  complete: boolean;
}

function condition(value: SQL | undefined): SQL<boolean> {
  return sql<boolean>`coalesce((${value ?? sql`false`}), false)`;
}

function units(
  amount:
    | typeof journalEntryLines.amount
    | typeof journalEntryLines.functionalAmount,
): SQL<string | null> {
  return sql<string | null>`(${amount} * 10000)::numeric(24, 0)::text`;
}

export async function readStatementBook(
  tx: LedgerTransaction,
  companyId: string,
  current: FiscalRange,
  previous: FiscalRange,
  slovak: boolean,
): Promise<StatementBook> {
  const cutoff = new Date(nextDay(current.through));
  const periods = await tx
    .select({
      id: accountingPeriods.id,
      name: accountingPeriods.name,
      from: sql<string>`${accountingPeriods.startDate}::date::text`,
      through: sql<string>`${accountingPeriods.endDate}::date::text`,
      status: accountingPeriods.status,
    })
    .from(accountingPeriods)
    .where(
      and(
        eq(accountingPeriods.companyId, companyId),
        gte(accountingPeriods.endDate, new Date(previous.from)),
        lt(accountingPeriods.startDate, cutoff),
      ),
    )
    .orderBy(asc(accountingPeriods.startDate), asc(accountingPeriods.id));
  const periodIds = periods.map(({ id }) => id);
  const selectedPeriod =
    periodIds.length > 0
      ? inArray(journalEntries.periodId, periodIds)
      : undefined;
  const currentWindow = and(
    lt(journalEntries.date, cutoff),
    annualOpeningBoundary(companyId, new Date(current.through)),
  );
  const previousWindow = and(
    lt(journalEntries.date, new Date(nextDay(previous.through))),
    annualOpeningBoundary(companyId, new Date(previous.through)),
  );
  const closings = await tx
    .select({
      id: accountingYearClosings.id,
      yearStart: accountingYearClosings.yearStart,
      yearEnd: accountingYearClosings.yearEnd,
      closingPeriodId: accountingYearClosings.closingPeriodId,
      openingPeriodId: accountingYearClosings.openingPeriodId,
      postings: accountingYearClosings.postings,
      snapshot: accountingYearClosings.snapshot,
    })
    .from(accountingYearClosings)
    .where(
      and(
        eq(accountingYearClosings.companyId, companyId),
        lt(accountingYearClosings.yearEnd, nextDay(current.through)),
      ),
    )
    .orderBy(
      asc(accountingYearClosings.yearEnd),
      asc(accountingYearClosings.id),
    );
  const closureIds = closings.map(({ id }) => id);
  const recordedEntries = closings.flatMap(({ postings }) =>
    Array.isArray(postings)
      ? postings.flatMap((posting) => {
          const parsed = postingSchema.safeParse(posting);
          return parsed.success ? [parsed.data.entryId] : [];
        })
      : [],
  );
  const technicalJournal = slovak
    ? and(
        lt(journalEntries.date, cutoff),
        inArray(journalEntries.status, ledgerEntryStatuses),
        sql`exists (
      select 1 from ${journalEntryLines} as technical_line
      inner join ${accountNodes} as technical_account on technical_account.id = technical_line.account_id
      where technical_line.journal_entry_id = ${journalEntries.id}
        and technical_account.company_id = ${companyId}
        and technical_account.code ~ '^(701|702|710)(?:[./-]?[0-9]+)?$'
    )`,
      )
    : undefined;
  const annualCandidate = or(
    closureIds.length > 0
      ? inArray(journalEntries.sourceId, closureIds)
      : undefined,
    recordedEntries.length > 0
      ? inArray(journalEntries.id, recordedEntries)
      : undefined,
    recordedEntries.length > 0
      ? inArray(journalEntries.reversalOfId, recordedEntries)
      : undefined,
    technicalJournal,
  );
  const validPeriod = and(
    eq(accountingPeriods.companyId, companyId),
    sql`${journalEntries.date}::date between
      ${accountingPeriods.startDate}::date and ${accountingPeriods.endDate}::date`,
  );
  const entries = await tx
    .select({
      entryId: journalEntries.id,
      entryNumber: journalEntries.entryNumber,
      date: sql<string>`${journalEntries.date}::date::text`,
      periodId: journalEntries.periodId,
      bookedPeriodId: accountingPeriods.id,
      status: journalEntries.status,
      sourceType: journalEntries.sourceType,
      sourceId: journalEntries.sourceId,
      reversalOfId: journalEntries.reversalOfId,
      operating: condition(excludePeriodClosing()),
      currentWindow: condition(currentWindow),
      previousWindow: condition(previousWindow),
      financialPosition: condition(
        and(excludeAnnualClosingJournals(), excludeAnnualOpeningBridgeLines()),
      ),
      annualCandidate: condition(annualCandidate),
      lineId: journalEntryLines.id,
      direction: journalEntryLines.type,
      originalUnits: units(journalEntryLines.amount),
      originalCurrency: journalEntryLines.currency,
      functionalUnits: units(journalEntryLines.functionalAmount),
      functionalCurrency: journalEntryLines.functionalCurrency,
      exchangeRate: sql<string | null>`${journalEntryLines.exchangeRate}::text`,
      description: journalEntryLines.description,
      account: {
        id: accountNodes.id,
        code: accountNodes.code,
        name: accountNodes.name,
        type: accountNodes.type,
        subtype: accountNodes.subtype,
        system: accountNodes.isSystem,
      },
      templateId: coaTemplateNodes.id,
      templateCode: coaTemplateNodes.code,
      templateCountry: coaTemplates.country,
    })
    .from(journalEntries)
    .leftJoin(
      journalEntryLines,
      eq(journalEntryLines.journalEntryId, journalEntries.id),
    )
    // Scope the account join separately. A broken foreign key association must
    // be flagged without exposing the other company's chart metadata.
    .leftJoin(
      accountNodes,
      and(
        eq(accountNodes.id, journalEntryLines.accountId),
        eq(accountNodes.companyId, companyId),
      ),
    )
    .leftJoin(
      coaTemplateNodes,
      eq(coaTemplateNodes.id, accountNodes.templateNodeId),
    )
    .leftJoin(coaTemplates, eq(coaTemplates.id, coaTemplateNodes.templateId))
    .leftJoin(
      accountingPeriods,
      and(eq(accountingPeriods.id, journalEntries.periodId), validPeriod),
    )
    .where(
      and(
        eq(journalEntries.companyId, companyId),
        or(
          and(
            inArray(journalEntries.status, ledgerEntryStatuses),
            or(
              currentWindow,
              previousWindow,
              selectedPeriod,
              and(
                gte(journalEntries.date, new Date(previous.from)),
                lt(journalEntries.date, cutoff),
              ),
            ),
          ),
          annualCandidate,
        ),
      ),
    )
    .orderBy(
      asc(journalEntries.date),
      asc(journalEntries.id),
      asc(journalEntryLines.id),
    )
    .limit(ledgerLimit + 1);
  const drafts = await tx
    .select({
      id: journalEntries.id,
      periodId: journalEntries.periodId,
      date: sql<string>`${journalEntries.date}::date::text`,
    })
    .from(journalEntries)
    .where(
      and(
        eq(journalEntries.companyId, companyId),
        eq(journalEntries.status, JournalEntryStatus.DRAFT),
        or(
          and(
            gte(journalEntries.date, new Date(previous.from)),
            lt(journalEntries.date, cutoff),
          ),
          selectedPeriod,
        ),
      ),
    )
    .orderBy(asc(journalEntries.id))
    .limit(ledgerLimit + 1);
  return { periods, entries, drafts, closings };
}

export function fiscalPeriods(
  range: FiscalRange,
  periods: StatementBook["periods"],
): FiscalPeriods {
  const selected = periods.filter(
    (period) => period.from <= range.through && period.through >= range.from,
  );
  let required = range.from;
  const continuous = selected.every((period) => {
    const matches = period.from === required && period.through >= period.from;
    required = nextDay(period.through);
    return matches;
  });
  return {
    selected,
    complete: continuous && required === nextDay(range.through),
  };
}
