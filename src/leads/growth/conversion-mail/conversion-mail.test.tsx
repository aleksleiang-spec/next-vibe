/**
 * Ops conversion mail: subject, table rendering with and without
 * attribution, no remote content, privacy (masked email, no IP).
 * Pure render: no DB, no SMTP. Writes preview HTML when
 * CONVERSION_MAIL_PREVIEW_DIR is set.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { render } from "@react-email/render";
import { describe, expect, it } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";

import { createTrackingContext } from "@/messenger/providers/email/smtp-client/components/tracking_context.email";
import { withPreviewEmailLogo } from "@/messenger/providers/email/smtp-client/email-logo";
import { EMAIL_LOGO_BASE64 } from "@/messenger/providers/email/smtp-client/email-logo-data";

import { referrerLabel } from "../referrer-label";
import {
  describeMissingLanding,
  describeReferrer,
  describeSource,
  formatDuration,
  formatMoney,
  formatTimeline,
  landingUrlOf,
  maskEmail,
} from "./context";
import {
  composeConversionSubject,
  ConversionAdminMail,
  ConversionKind,
  type ConversionMailProps,
} from "./conversion.email";
import {
  conversionMailExample,
  creditPackOpsEmailTemplate,
  signupOpsEmailTemplate,
} from "./email";
import { scopedTranslation } from "./i18n";

const { t } = scopedTranslation.scopedT(defaultLocale);

const empty: ConversionMailProps = {
  kind: ConversionKind.SIGNUP,
  userId: "3f6b2a1e-9c4d-4e8a-b7f2-5d1c0a9e8b47",
  maskedEmail: "ja***@example.com",
  offer: "",
  amount: "",
  provider: "",
  previous: "",
  sourceLabel: "",
  sourceShort: "",
  landingPath: "",
  landingNote: "",
  landingUrl: "",
  referrerUrl: "",
  lastCampaign: "",
  lastPageUrl: "",
  signupFlow: "",
  signupUrl: "",
  locale: "",
  country: "",
  device: "",
  timeline: "",
  purchases: "",
  revenue: "",
  balance: "",
  firstModel: "",
  topModel: "",
  abuse: "",
  adminUserUrl: "",
  adminBillingUrl: "",
};

async function html(props: ConversionMailProps): Promise<string> {
  return render(
    ConversionAdminMail({
      props,
      t,
      locale: defaultLocale,
      recipientEmail: "hi@unbottled.ai",
      tracking: createTrackingContext(defaultLocale),
    }),
  );
}

function preview(name: string, body: string): void {
  const dir = process.env["CONVERSION_MAIL_PREVIEW_DIR"];
  if (dir) {
    mkdirSync(dir, { recursive: true });
    // Browser preview only: the sent mail keeps the inline cid logo.
    writeFileSync(
      join(dir, `${name}.html`),
      withPreviewEmailLogo(body, EMAIL_LOGO_BASE64),
    );
  }
}

describe("subject", () => {
  it("names plan, amount, provider, source, landing page and country", () => {
    expect(composeConversionSubject(conversionMailExample, t)).toBe(
      "New sub: Starter (monthly) $8.00 via Whop | google.com -> /story/blog/best-uncensored-llm | DE",
    );
  });

  it("tells a switch from a new subscription", () => {
    expect(
      composeConversionSubject(
        {
          ...conversionMailExample,
          kind: ConversionKind.SUBSCRIPTION_SWITCH,
          previous: "Stripe",
        },
        t,
      ),
    ).toBe("Switch: Starter (monthly) Stripe -> Whop $8.00 | DE");
  });

  it("says why a signup has no landing page", () => {
    const noJourney = describeMissingLanding(null, null, t);
    const api = describeMissingLanding(
      { firstLandingPath: null },
      { deviceType: null, userAgent: null },
      t,
    );
    const noVisit = describeMissingLanding(
      { firstLandingPath: null },
      { deviceType: "enums.deviceType.desktop", userAgent: "Mozilla/5.0" },
      t,
    );
    expect(noJourney).toBe("no lead linked");
    expect(api).toBe("API or script signup, no browser visit");
    expect(noVisit).toBe("no browser visit logged");
    expect(
      describeMissingLanding(
        { firstLandingPath: "/en-US/story" },
        { deviceType: null, userAgent: null },
        t,
      ),
    ).toBe("");
    expect(
      composeConversionSubject(
        { ...empty, sourceShort: "Direct", landingNote: api, country: "US" },
        t,
      ),
    ).toBe(
      "New signup: unknown | Direct -> API or script signup, no browser visit | US",
    );
  });

  it("stays readable without any attribution", () => {
    expect(composeConversionSubject(empty, t)).toBe(
      "New signup: unknown | unknown -> unknown | ??",
    );
  });
});

describe("rendering", () => {
  it("renders the full table with clickable landing and admin links", async () => {
    const body = await html(conversionMailExample);
    preview("subscription-new", body);
    expect(body).toContain(
      'href="https://unbottled.ai/en-US/story/blog/best-uncensored-llm"',
    );
    expect(body).toContain("google.com (search)");
    expect(body).toContain('href="https://www.google.com/"');
    expect(body).toContain(">www.google.com</a>");
    expect(body).toContain("ja***@gmail.com");
    expect(body).toContain("arg.userId=");
    expect(body).toContain("Most used model");
    // No remote content: the logo is an inline cid image, nothing else loads
    expect(body).toContain('src="cid:');
    expect(body).not.toMatch(/src="https?:/);
  });

  it("renders without attribution (unknown, no broken links)", async () => {
    const body = await html(empty);
    preview("signup-no-attribution", body);
    expect(body).toContain("unknown");
    expect(body).not.toContain(">Direct</span>");
    expect(body).not.toContain('href=""');
    expect(body).not.toContain("Prior purchases");
  });

  it("renders the registry examples for signup and pack", async () => {
    for (const [name, template] of [
      ["signup", signupOpsEmailTemplate],
      ["credit-pack", creditPackOpsEmailTemplate],
    ] as const) {
      const body = await html(template.exampleProps);
      preview(name, body);
      expect(body).toContain(t(`title.${template.exampleProps.kind}`));
    }
    preview(
      "subscription-switch",
      await html({
        ...conversionMailExample,
        kind: ConversionKind.SUBSCRIPTION_SWITCH,
        previous: "Stripe",
        sourceLabel: "chatgpt.com (AI assistant)",
        sourceShort: "chatgpt.com",
        abuse:
          "disposable email domain; shares a network with 2 other accounts",
      }),
    );
  });
});

describe("context formatting", () => {
  const journey = {
    firstSource: null,
    firstMedium: null,
    firstCampaign: null,
    firstContent: null,
    firstTerm: null,
    firstReferrerHost: null,
    firstReferrerUrl: null,
    firstRefCode: null,
    firstChannel: "direct",
    firstLandingPath: "/en-US/story",
  };

  it("explains the ChatGPT signup's missing referrer and preserves its subject", async () => {
    const chatGpt = {
      ...journey,
      firstSource: "chatgpt",
      firstChannel: "chatgpt",
    };
    const source = describeSource(chatGpt, t);
    const props = {
      ...empty,
      sourceLabel: source.label,
      sourceShort: source.short,
      landingPath: chatGpt.firstLandingPath,
      landingUrl: landingUrlOf(chatGpt, "https://unbottled.ai"),
      signupFlow: "Chat",
      country: "US",
      ...describeReferrer(chatGpt),
    };
    expect(composeConversionSubject(props, t)).toBe(
      "New signup: Chat | chatgpt -> /story | US",
    );
    const body = await html(props);
    expect(body).toContain("none sent (source: utm_source=chatgpt)");
    expect(body).toContain("chatgpt (AI assistant)");
    expect(body).toContain("/en-US/story?utm_source=chatgpt");
    expect(body).not.toContain(">Direct</span>");
  });

  it("keeps the recorded referrer link and falls back to its host", () => {
    expect(
      describeReferrer({
        ...journey,
        firstReferrerHost: "example.com",
        firstReferrerUrl: "https://www.example.com/post",
      }).referrerUrl,
    ).toBe("https://www.example.com/post");
    expect(
      describeReferrer({
        ...journey,
        firstReferrerHost: "example.com",
        firstReferrerUrl: "",
      }).referrerUrl,
    ).toBe("https://example.com/");
  });

  it("classifies first-touch sources", () => {
    expect(
      describeSource({ ...journey, firstReferrerHost: "google.de" }, t).label,
    ).toBe("google.de (search)");
    expect(
      describeSource({ ...journey, firstSource: "chatgpt.com" }, t).label,
    ).toBe("chatgpt.com (AI assistant)");
    expect(
      describeSource({ ...journey, firstSource: "chatgpt" }, t).label,
    ).toBe("chatgpt (AI assistant)");
    expect(describeSource({ ...journey, firstRefCode: "moemoe" }, t)).toEqual({
      label: "ref:moemoe (referral code)",
      short: "ref:moemoe",
    });
    expect(
      describeSource(
        {
          ...journey,
          firstSource: "newsletter",
          firstMedium: "email",
          firstCampaign: "nov",
        },
        t,
      ).label,
    ).toBe("newsletter / email / nov (campaign)");
    expect(
      describeSource({ ...journey, firstReferrerHost: "reddit.com" }, t).label,
    ).toBe("reddit.com (website)");
    expect(describeSource(journey, t).short).toBe("Direct");
    expect(describeSource({ ...journey, firstLandingPath: null }, t)).toEqual({
      label: "unknown",
      short: "unknown",
    });
    expect(describeSource(null, t).label).toBe("unknown");
    expect(
      describeSource({ ...journey, firstLandingPath: null }, t, "moemoe"),
    ).toEqual({
      label: "ref:moemoe (referral code)",
      short: "ref:moemoe",
    });
    expect(
      describeSource({ ...journey, firstSource: "chatgpt" }, t, "moemoe").short,
    ).toBe("chatgpt");
  });

  it("rebuilds the landing link with its campaign markers", () => {
    expect(
      landingUrlOf(
        { ...journey, firstSource: "youtube", firstRefCode: "moemoe" },
        "https://unbottled.ai",
      ),
    ).toBe("https://unbottled.ai/en-US/story?utm_source=youtube&ref=moemoe");
    expect(
      landingUrlOf({ ...journey, firstLandingPath: null }, "https://x"),
    ).toBe("");
  });

  it("masks emails and formats time and money", () => {
    expect(maskEmail("jane.doe@gmail.com")).toBe("ja***@gmail.com");
    expect(maskEmail("j@x.io")).toBe("j***@x.io");
    expect(formatDuration(35 * 60_000)).toBe("35m");
    expect(formatDuration(130 * 60_000)).toBe("2h 10m");
    expect(formatDuration(76 * 3_600_000)).toBe("3d 4h");
    expect(formatMoney(8, "usd")).toBe("$8.00");
    expect(
      formatTimeline(
        {
          firstVisitAt: new Date("2026-11-29T13:00:00Z"),
          signedUpAt: new Date("2026-11-29T13:42:00Z"),
          paidAt: new Date("2026-11-29T14:00:00Z"),
        },
        t,
      ),
    ).toBe("first visit 2026-11-29 13:00 UTC · signup +42m · payment +18m");
    expect(
      formatTimeline(
        {
          firstVisitAt: null,
          signedUpAt: new Date("2026-11-29T13:42:00Z"),
          paidAt: null,
        },
        t,
      ),
    ).toBe("signup 2026-11-29 13:42 UTC");
  });
});

describe("shared referrer label", () => {
  it.each([
    [{ referrerHost: "chatgpt.com", source: "chatgpt" }, "chatgpt.com"],
    [{ source: "chatgpt" }, "none sent (source: utm_source=chatgpt)"],
    [{ refCode: "friend" }, "none sent (source: ref=friend)"],
    [{ medium: "email" }, "none sent (source: utm_medium=email)"],
    [{ campaign: "Launch" }, "none sent (source: utm_campaign=Launch)"],
    [{ channel: "claude" }, "none sent (source: claude)"],
    [{ channel: "direct" }, null],
    [{}, null],
  ])("labels %j as %s", (attribution, label) => {
    expect(referrerLabel(attribution, defaultLocale)).toBe(label);
  });

  it.each([
    ["de-DE", "Kein Referrer übermittelt"],
    ["pl-PL", "Brak nagłówka Referer"],
    ["es-ES", "Sin cabecera Referer"],
    ["fr-FR", "En-tête Referer absent"],
    ["it-IT", "Referrer non inviato"],
    ["sk-SK", "Hlavička Referer nebola odoslaná"],
    ["hi-IN", "रेफ़रर नहीं भेजा गया"],
  ] as const)("uses the %s dictionary", (locale, intro) => {
    const label = referrerLabel({ source: "chatgpt" }, locale);
    expect(label).toContain(intro);
    expect(label).toContain("utm_source=chatgpt");
  });
});
