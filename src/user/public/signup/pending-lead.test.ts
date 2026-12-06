import { createHash, randomUUID } from "node:crypto";

import { PGlite } from "@electric-sql/pglite";
import { afterAll, expect, it, mock, spyOn } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  type ResponseType,
} from "next-vibe/core/route/response.schema";
import * as database from "next-vibe/database";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";

import type { PendingSignup } from "./db";
import type {
  SignupPatchRequestOutput,
  SignupPatchResponseOutput,
} from "./definition";
import { SignupEventType } from "./event-type";
import { scopedTranslation } from "./i18n";

const pg = new PGlite();
const databaseExports = { ...database };
const sendSignupReminder = mock(async () => ({
  messageId: "reminder-fixture",
}));
mock.module("next-vibe/database", () => ({
  ...databaseExports,
  db: drizzle(pg),
  isPglite: true,
}));
mock.module("./confirmation-mail", () => ({
  sendSignupChallenge: (): null => null,
  sendSignupReminder,
}));

function hashFixtureValue(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

afterAll(async () => {
  await pg.close();
});

it("claims an unowned visitor lead and creates a distinct lead when another signup reuses it", async () => {
  await pg.exec(`
    CREATE TABLE users (
      id uuid PRIMARY KEY, email text UNIQUE, password text, private_name text,
      public_name text, locale text, email_verified bool, marketing_consent bool
    );
    CREATE TABLE leads (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), business_name text, country text,
      language text, status text, source text, converted_user_id uuid REFERENCES users,
      converted_at timestamp, signed_up_at timestamp, updated_at timestamp,
      ip_address text, metadata jsonb
    );
    CREATE TABLE user_roles (user_id uuid REFERENCES users, role text);
    CREATE TABLE user_lead_links (
      user_id uuid REFERENCES users, lead_id uuid REFERENCES leads, link_reason text,
      UNIQUE (user_id, lead_id)
    );
    CREATE TABLE growth_journeys (lead_id uuid REFERENCES leads, user_id uuid REFERENCES users);
    CREATE TABLE chat_threads (lead_id uuid REFERENCES leads, user_id uuid REFERENCES users);
    CREATE TABLE chat_folders (lead_id uuid REFERENCES leads, user_id uuid REFERENCES users);
    CREATE TABLE signup_events (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), lead_id uuid REFERENCES leads, pending_id uuid, type text, occurred_at timestamp,
      dedupe_key text UNIQUE
    );
    CREATE TABLE signup_mail_attempts (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), scope text NOT NULL, sent_at timestamp NOT NULL
    );
    CREATE TABLE pending_signups (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), lead_id uuid REFERENCES leads, email text,
      password_hash text, private_name text, public_name text, subscribe_to_newsletter bool,
      referral_code text, supported_skill_id uuid, local_favorites jsonb, callback_url text,
      locale text, signup_ip text, code_hash text, token_hash text, attempts int DEFAULT 0,
      expires_at timestamp, sent_at timestamp, message_id text, delivery_failed bool,
      bounced bool, bounce_reason text
    );
  `);
  const { consumeSignupChallenge, pendingStatus } = await import("./pending");
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const shared = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1)", [shared]);
  await pg.query("INSERT INTO chat_threads (lead_id) VALUES ($1)", [shared]);
  const confirm = async (
    email: string,
  ): Promise<{
    pending: PendingSignup;
    userId: string;
    visitorLeadId: string;
  }> => {
    const token = randomUUID();
    await pg.query(
      `
      INSERT INTO pending_signups
        (lead_id, email, password_hash, locale, signup_ip, token_hash, sent_at, expires_at)
      VALUES ($1, $2, 'fixture', $3, '127.0.0.1', $4, now(), now() + interval '1 minute')
    `,
      [
        shared,
        email,
        defaultLocale,
        hashFixtureValue(token),
      ],
    );
    const claimed = await consumeSignupChallenge(
      { token },
      randomUUID(),
      t,
      createEndpointLogger(false, defaultLocale),
    );
    if (!claimed.success) {
      return expect.unreachable(claimed.message);
    }
    return claimed.data;
  };

  const first = await confirm("first@example.test");
  expect(pendingStatus(first.pending, t, "link").message).toBe(
    t("confirmation.linkSent"),
  );
  expect(pendingStatus(first.pending, t).message).toBe(
    t("confirmation.sent", { email: first.pending.email }),
  );
  expect(
    pendingStatus({ ...first.pending, deliveryFailed: true }, t, "link")
      .message,
  ).toBe(t("confirmation.sendFailed", { email: first.pending.email }));
  expect(first.pending.leadId).toBe(shared);
  await pg.query("INSERT INTO growth_journeys VALUES ($1, $2)", [
    shared,
    first.userId,
  ]);
  await pg.query("INSERT INTO chat_threads (lead_id) VALUES ($1)", [shared]);

  const second = await confirm("second@example.test");
  expect(second.pending.leadId).not.toBe(shared);
  expect(second.visitorLeadId).toBe(shared);
  expect(
    (
      await pg.query(`
    SELECT l.id, l.converted_user_id, l.ip_address, ll.link_reason
    FROM leads l JOIN user_lead_links ll ON ll.lead_id = l.id AND ll.user_id = l.converted_user_id
    ORDER BY l.ip_address NULLS FIRST
  `)
    ).rows,
  ).toEqual([
    {
      id: shared,
      converted_user_id: first.userId,
      ip_address: null,
      link_reason: "signup",
    },
    {
      id: second.pending.leadId,
      converted_user_id: second.userId,
      ip_address: "127.0.0.1",
      link_reason: "signup",
    },
  ]);
  expect(
    (
      await pg.query(
        "SELECT user_id FROM chat_threads ORDER BY user_id NULLS LAST",
      )
    ).rows,
  ).toEqual([{ user_id: first.userId }, { user_id: null }]);
  expect((await pg.query("SELECT user_id FROM growth_journeys")).rows).toEqual([
    { user_id: first.userId },
  ]);
});

