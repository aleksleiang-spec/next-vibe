import { Link } from "@react-email/link";
import { Section } from "@react-email/section";
import { Text } from "@react-email/text";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { success } from "next-vibe/core/route/response.schema";
import { isValidEnumValue } from "next-vibe/unified-ui/_shared/enum";
import type { ReactElement, ReactNode } from "react";
import { z } from "zod";

import { configScopedTranslation } from "@/env/i18n";
import { EmailTemplate } from "@/messenger/providers/email/smtp-client/components/template.email";
import {
  createTrackingContext,
  type TrackingContext,
} from "@/messenger/providers/email/smtp-client/components/tracking_context.email";
import type { EmailTemplateDefinition } from "@/messenger/registry/template";

import { CONTACT_NOTIFICATION_RECIPIENTS } from "./constants";
import type definition from "./definition";
import type { ContactRequest, ContactResponse } from "./definition";
import { ContactPriority, ContactSubject } from "./enum";
import { type ContactT, scopedTranslation } from "./i18n";
import { contactClientRepository } from "./repository-client";
import { SUPPORT_THREAD_ALIAS } from "./thread-attachment/constants";
import type { ContactThreadAttachmentSummary } from "./thread-attachment/repository";

const contactFormPropsSchema = z.object({
  name: z.string(),
  email: z.email(),
  company: z.string().optional(),
  subject: z.string(),
  priority: z.string().optional(),
  message: z.string(),
});

const adminContactPropsSchema = contactFormPropsSchema.extend({
  email: z.email().optional(),
  userId: z.string().optional(),
  leadId: z.string(),
  locale: z.string(),
  page: z.string().optional(),
  contactId: z.string().optional(),
  threadId: z.string().optional(),
  threadTitle: z.string().optional(),
  threadMessageCount: z.number().optional(),
  threadAttachmentId: z.string().optional(),
  threadExpiresAt: z.string().optional(),
  threadAttachmentError: z.string().optional(),
});

type ContactFormProps = z.infer<typeof contactFormPropsSchema>;
type AdminContactProps = z.infer<typeof adminContactPropsSchema>;
export type ContactMailRequest = ContactRequest & {
  page?: string;
  contactId?: string;
  threadAttachment?: ContactThreadAttachmentSummary;
  threadAttachmentError?: string;
};

