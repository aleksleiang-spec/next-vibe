import "server-only";

import {
  and,
  between,
  eq,
  exists,
  gt,
  inArray,
  ne,
  notInArray,
  type SQL,
  sql,
} from "drizzle-orm";
import { parseError } from "next-vibe/core/utils/parse-error";
import { isPrivateAddress } from "next-vibe/core/utils/ssrf-guard";
import { db } from "next-vibe/database";
import { leads, userLeadLinks } from "next-vibe/identity/lead/db";
import { ipPoolKey, ipSubnetKey } from "next-vibe/identity/lead/ip-key";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";

import { uaFingerprintSql } from "@/leads/analytics/bot-sql";
import { hostingIdentityLookup } from "@/leads/geo/asn/lookup";

import { creditHolds, creditTransactions, creditWallets } from "../db";
import { CreditTransactionType } from "../enum";
import { peerGuestPoolLeadIdsSql, userPoolLeadIdsSql } from "../pool-members";
import { notSignupCarryover } from "../usage-filter";
import { IP_LINK_WINDOW_DAYS } from "./config";
import { crawlerUserAgent } from "./crawler";
import { freePoolClaims } from "./db";
import { protectionEnv } from "./env";
import { recordAntiFarmingEvent } from "./events";

const MINUTE_MS = 60_000;
const RAPID_WINDOW_MS = 2 * MINUTE_MS;
const DEVICE_WINDOW_MS = 30 * MINUTE_MS;
const EXACT_WINDOW_MS = IP_LINK_WINDOW_DAYS * 24 * 60 * MINUTE_MS;

interface PoolIdentity {
  id: string;
  createdAt: Date;
  ip: string | null;
  fingerprint: string | null;
  name: string | null;
}

export interface RelatedFreePool {
  anchor: string;
  member: string;
  period: string;
}

type Reader = Pick<typeof db, "select" | "selectDistinctOn" | "execute">;

const signupIp = sql<
  string | null
>`COALESCE(${leads.metadata}->>'signupIp', ${leads.ipAddress}, ${leads.metadata}->>'ipAddress')`;
const fingerprint = uaFingerprintSql(
  sql`COALESCE(${leads.userAgent}, ${leads.metadata}->>'userAgent')`,
);

function publicIp(ip: string | null): ip is string {
  return Boolean(ip && ipPoolKey(ip) && !isPrivateAddress(ip));
}

/** Match only recent identities. A generic browser fingerprint alone is weak. */
export function relatedPoolMatch(
  current: PoolIdentity,
  prior: PoolIdentity,
  options: { exact: "off" | "ip" | "ip_ua"; short: boolean },
): boolean {
  if (!publicIp(current.ip) || !publicIp(prior.ip) || current.id === prior.id) {
    return false;
  }
  const age = current.createdAt.getTime() - prior.createdAt.getTime();
  if (age < 0 || (age === 0 && current.id <= prior.id)) {
    return false;
  }
  const sameBrowser =
    current.fingerprint !== null && current.fingerprint === prior.fingerprint;
  if (
    age <= EXACT_WINDOW_MS &&
    options.exact !== "off" &&
    ipPoolKey(current.ip) === ipPoolKey(prior.ip) &&
    (options.exact === "ip" || sameBrowser)
  ) {
    return true;
  }
  if (age > DEVICE_WINDOW_MS) {
    return false;
  }
  const sameSubnet = ipSubnetKey(current.ip) === ipSubnetKey(prior.ip);
  if (options.short && sameSubnet) {
    return sameBrowser || age <= RAPID_WINDOW_MS;
  }
  return (
    options.short &&
    sameBrowser &&
    Boolean(current.name && current.name === prior.name)
  );
}

