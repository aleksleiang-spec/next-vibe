/**
 * Ops conversion mail: one compact table for a signup, a subscription
 * (new, returning, provider switch, plan change) or a credit pack sale.
 * Props are display-ready strings (built by ./context.ts), so the same
 * component renders live mails, registry previews and test fixtures.
 * Privacy: masked email, no IP address, no raw user agent.
 */

import { Link } from "@react-email/link";
import { Section } from "@react-email/section";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { z } from "zod";

import { EmailTemplate } from "@/messenger/providers/email/smtp-client/components/template.email";
import type { TrackingContext } from "@/messenger/providers/email/smtp-client/components/tracking_context.email";

import { hostOf } from "../attribution";
import { missingReferrerLabel } from "../referrer-label";
import type { ConversionMailT, ConversionMailTranslationKey } from "./i18n";

export const ConversionKind = {
  SIGNUP: "signup",
  SUBSCRIPTION_NEW: "subscriptionNew",
  SUBSCRIPTION_RETURNING: "subscriptionReturning",
  SUBSCRIPTION_RENEWAL: "subscriptionRenewal",
  SUBSCRIPTION_SWITCH: "subscriptionSwitch",
  SUBSCRIPTION_CHANGE: "subscriptionChange",
  PACK: "pack",
} as const;

export type ConversionKindValue =
  (typeof ConversionKind)[keyof typeof ConversionKind];

const ConversionKindValues = [
  ConversionKind.SIGNUP,
  ConversionKind.SUBSCRIPTION_NEW,
  ConversionKind.SUBSCRIPTION_RETURNING,
  ConversionKind.SUBSCRIPTION_RENEWAL,
  ConversionKind.SUBSCRIPTION_SWITCH,
  ConversionKind.SUBSCRIPTION_CHANGE,
  ConversionKind.PACK,
] as const;

/** Flat, serializable props ("" = not known). */
export const conversionMailPropsSchema = z.object({
  kind: z.enum(ConversionKindValues),
  userId: z.string(),
  maskedEmail: z.string(),
  /** Plan or pack ("Starter monthly", "5,000 credits"); "" for a signup */
  offer: z.string(),
  /** Formatted amount of this payment ("$8.00") */
  amount: z.string(),
  provider: z.string(),
  /** Switch: the old provider. Plan change: the old plan. */
  previous: z.string(),
  /** "google.com (search)", "ref:moemoe (referral code)", "Direct" */
  sourceLabel: z.string(),
  /** Short source for the subject ("google.com", "chatgpt.com", "Direct") */
  sourceShort: z.string(),
  landingPath: z.string(),
  /** Why there is no landing page ("" when there is one) */
  landingNote: z.string(),
  /** Clickable landing URL incl. the UTM / ref parameters it arrived with */
  landingUrl: z.string(),
  referrerUrl: z.string(),
  /** Source marker for visits without an external referrer. */
  referrerSource: z.string().optional(),
  lastCampaign: z.string(),
  /** Page the checkout was started from (full URL) */
  lastPageUrl: z.string(),
  signupFlow: z.string(),
  /** Page the signup happened on (full URL) */
  signupUrl: z.string(),
  locale: z.string(),
  country: z.string(),
  device: z.string(),
  timeline: z.string(),
  purchases: z.string(),
  revenue: z.string(),
  balance: z.string(),
  /** Model of the first chat message ("" = not recorded) */
  firstModel: z.string(),
  topModel: z.string(),
  /** Abuse signals joined with "; " ("" = none) */
  abuse: z.string(),
  adminUserUrl: z.string(),
  adminBillingUrl: z.string(),
});

export type ConversionMailProps = z.infer<typeof conversionMailPropsSchema>;

const TITLE_KEYS = {
  signup: "title.signup",
  subscriptionNew: "title.subscriptionNew",
  subscriptionReturning: "title.subscriptionReturning",
  subscriptionRenewal: "title.subscriptionRenewal",
  subscriptionSwitch: "title.subscriptionSwitch",
  subscriptionChange: "title.subscriptionChange",
  pack: "title.pack",
} as const satisfies Record<ConversionKindValue, ConversionMailTranslationKey>;