it("answers a confirmed link replayed from another browser with already confirmed", async () => {
  // Runs after the first test: the tables exist.
  const { consumeSignupChallenge } = await import("./pending");
  const { hasReportedHttpRefusal } = await import(
    "next-vibe/logger/security-event"
  );
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const signupLead = randomUUID();
  const otherBrowserLead = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1), ($2)", [
    signupLead,
    otherBrowserLead,
  ]);
  const token = randomUUID();
  await pg.query(
    `INSERT INTO pending_signups
      (lead_id, email, password_hash, locale, signup_ip, token_hash, sent_at, expires_at)
     VALUES ($1, 'replayed-link@example.test', 'fixture', $2, '127.0.0.1', $3, now(), now() + interval '1 minute')`,
    [signupLead, defaultLocale, hashFixtureValue(token)],
  );
  const confirmed = await consumeSignupChallenge(
    { token },
    signupLead,
    t,
    createEndpointLogger(false, defaultLocale),
  );
  expect(confirmed.success).toBe(true);

  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn");
  const info = spyOn(logger, "info");
  const replayed = await consumeSignupChallenge(
    { token },
    otherBrowserLead,
    t,
    logger,
  );
  expect(replayed.success).toBe(false);
  if (replayed.success) {
    return;
  }
  expect(replayed.errorType.errorKey).toBe(
    ErrorResponseTypes.CONFLICT.errorKey,
  );
  expect(replayed.message).toBe(t("confirmation.alreadyConfirmed"));
  expect(hasReportedHttpRefusal(replayed)).toBe(true);
  expect(warn).not.toHaveBeenCalled();
  expect(info).toHaveBeenCalledWith(
    OperationalOutcome.SIGNUP_LINK_ALREADY_CONFIRMED,
    expect.objectContaining({ linkState: "link-confirmed" }),
  );

  // An unknown link from the same browser still gets the generic answer.
  const unknown = await consumeSignupChallenge(
    { token: randomUUID() },
    otherBrowserLead,
    t,
    logger,
  );
  expect(unknown.success).toBe(false);
  if (!unknown.success) {
    expect(unknown.message).toBe(t("confirmation.invalid"));
    expect(hasReportedHttpRefusal(unknown)).toBe(false);
  }
  expect(warn).toHaveBeenCalledTimes(1);
});

