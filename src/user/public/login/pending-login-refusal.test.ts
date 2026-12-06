import { expect, it, mock, spyOn } from "bun:test";
import { createE2EFreeGuest } from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes, success } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { hashPassword } from "next-vibe/identity/auth/password";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import {
  hasReportedHttpRefusal,
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { NextRequest } from "next-vibe/ui/lib/request";

import { pendingSignups } from "../signup/db";
import * as signupPending from "../signup/pending";
import { scopedTranslation } from "./i18n";
import { LoginRepository } from "./repository";

it("keeps a failed signup confirmation resend visible at login", async () => {
  const guest = await createE2EFreeGuest("login-pending-delivery");
  try {
    const email = `pending-${crypto.randomUUID()}@example-test.invalid`;
    const password = "FixturePassword123";
    const [pending] = await db.insert(pendingSignups).values({
      leadId: guest.leadId,
      email,
      passwordHash: await hashPassword(password),
      privateName: "Fixture",
      publicName: "Fixture",
      subscribeToNewsletter: false,
      locale: defaultLocale,
      codeHash: "fixture-code",
      tokenHash: crypto.randomUUID(),
      expiresAt: new Date(Date.now() + 60_000),
      sentAt: new Date(),
      messageId: "accepted-fixture",
    }).returning();
    expect(pending).toBeDefined();
    if (!pending) {
      return;
    }
    const logger = createEndpointLogger(false, defaultLocale);
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const resend = spyOn(signupPending, "issueSignupChallenge");
    const { t } = scopedTranslation.scopedT(defaultLocale);
    const login = async (resendPending: boolean) => {
      const request = new NextRequest("https://example.test/api/en-US/user/public/login", {
        method: "POST",
        headers: { "sec-fetch-site": "same-origin" },
      });
      setHttpSecurityContext(logger, request.headers, undefined, request);
      return LoginRepository.login(
        { email, password, rememberMe: false, resendPending },
        { isPublic: true, leadId: guest.leadId, roles: [UserPermissionRole.PUBLIC] },
        defaultLocale,
        request,
        logger,
        Platform.NEXT_API,
        t,
      );
    };

    const awaiting = await login(false);
    expect(awaiting.success).toBe(false);
    if (!awaiting.success) {
      expect(awaiting.errorType).toEqual(ErrorResponseTypes.CONFLICT);
      expect(httpFailureSource(awaiting)?.denialCode).toBe("login-signup-pending");
      expect(hasReportedHttpRefusal(awaiting)).toBe(true);
    }

    resend.mockResolvedValueOnce(success({ ...pending, messageId: null, deliveryFailed: true }));
    const failed = await login(true);
    expect(failed.success).toBe(false);
    if (!failed.success) {
      expect(failed.errorType).toEqual(ErrorResponseTypes.CONFLICT);
      expect(httpFailureSource(failed)?.denialCode).toBe("login-signup-pending-link-delivery-failed");
      expect(hasReportedHttpRefusal(failed)).toBe(false);
    }
    expect(info).not.toHaveBeenCalledWith(
      "Login signup confirmation link resent",
      expect.anything(),
    );

    resend.mockResolvedValueOnce(success({ ...pending, messageId: "resent-fixture" }));
    const accepted = await login(true);
    expect(accepted.success).toBe(false);
    if (!accepted.success) {
      expect(accepted.errorType).toEqual(ErrorResponseTypes.CONFLICT);
      expect(httpFailureSource(accepted)?.denialCode).toBe("login-signup-pending-link-resent");
      expect(hasReportedHttpRefusal(accepted)).toBe(true);
    }
    expect(info).toHaveBeenCalledWith("Login signup confirmation link resent", {
      mailAccepted: true,
    });
  } finally {
    mock.restore();
    await guest.remove();
  }
});
