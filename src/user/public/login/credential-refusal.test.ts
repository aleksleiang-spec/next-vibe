import { expect, it, mock, spyOn } from "bun:test";
import { eq } from "drizzle-orm";
import { createE2EFreeGuest } from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { hashPassword } from "next-vibe/identity/auth/password";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { loginAttempts, users } from "next-vibe/identity/user/db";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { hasReportedHttpRefusal, setHttpSecurityContext } from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { clearLoginAttempts } from "next-vibe/tooling/testing/testing-suite/login-attempts";
import { NextRequest } from "next-vibe/ui/lib/request";

import { pendingSignups } from "../signup/db";
import { scopedTranslation } from "./i18n";
import { LoginRepository } from "./repository";

it("counts audited credential-form refusals while preserving the response and resend warning", async () => {
  const guest = await createE2EFreeGuest("login-credential-refusal");
  const nonce = crypto.randomUUID();
  const accountEmail = `account-${nonce}@example.invalid`;
  const pendingEmail = `pending-${nonce}@example.invalid`;
  const missingEmail = `missing-${nonce}@example.invalid`;
  const logger = createEndpointLogger(false, defaultLocale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const request = new NextRequest("https://example.test/api/en-US/user/public/login", {
    method: "POST",
    headers: { accept: "application/json", "sec-fetch-site": "same-origin" },
  });
  setHttpSecurityContext(logger, request.headers, undefined, request);

  const login = async (email: string, resendPending = false) =>
    LoginRepository.login(
      { email, password: "WrongFixturePassword123", rememberMe: false, resendPending },
      { isPublic: true, leadId: guest.leadId, roles: [UserPermissionRole.PUBLIC] },
      defaultLocale,
      request,
      logger,
      Platform.NEXT_API,
      t,
    );

  try {
    const storedHash = await hashPassword("CorrectFixturePassword123");
    await db.insert(users).values({
      email: accountEmail,
      password: storedHash,
      privateName: "Fixture",
      publicName: `fixture-${nonce}`,
      locale: defaultLocale,
      emailVerified: true,
    });
    await db.insert(pendingSignups).values({
      leadId: guest.leadId,
      email: pendingEmail,
      passwordHash: storedHash,
      privateName: "Fixture",
      publicName: "Fixture",
      subscribeToNewsletter: false,
      locale: defaultLocale,
      codeHash: "fixture-code",
      tokenHash: crypto.randomUUID(),
      expiresAt: new Date(Date.now() + 60_000),
      sentAt: new Date(),
      messageId: "accepted-fixture",
    });

    for (const { email, reason } of [
      { email: accountEmail, reason: "wrong_password" },
      { email: pendingEmail, reason: "pending_signup_password_mismatch" },
      { email: missingEmail, reason: "no_account" },
    ]) {
      const response = await login(email);
      expect(response.success).toBe(false);
      if (!response.success) {
        expect(response.errorType).toEqual(ErrorResponseTypes.UNAUTHORIZED);
        expect(response.message).toBe(t("errors.invalid_credentials"));
        expect(hasReportedHttpRefusal(response)).toBe(true);
      }
      expect(info).toHaveBeenCalledWith(OperationalOutcome.LOGIN_CREDENTIALS_REFUSED, { reason });
      const attempts = await db.select().from(loginAttempts).where(eq(loginAttempts.email, email));
      expect(attempts).toMatchObject([{ success: false, isBlocked: false }]);
    }
    expect(warn).not.toHaveBeenCalled();

    const resend = await login(pendingEmail, true);
    expect(resend.success).toBe(false);
    if (!resend.success) {
      expect(hasReportedHttpRefusal(resend)).toBe(false);
    }
    expect(warn).toHaveBeenCalledWith(
      "Login failed: invalid credentials",
      expect.objectContaining({ reason: "pending_signup_password_mismatch" }),
    );
    expect(info).toHaveBeenCalledTimes(3);
  } finally {
    mock.restore();
    await clearLoginAttempts(accountEmail);
    await clearLoginAttempts(pendingEmail);
    await clearLoginAttempts(missingEmail);
    await db.delete(pendingSignups).where(eq(pendingSignups.email, pendingEmail));
    await db.delete(users).where(eq(users.email, accountEmail));
    await guest.remove();
  }
});

it("counts audited browser login refusals for suspended accounts while warning on non-browser callers", async () => {
  const guest = await createE2EFreeGuest("login-suspended-refusal");
  const nonce = crypto.randomUUID();
  const bannedEmail = `banned-${nonce}@example.invalid`;
  const logger = createEndpointLogger(false, defaultLocale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);

  const loginWithRequest = async (request: NextRequest) => {
    setHttpSecurityContext(logger, request.headers, undefined, request);
    return LoginRepository.login(
      {
        email: bannedEmail,
        password: "CorrectFixturePassword123",
        rememberMe: false,
      },
      {
        isPublic: true,
        leadId: guest.leadId,
        roles: [UserPermissionRole.PUBLIC],
      },
      defaultLocale,
      request,
      logger,
      Platform.NEXT_API,
      t,
    );
  };

  try {
    const storedHash = await hashPassword("CorrectFixturePassword123");
    await db.insert(users).values({
      email: bannedEmail,
      password: storedHash,
      privateName: "Fixture",
      publicName: `banned-${nonce}`,
      locale: defaultLocale,
      emailVerified: true,
      isBanned: true,
      isActive: true,
    });

    const browserRequest = new NextRequest(
      "https://example.test/api/en-US/user/public/login",
      {
        method: "POST",
        headers: { accept: "application/json", "sec-fetch-site": "same-origin" },
      },
    );
    const browserResponse = await loginWithRequest(browserRequest);
    expect(browserResponse.success).toBe(false);
    if (!browserResponse.success) {
      expect(browserResponse.errorType).toEqual(ErrorResponseTypes.FORBIDDEN);
      expect(browserResponse.message).toBe(t("errors.account_suspended"));
      expect(hasReportedHttpRefusal(browserResponse)).toBe(true);
    }
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.LOGIN_ACCOUNT_SUSPENDED_REFUSED,
      { isBanned: true, isActive: true },
    );
    expect(warn).not.toHaveBeenCalled();

    const scriptRequest = new NextRequest(
      "https://example.test/api/en-US/user/public/login",
      {
        method: "POST",
        headers: { accept: "*/*" },
      },
    );
    const scriptResponse = await loginWithRequest(scriptRequest);
    expect(scriptResponse.success).toBe(false);
    if (!scriptResponse.success) {
      expect(scriptResponse.errorType).toEqual(ErrorResponseTypes.FORBIDDEN);
      expect(hasReportedHttpRefusal(scriptResponse)).toBe(false);
    }
    expect(warn).toHaveBeenCalledWith(
      "Login refused: account suspended",
      expect.objectContaining({
        isBanned: true,
        isActive: true,
        platform: Platform.NEXT_API,
      }),
    );
    const attempts = await db
      .select()
      .from(loginAttempts)
      .where(eq(loginAttempts.email, bannedEmail));
    expect(attempts).toHaveLength(2);
  } finally {
    mock.restore();
    await clearLoginAttempts(bannedEmail);
    await db.delete(users).where(eq(users.email, bannedEmail));
    await guest.remove();
  }
});