it("logs why a confirmation proof was refused, never what was sent", async () => {
  // Runs after the test above: the tables exist.
  const { consumeSignupChallenge, SignupChallengeRejectReason } =
    await import("./pending");
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const logger = createEndpointLogger(false, defaultLocale);
  const warnings: Array<Record<string, string | boolean | number>> = [];
  logger.warn = (message, ...rest): void => {
    const [context] = rest;
    if (
      message === "Signup confirmation challenge rejected" &&
      context &&
      typeof context === "object" &&
      !Array.isArray(context) &&
      !(context instanceof Error)
    ) {
      const flat: Record<string, string | boolean | number> = {};
      for (const [key, value] of Object.entries(context)) {
        if (
          typeof value === "string" ||
          typeof value === "boolean" ||
          typeof value === "number"
        ) {
          flat[key] = value;
        }
      }
      warnings.push(flat);
    }
  };
  const leadId = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1)", [leadId]);
  const insert = async (params: {
    token: string;
    expiresIn: string;
    attempts: number;
  }): Promise<string> => {
    const { rows } = await pg.query<{ id: string }>(
      `INSERT INTO pending_signups
        (lead_id, email, password_hash, locale, signup_ip, token_hash, code_hash,
         attempts, sent_at, expires_at, delivery_failed)
       VALUES ($1, 'reason@example.test', 'fixture', $2, '127.0.0.1', $3, $4,
         $5, now() - interval '2 hours', now() + $6::interval, false)
       RETURNING id`,
      [
        leadId,
        defaultLocale,
        hashFixtureValue(params.token),
        hashFixtureValue("not-the-code"),
        params.attempts,
        params.expiresIn,
      ],
    );
    return rows[0]?.id ?? "";
  };
  const refuse = async (proof: {
    token?: string;
    pendingId?: string;
    code?: string;
  }): Promise<string> => {
    const result = await consumeSignupChallenge(proof, leadId, t, logger);
    expect(result.success).toBe(false);
    if (result.success) {
      return "";
    }
    const reason = String(warnings.at(-1)?.reason ?? "");
    // One generic answer, except a wrong code with guesses left: that one
    // points at the newest email (a resend replaces earlier codes).
    expect(result.message).toBe(
      reason === SignupChallengeRejectReason.MISMATCH
        ? t("confirmation.wrongCode")
        : t("confirmation.invalid"),
    );
    return reason;
  };

  expect(await refuse({ token: randomUUID() })).toBe(
    SignupChallengeRejectReason.MISSING,
  );
  expect(warnings.at(-1)).toMatchObject({ linkState: "none" });
  expect(warnings.at(-1)).not.toHaveProperty("latestSignupEvent");
  await pg.query(
    "INSERT INTO signup_events (lead_id, pending_id, type, occurred_at) VALUES ($1, $2, $3, now() - interval '1 minute')",
    [leadId, randomUUID(), SignupEventType.EXPIRED],
  );
  expect(await refuse({ token: randomUUID() })).toBe(
    SignupChallengeRejectReason.MISSING,
  );
  const missingLinkWarning = warnings.at(-1);
  expect(missingLinkWarning).toMatchObject({
    linkState: "none",
    latestSignupEvent: SignupEventType.EXPIRED,
  });
  expect(missingLinkWarning?.latestSignupEventAgeMs).toBeGreaterThanOrEqual(
    60_000,
  );
  const expired = await insert({
    token: randomUUID(),
    expiresIn: "-1 minute",
    attempts: 0,
  });
  expect(await refuse({ pendingId: expired, code: "123456" })).toBe(
    SignupChallengeRejectReason.EXPIRED,
  );
  expect(warnings.at(-1)).toEqual(
    expect.objectContaining({
      challengeType: "code",
      enteredCodeShape: "six-digits",
      attemptNumber: 1,
      codeAgeMs: expect.any(Number),
      codeDeliveryFailed: false,
      expiredForMs: expect.any(Number),
    }),
  );
  expect(warnings.at(-1)?.expiredForMs).toBeGreaterThanOrEqual(60_000);
  const exhausted = await insert({
    token: randomUUID(),
    expiresIn: "10 minutes",
    attempts: 5,
  });
  expect(await refuse({ pendingId: exhausted, code: "123456" })).toBe(
    SignupChallengeRejectReason.EXHAUSTED,
  );
  const guessed = await insert({
    token: randomUUID(),
    expiresIn: "10 minutes",
    attempts: 0,
  });
  expect(await refuse({ pendingId: guessed, code: "123456" })).toBe(
    SignupChallengeRejectReason.MISMATCH,
  );
  expect(
    (
      await pg.query<{ attempts: number }>(
        "SELECT attempts FROM pending_signups WHERE id = $1",
        [guessed],
      )
    ).rows[0]?.attempts,
  ).toBe(1);

  expect(warnings).toHaveLength(5);
  const allowed = new Set([
    "challengeType",
    "hasPendingId",
    "hasMatchingPendingRow",
    "reason",
    // Shape of a typed code, never the code itself.
    "enteredCodeShape",
    "submittedProof",
    "enteredCodeLength",
    "attemptNumber",
    "codeAgeMs",
    "expiredForMs",
    "codeDeliveryFailed",
    // What the browser's lead has when a link matches nothing.
    "linkState",
    "latestSignupEvent",
    "latestSignupEventAgeMs",
  ]);
  for (const warning of warnings) {
    for (const key of Object.keys(warning)) {
      expect(allowed.has(key)).toBe(true);
    }
    expect(Object.values(warning)).not.toContain("123456");
  }
  expect(warnings.at(-1)?.enteredCodeShape).toBe("six-digits");
  expect(warnings[0]?.linkState).toBe("none");
  expect(warnings[0]?.hasMatchingPendingRow).toBe(false);
  expect(warnings.at(-1)?.hasMatchingPendingRow).toBe(true);
});