async function accounts(reader: Reader, filter: SQL): Promise<PoolIdentity[]> {
  return await reader
    .selectDistinctOn([users.id], {
      id: users.id,
      createdAt: users.createdAt,
      ip: signupIp,
      fingerprint,
      name: sql<string | null>`nullif(lower(btrim(${users.privateName})), '')`,
    })
    .from(users)
    .innerJoin(userLeadLinks, eq(userLeadLinks.userId, users.id))
    .innerJoin(leads, eq(leads.id, userLeadLinks.leadId))
    .where(
      and(filter, eq(users.emailVerified, true), eq(users.isBanned, false)),
    )
    .orderBy(
      users.id,
      sql`CASE WHEN ${userLeadLinks.linkReason} = 'signup' THEN 0 ELSE 1 END`,
      userLeadLinks.createdAt,
    );
}

async function guests(reader: Reader, filter: SQL): Promise<PoolIdentity[]> {
  return await reader
    .select({
      id: leads.id,
      createdAt: leads.createdAt,
      ip: signupIp,
      fingerprint,
      name: sql<null>`NULL`,
    })
    .from(leads)
    .where(
      and(
        filter,
        eq(leads.isBot, false),
        sql`${leads.convertedUserId} IS NULL AND NOT EXISTS (
        SELECT 1 FROM ${userLeadLinks} WHERE ${userLeadLinks.leadId} = ${leads.id}
      )`,
      ),
    );
}

async function findLink(
  reader: Reader,
  period: string,
  member: string,
): Promise<string | undefined> {
  const [link] = await reader
    .select({ anchor: freePoolClaims.subnet })
    .from(freePoolClaims)
    .where(
      and(
        eq(freePoolClaims.kind, "related"),
        eq(freePoolClaims.period, period),
        eq(freePoolClaims.poolKey, member),
      ),
    );
  return link?.anchor;
}

/** Same lock on both reservations and debits, independent from paid wallets. */
export async function lockRelatedFreePool(
  tx: Pick<typeof db, "execute">,
  anchor: string,
  period: string,
): Promise<void> {
  await tx.execute(
    sql`SELECT pg_advisory_xact_lock(hashtextextended(${`related-free:${period}:${anchor}`}, 0))`,
  );
}

function monthPeriod(now: Date): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function isHostingFreePool(anchor: string | undefined): boolean {
  return anchor?.startsWith("asn:") === true;
}

/**
 * A hosting pool uses the ASN as its anchor for both leads and accounts.
 * A crawler user agent links the same way but records `crawler_pool_link`,
 * so crawler cohorts stay visible without feeding the burst alert.
 */
