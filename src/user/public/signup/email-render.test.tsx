import { Buffer } from "node:buffer";

import { render } from "@react-email/render";
import { expect, spyOn, test } from "bun:test";
import { coreClientEnv } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { createEndpointLogger } from "next-vibe/logger/server";

import { getTemplate } from "@/generated/email";
import { buildListUnsubscribeHeaders } from "@/messenger/providers/email/list-unsubscribe";
import { createTrackingContext } from "@/messenger/providers/email/smtp-client/components/tracking_context.email";
import { scopedTranslation as smtpTranslation } from "@/messenger/providers/email/smtp-client/i18n";
import { SmtpSendingRepository } from "@/messenger/providers/email/smtp-client/sending/repository";
import { getTemplateSubject } from "@/messenger/registry/template";

import { sendSignupChallenge, sendSignupReminder } from "./confirmation-mail";
import { signupWelcomeEmailTemplate } from "./email";
import { scopedTranslation as signupScopedTranslation } from "./i18n";

const recipientEmail = "creator@example.invalid";
const locales: CountryLanguage[] = [
  "en-US",
  "de-DE",
  "pl-PL",
  "fr-FR",
  "it-IT",
  "es-ES",
  "sk-SK",
  "en-IN",
  "hi-IN",
];

test("signup reminder returns bounded evidence of a permanent SMTP failure", async () => {
  const locale = "en-US";
  const { t } = smtpTranslation.scopedT(locale);
  const send = spyOn(SmtpSendingRepository, "sendEmail").mockResolvedValue(
    fail({
      message: t("sending.errors.server.detail", { error: "550 5.1.1" }),
      errorType: ErrorResponseTypes.EMAIL_ERROR,
    }),
  );
  try {
    const result = await sendSignupReminder(
      {
        email: recipientEmail,
        privateName: "Test Creator",
        leadId: "test-lead",
        subscribeToNewsletter: false,
      },
      { code: "123456", token: "test-token" },
      locale,
      createEndpointLogger(false, locale),
    );
    expect(result).toEqual({
      messageId: null,
      bounced: true,
      errorKey: ErrorResponseTypes.EMAIL_ERROR.errorKey,
    });
  } finally {
    send.mockRestore();
  }
});

function expectUnclippedEmail(html: string): void {
  expect(html).toContain('src="cid:logo@unbottled.ai"');
  expect(html).not.toMatch(/(?:src|href)="https?:\/\/[^"]*\.(?:png|jpe?g|gif|svg|webp)/);
  expect(html).not.toContain("/tracking/pixel");
  expect(html).not.toContain("data:image/");
  expect(Buffer.byteLength(html, "utf8")).toBeLessThan(100_000);
}

function expectStyledWordmark(html: string): void {
  const row = html.match(
    /<tr><td style="vertical-align:middle"><img[^>]*src="cid:logo@unbottled\.ai"[^>]*\/><\/td><td style="vertical-align:middle;padding-left:6px"><strong style="([^"]+)">unbottled\.ai<\/strong><\/td><\/tr>/,
  );
  const style = row?.[1];
  expect(style).toContain("font-family:");
  expect(style).toContain("Helvetica, Arial, sans-serif");
  expect(style).toContain("font-size:16px");
  expect(style).toContain("font-weight:700");
  expect(style).toContain("color:#111827");
  expect(style).toContain("line-height:16px");
  expect(style).toContain("letter-spacing:-0.025em");
}

test.each(locales)(
  "signup confirmation has untracked HTML and text alternatives in %s",
  async (locale) => {
    const messageId = "<signup-test@example.invalid>";
    const { t } = signupScopedTranslation.scopedT(locale);
    const send = spyOn(SmtpSendingRepository, "sendEmail").mockImplementation(
      async () =>
        success({
          messageId,
          accountId: "test-account",
          accountName: "Test account",
          accepted: [recipientEmail],
          rejected: [],
          response: "Accepted",
        }),
    );
    try {
      for (const subscribeToNewsletter of [false, true]) {
        const result = await sendSignupChallenge(
          {
            email: recipientEmail,
            privateName: "Test Creator",
            leadId: "test-lead",
            subscribeToNewsletter,
          },
          { code: "123456", token: "test-token" },
          locale,
          createEndpointLogger(false, locale),
        );

        expect(result).toBe(messageId);
        const mail = send.mock.lastCall?.[0];
        expect(mail?.leadId).toBe("test-lead");
        expect(mail?.subject).toContain("123456");
        expect(mail?.subject).not.toContain("{{");
        expect(
          buildListUnsubscribeHeaders(recipientEmail, mail?.unsubscribeUrl),
        ).toEqual({});
        const { html = "", text = "" } = mail ?? {};
        const url = `${coreClientEnv.NEXT_PUBLIC_APP_URL}/${locale}/user/signup?confirm=1#test-token`;
        expect(text).toContain(t("confirmation.hint"));
        expect(text.includes(t("confirmation.newsletter"))).toBe(
          subscribeToNewsletter,
        );
        expect(html.match(/<img\b/g)).toHaveLength(1);
        for (const body of [html, text]) {
          expect(body).toContain("123456");
          expect(body).toContain(url);
          expect(body).not.toContain("/tracking/pixel");
          expect(body).not.toContain("/track?");
        }
        expectUnclippedEmail(html);
        expectStyledWordmark(html);
      }
    } finally {
      send.mockRestore();
    }
  },
);

test.each(locales)(
  "welcome preview resolves the brand in %s",
  async (locale) => {
    const template = await getTemplate("signup-welcome");
    expect(template).toBeDefined();
    if (!template) {
      return;
    }
    const subject = getTemplateSubject(template, locale, {});
    expect(subject).toContain("unbottled.ai");
    expect(subject).not.toContain("{{");
  },
);

test("Slovak ops signup preview names flow, source and landing page", async () => {
  const template = await getTemplate("admin-signup-notification");
  expect(template).toBeDefined();
  if (!template) {
    return;
  }
  const subject = getTemplateSubject(template, "sk-SK", {
    flow: "Chat",
    source: "google.com",
    landing: "/story",
    country: "SK",
  });
  expect(subject).toBe("Nová registrácia: Chat | google.com -> /story | SK");
});

test.each([recipientEmail, "creator@gmail.com"])(
  "signup welcome fits within the email size limit for %s",
  async (address) => {
    const {
      component: Welcome,
      exampleProps,
      scopedTranslation,
    } = signupWelcomeEmailTemplate;
    const html = await render(
      <Welcome
        props={exampleProps}
        t={scopedTranslation.scopedT("en-US").t}
        locale="en-US"
        recipientEmail={address}
        tracking={createTrackingContext("en-US", exampleProps.leadId)}
      />,
    );

    expectUnclippedEmail(html);
    expectStyledWordmark(html);
  },
);