it("distinguishes resend cooldown from hourly budgets without consuming more sends", async () => {
  const { issueSignupChallenge } = await import("./pending");
  const leadId = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1)", [leadId]);
  const input = {
    leadId,
    email: "fixture@example.invalid",
    passwordHash: "fixture",
    privateName: "Fixture",
    publicName: "Fixture",
    subscribeToNewsletter: false,
    locale: defaultLocale,
  };
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation((): void => undefined);
  const deliver = mock(async () => "fixture");
  const issue = (): Promise<ResponseType<PendingSignup>> =>
    issueSignupChallenge(
      input,
      null,
      null,
      logger,
      scopedTranslation.scopedT(defaultLocale).t,
      deliver,
    );
  const first = await issue();
  expect(first.success).toBe(true);
  expect((await issue()).success).toBe(false);
  expect(warn).toHaveBeenLastCalledWith(
    "Signup confirmation send rate limited",
    {
      limits: ["email-cooldown"],
      retryAfterMs: expect.any(Number),
      replacingChallenge: false,
    },
  );
  if (first.success) {
    const reminder = await issueSignupChallenge(
      input, first.data, null, logger,
      scopedTranslation.scopedT(defaultLocale).t, deliver,
    );
    expect(reminder.success).toBe(false);
    expect(warn).toHaveBeenLastCalledWith("Signup confirmation send rate limited", {
      limits: ["email-cooldown"],
      retryAfterMs: expect.any(Number),
      replacingChallenge: true,
      pendingId: first.data.id,
    });
  }
  await pg.query(
    `INSERT INTO signup_mail_attempts (scope, sent_at)
     SELECT $1, now() - interval '30 minutes' + n * interval '1 minute'
     FROM generate_series(1, 5) AS n`,
    [`lead:${leadId}`],
  );
  expect((await issue()).success).toBe(false);
  expect(warn).toHaveBeenLastCalledWith(
    "Signup confirmation send rate limited",
    {
      limits: ["email-cooldown", "lead-hourly"],
      retryAfterMs: expect.any(Number),
      replacingChallenge: false,
    },
  );
  const hourlyEvidence = warn.mock.calls.at(-1)?.[1];
  expect(
    hourlyEvidence &&
      typeof hourlyEvidence === "object" &&
      "retryAfterMs" in hourlyEvidence
      ? hourlyEvidence.retryAfterMs
      : null,
  ).toBeWithin(1_900_000, 1_930_000);
  expect(deliver).toHaveBeenCalledTimes(1);
  expect(
    (
      await pg.query<{ count: number }>(
        "SELECT count(*)::int AS count FROM signup_mail_attempts",
      )
    ).rows[0]?.count,
  ).toBe(7);
});