async function joinHostingPool(
  pool: RelatedFreePool,
  ip: string,
  lookup: Awaited<ReturnType<typeof hostingIdentityLookup>>,
  logger: EndpointLogger,
  userAgent: string | null = null,
): Promise<RelatedFreePool> {
  const { anchor, member, period } = pool;
  const result = await db.transaction(async (tx) => {
    await lockRelatedFreePool(tx, anchor, period);
    const assigned = await findLink(tx, period, member);
    if (assigned && isHostingFreePool(assigned)) {
      return { anchor: assigned, joined: false };
    }
    const [existing] = await tx
      .select({ key: freePoolClaims.poolKey })
      .from(freePoolClaims)
      .where(
        and(
          eq(freePoolClaims.kind, "related"),
          eq(freePoolClaims.period, period),
          eq(freePoolClaims.subnet, anchor),
        ),
      )
      .limit(1);
    const members = new Set([member]);
    // Adopt earlier free debits on first use this period. A new wallet with
    // no usage joins on its own and records its own burst signal.
    if (!existing) {
      const activeWallet = (
        leadId: typeof leads.id | typeof userLeadLinks.leadId,
      ): SQL =>
        exists(
          tx
            .select({ id: creditWallets.id })
            .from(creditWallets)
            .where(
              and(
                eq(creditWallets.leadId, leadId),
                exists(
                  tx
                    .select({ id: creditTransactions.id })
                    .from(creditTransactions)
                    .where(
                      and(
                        eq(creditTransactions.walletId, creditWallets.id),
                        eq(creditTransactions.freePeriodId, period),
                        eq(
                          creditTransactions.type,
                          CreditTransactionType.USAGE,
                        ),
                        notSignupCarryover,
                        sql`(${creditTransactions.metadata}->>'freeCreditsUsed')::numeric > 0`,
                      ),
                    ),
                ),
              ),
            ),
        );
      const activeAccount = exists(
        tx
          .select({ leadId: userLeadLinks.leadId })
          .from(userLeadLinks)
          .where(
            and(
              eq(userLeadLinks.userId, users.id),
              activeWallet(userLeadLinks.leadId),
            ),
          ),
      );
      const active = [
        ...(await accounts(tx, activeAccount)).map((identity) => ({
          ...identity,
          prefix: "user",
        })),
        ...(await guests(tx, activeWallet(leads.id))).map((identity) => ({
          ...identity,
          prefix: "lead",
        })),
      ];
      for (const identity of active) {
        if (
          publicIp(identity.ip) &&
          `asn:${String(lookup(identity.ip))}` === anchor
        ) {
          members.add(`${identity.prefix}:${identity.id}`);
        }
      }
    }
    await tx
      .insert(freePoolClaims)
      .values(
        [...members].map<typeof freePoolClaims.$inferInsert>((poolKey) => ({
          kind: "related",
          subnet: anchor,
          period,
          poolKey,
          granted: true,
        })),
      )
      .onConflictDoUpdate({
        target: [
          freePoolClaims.kind,
          freePoolClaims.period,
          freePoolClaims.poolKey,
        ],
        set: { subnet: anchor },
        setWhere: sql`${freePoolClaims.subnet} NOT LIKE 'asn:%'`,
      });
    return {
      anchor: (await findLink(tx, period, member)) ?? anchor,
      joined: Boolean(existing) || members.size > 1,
    };
  });
  if (result.joined && result.anchor === anchor) {
    await recordAntiFarmingEvent(
      {
        kind: crawlerUserAgent(userAgent)
          ? "crawler_pool_link"
          : "related_pool_link",
        subnet: ipSubnetKey(ip),
      },
      logger,
    );
  }
  return { ...pool, anchor: result.anchor };
}

/** Record hosting visitors even when they only load a document. Credit reads
 * independently resolve the same membership before using the free allowance. */
export async function linkHostingGuestPool(
  leadId: string,
  ip: string | null | undefined,
  userAgent: string | null | undefined,
  logger: EndpointLogger,
): Promise<void> {
  if (
    protectionEnv.FREE_ASN_BUDGET_MODE !== "enforce" ||
    !ip ||
    !publicIp(ip)
  ) {
    return;
  }
  try {
    const lookup = await hostingIdentityLookup(logger, false);
    const asn = lookup(ip);
    if (asn !== null) {
      await joinHostingPool(
        {
          anchor: `asn:${String(asn)}`,
          member: `lead:${leadId}`,
          period: monthPeriod(new Date()),
        },
        ip,
        lookup,
        logger,
        userAgent ?? null,
      );
    }
  } catch (error) {
    logger.warn("Could not link hosting guest free credits", parseError(error));
  }
}

