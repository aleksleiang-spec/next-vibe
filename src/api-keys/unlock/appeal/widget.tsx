/**
 * Appeal widget (web, native, CLI, MCP, AI share it): after a rejected ID
 * check the user asks for a second look with a short message. While ID checks
 * are switched on, a new document photo can go along (same privacy handling
 * as the ID check: mail only, deleted after the decision). Then the "sent"
 * confirmation.
 */

"use client";

import { Div } from "next-vibe/ui/components/div";
import { CheckCircle } from "next-vibe/ui/components/icons/CheckCircle";
import { Li } from "next-vibe/ui/components/li";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { Ul } from "next-vibe/ui/components/ul";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetLocale,
  useWidgetLogger,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { FileFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/file-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";
import { useMemo } from "react";

import { API_ID_CHECK_PRIVACY_PATH } from "../consent";
import unlockDefinition from "../definition";
import { SelfieCodeHint } from "../widget";
import type definition from "./definition";

interface AppealWidgetProps {
  field: (typeof definition.POST)["fields"];
}

export function ApiUnlockAppealWidget({
  field,
}: AppealWidgetProps): JSX.Element {
  const children = field.children;
  const data = useWidgetValue<typeof definition.POST>();
  const t = useWidgetTranslation<typeof definition.POST>();
  const logger = useWidgetLogger();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const emptyField = useMemo(() => ({}), []);
  // The status says whether a document may go along (ID checks switched on).
  const status = useEndpoint(
    { GET: unlockDefinition.GET },
    { read: { queryOptions: { enabled: !data?.verificationId } } },
    logger,
    user,
  ).read;
  const idCheckEnabled = status.data?.status.idCheckEnabled === true;
  const selfieCode = status.data?.status.selfieCode ?? null;

  if (data?.verificationId) {
    return (
      <WidgetShell className="gap-3">
        <Div
          data-testid="api-unlock-appeal-sent"
          className="flex items-start gap-3 rounded-xl border bg-card p-4"
        >
          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          <P className="m-0 text-sm">{t("appeal.done")}</P>
        </Div>
        <NavigateButtonWidget field={children.backButton} />
      </WidgetShell>
    );
  }

  return (
    <WidgetShell className="gap-4">
      <Div className="flex flex-row gap-2">
        <NavigateButtonWidget field={children.backButton} />
        <SubmitButtonWidget<typeof definition.POST>
          field={children.submitButton}
        />
      </Div>

      <P className="m-0 text-sm">{t("appeal.intro")}</P>

      <FormAlertWidget field={emptyField} />

      <TextareaFieldWidget fieldName="message" field={children.message} />

      {idCheckEnabled && (
        <>
          <Div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-3">
            <Span className="text-sm font-medium">
              {t("submit.privacy.title")}
            </Span>
            <Ul className="list-disc space-y-0.5 pl-4 text-xs text-muted-foreground">
              <Li>{t("appeal.privacy.decision")}</Li>
              <Li>{t("submit.privacy.noStorage")}</Li>
              <Li>{t("appeal.privacy.deletion")}</Li>
              <Li>{t("submit.privacy.redact")}</Li>
            </Ul>
          </Div>
          <SelectFieldWidget
            fieldName="documentType"
            field={children.documentType}
          />
          <FileFieldWidget fieldName="document" field={children.document} />
          {selfieCode && (
            <SelfieCodeHint
              code={selfieCode}
              expiresAt={status.data?.status.selfieCodeExpiresAt ?? null}
            />
          )}
          <FileFieldWidget fieldName="selfie" field={children.selfie} />
          <BooleanFieldWidget fieldName="consent" field={children.consent} />
          <BooleanFieldWidget
            fieldName="biometricConsent"
            field={children.biometricConsent}
          />
          <P className="m-0 text-xs text-muted-foreground">
            {t("submit.privacy.linkPrefix")}{" "}
            <Link
              href={`/${locale}/${API_ID_CHECK_PRIVACY_PATH}`}
              className="underline hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("submit.privacy.link")}
            </Link>
          </P>
        </>
      )}
    </WidgetShell>
  );
}
