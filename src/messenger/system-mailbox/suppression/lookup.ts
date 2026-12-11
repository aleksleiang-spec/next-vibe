import "server-only";

import { createHash } from "node:crypto";

import { inArray, sql } from "drizzle-orm";
import { db } from "next-vibe/database";

import { systemMailboxSuppressionRules } from "./db";

function suppressionRuleDigests(address: string): string[] {
  const recipient = address.trim().toLowerCase();
  const domainLabels = recipient
    .slice(recipient.lastIndexOf("@") + 1)
    .split(".");
  // The legacy list matches an exact address, a domain, and every parent domain.
  return [
    recipient,
    ...Array.from(domainLabels.keys(), (index) =>
      domainLabels.slice(index).join("."),
    ),
  ].map((value) => createHash("sha256").update(value, "utf8").digest("hex"));
}

/** An empty table is uninitialized. Read readiness and matches in one snapshot. */
export async function lookupSystemMailboxSuppression(
  email: string,
): Promise<boolean | null> {
  const matches = db
    .select({ digest: systemMailboxSuppressionRules.digest })
    .from(systemMailboxSuppressionRules)
    .where(
      inArray(
        systemMailboxSuppressionRules.digest,
        suppressionRuleDigests(email),
      ),
    );
  const [policy] = await db
    .select({ blocked: sql<boolean>`exists (${matches})` })
    .from(systemMailboxSuppressionRules)
    .limit(1);
  return policy?.blocked ?? null;
}
