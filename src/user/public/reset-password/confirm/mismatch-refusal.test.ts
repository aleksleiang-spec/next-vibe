import { expect, it, spyOn } from "bun:test";
import { coreEnv } from "next-vibe/core/env";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { wrapErrorResponse } from "next-vibe/core/route/next-response";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import {
  hasReportedHttpRefusal,
  httpFailureSource,
  setHttpSecurityContext,
} from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import { NextRequest } from "next-vibe/ui/lib/request";

import { scopedTranslation } from "../i18n";
import { PasswordRepository } from "../repository";
import resetPasswordConfirmEndpoints from "./definition";

it("counts password mismatches only for the same-origin reset confirmation form", async () => {
  const logger = createEndpointLogger(false, defaultLocale);
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const { t } = scopedTranslation.scopedT(defaultLocale);
  const appOrigin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;

  const submitMismatch = async (headers: Record<string, string>) => {
    const request = new NextRequest(
      `http://127.0.0.1:3100/api/${defaultLocale}/user/public/reset-password/confirm`,
      {
        method: "POST",
        headers,
      },
    );
    setHttpSecurityContext(logger, request.headers, undefined, request);
    const result = await PasswordRepository.confirmPasswordReset(
      "reset-token-placeholder",
      "user@example.invalid",
      "NewSecurePass123",
      "NewSecurePass124",
      defaultLocale,
      logger,
      t,
      Platform.NEXT_API,
      request,
    );
    return { result, request };
  };

  try {
    const fromForm = await submitMismatch({
      accept: "application/json, */*;q=0.1",
      referer: `${appOrigin}/${defaultLocale}/user/reset-password/sample-token`,
      "sec-fetch-site": "same-origin",
    });
    expect(fromForm.result.success).toBe(false);
    if (fromForm.result.success) {
      return;
    }
    expect(fromForm.result.errorType.errorKey).toBe(
      ErrorResponseTypes.VALIDATION_ERROR.errorKey,
    );
    expect(fromForm.result.message).toBe(
      t("confirm.validation.passwords.mismatch"),
    );
    expect(httpFailureSource(fromForm.result)?.denialCode).toBe(
      "reset-password-mismatch",
    );
    expect(hasReportedHttpRefusal(fromForm.result)).toBe(true);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.PASSWORD_RESET_MISMATCH,
      { confirmationIsPrefix: false },
    );
    wrapErrorResponse(
      fromForm.result,
      logger,
      defaultLocale,
      resetPasswordConfirmEndpoints.POST,
      fromForm.request,
    );
    expect(warn).not.toHaveBeenCalled();

    info.mockClear();
    warn.mockClear();

    const crossSite = await submitMismatch({
      accept: "application/json",
      referer: `${appOrigin}/${defaultLocale}/user/reset-password/sample-token`,
      "sec-fetch-site": "cross-site",
    });
    expect(crossSite.result.success).toBe(false);
    if (crossSite.result.success) {
      return;
    }
    expect(httpFailureSource(crossSite.result)?.denialCode).toBe(
      "reset-password-mismatch",
    );
    expect(hasReportedHttpRefusal(crossSite.result)).toBe(false);
    expect(info).not.toHaveBeenCalledWith(
      OperationalOutcome.PASSWORD_RESET_MISMATCH,
      expect.anything(),
    );
    wrapErrorResponse(
      crossSite.result,
      logger,
      defaultLocale,
      resetPasswordConfirmEndpoints.POST,
      crossSite.request,
    );
    expect(warn).toHaveBeenCalledTimes(1);

    info.mockClear();
    warn.mockClear();

    const nonResetPage = await submitMismatch({
      accept: "application/json",
      referer: `${appOrigin}/${defaultLocale}/user/login`,
      "sec-fetch-site": "same-origin",
    });
    expect(nonResetPage.result.success).toBe(false);
    if (nonResetPage.result.success) {
      return;
    }
    expect(hasReportedHttpRefusal(nonResetPage.result)).toBe(false);
    wrapErrorResponse(
      nonResetPage.result,
      logger,
      defaultLocale,
      resetPasswordConfirmEndpoints.POST,
      nonResetPage.request,
    );
    expect(warn).toHaveBeenCalledTimes(1);
  } finally {
    info.mockRestore();
    warn.mockRestore();
  }
});
