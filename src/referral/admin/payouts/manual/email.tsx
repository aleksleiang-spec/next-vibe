import { Text } from "@react-email/text";
import { desc, eq } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { userLeadLinks } from "next-vibe/identity/lead/db";
import { users } from "next-vibe/identity/user/db";
import { formatMoney } from "next-vibe/unified-ui/_shared/format-money";
import type { ReactElement } from "react";
import { z } from "zod";

import { EmailTemplate } from "@/messenger/providers/email/smtp-client/components/template.email";
import {
  createTrackingContext,
  type TrackingContext,
} from "@/messenger/providers/email/smtp-client/components/tracking_context.email";
import type {
  EmailRenderSkip,
  EmailResolvedData,
  EmailTemplateDefinition,
} from "@/messenger/registry/template";

import { PayoutCurrency, PayoutCurrencyDB } from "../../../enum";
import { type ReferralT, scopedTranslation } from "../../../i18n";
import type definition from "./definition";
import type { ManualPayoutRequest, ManualPayoutResponse } from "./definition";

const emailPropsSchema = z.object({
  amountCents: z.number(),
  currency: z.enum(PayoutCurrencyDB),
});

type ManualPayoutEmailProps = z.infer<typeof emailPropsSchema>;

function ManualPayoutEmail({
  props,
  t,
  locale,
  recipientEmail,
  tracking,
}: {
  props: ManualPayoutEmailProps;
  t: ReferralT;
  locale: CountryLanguage;
  recipientEmail: string;
  tracking: TrackingContext;
}): ReactElement {
  const title = t("admin.payouts.manual.emailTitle");
  return (
    <EmailTemplate
      locale={locale}
      title={title}
      previewText={title}
      recipientEmail={recipientEmail}
      tracking={tracking}
    >
      <Text>
        {t("admin.payouts.manual.emailBody", {
          amount: formatMoney(props.amountCents / 100, "USD", locale),
          method: t(props.currency),
        })}
      </Text>
    </EmailTemplate>
  );
}

export const manualPayoutEmailTemplate: EmailTemplateDefinition<
  ManualPayoutEmailProps,
  typeof scopedTranslation,
  ManualPayoutRequest,
  ManualPayoutResponse,
  undefined,
  typeof definition.POST.allowedRoles
> = {
  scopedTranslation,
  meta: {
    id: "referral-manual-payout",
    version: "1.0.0",
    name: "admin.payouts.manual.emailTitle",
    description: "admin.payouts.manual.recorded",
    category: "payout.get.title",
    path: "/referral/admin/payouts/manual/email.tsx",
    defaultSubject: "admin.payouts.manual.emailTitle",
  },
  schema: emailPropsSchema,
  component: ManualPayoutEmail,
  exampleProps: { amountCents: 5000, currency: PayoutCurrency.BTC },
  render: async ({ requestData, responseData, t }) => {
    if (!requestData.sendEmail || responseData.alreadyRecorded) {
      return success<EmailRenderSkip>({
        skip: true,
        reason: "Manual payout notification disabled or already recorded",
      });
    }
    const [recipient] = await db
      .select({
        id: users.id,
        email: users.email,
        locale: users.locale,
        leadId: userLeadLinks.leadId,
      })
      .from(users)
      .leftJoin(userLeadLinks, eq(userLeadLinks.userId, users.id))
      .where(eq(users.id, requestData.userId))
      .orderBy(desc(userLeadLinks.linkedAt))
      .limit(1);
    if (!recipient) {
      return fail({
        message: t("admin.payouts.manual.userNotFound"),
        errorType: ErrorResponseTypes.NOT_FOUND,
      });
    }

    const { t: recipientT } = scopedTranslation.scopedT(recipient.locale);
    const tracking = createTrackingContext(
      recipient.locale,
      recipient.leadId ?? undefined,
      recipient.id,
    );
    const jsx = (
      <ManualPayoutEmail
        props={requestData}
        t={recipientT}
        locale={recipient.locale}
        recipientEmail={recipient.email}
        tracking={tracking}
      />
    );
    return success<EmailResolvedData>({
      toEmail: recipient.email,
      toName: recipient.email,
      subject: recipientT("admin.payouts.manual.emailTitle"),
      leadId: recipient.leadId ?? recipient.id,
      jsx,
    });
  },
};