function ContactMessage({
  rows,
  message,
  t,
}: {
  rows: [string, ReactNode][];
  message: string;
  t: ContactT;
}): ReactElement {
  return (
    <Section
      style={{
        backgroundColor: "#f9fafb",
        padding: "16px",
        borderRadius: "8px",
      }}
    >
      <table style={{ borderCollapse: "collapse", fontSize: "14px" }}>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th
                scope="row"
                style={{
                  textAlign: "left",
                  verticalAlign: "top",
                  padding: "0 16px 8px 0",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </th>
              <td style={{ verticalAlign: "top", paddingBottom: "8px" }}>
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Text style={{ fontWeight: 700 }}>{t("email.partner.message")}</Text>
      <Text style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
        {message}
      </Text>
    </Section>
  );
}

function contactRows(
  props: Pick<ContactFormProps, "subject" | "priority" | "company">,
  t: ContactT,
): [string, ReactNode][] {
  const subject = isValidEnumValue(ContactSubject, props.subject)
    ? t(props.subject)
    : props.subject;
  const rows: [string, ReactNode][] = [
    [t("email.company.contactSubject"), subject],
  ];
  if (props.priority) {
    const priority = isValidEnumValue(ContactPriority, props.priority)
      ? t(props.priority)
      : props.priority;
    rows.push([t("email.admin_notification.priority"), priority]);
  }
  if (props.company) {
    rows.push([t("email.company.company"), props.company]);
  }
  return rows;
}

function ContactConfirmationEmail({
  props,
  t,
  locale,
  recipientEmail,
  tracking,
}: {
  props: ContactFormProps;
  t: ContactT;
  locale: CountryLanguage;
  recipientEmail: string;
  tracking: TrackingContext;
}): ReactElement {
  return (
    <EmailTemplate
      locale={locale}
      title={t("email.user_confirmation.title")}
      previewText={t("email.user_confirmation.previewText")}
      recipientEmail={recipientEmail}
      tracking={tracking}
      showFeedback={false}
    >
      <Text>{t("email.user_confirmation.greeting", { name: props.name })}</Text>
      <Text>{t("email.user_confirmation.confirmation")}</Text>
      <ContactMessage
        rows={contactRows(props, t)}
        message={props.message}
        t={t}
      />
    </EmailTemplate>
  );
}

function AdminContactEmail({
  props,
  t,
  locale,
  recipientEmail,
  tracking,
}: {
  props: AdminContactProps;
  t: ContactT;
  locale: CountryLanguage;
  recipientEmail: string;
  tracking: TrackingContext;
}): ReactElement {
  const rows: [string, ReactNode][] = [
    [t("email.admin_notification.name"), props.name],
    [
      t("email.admin_notification.email"),
      props.email ? (
        <Link key="email" href={`mailto:${props.email}`}>
          {props.email}
        </Link>
      ) : (
        t("email.admin_notification.noEmail")
      ),
    ],
    ...contactRows(props, t),
    [
      t("email.admin_notification.userId"),
      props.userId ?? t("email.admin_notification.guest"),
    ],
    [t("email.admin_notification.leadId"), props.leadId],
    [t("email.admin_notification.locale"), props.locale],
    [
      t("email.admin_notification.page"),
      props.page ?? t("email.admin_notification.pageUnavailable"),
    ],
  ];
  return (
    <EmailTemplate
      locale={locale}
      title={t("email.admin_notification.title")}
      previewText={t("email.admin_notification.previewText", {
        name: props.name,
        email: props.email ?? t("email.admin_notification.noEmail"),
      })}
      recipientEmail={recipientEmail}
      tracking={tracking}
      showFeedback={false}
    >
      <Text>{t("email.admin_notification.reviewBeforeReply")}</Text>
      <ContactMessage rows={rows} message={props.message} t={t} />
      <AttachedThreadSection props={props} t={t} />
    </EmailTemplate>
  );
}

/** Tells support which thread came with the request and how to open it. */
function AttachedThreadSection({
  props,
  t,
}: {
  props: AdminContactProps;
  t: ContactT;
}): ReactElement | null {
  if (props.threadAttachmentError) {
    return (
      <Section style={{ marginTop: "16px" }}>
        <Text style={{ fontWeight: 700 }}>
          {t("email.admin_notification.thread.title")}
        </Text>
        <Text>
          {t("email.admin_notification.thread.failed", {
            error: props.threadAttachmentError,
          })}
        </Text>
      </Section>
    );
  }
  if (!props.threadAttachmentId || !props.threadId) {
    return null;
  }
  // eslint-disable-next-line i18next/no-literal-string -- CLI command
  const command = `vibe ${SUPPORT_THREAD_ALIAS} --contactId=${props.contactId ?? ""}`;
  return (
    <Section
      style={{
        marginTop: "16px",
        backgroundColor: "#eef2ff",
        padding: "16px",
        borderRadius: "8px",
      }}
    >
      <Text style={{ fontWeight: 700, marginTop: 0 }}>
        {t("email.admin_notification.thread.title")}
      </Text>
      <Text>
        {t("email.admin_notification.thread.summary", {
          title: props.threadTitle ?? "",
          count: props.threadMessageCount ?? 0,
        })}
      </Text>
      <Text>
        {t("email.admin_notification.thread.threadId")}: {props.threadId}
        <br />
        {t("email.admin_notification.thread.attachmentId")}:{" "}
        {props.threadAttachmentId}
      </Text>
      <Text>
        {t("email.admin_notification.thread.open")}
        <br />
        <code>{command}</code>
      </Text>
      {props.threadExpiresAt && (
        <Text style={{ color: "#6b7280", fontSize: "12px" }}>
          {t("email.admin_notification.thread.retention", {
            date: props.threadExpiresAt,
          })}
        </Text>
      )}
    </Section>
  );
}

export const contactFormEmailTemplate: EmailTemplateDefinition<
  ContactFormProps,
  typeof scopedTranslation,
  ContactMailRequest,
  ContactResponse,
  undefined,
  typeof definition.POST.allowedRoles
> = {
  scopedTranslation,
  meta: {
    id: "contact-form",
    version: "1.0.1",
    name: "emailTemplates.contactForm.meta.name",
    description: "emailTemplates.contactForm.meta.description",
    category: "emailTemplates.contactForm.meta.category",
    path: "/contact/email.tsx",
    defaultSubject: "email.user_confirmation.subject",
    previewFields: {
      name: {
        type: "text",
        label: "emailTemplates.contactForm.preview.name.label",
        required: true,
      },
      email: {
        type: "email",
        label: "emailTemplates.contactForm.preview.email.label",
        required: true,
      },
      company: {
        type: "text",
        label: "emailTemplates.contactForm.preview.company.label",
      },
      subject: {
        type: "text",
        label: "emailTemplates.contactForm.preview.subject.label",
        required: true,
      },
      priority: {
        type: "text",
        label: "emailTemplates.contactForm.preview.priority.label",
      },
      message: {
        type: "textarea",
        label: "emailTemplates.contactForm.preview.message.label",
        required: true,
        rows: 5,
      },
    },
  },
  schema: contactFormPropsSchema,
  component: ContactConfirmationEmail,
  exampleProps: {
    name: "Max Mustermann",
    email: "max@example.com",
    company: "Musterfirma GmbH",
    subject: ContactSubject.HELP_SUPPORT,
    priority: ContactPriority.MEDIUM,
    message: "I would like to know more about your subscription plans.",
  },
  render: ({ requestData, locale, user, t, tracking }) => {
    const { email, name } = requestData;
    if (!email) {
      return success({
        skip: true as const,
        reason: "contact form submitted without an email address",
      });
    }
    const { t: configT } = configScopedTranslation.scopedT(locale);

    return success({
      toEmail: email,
      toName: name,
      subject: t("email.user_confirmation.subject", {
        appName: configT("appName"),
      }),
      replyToEmail: contactClientRepository.getSupportEmail(locale),
      leadId: user.leadId,
      jsx: ContactConfirmationEmail({
        props: { ...requestData, email },
        t,
        locale,
        recipientEmail: email,
        tracking,
      }),
    });
  },
};

export const adminContactFormEmailTemplate: EmailTemplateDefinition<
  AdminContactProps,
  typeof scopedTranslation,
  ContactMailRequest,
  ContactResponse,
  undefined,
  typeof definition.POST.allowedRoles
> = {
  scopedTranslation,
  meta: {
    id: "admin-contact-form-notification",
    version: "1.0.1",
    name: "emailTemplates.adminContact.meta.name",
    description: "emailTemplates.adminContact.meta.description",
    category: "emailTemplates.adminContact.meta.category",
    path: "/contact/email.tsx",
    defaultSubject: "email.admin_notification.subject",
    previewFields: {
      name: {
        type: "text",
        label: "emailTemplates.adminContact.preview.name.label",
        required: true,
      },
      email: {
        type: "email",
        label: "emailTemplates.adminContact.preview.email.label",
      },
      subject: {
        type: "text",
        label: "emailTemplates.adminContact.preview.subject.label",
        required: true,
      },
      priority: {
        type: "text",
        label: "emailTemplates.adminContact.preview.priority.label",
      },
      message: {
        type: "textarea",
        label: "emailTemplates.adminContact.preview.message.label",
        required: true,
        rows: 5,
      },
      company: {
        type: "text",
        label: "emailTemplates.adminContact.preview.company.label",
      },
      userId: { type: "text", label: "email.admin_notification.userId" },
      leadId: {
        type: "text",
        label: "email.admin_notification.leadId",
        required: true,
      },
      locale: {
        type: "text",
        label: "email.admin_notification.locale",
        required: true,
      },
      page: { type: "text", label: "email.admin_notification.page" },
    },
  },
  schema: adminContactPropsSchema,
  component: AdminContactEmail,
  exampleProps: {
    name: "Max Mustermann",
    email: "max@example.com",
    subject: ContactSubject.GENERAL_INQUIRY,
    priority: ContactPriority.HIGH,
    message: "I would like to know more about your subscription plans.",
    company: "Acme Corp",
    userId: "example-user-id-123",
    leadId: "example-lead-id-456",
    locale: "en-US",
    page: "/en-US/help",
  },
  render: ({ requestData, locale, user, t }) => {
    const toEmail = CONTACT_NOTIFICATION_RECIPIENTS[0];
    const { t: configT } = configScopedTranslation.scopedT(locale);
    return success({
      toEmail,
      toName: configT("appName"),
      subject: t("email.admin_notification.subject", {
        name: requestData.name,
        subject: t(requestData.subject),
      }),
      replyToEmail: requestData.email || undefined,
      leadId: user.leadId,
      jsx: AdminContactEmail({
        props: {
          name: requestData.name,
          subject: requestData.subject,
          priority: requestData.priority,
          message: requestData.message,
          page: requestData.page,
          email: requestData.email || undefined,
          userId: user.id,
          leadId: user.leadId,
          locale,
          contactId: requestData.contactId,
          threadId: requestData.threadAttachment?.threadId,
          threadTitle: requestData.threadAttachment?.title,
          threadMessageCount: requestData.threadAttachment?.messageCount,
          threadAttachmentId: requestData.threadAttachment?.attachmentId,
          threadExpiresAt: requestData.threadAttachment?.expiresAt
            .toISOString()
            .slice(0, 10),
          threadAttachmentError: requestData.threadAttachmentError,
        },
        t,
        locale,
        recipientEmail: toEmail,
        tracking: createTrackingContext(locale),
      }),
    });
  },
};
