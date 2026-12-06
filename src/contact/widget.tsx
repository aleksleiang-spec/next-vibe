/**
 * Contact Form Widget
 * Single widget for web, CLI, and MCP. Platform differences handled via isCli.
 */

"use client";

import { Platform } from "next-vibe/platforms/platforms";
import { Button } from "next-vibe/ui/components/button";
import { Div, type DivMouseEvent } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { CheckCircle } from "next-vibe/ui/components/icons/CheckCircle";
import { Lock } from "next-vibe/ui/components/icons/Lock";
import { Mail } from "next-vibe/ui/components/icons/Mail";
import { Send } from "next-vibe/ui/components/icons/Send";
import { Span } from "next-vibe/ui/components/span";
import {
  useWidgetForm,
  useWidgetOnSubmit,
  useWidgetPlatform,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { EmailFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/email-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import React, { useCallback, useEffect, useRef, useState } from "react";

import type definition from "./definition";

interface ContactFormWidgetProps {
  field: (typeof definition.POST)["fields"];
  /** Embedded under a page heading: no own title/intro, no extra padding. */
  embedded?: boolean;
}

export function ContactFormWidget({
  field,
  embedded = false,
}: ContactFormWidgetProps): React.JSX.Element {
  const children = field.children;
  const data = useWidgetValue<typeof definition.POST>();
  const t = useWidgetTranslation<typeof definition.POST>();
  const form = useWidgetForm<typeof definition.POST>();
  const onSubmit = useWidgetOnSubmit();
  const platform = useWidgetPlatform();
  const isGuest = useWidgetUser().isPublic;
  const isCli = platform === Platform.CLI || platform === Platform.MCP;
  const [showNoEmailWarning, setShowNoEmailWarning] = useState(false);
  const emailFieldRef = useRef<HTMLDivElement>(null);

  const email = form?.watch("email");
  const needsReplyAddress = isGuest && !email?.trim();

  // A thread rides along ("Send to support", error reports): offer the
  // share checkbox. Unchecking it also drops an incognito thread's upload,
  // so nothing of the thread leaves the browser.
  const threadId = form?.watch("threadId");
  const shareThread = form?.watch("shareThread");
  const threadExport = form?.watch("threadExport");
  const uploadRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (threadExport) {
      uploadRef.current = threadExport;
    }
  }, [threadExport]);
  useEffect(() => {
    if (!form || !uploadRef.current) {
      return;
    }
    form.setValue("threadExport", shareThread ? uploadRef.current : undefined, {
      shouldDirty: true,
    });
  }, [form, shareThread]);

  const handleSubmitClick = useCallback(
    (e: DivMouseEvent) => {
      if (needsReplyAddress && !showNoEmailWarning) {
        e.preventDefault();
        e.stopPropagation();
        setShowNoEmailWarning(true);
      }
    },
    [needsReplyAddress, showNoEmailWarning],
  );

  const handleAddEmail = useCallback(() => {
    setShowNoEmailWarning(false);
    emailFieldRef.current?.querySelector("input")?.focus();
  }, []);

  const handleSendAnyway = useCallback(() => {
    setShowNoEmailWarning(false);
    onSubmit?.();
  }, [onSubmit]);

  // Success state
  if (data?.success) {
    if (isCli) {
      return (
        <Div className="flex flex-col gap-2">
          <Div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success" />
            <Span className="font-semibold">{t("success.title")}</Span>
          </Div>
          <Span className="text-muted-foreground">
            {t("success.description")}
          </Span>
        </Div>
      );
    }
    return (
      <Div className="flex flex-col gap-4 p-4">
        <Div className="rounded-lg border border-success/30 bg-success/10 p-6 flex flex-col items-center gap-3 text-center">
          <CheckCircle className="h-10 w-10 text-success" />
          <Span className="font-semibold text-base">{t("success.title")}</Span>
          <Span className="text-sm text-muted-foreground max-w-sm">
            {t("success.description")}
          </Span>
        </Div>
      </Div>
    );
  }

  // CLI form: no header (outer frame has it), tight spacing
  if (isCli) {
    return (
      <Div className="flex flex-col gap-2">
        <FormAlertWidget field={{}} />
        <TextFieldWidget fieldName="name" field={children.name} />
        {isGuest && (
          <EmailFieldWidget fieldName="email" field={children.email} />
        )}
        <SelectFieldWidget fieldName="subject" field={children.subject} />
        <SelectFieldWidget fieldName="priority" field={children.priority} />
        <TextareaFieldWidget fieldName="message" field={children.message} />
        {threadId && (
          <>
            <BooleanFieldWidget
              fieldName="shareThread"
              field={children.shareThread}
            />
            <Span className="text-muted-foreground">
              {t("threadAttachment.privacy")}
            </Span>
          </>
        )}
        <SubmitButtonWidget<typeof definition.POST>
          field={{
            text: "form.submitButton.label",
            loadingText: "form.submitButton.loadingText",
            icon: "send",
            variant: "primary",
          }}
        />
      </Div>
    );
  }

  // Web form: full header, description, noEmail warning flow
  return (
    <Div
      className={embedded ? "flex flex-col gap-4" : "flex flex-col gap-4 p-4"}
    >
      {!embedded && (
        <>
          {/* Header */}
          <Div className="flex items-center gap-2 pb-2 border-b">
            <Div className="flex items-center gap-2 mr-auto">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <Span className="font-semibold text-base">{t("title")}</Span>
            </Div>
          </Div>

          <Span className="text-sm text-muted-foreground">
            {t("description")}
          </Span>
        </>
      )}

      <FormAlertWidget field={{}} />

      <TextFieldWidget fieldName="name" field={children.name} />
      {isGuest && (
        <Div ref={emailFieldRef}>
          <EmailFieldWidget fieldName="email" field={children.email} />
        </Div>
      )}
      <SelectFieldWidget fieldName="subject" field={children.subject} />
      <SelectFieldWidget fieldName="priority" field={children.priority} />
      <TextareaFieldWidget fieldName="message" field={children.message} />

      {threadId && (
        <Div className="rounded-lg border bg-muted/30 p-3 flex flex-col gap-2">
          <BooleanFieldWidget
            fieldName="shareThread"
            field={children.shareThread}
          />
          <Div className="flex items-start gap-2 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <Span>{t("threadAttachment.privacy")}</Span>
          </Div>
        </Div>
      )}

      {needsReplyAddress && showNoEmailWarning ? (
        <Div className="rounded-lg border border-warning/40 bg-warning/10 p-4 flex flex-col gap-3">
          <Div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-warning mt-0.5 shrink-0" />
            <Div className="flex flex-col gap-1">
              <Span className="font-semibold text-sm">
                {t("noEmail.warning.title")}
              </Span>
              <Span className="text-sm text-muted-foreground">
                {t("noEmail.warning.description")}
              </Span>
            </Div>
          </Div>
          <Div className="flex gap-2 justify-end">
            <Button variant="outline" size="sm" onClick={handleAddEmail}>
              {t("noEmail.warning.addEmail")}
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSendAnyway}
              className="gap-2"
            >
              <Send className="h-3.5 w-3.5" />
              {t("noEmail.warning.sendAnyway")}
            </Button>
          </Div>
        </Div>
      ) : (
        <Div role="none" onClick={handleSubmitClick}>
          <SubmitButtonWidget<typeof definition.POST>
            field={{
              text: "form.submitButton.label",
              loadingText: "form.submitButton.loadingText",
              icon: "send",
              variant: "primary",
            }}
          />
        </Div>
      )}
    </Div>
  );
}