const SUBJECT_KEYS = {
  signup: "subject.signup",
  subscriptionNew: "subject.subscriptionNew",
  subscriptionReturning: "subject.subscriptionReturning",
  subscriptionRenewal: "subject.subscriptionRenewal",
  subscriptionSwitch: "subject.subscriptionSwitch",
  subscriptionChange: "subject.subscriptionChange",
  pack: "subject.pack",
} as const satisfies Record<ConversionKindValue, ConversionMailTranslationKey>;

const MAX_SUBJECT_PATH = 60;

/** Landing path for a subject: no locale prefix, capped. */
export function shortPath(path: string): string {
  const rest = path.replace(/^\/[a-z]{2}-[A-Z]{2,6}(?=\/|$)/, "") || "/";
  return rest.length > MAX_SUBJECT_PATH
    ? `${rest.slice(0, MAX_SUBJECT_PATH - 3)}...`
    : rest;
}

export function composeConversionSubject(
  props: ConversionMailProps,
  t: ConversionMailT,
): string {
  const unknown = t("value.unknown");
  return t(SUBJECT_KEYS[props.kind], {
    flow: props.signupFlow || unknown,
    offer: props.offer || unknown,
    amount: props.amount,
    provider: props.provider || unknown,
    previous: props.previous || unknown,
    source: props.sourceShort || unknown,
    landing: props.landingPath
      ? shortPath(props.landingPath)
      : props.landingNote || unknown,
    country: props.country || "??",
  })
    .replaceAll(/\s{2,}/g, " ")
    .trim();
}

export function ConversionAdminMail({
  props,
  t,
  locale,
  recipientEmail,
  tracking,
}: {
  props: ConversionMailProps;
  t: ConversionMailT;
  locale: CountryLanguage;
  recipientEmail: string;
  tracking: TrackingContext;
}): ReactElement {
  const unknown = t("value.unknown");
  const none = t("value.none");
  const referrerHost = hostOf(props.referrerUrl);
  const direct = t("value.direct");
  const referrerNote = missingReferrerLabel(
    props.referrerSource ??
      (props.landingPath && props.sourceShort !== direct
        ? props.sourceShort
        : null),
    locale,
  );
  const text = (value: string, fallback: string = unknown): ReactNode =>
    value || <span style={mutedStyle}>{fallback}</span>;
  const link = (href: string, label?: string): ReactNode =>
    href ? (
      <Link href={href} style={linkStyle}>
        {label ?? href}
      </Link>
    ) : (
      <span style={mutedStyle}>{unknown}</span>
    );
  const paid = props.kind !== ConversionKind.SIGNUP;
  const hasPrevious =
    props.kind === ConversionKind.SUBSCRIPTION_SWITCH ||
    props.kind === ConversionKind.SUBSCRIPTION_CHANGE;

  return (
    <EmailTemplate
      locale={locale}
      title={t(TITLE_KEYS[props.kind])}
      previewText={t("preview", {
        source: props.sourceShort || unknown,
        landing: props.landingPath
          ? shortPath(props.landingPath)
          : props.landingNote || unknown,
      })}
      recipientEmail={recipientEmail}
      tracking={tracking}
    >
      <Section style={boxStyle}>
        <table style={tableStyle} cellPadding={0} cellSpacing={0}>
          <tbody>
            <Heading label={t("section.who")} />
            <Row label={t("row.user")}>
              {props.maskedEmail}
              <br />
              <span style={monoStyle}>{props.userId}</span>
            </Row>
            {paid && (
              <Row label={t("row.offer")}>
                <strong>{text(props.offer)}</strong>
              </Row>
            )}
            {paid && (
              <Row label={t("row.payment")}>
                {text(
                  props.amount && props.provider
                    ? t("value.paymentVia", {
                        amount: props.amount,
                        provider: props.provider,
                      })
                    : props.amount || props.provider,
                )}
              </Row>
            )}
            {hasPrevious && (
              <Row label={t("row.previous")}>{text(props.previous)}</Row>
            )}
            <Row label={t("row.localeCountry")}>
              {text([props.locale, props.country].filter(Boolean).join(" / "))}
            </Row>
            <Row label={t("row.device")}>{text(props.device)}</Row>

            <Heading label={t("section.source")} />
            <Row label={t("row.firstSource")}>
              <strong>{text(props.sourceLabel)}</strong>
            </Row>
            <Row label={t("row.landing")}>
              {props.landingUrl
                ? link(props.landingUrl)
                : text(props.landingNote)}
            </Row>
            <Row label={t("row.referrer")}>
              {referrerHost
                ? link(props.referrerUrl, referrerHost)
                : text(
                    "",
                    referrerNote || (props.landingPath ? direct : unknown),
                  )}
            </Row>
            {props.lastCampaign && (
              <Row label={t("row.lastCampaign")}>{props.lastCampaign}</Row>
            )}
            <Row label={t("row.signupPath")}>
              {props.signupUrl
                ? link(
                    props.signupUrl,
                    t("value.signupVia", {
                      flow: props.signupFlow || unknown,
                      path: props.signupUrl,
                    }),
                  )
                : text(props.signupFlow)}
            </Row>
            {paid && (
              <Row label={t("row.lastPage")}>{link(props.lastPageUrl)}</Row>
            )}
            <Row label={t("row.timeline")}>{text(props.timeline)}</Row>

            <Heading label={t("section.value")} />
            {paid && (
              <Row label={t("row.purchases")}>{text(props.purchases)}</Row>
            )}
            {paid && <Row label={t("row.revenue")}>{text(props.revenue)}</Row>}
            <Row label={t("row.balance")}>{text(props.balance)}</Row>
            <Row label={t("row.firstModel")}>
              {text(props.firstModel, none)}
            </Row>
            <Row label={t("row.topModel")}>{text(props.topModel, none)}</Row>

            <Heading label={t("section.risk")} />
            <Row label={t("row.abuse")}>
              {props.abuse ? (
                <span style={warnStyle}>{props.abuse}</span>
              ) : (
                <span style={mutedStyle}>{none}</span>
              )}
            </Row>
            <Row label={t("row.admin")}>
              {link(props.adminUserUrl, t("value.openUser"))}
              {paid && props.adminBillingUrl ? (
                <span style={spacedStyle}>
                  {link(props.adminBillingUrl, t("value.openBilling"))}
                </span>
              ) : null}
            </Row>
          </tbody>
        </table>
      </Section>
      <div style={footnoteStyle}>{t("footer")}</div>
    </EmailTemplate>
  );
}

