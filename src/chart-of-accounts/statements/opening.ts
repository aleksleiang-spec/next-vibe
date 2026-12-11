import { z } from "zod";

import { JournalEntryStatus, JournalSourceType, LineType } from "../enum";
import {
  amountUnits,
  openingBridgeLine,
  postingSchema,
  snapshotSchema,
  type StageCode,
} from "../year-end/model";
import { bookedUnits, type Findings } from "./aggregate";
import { type BookLine, nextDay, type StatementBook } from "./ledger";
import { technicalAccount } from "./profile";

const ZERO = BigInt(0);

interface OpeningProof {
  complete: boolean;
  openingIds: ReadonlySet<string>;
}

type BookedClosing = StatementBook["closings"][number];

function balancesMatch(
  expected: Map<string, bigint>,
  actual: Map<string, bigint>,
): boolean {
  return (
    expected.size === actual.size &&
    [...expected].every(([key, value]) => actual.get(key) === value)
  );
}

function addAmount(
  amounts: Map<string, bigint>,
  direction: string,
  code: string,
  units: bigint,
): void {
  const key = `${direction}/${code}`;
  amounts.set(key, (amounts.get(key) ?? ZERO) + units);
}

function postingMatches(
  lines: readonly BookLine[],
  closing: BookedClosing,
  posting: z.infer<typeof postingSchema>,
  expected: Map<string, bigint>,
  currency: string | null,
): boolean {
  const opening = posting.stage === "opening";
  const date = opening ? nextDay(closing.yearEnd) : closing.yearEnd;
  const periodId = opening ? closing.openingPeriodId : closing.closingPeriodId;
  const source = opening
    ? JournalSourceType.MANUAL
    : JournalSourceType.PERIOD_CLOSE;
  const actual = new Map<string, bigint>();

  for (const line of lines) {
    const value = bookedUnits(line, currency);
    if (
      !line.account ||
      value === null ||
      line.date !== date ||
      line.bookedPeriodId !== periodId ||
      line.sourceId !== closing.id ||
      line.sourceType !== source ||
      line.entryNumber !== posting.entryNumber ||
      line.status !== JournalEntryStatus.POSTED ||
      line.reversalOfId ||
      (line.direction !== LineType.DEBIT && line.direction !== LineType.CREDIT)
    ) {
      return false;
    }
    const technical = ["701", "702", "710"].includes(line.account.code);
    if (
      technical &&
      !technicalAccount({
        ...line.account,
        templateCode: line.templateCode,
        templateCountry: line.templateCountry,
      })
    ) {
      return false;
    }
    const bridge = opening && line.account.code === "701";
    if ((line.description === openingBridgeLine) !== bridge) {
      return false;
    }
    addAmount(actual, line.direction, line.account.code, value);
  }
  return lines.length >= 2 && balancesMatch(expected, actual);
}

/**
 * MF SR 23054/2002-92 §§ 7–8. The immutable close receipt records the exact
 * 702/710 closing and 701/431 opening legs. The shared ledger projection uses
 * those receipts as boundaries, so statutory export verifies every earlier
 * receipt and rejects unlinked technical journals before using a projection.
 */
export function proveSlovakOpenings(
  book: StatementBook,
  currency: string | null,
  finding: Findings,
): OpeningProof {
  const candidateLines = new Map<string, BookLine[]>();
  for (const line of book.entries) {
    if (line.annualCandidate) {
      const lines = candidateLines.get(line.entryId) ?? [];
      lines.push(line);
      candidateLines.set(line.entryId, lines);
    }
  }

  const openingIds = new Set<string>();
  const knownEntries = new Set<string>();
  let complete = true;
  let previousClosing: string | null = null;
  const reject = (reference: string): void => {
    complete = false;
    finding("allocation", reference);
  };

  for (const closing of book.closings) {
    const snapshot = snapshotSchema.safeParse(closing.snapshot);
    const postings = z.array(postingSchema).safeParse(closing.postings);
    if (
      !snapshot.success ||
      !postings.success ||
      (previousClosing && closing.yearStart <= previousClosing) ||
      snapshot.data.summary.from !== closing.yearStart ||
      snapshot.data.summary.through !== closing.yearEnd ||
      snapshot.data.summary.nextFrom !== nextDay(closing.yearEnd) ||
      snapshot.data.summary.currency !== currency ||
      snapshot.data.summary.result === null
    ) {
      reject(closing.id);
      continue;
    }
    previousClosing = closing.yearEnd;
    const plans = new Map<StageCode, Map<string, bigint>>();
    for (const row of snapshot.data.plan) {
      const amounts = plans.get(row.stage) ?? new Map<string, bigint>();
      const units = amountUnits(row.amount);
      if (units <= ZERO) {
        reject(closing.id);
      }
      addAmount(amounts, LineType.DEBIT, row.debitCode, units);
      addAmount(amounts, LineType.CREDIT, row.creditCode, units);
      plans.set(row.stage, amounts);
    }
    for (const posting of postings.data) {
      const plan = plans.get(posting.stage);
      if (
        !plan ||
        knownEntries.has(posting.entryId) ||
        !postingMatches(
          candidateLines.get(posting.entryId) ?? [],
          closing,
          posting,
          plan,
          currency,
        )
      ) {
        reject(posting.entryId);
      }
      plans.delete(posting.stage);
      knownEntries.add(posting.entryId);
      if (posting.stage === "opening") {
        openingIds.add(posting.entryId);
      }
    }
    if (plans.size > 0) {
      reject(closing.id);
    }
  }
  for (const entryId of candidateLines.keys()) {
    if (!knownEntries.has(entryId)) {
      reject(entryId);
    }
  }
  return { complete, openingIds };
}
