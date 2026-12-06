import { afterEach, expect, it, mock, spyOn } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes, fail, success } from "next-vibe/core/route/response.schema";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { createEndpointLogger } from "next-vibe/logger/server";

import { EmailSendingRepository } from "@/messenger/providers/email/smtp-client/email-sending/repository";

import { API_UNLOCK_ALERT_RECIPIENTS } from "./constants";
import { ApiUnlockSource } from "./enum";
import { scopedTranslation } from "./i18n";
import { reportLockedCapReached, resetApiUnlockCache } from "./status";

const { t } = scopedTranslation.scopedT(defaultLocale);
const logger = createEndpointLogger(false, defaultLocale);
const user: JwtPrivatePayloadType = {
  id: crypto.randomUUID(),
  isPublic: false,
  leadId: crypto.randomUUID(),
  roles: [UserPermissionRole.CUSTOMER],
};
const decision = {
  unlocked: false,
  source: ApiUnlockSource.LOCKED,
  unlocksAt: new Date("2026-12-10T12:00:00Z"),
  hold: null,
  dailyCapLeft: 0,
  remainingToday: 0,
  trustedCreditsLeft: 0,
} satisfies Parameters<typeof reportLockedCapReached>[1];
const accepted = {
  result: {
    messageId: "fixture-message",
    accountId: "fixture-account",
    accountName: "Fixture mail",
    accepted: [...API_UNLOCK_ALERT_RECIPIENTS],
    rejected: [],
    response: "250 accepted",
  },
};

afterEach(() => {
  mock.restore();
  resetApiUnlockCache();
});

it("records an exhausted API cap at info after SMTP accepts the ops alert", async () => {
  const send = spyOn(EmailSendingRepository, "sendEmail").mockResolvedValue(
    success(accepted),
  );
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);

  await reportLockedCapReached(user, decision, logger);
  await reportLockedCapReached(user, decision, logger);

  expect(send).toHaveBeenCalledTimes(API_UNLOCK_ALERT_RECIPIENTS.length);
  expect(info).toHaveBeenCalledWith(
    "Locked API account reached its daily /v1 cap",
    expect.objectContaining({ dailyCapLeft: 0, remainingToday: 0 }),
  );
  expect(warn).not.toHaveBeenCalled();
});

it("counts a delivered partial-allowance refusal at info with its remaining credits", async () => {
  spyOn(EmailSendingRepository, "sendEmail").mockResolvedValue(success(accepted));
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);

  await reportLockedCapReached(
    user,
    { ...decision, dailyCapLeft: 5, remainingToday: 5 },
    logger,
  );

  expect(info).toHaveBeenCalledWith(
    OperationalOutcome.API_LOCKED_ALLOWANCE_INSUFFICIENT,
    expect.objectContaining({ dailyCapLeft: 5, remainingToday: 5 }),
  );
  expect(warn).not.toHaveBeenCalled();
});

it("keeps failed API cap alert delivery at error level", async () => {
  spyOn(EmailSendingRepository, "sendEmail").mockResolvedValue(
    fail({ message: t("errors.server.title"), errorType: ErrorResponseTypes.EMAIL_ERROR }),
  );
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const error = spyOn(logger, "error").mockImplementation(() => undefined);

  await reportLockedCapReached(user, decision, logger);

  expect(error).toHaveBeenCalledWith(
    "Locked API cap alert mail failed",
    expect.objectContaining({ remainingToday: 0 }),
  );
  expect(info).not.toHaveBeenCalled();
});