function Heading({ label }: { label: string }): ReactElement {
  return (
    <tr>
      <td colSpan={2} style={headingStyle}>
        {label}
      </td>
    </tr>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}): ReactElement {
  return (
    <tr>
      <td style={labelStyle}>{label}</td>
      <td style={valueStyle}>{children}</td>
    </tr>
  );
}

const boxStyle: CSSProperties = {
  backgroundColor: "#f8fafc",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  padding: "8px 16px 14px",
  marginBottom: "16px",
};

const tableStyle: CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "13px",
  lineHeight: "1.45",
  color: "#1f2937",
};

const headingStyle: CSSProperties = {
  paddingTop: "14px",
  paddingBottom: "4px",
  fontSize: "11px",
  fontWeight: "700",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "#64748b",
  borderBottom: "1px solid #e2e8f0",
};

const labelStyle: CSSProperties = {
  width: "34%",
  padding: "6px 12px 6px 0",
  verticalAlign: "top",
  fontWeight: "600",
  color: "#475569",
};

const valueStyle: CSSProperties = {
  padding: "6px 0",
  verticalAlign: "top",
  wordBreak: "break-word",
};

const linkStyle: CSSProperties = {
  color: "#2563eb",
  textDecoration: "none",
  wordBreak: "break-all",
};

const mutedStyle: CSSProperties = { color: "#94a3b8" };

const spacedStyle: CSSProperties = { marginLeft: "14px" };

const warnStyle: CSSProperties = { color: "#b91c1c", fontWeight: "600" };

const monoStyle: CSSProperties = {
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  fontSize: "11px",
  color: "#64748b",
};

const footnoteStyle: CSSProperties = {
  fontSize: "11px",
  color: "#94a3b8",
  textAlign: "center",
};
