import { expect, test } from "bun:test";

import { senseTableCsv } from "./csv";
import {
  getSenseTablePage,
  getSenseTableVisibleColumns,
  normalizeSenseTableQuery,
  SENSE_TABLE_PAGE_SIZE,
  senseTableQuerySchema,
  senseTableResultSchema,
} from "./schema";

test("accepts omitted query controls and bounds explicit controls", () => {
  const request = senseTableQuerySchema.parse({});
  expect(request).toEqual({});
  expect(normalizeSenseTableQuery(request)).toEqual({
    export: false,
    page: 1,
    search: "",
  });

  const column = "a".repeat(80);
  const columns = Array.from(Array.from({ length: 50 }).keys(), String);
  const query = {
    sort: { column, direction: "desc" },
    search: "a".repeat(400),
    columns,
    page: 100_000,
    export: true,
  };
  expect(senseTableQuerySchema.safeParse(query).success).toBe(true);
  expect(
    senseTableQuerySchema.safeParse({
      ...query,
      sort: { ...query.sort, column: `${column}a` },
    }).success,
  ).toBe(false);
  expect(
    senseTableQuerySchema.safeParse({ ...query, columns: [`${column}a`] })
      .success,
  ).toBe(false);
  expect(
    senseTableQuerySchema.safeParse({ ...query, columns: [...columns, "50"] })
      .success,
  ).toBe(false);
  expect(
    senseTableQuerySchema.safeParse({ ...query, search: `${query.search}a` })
      .success,
  ).toBe(false);
  for (const page of [0, 1.5, 100_001]) {
    expect(senseTableQuerySchema.safeParse({ ...query, page }).success).toBe(
      false,
    );
  }
});

test("allows a string row identity with a nullable cell and an explicit export cap", () => {
  const result = {
    total: 5_001,
    rows: [{ key: "dimension:null", cells: { dimension: null } }],
    exportState: "limit",
  };
  expect(senseTableResultSchema.safeParse(result).success).toBe(true);
  expect(
    senseTableResultSchema.safeParse({
      ...result,
      rows: [{ key: null, cells: { dimension: null } }],
    }).success,
  ).toBe(false);
  expect(
    senseTableResultSchema.safeParse({ ...result, exportState: "truncated" })
      .success,
  ).toBe(false);
});

test("slices deterministic pages across tied rows and serializes the whole filtered set", () => {
  const rows = Array.from(Array.from({ length: 1_003 }).keys(), (index) => ({
    key: String(index).padStart(4, "0"),
    cells: { group: index < 1_001 ? "match" : "other", rank: 1 },
  }));
  const filtered = rows.filter(({ cells }) => cells.group === "match");
  const orderRows = (input: typeof rows): typeof rows =>
    input.toSorted(
      (left, right) =>
        right.cells.rank - left.cells.rank || left.key.localeCompare(right.key),
    );
  const ordered = orderRows(filtered);
  const second = getSenseTablePage(ordered.length, 2);
  const last = getSenseTablePage(ordered.length, 100_000);
  const pageTwo = ordered.slice(
    second.offset,
    second.offset + SENSE_TABLE_PAGE_SIZE,
  );

  expect(second).toEqual({ page: 2, pageCount: 41, offset: 25 });
  expect(pageTwo).toHaveLength(25);
  expect(pageTwo[0]?.key).toBe("0025");
  expect(pageTwo.at(-1)?.key).toBe("0049");
  expect(orderRows(filtered.toReversed()).slice(25, 50)).toEqual(pageTwo);
  expect(last).toEqual({ page: 41, pageCount: 41, offset: 1_000 });
  expect(ordered.slice(last.offset).map(({ key }) => key)).toEqual(["1000"]);
  expect(getSenseTablePage(0, 9)).toEqual({ page: 1, pageCount: 1, offset: 0 });
  expect(
    senseTableCsv(["group", "rank"], ordered, {}).match(/match,1/g),
  ).toHaveLength(1_001);
});

test("keeps identity and configured column order with stored preferences", () => {
  const columns = [{ id: "record" }, { id: "date" }, { id: "amount" }];
  expect(
    getSenseTableVisibleColumns(columns, ["amount", "date"], "record"),
  ).toEqual(columns);
  expect(getSenseTableVisibleColumns(columns, ["amount"], "record")).toEqual([
    { id: "record" },
    { id: "amount" },
  ]);
  expect(getSenseTableVisibleColumns(columns, ["amount"])).toEqual([
    { id: "amount" },
  ]);
  expect(getSenseTableVisibleColumns(columns, ["retired"], "record")).toEqual(
    columns,
  );
  const withHidden = [
    { id: "record" },
    { id: "date" },
    { id: "currency", defaultHidden: true },
    { id: "id", defaultHidden: true },
  ];
  expect(getSenseTableVisibleColumns(withHidden, undefined, "record")).toEqual([
    { id: "record" },
    { id: "date" },
  ]);
  expect(
    getSenseTableVisibleColumns(
      withHidden,
      ["record", "date", "currency"],
      "record",
    ),
  ).toEqual([
    { id: "record" },
    { id: "date" },
    { id: "currency", defaultHidden: true },
  ]);
});
