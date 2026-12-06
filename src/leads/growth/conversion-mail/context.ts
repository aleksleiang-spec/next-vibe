/**
 * Conversion mail context: loads everything the ops mail shows about one
 * user (attribution journey, lead, payments, balance, usage, risk signals)
 * and formats it into the flat display props of ./mail.tsx.
 *
 * Read-only and best-effort: a failing lookup leaves its field empty, it
 * never stops the mail. Privacy: the email is masked, IPs only feed the
 * hosting / shared-network checks and never reach the props.
 */

import "server-only";

import { and, asc, eq, sql } from "drizzle-orm";
import { coreEnv } from "next-vibe/core/env";
import {
  type CountryLanguage,
  defaultLocale,
} from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { leads, userLeadLinks } from "next-vibe/identity/lead/db";
import { DeviceType } from "next-vibe/identity/lead/enum";
import { scopedTranslation as leadsScopedTranslation } from "next-vibe/identity/lead/i18n";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { QueryResultRow } from "pg";

import { paymentTransactions } from "@/payment/db";
import { PaymentStatus } from "@/payment/enum";
import { decimalToMinor } from "@/payment/money";
import { referralCodes, userReferrals } from "@/referral/db";
import { isDisposableEmail } from "@/user/public/signup/email-identity";
import { USERS_VIEW_ALIAS } from "@/users/view/constants";

import { aiAssistantFor } from "../ai-assistants";
import { hostOf } from "../attribution";
import { type GrowthJourney, growthJourneys } from "../db";
import { scopedTranslation as growthScopedTranslation } from "../i18n";
import { referrerSource } from "../referrer-label";
import {
  ConversionKind,
  type ConversionKindValue,
  type ConversionMailProps,
} from "./conversion.email";
import type { ConversionMailT } from "./i18n";
import { scopedTranslation } from "./i18n";

/** What the caller knows about the conversion that triggered the mail. */
export interface ConversionMailInput {
  kind: ConversionKindValue;
  userId: string;
  /** Translated plan / pack label */
  offer?: string;
  /** This payment, smallest currency unit */
  amountMinor?: number | null;
  currency?: string | null;
  /** Translated provider label ("Whop") */
  provider?: string;
  /** Switch: old provider. Plan change: old plan. */
  previous?: string;
  /** Provider session of this payment (kept out of "prior purchases") */
  providerSessionId?: string | null;
}

// Search engines (same set as the acquisition report) and AI assistants.
const SEARCH_HOST =
  /^(google\.(com|[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2})|(cn\.)?bing\.com|([a-z]{2}\.)?search\.yahoo\.(com|co\.jp)|duckduckgo\.com|search\.brave\.com|ecosia\.org|startpage\.com|qwant\.com|baidu\.com|yandex\.(com|ru)|naver\.com)$/;

type SourceKind = "search" | "ai" | "referral" | "campaign" | "website";

/** The journey fields that decide the first-touch source. */
export type SourceFields = Pick<
  GrowthJourney,
  | "firstSource"
  | "firstMedium"
  | "firstCampaign"
  | "firstReferrerHost"
  | "firstRefCode"
  | "firstLandingPath"
>;

/** Pure: first-touch source as a label for the table and a short subject form. */
export function describeSource(
  journey: SourceFields | null,
  t: ConversionMailT,
  signupReferralCode: string | null = null,
): { label: string; short: string } {
  const kind = (value: SourceKind): string => t(`sourceKind.${value}`);
  const referral = (code: string): { label: string; short: string } => ({
    label: `ref:${code} (${kind("referral")})`,
    short: `ref:${code}`,
  });
  if (journey?.firstRefCode) {
    return referral(journey.firstRefCode);
  }
  if (journey?.firstSource) {
    const source = journey.firstSource;
    const details = [journey.firstMedium, journey.firstCampaign]
      .filter(Boolean)
      .join(" / ");
    const sourceKind =
      aiAssistantFor(source) !== null
        ? "ai"
        : SEARCH_HOST.test(source)
          ? "search"
          : "campaign";
    return {
      label: `${source}${details ? ` / ${details}` : ""} (${kind(sourceKind)})`,
      short: source,
    };
  }
  if (journey?.firstMedium || journey?.firstCampaign) {
    const details = [journey.firstMedium, journey.firstCampaign]
      .filter(Boolean)
      .join(" / ");
    return { label: `${details} (${kind("campaign")})`, short: details };
  }
  const host = journey?.firstReferrerHost;
  if (host) {
    const sourceKind =
      aiAssistantFor(host) !== null
        ? "ai"
        : SEARCH_HOST.test(host)
          ? "search"
          : "website";
    return { label: `${host} (${kind(sourceKind)})`, short: host };
  }
  if (signupReferralCode) {
    return referral(signupReferralCode);
  }
  const label = t(journey?.firstLandingPath ? "value.direct" : "value.unknown");
  return { label, short: label };
}

