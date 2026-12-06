/**
 * Landing pages report: signups and first purchases per first landing page,
 * signup page and first model. Locale prefixes, queries and trailing slashes
 * collapse into one page; accounts without a journey land in the null row;
 * first purchases count by payment date, paid signups by signup date. PGlite.
 */

import { ok } from "node:assert/strict";

import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, mock, test } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";
import {
  AnalyticsGranularity,
  AnalyticsRange,
} from "next-vibe/unified-ui/analytics/enum";

import { PaymentStatus } from "@/payment/enum";

import { LandingPagesGroupBy, type LandingPagesGroupByValue } from "./enum";
import { scopedTranslation } from "./i18n";
import type { LandingPagesReportRepository as RepositoryType } from "./repository";

const pg = new PGlite();
mock.module("next-vibe/database", () => ({ db: drizzle(pg) }));

// Loaded after the database mock is registered.
let LandingPagesReportRepository: typeof RepositoryType;

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const id = (n: number): string =>
  `00000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;

beforeAll(async () => {
  ({ LandingPagesReportRepository } = await import("./repository"));
  await pg.exec(`
    CREATE TABLE leads (id uuid PRIMARY KEY, created_at timestamp);
    CREATE TABLE users (id uuid PRIMARY KEY, created_at timestamp);
    CREATE TABLE growth_journeys (
      lead_id uuid PRIMARY KEY, user_id uuid, first_landing_path text,
      signup_path text, first_model text, first_paid_at timestamp
    );
    CREATE TABLE payment_transactions (
      user_id uuid, amount numeric, status text, created_at timestamp
    );
    INSERT INTO leads VALUES ('${id(100)}', '2026-10-01');
  `);
  // [user, signed up, landing, signup page, first model, journey paid at]
  const people: [number, string, string | null, string | null, string | null, string | null][] = [
    [1, "2026-11-10", "/de-DE/story", "/de-DE/threads/incognito/new", "venice-uncensored", null],
    [2, "2026-11-11", "/en-US/story/", "/en-US/user/signup", "venice-uncensored", "2026-11-12"],
    [3, "2026-11-12", "/en-GLOBAL/story", "/en-GLOBAL/user/signup", "glm-5-3-flash-uncensored", null],
    [4, "2026-11-12", "/en-US", "/en-US/user/signup", null, null],
    [5, "2026-11-13", "/en-GLOBAL/story/blog/best-uncensored-llm", "/en-GLOBAL/threads/incognito/new", "glm-5-3-flash-uncensored", null],
    // Signed up before the period, first purchase inside it.
    [6, "2026-10-05", "/fr-FR/story/blog/best-uncensored-llm", "/fr-FR/user/signup", null, null],
    // Previous period only.
    [7, "2026-10-20", "/en-US/story", "/en-US/user/signup", null, null],
  ];
  for (const [n, signedUp, landing, signup, model, paidAt] of people) {
    await pg.query("INSERT INTO users VALUES ($1, $2)", [id(n), signedUp]);
    await pg.query(
      "INSERT INTO growth_journeys VALUES ($1, $2, $3, $4, $5, $6)",
      [id(n + 10), id(n), landing, signup, model, paidAt],
    );
  }
  // An account without any journey (API signup).
  await pg.query("INSERT INTO users VALUES ($1, '2026-11-14')", [id(8)]);
  await pg.query(
    `INSERT INTO payment_transactions VALUES
      ($1, 8, $3, '2026-11-20'),
      ($2, 20, $3, '2026-11-15'),
      ($2, 20, $4, '2026-11-01'),
      ($2, 0, $3, '2026-11-02')`,
    [id(6), id(5), PaymentStatus.SUCCEEDED, PaymentStatus.FAILED],
  );
});

afterAll(async () => {
  await pg.close();
});

async function report(
  groupBy: typeof LandingPagesGroupByValue,
  limit?: number,
): Promise<
  Awaited<ReturnType<typeof RepositoryType.getReport>> & { success: true }
> {
  const result = await LandingPagesReportRepository.getReport(
    {
      range: AnalyticsRange.CUSTOM,
      granularity: AnalyticsGranularity.AUTO,
      from: "2026-11-01",
      to: "2026-11-30",
      groupBy,
      limit,
    },
    t,
    logger,
  );
  ok(result.success, "report failed");
  return result;
}

test("one row per page across locales, queries and trailing slashes", async () => {
  const { data } = await report(LandingPagesGroupBy.LANDING_PAGE);
  expect(data.groupByUsed).toBe(LandingPagesGroupBy.LANDING_PAGE);
  expect(data.limitUsed).toBe(30);
  expect(data.rows).toEqual([
    { key: "/story", signups: 3, paidSignups: 1, firstPurchases: 1, payRate: 1 / 3 },
    { key: "/story/blog/best-uncensored-llm", signups: 1, paidSignups: 1, firstPurchases: 2, payRate: 1 },
    { key: "/", signups: 1, paidSignups: 0, firstPurchases: 0, payRate: 0 },
    { key: null, signups: 1, paidSignups: 0, firstPurchases: 0, payRate: 0 },
  ]);
  // Previous period (2026-10-02 to 2026-10-31): users 6 and 7.
  expect(data.kpis.signups).toEqual({ value: 6, previous: 2 });
  expect(data.kpis.paidSignups).toEqual({ value: 2, previous: 1 });
  // User 2 (journey stamp), user 5 (first successful payment), user 6.
  expect(data.kpis.firstPurchases).toEqual({ value: 3, previous: 0 });
  expect(data.kpis.coverage).toBeCloseTo(5 / 6);
});

test("signup page and first model groupings", async () => {
  const signup = await report(LandingPagesGroupBy.SIGNUP_PAGE);
  expect(
    signup.data.rows.map((row) => [row.key, row.signups, row.firstPurchases]),
  ).toEqual([
    ["/user/signup", 3, 2],
    ["/threads/incognito/new", 2, 1],
    [null, 1, 0],
  ]);
  const model = await report(LandingPagesGroupBy.FIRST_MODEL);
  expect(model.data.rows.map((row) => [row.key, row.signups])).toEqual([
    ["glm-5-3-flash-uncensored", 2],
    ["venice-uncensored", 2],
    [null, 2],
  ]);
  expect(model.data.kpis.coverage).toBeCloseTo(4 / 6);
});

test("the row limit keeps the top rows by signups", async () => {
  const { data } = await report(LandingPagesGroupBy.LANDING_PAGE, 1);
  expect(data.rows.map((row) => row.key)).toEqual(["/story"]);
  expect(data.kpis.signups.value).toBe(6);
});