it("defers a due reminder without charging the budget and sends once when it clears", async () => {
  const { SignupReminderRepository } = await import(
    "../../signup-reminder/repository"
  );
  const { scopedTranslation: reminderTranslation } = await import(
    "../../signup-reminder/i18n"
  );
  const { issueSignupChallenge } = await import("./pending");
  const leadId = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1)", [leadId]);
  const input = {
    leadId,
    email: "reminder-budget@example.invalid",
    passwordHash: "fixture",
    privateName: "Fixture",
    publicName: "Fixture",
    subscribeToNewsletter: false,
    locale: defaultLocale,
  };
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation((): void => undefined);
  const info = spyOn(logger, "info").mockImplementation((): void => undefined);
  const first = await issueSignupChallenge(
    input,
    null,
    null,
    logger,
    scopedTranslation.scopedT(defaultLocale).t,
    async () => "first-fixture",
  );
  if (!first.success) {
    return expect.unreachable(first.message);
  }
  await pg.query(
    "UPDATE pending_signups SET sent_at = now() - interval '53 minutes' WHERE id = $1",
    [first.data.id],
  );
  const scope = `lead:${leadId}`;
  await pg.query(
    `INSERT INTO signup_mail_attempts (scope, sent_at)
     SELECT $1, now() - interval '8 minutes' + n * interval '1 minute'
     FROM generate_series(1, 4) AS n`,
    [scope],
  );
  const run = () =>
    SignupReminderRepository.sendDueReminders(
      { batchSize: 50, dryRun: false },
      logger,
      reminderTranslation.scopedT(defaultLocale).t,
    );
  sendSignupReminder.mockClear();

  expect(await run()).toMatchObject({
    success: true,
    data: { candidates: 1, skipped: 1, sent: 0, failed: 0 },
  });
  expect(warn).not.toHaveBeenCalled();
  expect(info).toHaveBeenCalledWith(
    OperationalOutcome.SIGNUP_REMINDER_DEFERRED,
    {
      pendingId: first.data.id,
      retryAt: expect.any(String),
      retryEligibleUntil: expect.any(String),
    },
  );
  expect(sendSignupReminder).not.toHaveBeenCalled();
  const afterDeferral = await pg.query<{
    mail_attempts: number;
    reminder_claims: number;
  }>(
    `SELECT
       (SELECT count(*)::int FROM signup_mail_attempts WHERE scope = $1) AS mail_attempts,
       (SELECT count(*)::int FROM signup_events WHERE pending_id = $2 AND dedupe_key IS NOT NULL) AS reminder_claims`,
    [scope, first.data.id],
  );
  expect(afterDeferral.rows).toEqual([{ mail_attempts: 5, reminder_claims: 0 }]);

  await pg.query(
    "UPDATE signup_mail_attempts SET sent_at = now() - interval '61 minutes' WHERE scope IN ($1, $2)",
    [scope, `email:${input.email}`],
  );
  expect(await run()).toMatchObject({
    success: true,
    data: { candidates: 1, skipped: 0, sent: 1, failed: 0 },
  });
  expect(await run()).toMatchObject({
    success: true,
    data: { candidates: 0, sent: 0 },
  });
  expect(sendSignupReminder).toHaveBeenCalledTimes(1);
});

