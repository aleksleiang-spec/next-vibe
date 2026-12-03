import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it } from "bun:test";
import { fillPlaceholders, type SQL, sql } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";

import {
  guestPoolLeadIdsSql,
  peerGuestPoolLeadIdsSql,
  userPoolLeadIdsSql,
} from "./pool-members";

const pg = new PGlite();
const dialect = new PgDialect();

function id(number: number): string {
  return `00000000-0000-0000-0000-${String(number).padStart(12, "0")}`;
}

beforeAll(async () => {
  await pg.exec(`
    CREATE TABLE leads (id uuid PRIMARY KEY, converted_user_id uuid, is_bot boolean NOT NULL DEFAULT false);
    CREATE TABLE lead_lead_links (lead_id_1 uuid, lead_id_2 uuid, link_reason text NOT NULL);
    CREATE TABLE user_lead_links (user_id uuid, lead_id uuid);
    CREATE TABLE credit_wallets (lead_id uuid NOT NULL);
    INSERT INTO leads (id)
      SELECT ('00000000-0000-0000-0000-' || lpad(i::text, 12, '0'))::uuid
      FROM generate_series(1, 13) AS i;
    UPDATE leads SET is_bot = true WHERE id = '${id(7)}';
    UPDATE leads SET converted_user_id = '${id(20)}' WHERE id = '${id(9)}';
    UPDATE leads SET converted_user_id = '${id(21)}' WHERE id = '${id(10)}';
    INSERT INTO user_lead_links VALUES
      ('${id(20)}', '${id(1)}'), ('${id(20)}', '${id(2)}'),
      ('${id(21)}', '${id(2)}'), ('${id(21)}', '${id(4)}');
    INSERT INTO lead_lead_links VALUES
      ('${id(1)}', '${id(3)}', 'manual'), ('${id(3)}', '${id(4)}', 'manual'),
      ('${id(5)}', '${id(4)}', 'manual'), ('${id(3)}', '${id(6)}', 'ip_match'),
      ('${id(3)}', '${id(7)}', 'manual'), ('${id(8)}', '${id(7)}', 'manual'),
      ('${id(2)}', '${id(11)}', 'manual'), ('${id(11)}', '${id(10)}', 'manual'),
      ('${id(12)}', '${id(9)}', 'manual'), ('${id(12)}', '${id(3)}', 'manual'),
      ('${id(3)}', '${id(12)}', 'manual'), ('${id(13)}', '${id(10)}', 'manual');
    INSERT INTO credit_wallets (lead_id) VALUES
      ('${id(3)}'), ('${id(4)}'), ('${id(6)}'), ('${id(9)}');
  `);
});

afterAll(async () => {
  await pg.close();
});

async function members(query: SQL): Promise<string[]> {
  const statement = dialect.sqlToQuery(query);
  const result = await pg.query<{ lead_id: string }>(
    statement.sql,
    statement.params,
  );
  return result.rows.map((row) => row.lead_id).toSorted();
}

it("follows guest IP links without crossing ownership or bot boundaries", async () => {
  expect(await members(guestPoolLeadIdsSql(id(3)))).toEqual([3, 6, 12].map(id));
  expect(await members(guestPoolLeadIdsSql(id(1)))).toEqual(
    [1, 3, 6, 12].map(id),
  );
});

it("visits overlapping peer guest pools once and preserves owned seeds", async () => {
  const seedIds = [1, 3, 6, 9];
  const seeds = sql.join(seedIds.map((n) => sql`(${id(n)}::uuid)`), sql`, `);
  const peers = await members(peerGuestPoolLeadIdsSql(sql`VALUES ${seeds}`));
  const individualPools = await Promise.all(
    seedIds.map((n) => members(guestPoolLeadIdsSql(id(n)))),
  );
  expect(peers).toEqual([...new Set(individualPools.flat())].toSorted());
  expect(peers).toEqual([1, 3, 6, 9, 12].map(id));
});

it("keeps all account seeds and follows only strong links through eligible leads", async () => {
  expect(await members(userPoolLeadIdsSql(id(20)))).toEqual(
    [1, 2, 3, 9, 11, 12].map(id),
  );
  expect(await members(userPoolLeadIdsSql(id(22)))).toEqual([]);
});

it.each([
  { pool: "guest", leadIds: guestPoolLeadIdsSql, owner: 3, wallets: [3, 6] },
  { pool: "account", leadIds: userPoolLeadIdsSql, owner: 20, wallets: [3, 9] },
])(
  "binds a $pool pool placeholder inside the wallet query",
  async ({ leadIds, owner, wallets }) => {
    const statement = dialect.sqlToQuery(sql`
    SELECT lead_id FROM credit_wallets
    WHERE lead_id IN (${leadIds(sql.placeholder("owner"))})
    ORDER BY lead_id
  `);
    const result = await pg.query<{ lead_id: string }>(
      statement.sql,
      fillPlaceholders(statement.params, { owner: id(owner) }),
    );
    expect(result.rows.map((row) => row.lead_id)).toEqual(wallets.map(id));
  },
);