/** Resolve the network for this period or join a recent related identity. */
export async function resolveRelatedFreePool(
  member: string,
  logger: EndpointLogger,
  now: Date = new Date(),
): Promise<RelatedFreePool | null> {
  const account = member.startsWith("user:");
  const id = member.slice(5);
  const exact =
    account && protectionEnv.FREE_IP_LINK_MODE === "enforce"
      ? protectionEnv.FREE_IP_LINK_RULES
      : "off";
  const short = protectionEnv.FREE_RELATED_POOL_MODE === "enforce";
  const asnEnabled = protectionEnv.FREE_ASN_BUDGET_MODE === "enforce";
  if (exact === "off" && !short && !asnEnabled) {
    return null;
  }
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const period = monthPeriod(now);
  const known = await findLink(db, period, member);
  if (known && (!asnEnabled || isHostingFreePool(known))) {
    return { anchor: known, member, period };
  }
  const [identity] = account
    ? await db
        .select({
          id: users.id,
          createdAt: users.createdAt,
          ip: signupIp,
          fingerprint,
          name: sql<
            string | null
          >`nullif(lower(btrim(${users.privateName})), '')`,
        })
        .from(users)
        .innerJoin(userLeadLinks, eq(userLeadLinks.userId, users.id))
        .innerJoin(leads, eq(leads.id, userLeadLinks.leadId))
        .where(
          and(
            eq(users.id, id),
            eq(users.emailVerified, true),
            eq(users.isBanned, false),
          ),
        )
        .orderBy(
          sql`CASE WHEN ${userLeadLinks.linkReason} = 'signup' THEN 0 ELSE 1 END`,
          userLeadLinks.createdAt,
        )
        .limit(1)
    : await db
        .select({
          id: leads.id,
          createdAt: leads.createdAt,
          ip: signupIp,
          fingerprint,
          name: sql<null>`NULL`,
        })
        .from(leads)
        .where(and(eq(leads.id, id), eq(leads.isBot, false)))
        .limit(1);
  if (!identity || !publicIp(identity.ip)) {
    return null;
  }
  const lookup = asnEnabled
    ? await hostingIdentityLookup(logger, false)
    : undefined;
  const asn = lookup?.(identity.ip) ?? null;
  if (lookup && asn !== null) {
    return await joinHostingPool(
      { anchor: `asn:${String(asn)}`, member, period },
      identity.ip,
      lookup,
      logger,
    );
  }
  if (known) {
    return { anchor: known, member, period };
  }
  if (identity.createdAt < monthStart || (exact === "off" && !short)) {
    return null;
  }
  const from = new Date(
    Math.max(
      monthStart.getTime(),
      identity.createdAt.getTime() -
        (exact === "off" ? DEVICE_WINDOW_MS : EXACT_WINDOW_MS),
    ),
  );
  const result = await db.transaction(async (tx) => {
    await tx.execute(
      sql`SELECT pg_advisory_xact_lock(hashtextextended(${`related-free-membership:${period}`}, 0))`,
    );
    const assigned = await findLink(tx, period, member);
    if (assigned) {
      return { anchor: assigned, joined: false };
    }
    const candidates = account
      ? await accounts(tx, between(users.createdAt, from, identity.createdAt))
      : await guests(tx, between(leads.createdAt, from, identity.createdAt));
    const match = candidates
      .filter(
        (prior) =>
          (lookup?.(prior.ip) ?? null) === null &&
          relatedPoolMatch(identity, prior, { exact, short }),
      )
      .toSorted(
        (a, b) =>
          a.createdAt.getTime() - b.createdAt.getTime() ||
          a.id.localeCompare(b.id),
      )[0];
    const priorMember = match
      ? `${account ? "user" : "lead"}:${match.id}`
      : member;
    const anchor = (await findLink(tx, period, priorMember)) ?? priorMember;
    await lockRelatedFreePool(tx, anchor, period);
    await tx
      .insert(freePoolClaims)
      .values(
        [...new Set([member, priorMember])].map<
          typeof freePoolClaims.$inferInsert
        >((poolKey) => ({
          kind: "related",
          subnet: anchor,
          period,
          poolKey,
          granted: true,
        })),
      )
      .onConflictDoNothing();
    return { anchor, joined: priorMember !== member };
  });
  if (result.joined) {
    await recordAntiFarmingEvent(
      { kind: "related_pool_link", subnet: ipSubnetKey(identity.ip) },
      logger,
    );
  }
  return { anchor: result.anchor, member, period };
}

