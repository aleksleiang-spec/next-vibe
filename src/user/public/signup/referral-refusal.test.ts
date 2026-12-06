import { expect, it, mock, spyOn } from "bun:test";
import { createE2EFreeGuest } from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { coreEnv } from "next-vibe/core/env";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { hasReportedHttpRefusal, setHttpSecurityContext } from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { NextRequest } from "next-vibe/ui/lib/request";

import { scopedTranslation } from "./i18n";
import { SignupRepository } from "./repository";

it("counts a mistyped optional code and keeps a broken referral link visible", async () => {
  const guest = await createE2EFreeGuest("signup-referral-refusal");
  const logger = createEndpointLogger(false, defaultLocale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const nonce = crypto.randomUUID();
  const incorrect = `missing-${nonce}`;
  const deliver = mock(async () => "signup-referral-fixture");
  const appOrigin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
  const register = async (referralCode: string | undefined, referrer: string) => {
    const request = new NextRequest("http://127.0.0.1:3100/api/en-US/user/public/signup", {
      method: "POST",
      headers: {
        accept: "application/json",
        referer: `${appOrigin}/en-US/user/signup${referrer}`,
        "sec-fetch-site": "same-origin",
      },
    });
    setHttpSecurityContext(logger, request.headers, undefined, request);
    return SignupRepository.registerUser(
      {
        privateName: "Referral Fixture",
        publicName: `fixture-${nonce}`,
        email: `${nonce}@example.invalid`,
        password: "FixturePassword123",
        confirmPassword: "FixturePassword123",
        acceptTerms: true,
        subscribeToNewsletter: false,
        referralCode,
      },
      { isPublic: true, leadId: guest.leadId, roles: [UserPermissionRole.PUBLIC] },
      defaultLocale,
      logger,
      Platform.NEXT_API,
      t,
      request,
      deliver,
      async () => "ok",
    );
  };

  try {
    const mistyped = await register(incorrect, "");
    expect(mistyped.success).toBe(false);
    if (!mistyped.success) {
      expect(mistyped.errorType).toEqual(ErrorResponseTypes.VALIDATION_ERROR);
      expect(mistyped.message).toBe(t("fields.referralCode.validation.invalid"));
      expect(hasReportedHttpRefusal(mistyped)).toBe(true);
    }
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.SIGNUP_REFERRAL_REFUSED,
      expect.objectContaining({
        signupReferralContext: expect.objectContaining({
          referrerRelationship: "same-origin",
          signupPage: true,
          urlCodePresent: false,
        }),
      }),
    );
    expect(warn).not.toHaveBeenCalled();

    const prefilled = await register(incorrect, `?ref=${incorrect}`);
    expect(prefilled.success).toBe(false);
    if (!prefilled.success) {
      expect(hasReportedHttpRefusal(prefilled)).toBe(false);
    }
    expect(warn).toHaveBeenCalledWith(
      "Signup referral code rejected",
      expect.objectContaining({
        signupReferralContext: expect.objectContaining({
          urlCodeMatchesSubmission: true,
        }),
      }),
    );
    expect(deliver).not.toHaveBeenCalled();

    expect((await register(undefined, "")).success).toBe(true);
    expect(deliver).toHaveBeenCalledTimes(1);
  } finally {
    mock.restore();
    await guest.remove();
  }
});