export function describeReferrer(
  journey:
    | (SourceFields & Pick<GrowthJourney, "firstReferrerUrl" | "firstChannel">)
    | null,
): Pick<ConversionMailProps, "referrerUrl" | "referrerSource"> {
  const recordedUrl = journey?.firstReferrerUrl;
  const referrerUrl =
    recordedUrl && hostOf(recordedUrl)
      ? recordedUrl
      : journey?.firstReferrerHost
        ? `https://${journey.firstReferrerHost}/`
        : "";
  return {
    referrerUrl,
    referrerSource:
      referrerSource({
        source: journey?.firstSource,
        medium: journey?.firstMedium,
        campaign: journey?.firstCampaign,
        refCode: journey?.firstRefCode,
        channel: journey?.firstChannel,
      }) ?? "",
  };
}

/**
 * Why the mail has no landing page: the journey never recorded a first page.
 * Pure. Empty when the journey has one.
 */
export function describeMissingLanding(
  journey: Pick<GrowthJourney, "firstLandingPath"> | null,
  lead: {
    deviceType: string | null;
    userAgent: string | null;
  } | null,
  t: ConversionMailT,
): string {
  if (journey?.firstLandingPath) {
    return "";
  }
  if (!journey && !lead) {
    return t("value.noLanding.noLead");
  }
  if (!lead?.userAgent || lead.deviceType === DeviceType.BOT) {
    return t("value.noLanding.api");
  }
  return t("value.noLanding.noVisit");
}

/** "jane.doe@gmail.com" -> "ja***@gmail.com" */
export function maskEmail(email: string): string {
  const at = email.lastIndexOf("@");
  if (at <= 0) {
    return "***";
  }
  const local = email.slice(0, at);
  return `${local.slice(0, Math.min(2, local.length))}***${email.slice(at)}`;
}

/** "35m", "2h 10m", "3d 4h" */
export function formatDuration(ms: number): string {
  const minutes = Math.max(0, Math.round(ms / 60_000));
  if (minutes < 60) {
    return `${String(minutes)}m`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 48) {
    const rest = minutes % 60;
    return rest ? `${String(hours)}h ${String(rest)}m` : `${String(hours)}h`;
  }
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  return rest ? `${String(days)}d ${String(rest)}h` : `${String(days)}d`;
}

