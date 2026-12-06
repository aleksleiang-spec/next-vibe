/**
 * Ops conversion mail templates. Signups go out through the signup route's
 * email pipeline (one template per ops inbox); subscription and credit pack
 * mails go out through ./send.ts from the payment handlers. The other
 * entries serve registry previews and test sends.
 */

import { eq } from "drizzle-orm";
import {
  type CountryLanguage,
  defaultLocale,
} from "next-vibe/core/i18n/core/config";
import type {
  ErrorResponseType,
  SuccessResponseType,
} from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import type { UserRole } from "next-vibe/identity/roles/enum";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";

import { createTrackingContext } from "@/messenger/providers/email/smtp-client/components/tracking_context.email";
import type {
  EmailRenderSkip,
  EmailResolvedData,
  EmailTemplateDefinition,
} from "@/messenger/registry/template";
import type signupDefinition from "@/user/public/signup/definition";
import type {
  SignupPatchRequestOutput,
  SignupPatchResponseOutput,
} from "@/user/public/signup/definition";
import type userCreateDefinition from "@/users/create/definition";
import type {
  UserCreateRequestOutput,
  UserCreateResponseOutput,
} from "@/users/create/definition";

import {
  adminUserUrl,
  type ConversionMailInput,
  loadConversionContext,
} from "./context";
import {
  composeConversionSubject,
  ConversionAdminMail,
  ConversionKind,
  type ConversionKindValue,
  type ConversionMailProps,
  conversionMailPropsSchema,
} from "./conversion.email";
import { scopedTranslation } from "./i18n";
import { conversionMailRecipients } from "./recipients";

/** Test sends from the template registry name the user to describe. */
interface ConversionMailRequest {
  userId?: string;
}

const APP = "https://unbottled.ai";
const USER_ID = "3f6b2a1e-9c4d-4e8a-b7f2-5d1c0a9e8b47";

/** Sample props shared by the three registry previews. */
export const conversionMailExample: ConversionMailProps = {
  kind: ConversionKind.SUBSCRIPTION_NEW,
  userId: USER_ID,
  maskedEmail: "ja***@gmail.com",
  offer: "Starter (monthly)",
  amount: "$8.00",
  provider: "Whop",
  previous: "",
  sourceLabel: "google.com (search)",
  sourceShort: "google.com",
  landingPath: "/en-US/story/blog/best-uncensored-llm",
  landingNote: "",
  landingUrl: `${APP}/en-US/story/blog/best-uncensored-llm`,
  referrerUrl: "https://www.google.com/",
  lastCampaign: "",
  lastPageUrl: `${APP}/en-US/subscription`,
  signupFlow: "Chat",
  signupUrl: `${APP}/en-US/threads/incognito/new`,
  locale: "en-US",
  country: "DE",
  device: "Desktop / Firefox",
  timeline: "first visit 2026-11-29 13:02 UTC · signup +42m · payment +18m",
  purchases: "0 before this one",
  revenue: "$8.00",
  balance: "820",
  firstModel: "glm-5.3-uncensored",
  topModel: "glm-5.3-uncensored (412 credits)",
  abuse: "",
  adminUserUrl: adminUserUrl(USER_ID, APP),
  adminBillingUrl: adminUserUrl(USER_ID, APP, "billing"),
};

async function renderForUser(
  kind: ConversionKindValue,
  userId: string | undefined,
  logger: EndpointLogger,
  locale: CountryLanguage,
  recipient = 0,
): Promise<
  SuccessResponseType<EmailResolvedData | EmailRenderSkip> | ErrorResponseType
> {
  const { t } = scopedTranslation.scopedT(locale);
  const toEmail = conversionMailRecipients()[recipient];
  if (!toEmail) {
    return success({ skip: true as const, reason: "No such ops inbox" });
  }
  if (!userId) {
    return success({ skip: true as const, reason: "No user to describe" });
  }
  const input: ConversionMailInput = { kind, userId };
  const props = await loadConversionContext(input, logger, locale);
  if (!props) {
    return fail({
      message: t("title.signup"),
      errorType: ErrorResponseTypes.NOT_FOUND,
    });
  }
  return success({
    toEmail,
    toName: toEmail,
    subject: composeConversionSubject(props, t),
    leadId: userId,
    jsx: ConversionAdminMail({
      props,
      t,
      locale,
      recipientEmail: toEmail,
      tracking: createTrackingContext(locale),
    }),
  });
}

function opsMeta(
  id: string,
  name:
    | "template.signup.name"
    | "template.subscription.name"
    | "template.pack.name",
  description:
    | "template.signup.description"
    | "template.subscription.description"
    | "template.pack.description",
  defaultSubject: "subject.signup" | "subject.subscriptionNew" | "subject.pack",
): EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  ConversionMailRequest,
  never,
  never,
  readonly [typeof UserRole.ADMIN]
