/**
 * Cortex Read Widget (Web)
 * File viewer with path header, metadata badges, markdown content block.
 */

"use client";

import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Copy } from "next-vibe/ui/components/icons/Copy";
import { Download } from "next-vibe/ui/components/icons/Download";
import { FileText } from "next-vibe/ui/components/icons/FileText";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { Markdown } from "next-vibe/ui/components/markdown";
import { Span } from "next-vibe/ui/components/span";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import {
  downloadFile,
  downloadFromUrl,
  supportsTextFileDownload,
} from "next-vibe/ui/lib/download";
import {
  useWidgetDisabled,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetResponse,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";

import { CortexNav } from "../_shared/cortex-nav";
import {
  cortexDocumentFilename,
  cortexDocumentMimeType,
} from "../_shared/document-download";
import { DomainEnrichment } from "../_shared/domain-enrichment";
import { formatBytes } from "../_shared/format-bytes";
import type definition from "./definition";

interface CustomWidgetProps {
  field: (typeof definition.GET)["fields"];
}

export function CortexReadWidget({
  field,
}: CustomWidgetProps): React.JSX.Element {
  const value = useWidgetValue<typeof definition.GET>();
  const children = field.children;
  const t = useWidgetTranslation<typeof definition.GET>();
  const isDisabled = useWidgetDisabled();
  const navigation = useWidgetNavigation();
  const logger = useWidgetLogger();
  const isPushed = navigation.canGoBack;
  const response = useWidgetResponse();
  // Opened via navigation.push there is no form: show the fetch state here,
  // otherwise the viewer is an empty panel until (or if) the read lands.
  const hasError = response?.success === false;
  const canWriteFromPreview = value && !value.readonly && !value.truncated;

  const handleCopy = (): void => {
    if (value?.content) {
      const textLength = value.content.length;
      void copyToClipboard(value.content, logger).then((copiedOk) => {
        if (!copiedOk) {
          logger.warn("Clipboard write failed", {
            component: "CortexReadWidget",
            operation: "copyContent",
            textLength,
            isSecureContext: globalThis.isSecureContext,
          });
        }
        return undefined;
      });
    }
  };

  // Whole file loaded: save it as is. A cut-short view downloads through the
  // read endpoint's ?download=true link (the whole file, owner-only).
  const handleDownload = (): void => {
    if (!value) {
      return;
    }
    const filename = cortexDocumentFilename(value.responsePath);
    if (!value.truncated) {
      downloadFile(
        filename,
        value.content,
        cortexDocumentMimeType(value.responsePath),
      );
    } else if (value.downloadUrl) {
      downloadFromUrl(filename, value.downloadUrl);
    }
  };
  const canDownload =
    supportsTextFileDownload &&
    value?.nodeType === "file" &&
    (!value.truncated || Boolean(value.downloadUrl));

  return (
    <Div className="flex flex-col gap-4">
      {/* Top nav - always shown, back + context actions when we have a path */}
      <CortexNav
        path={value?.responsePath}
        actions={
          // Read-only nodes (virtual mounts like /threads) reject edit/write/
          // move/delete with 403 "Read-Only": never offer them there.
          value && !value.readonly
            ? [
                "list",
                "edit",
                ...(canWriteFromPreview ? ["write" as const] : []),
                "move",
                "delete",
              ]
            : ["list"]
        }
        actionData={
          value
            ? {
                list: { path: value.responsePath },
                edit: { path: value.responsePath },
                write: { path: value.responsePath, content: value.content },
                move: { from: value.responsePath },
                delete: { path: value.responsePath },
              }
            : {}
        }
      />

      {/* Form - only show when not opened via navigation push */}
      {!isDisabled && !isPushed && (
        <Div className="flex flex-col gap-3 px-4">
          <TextFieldWidget fieldName="path" field={children.path} />
          <Div className="grid grid-cols-12 gap-4">
            <Div className="col-span-6">
              <NumberFieldWidget
                fieldName="startLine"
                field={children.startLine}
              />
            </Div>
            <Div className="col-span-6">
              <NumberFieldWidget
                fieldName="maxLines"
                field={children.maxLines}
              />
            </Div>
          </Div>
          <FormAlertWidget field={{}} />
          <Div className="flex gap-2">
            <SubmitButtonWidget<typeof definition.GET>
              field={{
                text: "get.submitButton.label",
                loadingText: "get.submitButton.loadingText",
                icon: "file-text",
                variant: "primary",
              }}
            />
          </Div>
        </Div>
      )}

      {/* Pushed viewer: loading + error states (the form block above owns them otherwise) */}
      {isPushed && !value && (
        <Div className="flex flex-col gap-3 px-4 pb-4">
          {hasError ? (
            <FormAlertWidget field={{}} />
          ) : (
            <Div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <Span className="text-sm">
                {t("get.submitButton.loadingText")}
              </Span>
            </Div>
          )}
        </Div>
      )}

      {/* Response */}
      {value && (
        <Div className="flex flex-col gap-3 px-4 pb-4">
          {/* Header */}
          <Div className="flex items-center justify-between">
            <Div className="flex items-center gap-2 min-w-0">
              <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
              <Span className="font-mono text-sm font-medium truncate">
                {value.responsePath}
              </Span>
            </Div>
            <Div className="flex items-center gap-2 shrink-0 ml-2">
              {value.readonly && (
                <Badge variant="secondary">
                  {t("get.response.readonly.text")}
                </Badge>
              )}
              {value.truncated && (
                <Badge variant="destructive">
                  {t("get.response.truncated.text")}
                </Badge>
              )}
              <Badge variant="outline">{formatBytes(value.size)}</Badge>
              {canDownload && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownload}
                  className="h-7 w-7 p-0"
                  title={t("get.download.label")}
                  aria-label={t("get.download.label")}
                  data-testid="cortex-read-download"
                >
                  <Download className="h-3.5 w-3.5" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-7 w-7 p-0"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </Div>
          </Div>

          {/* Content - rendered as Markdown */}
          <Div className="prose prose-sm dark:prose-invert max-w-none rounded-lg border bg-muted/20 p-4 overflow-auto max-h-[600px]">
            {value.content ? (
              <Markdown content={value.content} />
            ) : (
              <Span className="text-sm text-muted-foreground italic">
                {t("get.emptyFile")}
              </Span>
            )}
          </Div>

          {/* Footer */}
          <Div className="flex justify-end">
            <Span className="text-xs text-muted-foreground">
              {new Date(value.updatedAt).toLocaleString()}
            </Span>
          </Div>

          {/* Domain enrichment */}
          <DomainEnrichment responsePath={value.responsePath} />
        </Div>
      )}
    </Div>
  );
}
