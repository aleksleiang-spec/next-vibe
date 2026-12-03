import { expect, test } from "bun:test";

import {
  getSenseTablePage,
  SENSE_TABLE_PAGE_SIZE,
  type SenseCell,
  type SenseTableResult,
} from "../../dataflow/views/table/schema";
import { Methods } from "./enums";
import {
  decodeDrillBinding,
  type DrillBinding,
  encodeDrillBinding,
} from "./ui-binding";

const binding = {
  version: 1,
  target: { method: Methods.GET, path: ["ledger", "entries", "list"] },
  scope: { kind: "company", instanceId: "atlas", companyId: "company-a" },
  record: { recordOf: "account", id: "account-a" },
  population: {
    id: "posted-journal",
    version: 2,
    grain: "entry",
    timeBasis: "postedAt",
  },
  interval: {
    from: "2026-10-24T22:00:00.000Z",
    to: "2026-10-25T23:00:00.000Z",
  },
  timezone: "Europe/Vienna",
  currency: "EUR",
  dimension: "source",
  filters: [
    { column: "status", operator: "equals", value: "posted" },
    { column: "memo", operator: "equals", value: "Rückgabe + & # 100%" },
    { column: "reversal", operator: "equals", value: false },
    { column: "sequence", operator: "equals", value: 0 },
    { column: "reference", operator: "equals", value: null },
  ],
  sort: { column: "postedAt", direction: "asc" },
} satisfies DrillBinding;

function throughQuery(input: DrillBinding): DrillBinding | null {
  const encoded = encodeDrillBinding(input);
  if (encoded === null) {
    return null;
  }
  const url = new URLSearchParams({ drill: encoded });
  return decodeDrillBinding(new URLSearchParams(url.toString()).get("drill"));
}

test("round-trips the exact bound record, population, dates, timezone, currency and filters", () => {
  expect(throughQuery(binding)).toEqual(binding);
  const allAccountSignups = {
    ...binding,
    population: {
      id: "allAccounts",
      version: 1,
      grain: "account",
      timeBasis: "createdAt",
    },
    scope: { kind: "platform", instanceId: "thea" },
    currency: null,
    filters: [
      { column: "referrer", operator: "isNull" },
      { column: "source", operator: "contains", value: "A & B + 50%" },
      { column: "day", operator: "gte", value: "2026-10-25" },
      { column: "day", operator: "lt", value: "2026-10-26" },
    ],
  } satisfies DrillBinding;
  expect(throughQuery(allAccountSignups)).toEqual(allAccountSignups);

  const ownRecord = {
    ...binding,
    scope: { kind: "self", instanceId: "atlas", userId: "viewer-a" },
    interval: null,
  } satisfies DrillBinding;
  expect(throughQuery(ownRecord)).toEqual(ownRecord);
});

test("rejects malformed, unbound and unsupported drill links", () => {
  expect(decodeDrillBinding(null)).toBeNull();
  expect(decodeDrillBinding("{")).toBeNull();
  expect(
    decodeDrillBinding(JSON.stringify({ ...binding, version: 2 })),
  ).toBeNull();
  expect(
    decodeDrillBinding(
      JSON.stringify({
        ...binding,
        target: { ...binding.target, method: Methods.DELETE },
      }),
    ),
  ).toBeNull();
  expect(
    decodeDrillBinding(
      JSON.stringify({
        ...binding,
        scope: { kind: "company", instanceId: "atlas" },
      }),
    ),
  ).toBeNull();
  expect(throughQuery({ ...binding, timezone: "Europe/Unknown" })).toBeNull();
  expect(throughQuery({ ...binding, currency: "eur" })).toBeNull();
  expect(
    throughQuery({
      ...binding,
      interval: { from: binding.interval.to, to: binding.interval.from },
    }),
  ).toBeNull();
});

