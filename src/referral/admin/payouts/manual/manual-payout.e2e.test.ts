import { randomUUID } from "node:crypto";

import { and, eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { useE2E } from "next-vibe/tooling/testing/e2e/harness";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { describe, expect } from "vitest";

import { creditTransactions, creditWallets } from "@/credits/db";
import { CreditTransactionType } from "@/credits/enum";
import { scopedTranslation as creditsTranslation } from "@/credits/i18n";
import { CreditRepository } from "@/credits/repository";

import { payoutRequests } from "../../../db";
import { PayoutCurrency, PayoutStatus } from "../../../enum";
import { scopedTranslation } from "../../../i18n";
import referrerPayout from "../../../payout/definition";
import { ReferralRepository } from "../../../repository";
import definition, { type ManualPayoutResponse } from "./definition";
import { manualPayoutEmailTemplate } from "./email";

describe("E2E: record a completed manual referral payout", () => {
  const e2e = useE2E("referral/admin/manual-payout");

  e2e.it(
    "protects the balance and records one debit with a referrer history entry",
    async (fixture) => {
      const account = await createTestUser(fixture.uniqueEmail("referrer"));
      expect(account.success).toBe(true);
      if (!account.success) {
        return;
      }
      const { user } = account.data;
      const admin = await resolveTestAdminUser();
      const logger = createEndpointLogger(false, defaultLocale);
      const { t: creditsT } = creditsTranslation.scopedT(defaultLocale);
      const { t } = scopedTranslation.scopedT(defaultLocale);
      fixture.cleanup(async () => {
        await db
          .delete(payoutRequests)
          .where(eq(payoutRequests.userId, user.id));
        await deleteTestUser(user.id);
      });

      const input = {
        userId: user.id,
        amountCents: 2160,
        currency: PayoutCurrency.BTC,
        externalReference: "btc-transfer-fixture",
        adminNotes: "Early payment approved",
        paidOn: "2026-01-01",
      };
      const data = definition.POST.requestSchema.parse(input);
      expect(data).toMatchObject({
        allowBelowMinimum: false,
        sendEmail: false,
      });
      expect(
        referrerPayout.POST.requestSchema.safeParse({
          amountCents: 5000,
          currency: PayoutCurrency.PAYPAL,
        }).success,
      ).toBe(false);

      const customer = await sendTestRequest({
        endpoint: definition.POST,
        user,
        data,
        toolExecutionContext: undefined,
      });
      expect(customer.success).toBe(false);

      const record = (
        request: typeof data,
      ): Promise<ResponseType<ManualPayoutResponse>> =>
        sendTestRequest({
          endpoint: definition.POST,
          user: admin,
          data: request,
          toolExecutionContext: undefined,
        });
      const unfunded = await record({ ...data, allowBelowMinimum: true });
      expect(unfunded).toMatchObject({
        success: false,
        message: t("payout.errors.insufficientBalance"),
      });

      const credited = await CreditRepository.addEarnedCredits(
        user.id,
        6200,
        admin.id,
        randomUUID(),
        10,
        62000,
        logger,
        creditsT,
      );
      expect(credited.success).toBe(true);
      const open = await ReferralRepository.requestPayout(
        user.id,
        4000,
        PayoutCurrency.USDC,
        "test-wallet",
        logger,
        creditsT,
        defaultLocale,
      );
      expect(open.success).toBe(true);

      const reserved = await record({
        ...data,
        amountCents: 2300,
        allowBelowMinimum: true,
      });
      expect(reserved).toMatchObject({
        success: false,
        message: t("payout.errors.insufficientBalance"),
      });

      await fixture.loginAs(admin);
      const form = await fixture.open(definition.POST);
      // oxlint-disable-next-line unicorn/no-array-fill-with-reference-type -- EndpointForm fills controls from a structured value.
      await form.fill(input);
      const belowMinimum = await form.submit();
      expect(belowMinimum.sent && belowMinimum.response.success).toBe(false);
      await fixture.page
        .getByText(t("admin.payouts.manual.minimum", { minimum: "$40.00" }), {
          exact: true,
        })
        .waitFor();

      // oxlint-disable-next-line unicorn/no-array-fill-with-reference-type -- EndpointForm fills controls from a structured value.
      await form.fill({ allowBelowMinimum: true });
      const recorded = await form.submit();
      expect(recorded.sent && recorded.response.success).toBe(true);
      if (!recorded.sent || !recorded.response.success) {
        return;
      }
      const { payoutRequestId } = recorded.response.data;
      await fixture.page
        .getByText(t("admin.payouts.manual.recorded"), { exact: true })
        .first()
        .waitFor();

      const [row] = await db
        .select()
        .from(payoutRequests)
        .where(eq(payoutRequests.id, payoutRequestId));
      expect(row).toMatchObject({
        userId: user.id,
        amountCents: 2160,
        currency: PayoutCurrency.BTC,
        status: PayoutStatus.COMPLETED,
        adminNotes: input.adminNotes,
        externalReference: input.externalReference,
        processedByUserId: admin.id,
        processedAt: new Date("2026-01-01"),
      });

      const history = await sendTestRequest({
        endpoint: referrerPayout.GET,
        user,
        toolExecutionContext: undefined,
      });
      expect(history).toMatchObject({
        success: true,
        data: {
          earnedCreditsAvailable: 40,
          earnedCreditsLocked: 4000,
          payoutHistory: expect.arrayContaining([
            expect.objectContaining({
              id: payoutRequestId,
              status: PayoutStatus.COMPLETED,
              amountCents: 2160,
            }),
          ]),
        },
      });

      const retry = await record({ ...data, allowBelowMinimum: true });
      expect(retry).toMatchObject({
        success: true,
        data: { payoutRequestId, alreadyRecorded: true },
      });
      expect(
        await record({ ...data, amountCents: 2000, allowBelowMinimum: true }),
      ).toMatchObject({
        success: false,
        message: t("admin.payouts.manual.referenceConflict"),
      });
      const samePayment = {
        ...data,
        amountCents: 40,
        currency: PayoutCurrency.PAYPAL,
        externalReference: "paypal-fixture",
        allowBelowMinimum: true,
      };
      const concurrent = await Promise.all([
        record(samePayment),
        record(samePayment),
      ]);
      expect(
        concurrent
          .flatMap((result) =>
            result.success ? [result.data.alreadyRecorded] : [],
          )
          .toSorted(),
      ).toEqual([false, true]);

      const ledger = await db
        .select({
          amount: creditTransactions.amount,
          metadata: creditTransactions.metadata,
        })
        .from(creditTransactions)
        .innerJoin(
          creditWallets,
          eq(creditTransactions.walletId, creditWallets.id),
        )
        .where(
          and(
            eq(creditWallets.userId, user.id),
            eq(creditTransactions.type, CreditTransactionType.REFERRAL_PAYOUT),
          ),
        );
      expect(ledger).toHaveLength(2);
      expect(ledger).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            amount: -2160,
            metadata: { payoutRequestId, currency: "BTC", amountCents: 2160 },
          }),
          expect.objectContaining({
            amount: -40,
            metadata: expect.objectContaining({ currency: "PAYPAL" }),
          }),
        ]),
      );

      for (const { sendEmail, alreadyRecorded } of [
        { sendEmail: false, alreadyRecorded: false },
        { sendEmail: true, alreadyRecorded: true },
      ]) {
        const rendered = await manualPayoutEmailTemplate.render({
          requestData: { ...data, sendEmail },
          responseData: { payoutRequestId, alreadyRecorded },
          urlPathParams: undefined,
          logger,
          user: admin,
          locale: defaultLocale,
          t,
          tracking: {
            locale: defaultLocale,
            baseUrl: fixture.baseUrl,
            leadId: undefined,
            userId: user.id,
            campaignId: undefined,
          },
        });
        expect(rendered).toMatchObject({ success: true, data: { skip: true } });
      }
    },
  );
});
