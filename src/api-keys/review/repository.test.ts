import { expect, test } from "bun:test";
import { randomUUID } from "node:crypto";

import { eq } from "drizzle-orm";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { createTestUser, deleteTestUser } from "next-vibe/tooling/testing/testing-suite/test-users";

import { paymentTransactions } from "@/payment/db";
import { PaymentStatus } from "@/payment/enum";

import { userApiKeys } from "../db";
import { scopedTranslation } from "../i18n";
import { ApiKeysRepository } from "../repository";

test("only the current key review commits and creation reveals the key once", async () => {
  const account = await createTestUser(`p2-key-review-${randomUUID()}@example.test`);
  expect(account.success).toBe(true);
  if (!account.success) {
    return;
  }
  const { user } = account.data;
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = createEndpointLogger(false, locale);
  try {
    await db.insert(paymentTransactions).values({
      userId: user.id,
      status: PaymentStatus.SUCCEEDED,
      amount: "1.00",
      currency: "EUR",
    });

    const name = "Review fixture";
    const monthlySpendLimit = 12;
    const requestRevision = randomUUID();
    const preview = await ApiKeysRepository.evaluate(
      user,
      { kind: "create", name, monthlySpendLimit, requestRevision },
      logger,
      t,
    );
    expect(preview.success).toBe(true);
    if (!preview.success) {
      return;
    }
    const { outcome } = preview.data.evaluation;
    expect(outcome.status).toBe("eligible");
    if (outcome.status !== "eligible") {
      return;
    }
    const review = { requestRevision, quoteId: outcome.quoteId };
    const create = (limit: number): ReturnType<typeof ApiKeysRepository.create> =>
      ApiKeysRepository.create(user, name, limit, true, locale, logger, undefined, t, review);

    const incompatible = await create(monthlySpendLimit + 1);
    expect(incompatible.success).toBe(false);

    const first = await create(monthlySpendLimit);
    const replay = await create(monthlySpendLimit);
    expect(first.success).toBe(true);
    expect(replay.success).toBe(true);
    if (!first.success || !replay.success) {
      return;
    }
    const { id } = first.data;
    expect(first.data.key.length > 0).toBe(true);
    expect(replay.data.key.length).toBe(0);
    expect(replay.data.id).toBe(id);
    expect(replay.data.actionResult?.disposition).toBe("already-committed");
    expect(
      (
        await db
          .select({ id: userApiKeys.id })
          .from(userApiKeys)
          .where(eq(userApiKeys.userId, user.id))
      ).map((row) => row.id),
    ).toEqual([id]);

    const revokeRevision = randomUUID();
    const selected = await ApiKeysRepository.evaluate(
      user,
      { kind: "revoke", id, requestRevision: revokeRevision },
      logger,
      t,
    );
    expect(selected.success).toBe(true);
    if (!selected.success) {
      return;
    }
    expect(selected.data.key?.id).toBe(id);
    const revokeOutcome = selected.data.evaluation.outcome;
    expect(revokeOutcome.status).toBe("eligible");
    if (revokeOutcome.status !== "eligible") {
      return;
    }
    const revokeReview = { requestRevision: revokeRevision, quoteId: revokeOutcome.quoteId };
    const wrong = await ApiKeysRepository.revoke(user, randomUUID(), logger, t, revokeReview);
    expect(wrong.success).toBe(false);
    const revoked = await ApiKeysRepository.revoke(user, id, logger, t, revokeReview);
    const repeated = await ApiKeysRepository.revoke(user, id, logger, t, revokeReview);
    expect(revoked.success).toBe(true);
    expect(repeated.success).toBe(true);
    if (revoked.success && repeated.success) {
      expect(repeated.data.actionResult?.receipt.id).toBe(revoked.data.actionResult?.receipt.id);
      expect(repeated.data.actionResult?.disposition).toBe("already-committed");
    }
  } finally {
    await db.delete(userApiKeys).where(eq(userApiKeys.userId, user.id));
    await deleteTestUser(user.id);
  }
});