test("rejects extra nested drill fields, unsafe sort columns and offset bounds", () => {
  const invalid = [
    { interval: { ...binding.interval, currency: "USD" } },
    { interval: { ...binding.interval, from: "2026-10-25T00:00:00+02:00" } },
    { filters: [{ column: "status", operator: "isNull", value: null }] },
    { filters: [{ ...binding.filters[0], population: "draft-journal" }] },
    { sort: { ...binding.sort, secondary: "currency" } },
    { sort: { ...binding.sort, column: "__proto__" } },
    { sort: { ...binding.sort, column: "posted at" } },
  ];
  for (const fields of invalid) {
    expect(
      decodeDrillBinding(JSON.stringify({ ...binding, ...fields })),
    ).toBeNull();
  }
});

test("paged evidence reconciles the bound count and amount without scope or currency drift", () => {
  const row = {
    instanceId: "atlas",
    companyId: "company-a",
    accountId: "account-a",
    population: "posted-journal",
    currency: "EUR",
    postedAt: binding.interval.from,
    amountMinor: 1234,
    cells: {
      status: "posted",
      memo: "Rückgabe + & # 100%",
      reversal: false,
      sequence: 0,
      reference: null,
    },
  };
  const rows = [
    ...Array.from({ length: 25 }, () => row),
    { ...row, postedAt: "2026-10-25T22:59:59.999Z", amountMinor: -500 },
    { ...row, postedAt: binding.interval.to },
    { ...row, postedAt: "2026-10-24T21:59:59.999Z" },
    { ...row, currency: "USD" },
    { ...row, accountId: "account-b" },
    { ...row, companyId: "company-b" },
    { ...row, instanceId: "thea" },
    { ...row, population: "posted-and-draft" },
    { ...row, cells: { ...row.cells, status: "draft" } },
    { ...row, cells: { ...row.cells, reversal: true } },
  ].map((entry, index) => ({ ...entry, key: String(index) }));

  // Fixture adapter uses a separately supplied grant, as an evidence endpoint must.
  function readPage(
    drill: DrillBinding,
    grant: { instanceId: string; companyId: string },
    page: number,
  ): SenseTableResult | null {
    const { scope, interval, record, currency, population, filters } = drill;
    if (
      scope.kind !== "company" ||
      scope.instanceId !== grant.instanceId ||
      scope.companyId !== grant.companyId ||
      !interval
    ) {
      return null;
    }
    const matching = rows.filter((entry) => {
      const cells: Record<string, SenseCell> = entry.cells;
      return (
        entry.instanceId === scope.instanceId &&
        entry.companyId === scope.companyId &&
        entry.accountId === record?.id &&
        entry.currency === currency &&
        entry.population === population.id &&
        entry.postedAt >= interval.from &&
        entry.postedAt < interval.to &&
        filters.every(
          ({ column, ...filter }) =>
            filter.operator === "equals" && cells[column] === filter.value,
        )
      );
    });
    const { offset } = getSenseTablePage(matching.length, page);
    return {
      total: matching.length,
      rows: matching
        .slice(offset, offset + SENSE_TABLE_PAGE_SIZE)
        .map((entry) => ({
          key: entry.key,
          cells: { amountMinor: entry.amountMinor, currency: entry.currency },
        })),
    };
  }

  const drill = throughQuery(binding);
  expect(drill).not.toBeNull();
  if (!drill) {
    return;
  }
  const grant = { instanceId: "atlas", companyId: "company-a" };
  const first = readPage(drill, grant, 1);
  const second = readPage(drill, grant, 2);
  expect(first?.total).toBe(26);
  expect(second?.total).toBe(26);
  expect(first?.rows).toHaveLength(25);
  expect(second?.rows).toHaveLength(1);
  const evidence = [...(first?.rows ?? []), ...(second?.rows ?? [])];
  expect(new Set(evidence.map(({ cells }) => cells.currency))).toEqual(
    new Set(["EUR"]),
  );
  expect(
    evidence.reduce((sum, { cells }) => sum + Number(cells.amountMinor), 0),
  ).toBe(30_350);
  expect(readPage(drill, { ...grant, companyId: "company-b" }, 1)).toBeNull();
});