>["meta"] {
  return {
    id,
    version: "2.0.0",
    name,
    description,
    category: "category",
    path: "/leads/growth/conversion-mail/email.tsx",
    defaultSubject,
  };
}

async function userIdByEmail(email: string): Promise<string | undefined> {
  const [found] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return found?.id;
}

/** Signup confirmed: ops mail to the first ops inbox (hi@ on prod). */
export const signupOpsEmailTemplate: EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  SignupPatchRequestOutput,
  SignupPatchResponseOutput,
  never,
  typeof signupDefinition.PATCH.allowedRoles
> = {
  scopedTranslation,
  meta: opsMeta(
    "admin-signup-notification",
    "template.signup.name",
    "template.signup.description",
    "subject.signup",
  ),
  schema: conversionMailPropsSchema,
  component: ConversionAdminMail,
  exampleProps: {
    ...conversionMailExample,
    kind: ConversionKind.SIGNUP,
    offer: "",
    amount: "",
    provider: "",
    sourceLabel: "chatgpt (AI assistant)",
    sourceShort: "chatgpt",
    landingPath: "/en-US/story",
    landingUrl: `${APP}/en-US/story?utm_source=chatgpt`,
    referrerUrl: "",
    referrerSource: "utm_source=chatgpt",
    lastPageUrl: "",
    purchases: "",
    revenue: "",
    balance: "20",
    timeline: "first visit 2026-11-29 13:02 UTC · signup +42m",
    adminBillingUrl: "",
  },
  render: async ({ responseData, logger }) =>
    responseData.redirectTo
      ? renderForUser(
          ConversionKind.SIGNUP,
          await userIdByEmail(responseData.address),
          logger,
          defaultLocale,
        )
      : success({ skip: true as const, reason: "Pending signup" }),
};

/** Same signup mail for the second ops inbox (thea@ on unbottled.ai). */
export const signupOpsCopyEmailTemplate: EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  SignupPatchRequestOutput,
  SignupPatchResponseOutput,
  never,
  typeof signupDefinition.PATCH.allowedRoles
> = {
  ...signupOpsEmailTemplate,
  meta: {
    ...signupOpsEmailTemplate.meta,
    id: "admin-signup-notification-copy",
  },
  render: async ({ responseData, logger }) =>
    responseData.redirectTo
      ? renderForUser(
          ConversionKind.SIGNUP,
          await userIdByEmail(responseData.address),
          logger,
          defaultLocale,
          1,
        )
      : success({ skip: true as const, reason: "Pending signup" }),
};

export const subscriptionOpsEmailTemplate: EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  ConversionMailRequest,
  never,
  never,
  readonly [typeof UserRole.ADMIN]
> = {
  scopedTranslation,
  meta: opsMeta(
    "admin-subscription-notification",
    "template.subscription.name",
    "template.subscription.description",
    "subject.subscriptionNew",
  ),
  schema: conversionMailPropsSchema,
  component: ConversionAdminMail,
  exampleProps: conversionMailExample,
  render: ({ requestData, logger, locale }) =>
    renderForUser(
      ConversionKind.SUBSCRIPTION_NEW,
      requestData.userId,
      logger,
      locale,
    ),
};

export const creditPackOpsEmailTemplate: EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  ConversionMailRequest,
  never,
  never,
  readonly [typeof UserRole.ADMIN]
> = {
  scopedTranslation,
  meta: opsMeta(
    "credits-credit-pack-admin",
    "template.pack.name",
    "template.pack.description",
    "subject.pack",
  ),
  schema: conversionMailPropsSchema,
  component: ConversionAdminMail,
  exampleProps: {
    ...conversionMailExample,
    kind: ConversionKind.PACK,
    offer: "5,000 credits",
    amount: "$10.00",
    purchases: "1 before this one",
    revenue: "$18.00",
    balance: "5,640",
  },
  render: ({ requestData, logger, locale }) =>
    renderForUser(ConversionKind.PACK, requestData.userId, logger, locale),
};

/** Admin-created account: same ops mail as a signup (support inbox). */
export const userCreateOpsEmailTemplate: EmailTemplateDefinition<
  ConversionMailProps,
  typeof scopedTranslation,
  UserCreateRequestOutput,
  UserCreateResponseOutput,
  never,
  typeof userCreateDefinition.POST.allowedRoles
> = {
  ...signupOpsEmailTemplate,
  meta: {
    ...signupOpsEmailTemplate.meta,
    id: "user-create-admin-notification",
  },
  render: async ({ requestData, logger }) =>
    renderForUser(
      ConversionKind.SIGNUP,
      await userIdByEmail(requestData.basicInfo.email),
      logger,
      defaultLocale,
    ),
};