/** Only shared free use and live holds cross the boundary. Paid packs, wallet
 * ownership, and individual transaction history remain local to each account. */
export async function readRelatedFreeUsage(
  pool: RelatedFreePool,
  walletIds: string[],
  reader: Reader = db,
  includeHolds = false,
): Promise<{
  spent: number;
  held: number;
  carryover: number;
  shared: boolean;
}> {
  const hosting = isHostingFreePool(pool.anchor);
  const memberFilter = and(
    eq(freePoolClaims.kind, "related"),
    eq(freePoolClaims.period, pool.period),
    eq(freePoolClaims.subnet, pool.anchor),
    ne(freePoolClaims.poolKey, pool.member),
  );
  const [peer] = await reader
    .select({ key: freePoolClaims.poolKey })
    .from(freePoolClaims)
    .where(memberFilter)
    .limit(1);
  if (!hosting && !peer) {
    return { spent: 0, held: 0, carryover: 0, shared: false };
  }
  // The local balance routines still subtract old carryover rows. Return their
  // amount so callers can offset those rows against this network's real usage.
  const carryover =
    hosting && walletIds.length > 0
      ? sql`(SELECT coalesce(sum((${creditTransactions.metadata}->>'freeCreditsUsed')::numeric), 0)
        FROM ${creditTransactions}
        WHERE ${creditTransactions.freePeriodId} = ${pool.period}
          AND ${creditTransactions.type} = ${CreditTransactionType.USAGE}
          AND ${inArray(creditTransactions.walletId, walletIds)}
          AND NOT (${notSignupCarryover}))::float8`
      : sql`0::float8`;
  const query = await reader.execute<{ spent: number; carryover: number }>(sql`
    WITH members AS MATERIALIZED (
      SELECT left(pool_key, 4) AS prefix, substring(pool_key FROM 6)::uuid AS id
      FROM ${freePoolClaims}
      WHERE ${memberFilter}
    ), peer_leads AS (
      SELECT related.lead_id FROM members
      CROSS JOIN LATERAL (${userPoolLeadIdsSql(sql`members.id`)}) related
      WHERE members.prefix = 'user'
      UNION ALL
      (${peerGuestPoolLeadIdsSql(sql`SELECT id FROM members WHERE prefix = 'lead'`)})
    )
    SELECT coalesce(sum((${creditTransactions.metadata}->>'freeCreditsUsed')::numeric), 0)::float8 AS spent,
      ${carryover} AS carryover
    FROM ${creditTransactions}
    JOIN ${creditWallets} ON ${creditWallets.id} = ${creditTransactions.walletId}
    WHERE ${creditTransactions.freePeriodId} = ${pool.period}
      AND ${creditTransactions.type} = ${CreditTransactionType.USAGE}
      AND ${hosting ? notSignupCarryover : sql`true`}
      AND ${walletIds.length ? notInArray(creditWallets.id, walletIds) : sql`true`}
      AND ${creditWallets.leadId} IN (SELECT lead_id FROM peer_leads)
  `);
  const [holds] =
    includeHolds && peer
      ? await reader
          .select({
            total: sql<number>`coalesce(sum(${creditHolds.amount}), 0)::float8`,
          })
          .from(creditHolds)
          .where(
            and(
              inArray(
                creditHolds.poolKey,
                reader
                  .select({
                    key: sql<string>`CASE WHEN left(pool_key, 4) = 'user' THEN 'USER_POOL:' ELSE 'LEAD_POOL:' END || substring(pool_key FROM 6)`,
                  })
                  .from(freePoolClaims)
                  .where(memberFilter),
              ),
              gt(creditHolds.expiresAt, new Date()),
            ),
          )
      : [];
  return {
    spent: Number(query.rows[0]?.spent ?? 0),
    held: Number(holds?.total ?? 0),
    carryover: Number(query.rows[0]?.carryover ?? 0),
    shared: Boolean(peer),
  };
}