/** "2026-11-29 14:05 UTC" */
export function formatUtc(date: Date): string {
  return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency.toUpperCase()}`;
  }
}

/** Landing URL as it arrived: app origin + path + its UTM / ref markers. */
export function landingUrlOf(
  journey: Pick<
    GrowthJourney,
    | "firstLandingPath"
    | "firstSource"
    | "firstMedium"
    | "firstCampaign"
    | "firstContent"
    | "firstTerm"
    | "firstRefCode"
  >,
  appUrl: string,
): string {
  if (!journey.firstLandingPath) {
    return "";
  }
  const params = new URLSearchParams();
  const markers = [
    ["utm_source", journey.firstSource],
    ["utm_medium", journey.firstMedium],
    ["utm_campaign", journey.firstCampaign],
    ["utm_content", journey.firstContent],
    ["utm_term", journey.firstTerm],
    ["ref", journey.firstRefCode],
  ] as const;
  for (const [key, value] of markers) {
    if (value) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  return `${appUrl}${journey.firstLandingPath}${query ? `?${query}` : ""}`;
}

/** Pure timeline: first visit, then signup and payment as offsets. */
export function formatTimeline(
  times: { firstVisitAt: Date | null; signedUpAt: Date; paidAt: Date | null },
  t: ConversionMailT,
): string {
  const parts: string[] = [];
  if (times.firstVisitAt) {
    parts.push(
      t("value.firstVisit", { date: formatUtc(times.firstVisitAt) }),
      t("value.signup", {
        duration: formatDuration(
          times.signedUpAt.getTime() - times.firstVisitAt.getTime(),
        ),
      }),
    );
  } else {
    parts.push(t("value.signupAt", { date: formatUtc(times.signedUpAt) }));
  }
  if (times.paidAt) {
    parts.push(
      t("value.payment", {
        duration: formatDuration(
          times.paidAt.getTime() - times.signedUpAt.getTime(),
        ),
      }),
    );
  }
  return parts.join(" · ");
}

async function safe<T>(
  label: string,
  run: () => Promise<T>,
  fallback: T,
  logger: EndpointLogger,
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    logger.warn(`Conversion mail: ${label} lookup failed`, {
      error: parseError(error).message,
    });
    return fallback;
  }
}

async function loadJourney(
  userId: string,
): Promise<{ journey: GrowthJourney | null; leadId: string | null }> {
  const [owned] = await db
    .select()
    .from(growthJourneys)
    .where(eq(growthJourneys.userId, userId))
    .limit(1);
  if (owned) {
    return { journey: owned, leadId: owned.leadId };
  }
  const [link] = await db
    .select({ leadId: userLeadLinks.leadId })
    .from(userLeadLinks)
    .where(eq(userLeadLinks.userId, userId))
    .orderBy(asc(userLeadLinks.linkedAt))
    .limit(1);
  if (!link) {
    return { journey: null, leadId: null };
  }
  const [byLead] = await db
    .select()
    .from(growthJourneys)
    .where(eq(growthJourneys.leadId, link.leadId))
    .limit(1);
  return { journey: byLead ?? null, leadId: link.leadId };
}

interface PaymentSummary {
  priorCount: number;
  /** Lifetime incl. this payment, per currency */
  revenue: Map<string, number>;
}

async function loadPayments(
  userId: string,
  input: ConversionMailInput,
): Promise<PaymentSummary> {
  const rows = await db
    .select({
      providerSessionId: paymentTransactions.providerSessionId,
      amount: paymentTransactions.amount,
      currency: paymentTransactions.currency,
    })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.userId, userId),
        eq(paymentTransactions.status, PaymentStatus.SUCCEEDED),
      ),
    )
    .orderBy(asc(paymentTransactions.createdAt));
  const prior = rows.filter(
    (row) =>
      !input.providerSessionId ||
      row.providerSessionId !== input.providerSessionId,
  );
  const revenue = new Map<string, number>();
  for (const row of prior) {
    const amountMinor = decimalToMinor(row.amount);
    if (amountMinor) {
      revenue.set(row.currency, (revenue.get(row.currency) ?? 0) + amountMinor);
    }
  }
  if (input.amountMinor && input.currency) {
    const currency = input.currency.toUpperCase();
    revenue.set(currency, (revenue.get(currency) ?? 0) + input.amountMinor);
  }
  return {
    priorCount: prior.length,
    revenue,
  };
}

async function loadTopModel(
  userId: string,
): Promise<{ modelId: string; credits: number } | null> {
  const { rows } = await db.execute<
    QueryResultRow & { model_id: string; credits: number }
  >(sql`
    SELECT ct.model_id, sum(-ct.amount)::float8 AS credits
    FROM credit_transactions ct
    JOIN credit_wallets w ON w.id = ct.wallet_id
    WHERE ct.amount < 0 AND ct.model_id IS NOT NULL
      AND (w.user_id = ${userId}::uuid OR w.lead_id IN (
        SELECT lead_id FROM user_lead_links WHERE user_id = ${userId}::uuid
      ))
    GROUP BY ct.model_id
    ORDER BY credits DESC
    LIMIT 1
  `);
  const [top] = rows;
  return top ? { modelId: top.model_id, credits: top.credits } : null;
}

/** Other accounts reached from this user's leads through same-IP links. */
async function loadSharedNetworkAccounts(userId: string): Promise<number> {
  const { rows } = await db.execute<QueryResultRow & { accounts: number }>(sql`
    SELECT count(DISTINCT other.user_id)::int AS accounts
    FROM user_lead_links own
    JOIN lead_lead_links ll
      ON ll.link_reason = 'ip_match'
     AND (ll.lead_id_1 = own.lead_id OR ll.lead_id_2 = own.lead_id)
    JOIN user_lead_links other
      ON other.lead_id = CASE WHEN ll.lead_id_1 = own.lead_id
        THEN ll.lead_id_2 ELSE ll.lead_id_1 END
     AND other.user_id <> ${userId}::uuid
    WHERE own.user_id = ${userId}::uuid
  `);
  return rows[0]?.accounts ?? 0;
}

async function loadBalance(
  userId: string,
  leadId: string | null,
  logger: EndpointLogger,
): Promise<number | null> {
  const { CreditRepository } = await import("@/credits/repository");
  const { scopedTranslation: creditsScopedTranslation } =
    await import("@/credits/i18n");
  const { t } = creditsScopedTranslation.scopedT(defaultLocale);
  const result = await CreditRepository.getBalance(
    {
      isPublic: false,
      id: userId,
      leadId: leadId ?? userId,
      roles: [UserPermissionRole.CUSTOMER],
    },
    logger,
    t,
    defaultLocale,
  );
  return result.success ? result.data.total : null;
}

export function adminUserUrl(
  userId: string,
  appUrl: string,
  tab?: "billing",
): string {
  const url = `${appUrl}/${defaultLocale}/tools/${USERS_VIEW_ALIAS}?arg.userId=${userId}`;
  return tab ? `${url}&arg.tab=${tab}` : url;
}

/** Load and format the props of one conversion mail. */
export async function loadConversionContext(
  input: ConversionMailInput,
  logger: EndpointLogger,
  locale: CountryLanguage = defaultLocale,
): Promise<ConversionMailProps | null> {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: growthT } = growthScopedTranslation.scopedT(locale);
  const { t: leadT } = leadsScopedTranslation.scopedT(locale);
  const appUrl = coreEnv.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");

  const [user] = await db
    .select({
      email: users.email,
      createdAt: users.createdAt,
      locale: users.locale,
      referralCode: referralCodes.code,
    })
    .from(users)
    .leftJoin(userReferrals, eq(userReferrals.referredUserId, users.id))
    .leftJoin(referralCodes, eq(referralCodes.id, userReferrals.referralCodeId))
    .where(eq(users.id, input.userId))
    .limit(1);
  if (!user) {
    return null;
  }
  const paid = input.kind !== ConversionKind.SIGNUP;

  const { journey, leadId } = await safe(
    "journey",
    () => loadJourney(input.userId),
    { journey: null, leadId: null },
    logger,
  );
  const lead = leadId
    ? await safe(
        "lead",
        async () =>
          (
            await db
              .select({
                geoCountry: leads.geoCountry,
                deviceType: leads.deviceType,
                browser: leads.browser,
                ipAddress: leads.ipAddress,
                userAgent: leads.userAgent,
              })
              .from(leads)
              .where(eq(leads.id, leadId))
              .limit(1)
          )[0] ?? null,
        null,
        logger,
      )
    : null;

  const [payments, balance, topModel, sharedAccounts, hostingAsn] =
    await Promise.all([
      paid
        ? safe(
            "payments",
            () => loadPayments(input.userId, input),
            null,
            logger,
          )
        : Promise.resolve(null),
      safe(
        "balance",
        () => loadBalance(input.userId, leadId, logger),
        null,
        logger,
      ),
      safe("top model", () => loadTopModel(input.userId), null, logger),
      safe(
        "shared network",
        () => loadSharedNetworkAccounts(input.userId),
        0,
        logger,
      ),
      safe(
        "hosting network",
        async () => {
          const { hostingAsnForIp } = await import("@/leads/geo/asn/lookup");
          return hostingAsnForIp(lead?.ipAddress, logger);
        },
        null,
        logger,
      ),
    ]);

  // Neither the visit nor the lead recorded a country (geo cache cold at the
  // time): resolve it from the lead's IP now. The IP itself never leaves here.
  const ipCountry =
    journey?.firstGeoCountry || lead?.geoCountry
      ? null
      : await safe(
          "country",
          async () => {
            const { geoCountryForIp } = await import("@/leads/geo/lookup");
            return geoCountryForIp(lead?.ipAddress, logger);
          },
          null,
          logger,
        );

  const source = describeSource(journey, t, user.referralCode);
  const abuse: string[] = [];
  if (isDisposableEmail(user.email)) {
    abuse.push(t("abuse.disposable"));
  }
  if (sharedAccounts > 0) {
    abuse.push(t("abuse.sharedNetwork", { count: sharedAccounts }));
  }
  if (hostingAsn !== null) {
    abuse.push(t("abuse.hosting", { asn: hostingAsn }));
  }

  const deviceType = journey?.firstDeviceType ?? lead?.deviceType ?? null;
  const browser = journey?.firstBrowser ?? lead?.browser ?? null;
  const device = [deviceType ? leadT(deviceType) : null, browser]
    .filter(Boolean)
    .join(" / ");

  const lastCampaign =
    journey &&
    journey.lastChannel !== journey.firstChannel &&
    journey.lastTouchAt.getTime() > journey.firstTouchAt.getTime()
      ? `${journey.lastChannel}${journey.lastLandingPath ? ` -> ${journey.lastLandingPath}` : ""} (${formatUtc(journey.lastTouchAt)})`
      : "";

  const now = new Date();
  const paidAt = paid ? now : null;
  const signedUpAt = journey?.signedUpAt ?? user.createdAt;
  const revenue = payments
    ? [...payments.revenue.entries()]
        .map(([currency, amountMinor]) =>
          formatMoney(amountMinor / 100, currency),
        )
        .join(" + ")
    : "";

  return {
    kind: input.kind,
    userId: input.userId,
    maskedEmail: maskEmail(user.email),
    offer: input.offer ?? "",
    amount:
      input.amountMinor && input.currency
        ? formatMoney(input.amountMinor / 100, input.currency)
        : "",
    provider: input.provider ?? "",
    previous: input.previous ?? "",
    sourceLabel: source.label,
    sourceShort: source.short,
    landingPath: journey?.firstLandingPath ?? "",
    landingNote: describeMissingLanding(journey, lead, t),
    landingUrl: journey ? landingUrlOf(journey, appUrl) : "",
    ...describeReferrer(journey),
    lastCampaign,
    lastPageUrl: journey?.lastCheckoutPath
      ? `${appUrl}${journey.lastCheckoutPath}`
      : "",
    signupFlow: journey?.signupFlow ? growthT(journey.signupFlow) : "",
    signupUrl: journey?.signupPath ? `${appUrl}${journey.signupPath}` : "",
    locale: journey?.firstLocale ?? user.locale,
    country: journey?.firstGeoCountry ?? lead?.geoCountry ?? ipCountry ?? "",
    device,
    timeline: formatTimeline(
      {
        firstVisitAt: journey?.firstLandingPath ? journey.firstTouchAt : null,
        signedUpAt,
        paidAt,
      },
      t,
    ),
    purchases: payments
      ? t("value.purchases", { count: payments.priorCount })
      : "",
    revenue,
    balance: balance === null ? "" : Math.round(balance).toLocaleString("en"),
    // Chatted before first models were recorded: unknown, not "none".
    firstModel:
      journey?.firstModel ?? (journey?.firstChatAt ? t("value.unknown") : ""),
    topModel: topModel
      ? t("value.topModel", {
          model: topModel.modelId,
          credits: Math.round(topModel.credits).toLocaleString("en"),
        })
      : "",
    abuse: abuse.join("; "),
    adminUserUrl: adminUserUrl(input.userId, appUrl),
    adminBillingUrl: paid ? adminUserUrl(input.userId, appUrl, "billing") : "",
  };
}