it("reopens a delivered code after the resend cooldown for the same lead and address", async () => {
  const { issueSignupChallenge, resumeSignupChallenge } = await import(
    "./pending"
  );
  const leadId = randomUUID();
  const otherLead = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1), ($2)", [
    leadId,
    otherLead,
  ]);
  const input = {
    leadId,
    email: "resumed-signup@example.invalid",
    passwordHash: "fixture",
    privateName: "Before resubmitting",
    publicName: "Fixture",
    subscribeToNewsletter: false,
    locale: defaultLocale,
  };
  const deliver = mock(async () => "delivered-fixture");
  const issued = await issueSignupChallenge(
    input,
    null,
    null,
    createEndpointLogger(false, defaultLocale),
    scopedTranslation.scopedT(defaultLocale).t,
    deliver,
  );
  if (!issued.success) {
    return expect.unreachable("fixture challenge was not issued");
  }
  const sentAt = new Date(Date.now() - 3 * 60_000);
  await pg.query("UPDATE pending_signups SET sent_at = $1 WHERE id = $2", [
    sentAt,
    issued.data.id,
  ]);
  expect(
    await resumeSignupChallenge({ ...input, leadId: otherLead }),
  ).toBeUndefined();
  expect(
    await resumeSignupChallenge({ ...input, email: "different@example.invalid" }),
  ).toBeUndefined();
  const resumed = await resumeSignupChallenge({
    ...input,
    privateName: "After resubmitting",
  });
  expect(resumed).toMatchObject({
    id: issued.data.id,
    expiresAt: issued.data.expiresAt,
    codeHash: issued.data.codeHash,
    tokenHash: issued.data.tokenHash,
    privateName: "After resubmitting",
    sentAt,
  });
  for (const [field, value, restore] of [
    ["delivery_failed", true, false],
    ["bounced", true, false],
    ["attempts", 5, 0],
    ["message_id", null, issued.data.messageId],
    ["expires_at", sentAt, issued.data.expiresAt],
  ]) {
    await pg.query(`UPDATE pending_signups SET ${field} = $1 WHERE id = $2`, [
      value,
      issued.data.id,
    ]);
    expect(await resumeSignupChallenge(input)).toBeUndefined();
    await pg.query(`UPDATE pending_signups SET ${field} = $1 WHERE id = $2`, [
      restore,
      issued.data.id,
    ]);
  }
  expect(deliver).toHaveBeenCalledTimes(1);
});

it("reports completed signup status only to the original lead and sends no second confirmation", async () => {
  const { default: endpoints } = await import("./definition");
  const { SignupRepository } = await import("./repository");
  const pendingId = randomUUID();
  const originalLead = randomUUID();
  const otherLead = randomUUID();
  await pg.query("INSERT INTO leads (id) VALUES ($1), ($2)", [
    originalLead,
    otherLead,
  ]);
  await pg.query(
    "INSERT INTO signup_events (lead_id, pending_id, type, occurred_at) VALUES ($1, $2, $3, now())",
    [originalLead, pendingId, SignupEventType.CONFIRMED],
  );
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const logger = createEndpointLogger(false, defaultLocale);
  const warn = spyOn(logger, "warn").mockImplementation((): void => undefined);
  const info = spyOn(logger, "info").mockImplementation((): void => undefined);
  const deliver = mock(async () => "fixture");
  const confirm = (
    data: SignupPatchRequestOutput,
    leadId: string = originalLead,
  ): Promise<ResponseType<SignupPatchResponseOutput>> =>
    SignupRepository.confirmation(
      endpoints.PATCH.requestSchema.parse({ pendingId, ...data }),
      { isPublic: true, roles: [UserPermissionRole.PUBLIC], leadId },
      defaultLocale,
      logger,
      Platform.NEXT_API,
      t,
      undefined,
      deliver,
    );
  const [status, resend, legacy, unrelated] = await Promise.all([
    confirm({ includeConfirmedStatus: true }),
    confirm({ includeConfirmedStatus: true, resend: true }),
    confirm({}),
    confirm({ includeConfirmedStatus: true }, otherLead),
  ]);
  expect(
    status.success && endpoints.PATCH.responseSchema.parse(status.data),
  ).toEqual({
    address: "",
    alreadyConfirmed: true,
    message: t("confirmation.alreadyConfirmed"),
  });
  expect(resend).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.CONFLICT,
  });
  expect(legacy).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.CONFLICT,
  });
  expect(unrelated).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.NOT_FOUND,
  });
  expect(info).toHaveBeenCalledWith(
    "Signup status reports confirmation completed elsewhere",
    expect.objectContaining({
      lastPendingEvent: SignupEventType.CONFIRMED,
      lastPendingEventAgeMs: expect.any(Number),
    }),
  );
  expect(warn).toHaveBeenCalledTimes(3);
  expect(warn).toHaveBeenCalledWith(
    "Signup confirmation has no pending signup for this lead",
    expect.objectContaining({
      lastPendingEvent: SignupEventType.CONFIRMED,
      pendingLookup: "missing-pending-row",
      resend: true,
    }),
  );
  expect(deliver).not.toHaveBeenCalled();
});
