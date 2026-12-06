/**
 * Support Thread Widget (admin)
 * Summary of the attached thread, JSON/Markdown downloads and the readable
 * transcript. CLI/MCP get the summary plus the transcript.
 */

"use client";

import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { Platform } from "next-vibe/platforms/platforms";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Download } from "next-vibe/ui/components/icons/Download";
import { FileText } from "next-vibe/ui/components/icons/FileText";
import { Span } from "next-vibe/ui/components/span";
import { downloadFile } from "next-vibe/ui/lib/download";
import {
  useWidgetLocale,
  useWidgetPlatform,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { UuidFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/uuid-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";

import type definitions from "./definition";

interface SupportThreadWidgetProps {
  field: (typeof definitions.GET)["fields"];
}

export function SupportThreadWidget({
  field,
}: SupportThreadWidgetProps): JSX.Element {
  const value = useWidgetValue<typeof definitions.GET>();
  const t = useWidgetTranslation<typeof definitions.GET>();
  const locale = useWidgetLocale();
  const platform = useWidgetPlatform();
  const isCli = platform === Platform.CLI || platform === Platform.MCP;

  if (!value?.json) {
    return (
      <Div
        className={isCli ? "flex flex-col gap-2" : "flex flex-col gap-3 p-4"}
      >
        <FormAlertWidget field={{}} />
        <UuidFieldWidget
          fieldName="contactId"
          field={field.children.contactId}
        />
        <SubmitButtonWidget<typeof definitions.GET>
          field={{
            text: "threadAttachment.widget.open",
            icon: "search",
            variant: "primary",
          }}
        />
      </Div>
    );
  }

  const expires = new Date(value.expiresAt).toLocaleDateString(
    toIntlLocale(locale),
  );
  const summary = t("threadAttachment.widget.summary", {
    count: value.messageCount,
    expires,
  });

  if (isCli) {
    return (
      <Div className="flex flex-col gap-1">
        <Span className="font-semibold">{value.title}</Span>
        <Span className="text-muted-foreground">{summary}</Span>
        <Span>{value.markdown}</Span>
      </Div>
    );
  }

  return (
    <Div className="flex flex-col gap-3 p-4">
      <Div className="flex flex-col gap-1">
        <Span className="font-semibold text-base">{value.title}</Span>
        <Span className="text-xs text-muted-foreground">{summary}</Span>
        <Span className="text-xs text-muted-foreground font-mono break-all">
          {value.threadId}
        </Span>
      </Div>
      <Div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={(): void =>
            downloadFile(value.jsonFilename, value.json, "application/json")
          }
        >
          <Download className="h-3.5 w-3.5 mr-1.5" />
          {t("threadAttachment.widget.downloadJson")}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={(): void =>
            downloadFile(
              value.markdownFilename,
              value.markdown,
              "text/markdown",
            )
          }
        >
          <FileText className="h-3.5 w-3.5 mr-1.5" />
          {t("threadAttachment.widget.downloadMarkdown")}
        </Button>
      </Div>
      <Div className="rounded-lg border bg-muted/40 p-3 max-h-[60vh] overflow-auto">
        <Span className="block whitespace-pre-wrap font-mono text-xs">
          {value.markdown}
        </Span>
      </Div>
    </Div>
  );
}
