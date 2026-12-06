/**
 * Thread Export Widget
 *
 * - ThreadExportWidget: the endpoint's own renderer (download buttons on web,
 *   the Markdown transcript on CLI/MCP).
 * - ThreadExportMenuItems: "Export" + "Send to support" entries for a thread
 *   context menu (sidebar rows, thread lists).
 * - SendThreadToSupportDialog: the contact form with the thread attached.
 */

"use client";

import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";
import { Button } from "next-vibe/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div } from "next-vibe/ui/components/div";
import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "next-vibe/ui/components/dropdown-menu";
import { Download } from "next-vibe/ui/components/icons/Download";
import { FileText } from "next-vibe/ui/components/icons/FileText";
import { LifeBuoy } from "next-vibe/ui/components/icons/LifeBuoy";
import { Span } from "next-vibe/ui/components/span";
import { downloadFile } from "next-vibe/ui/lib/download";
import {
  useWidgetPlatform,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import type contactDefinitions from "@/contact/definition";
import type { ContactRequest } from "@/contact/definition";
import type { ContactFormWidget } from "@/contact/widget";
import { useUser } from "@/user/private/me/hooks";

import type definitions from "./definition";
import { scopedTranslation } from "./i18n";

// ---------------------------------------------------------------------------
// Endpoint renderer
// ---------------------------------------------------------------------------

export function ThreadExportWidget(): JSX.Element {
  const value = useWidgetValue<typeof definitions.GET>();
  const t = useWidgetTranslation<typeof definitions.GET>();
  const platform = useWidgetPlatform();
  const isCli = platform === Platform.CLI || platform === Platform.MCP;

  if (!value?.json) {
    return <Div />;
  }

  if (isCli) {
    return (
      <Div className="flex flex-col gap-1">
        <Span className="font-semibold">{value.title}</Span>
        <Span className="text-muted-foreground">
          {t("widget.messageCount", { count: value.messageCount })}
        </Span>
        <Span>{value.markdown}</Span>
      </Div>
    );
  }

  return (
    <Div className="flex flex-col gap-3 p-4">
      <Div className="flex flex-col gap-1">
        <Span className="font-semibold">{value.title}</Span>
        <Span className="text-xs text-muted-foreground">
          {t("widget.messageCount", { count: value.messageCount })}
        </Span>
      </Div>
      <Span className="text-xs text-muted-foreground">{t("widget.intro")}</Span>
      <Div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={(): void =>
            downloadFile(value.jsonFilename, value.json, "application/json")
          }
        >
          <Download className="h-3.5 w-3.5 mr-1.5" />
          {t("widget.downloadJson")}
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
          {t("widget.downloadMarkdown")}
        </Button>
      </Div>
    </Div>
  );
}

// ---------------------------------------------------------------------------
// Context menu entries
// ---------------------------------------------------------------------------

export type ThreadExportFormat = "json" | "markdown";

export async function downloadThreadExport(params: {
  threadId: string;
  rootFolderId: DefaultFolderId;
  format: ThreadExportFormat;
  logger: EndpointLogger;
  user: JwtPayloadType;
  locale: CountryLanguage;
}): Promise<boolean> {
  const { threadId, rootFolderId, format, logger, user, locale } = params;
  // Incognito threads exist only here: read the local store directly, the
  // same way the sidebar mutates incognito threads.
  const result =
    rootFolderId === DefaultFolderId.INCOGNITO
      ? await (
          await import("./repository-client")
        ).ThreadExportRepositoryClient.exportThread(threadId, logger, locale)
      : await apiClient.fetch(
          (await import("./definition")).default.GET,
          logger,
          user,
          { rootFolderId },
          { threadId },
          locale,
        );
  if (!result.success) {
    logger.warn("Thread export download failed", {
      threadId,
      rootFolderId,
      format,
      error: result.message,
    });
    return false;
  }
  if (format === "json") {
    downloadFile(
      result.data.jsonFilename,
      result.data.json,
      "application/json",
    );
  } else {
    downloadFile(
      result.data.markdownFilename,
      result.data.markdown,
      "text/markdown",
    );
  }
  return true;
}

interface ThreadExportMenuItemsProps {
  threadId: string;
  rootFolderId: DefaultFolderId;
  locale: CountryLanguage;
  logger: EndpointLogger;
  user: JwtPayloadType;
  /** Close the surrounding dropdown. */
  onClose: () => void;
  /** Open the send-to-support dialog (owned by the row so it outlives the menu). */
  onSendToSupport: () => void;
}

export function ThreadExportMenuItems({
  threadId,
  rootFolderId,
  locale,
  logger,
  user,
  onClose,
  onSendToSupport,
}: ThreadExportMenuItemsProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);

  const handleExport = (format: ThreadExportFormat): void => {
    onClose();
    void downloadThreadExport({
      threadId,
      rootFolderId,
      format,
      logger,
      user,
      locale,
    });
  };

  return (
    <>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger className="cursor-pointer">
          <Download className="h-4 w-4 mr-2" />
          {t("menu.export")}
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem
            onSelect={() => handleExport("json")}
            className="cursor-pointer"
          >
            <Download className="h-4 w-4 mr-2" />
            {t("menu.exportJson")}
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => handleExport("markdown")}
            className="cursor-pointer"
          >
            <FileText className="h-4 w-4 mr-2" />
            {t("menu.exportMarkdown")}
          </DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuItem
        onSelect={() => {
          onClose();
          onSendToSupport();
        }}
        className="cursor-pointer"
      >
        <LifeBuoy className="h-4 w-4 mr-2" />
        {t("menu.sendToSupport")}
      </DropdownMenuItem>
    </>
  );
}

// ---------------------------------------------------------------------------
// Send to support
// ---------------------------------------------------------------------------

interface SendThreadToSupportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  threadId: string;
  rootFolderId: DefaultFolderId;
  threadTitle: string;
  locale: CountryLanguage;
  logger: EndpointLogger;
  user: JwtPayloadType;
}

export function SendThreadToSupportDialog({
  open,
  onOpenChange,
  threadId,
  rootFolderId,
  threadTitle,
  locale,
  logger,
  user,
}: SendThreadToSupportDialogProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const platform = useWidgetPlatform();
  const { user: profile } = useUser(user, logger);
  const [contactEndpoint, setContactEndpoint] = useState<
    typeof contactDefinitions.POST | null
  >(null);
  const [prefill, setPrefill] = useState<Partial<ContactRequest> | null>(null);
  const [FormWidget, setFormWidget] = useState<typeof ContactFormWidget | null>(
    null,
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    let cancelled = false;
    void (async (): Promise<void> => {
      const [
        contactDefs,
        { ContactSubject },
        contactWidget,
        { buildSupportThreadFields },
      ] = await Promise.all([
        import("@/contact/definition"),
        import("@/contact/enum"),
        import("@/contact/widget"),
        import("./support-attachment"),
      ]);
      const threadFields = await buildSupportThreadFields({
        threadId,
        rootFolderId,
        logger,
        locale,
      });
      if (cancelled) {
        return;
      }
      setPrefill({
        subject: ContactSubject.HELP_SUPPORT,
        name: profile && !profile.isPublic ? profile.privateName : "",
        email: profile && !profile.isPublic ? profile.email : "",
        message: "",
        ...threadFields,
      });
      setContactEndpoint(contactDefs.default.POST);
      // Functional update: store the component itself, not call it.
      setFormWidget(() => contactWidget.ContactFormWidget);
    })();
    return (): void => {
      cancelled = true;
    };
  }, [open, threadId, rootFolderId, logger, locale, profile]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("support.dialogTitle")}</DialogTitle>
          <DialogDescription>
            {t("support.dialogDescription", { title: threadTitle })}
          </DialogDescription>
        </DialogHeader>
        {contactEndpoint && prefill && FormWidget ? (
          <EndpointsPage
            logger={logger}
            endpoint={{ POST: contactEndpoint }}
            widget={<FormWidget field={contactEndpoint.fields} embedded />}
            locale={locale}
            user={user}
            platform={platform}
            endpointOptions={{ create: { autoPrefillData: prefill } }}
          />
        ) : (
          <Div className="py-6 text-center text-sm text-muted-foreground">
            {t("support.preparing")}
          </Div>
        )}
      </DialogContent>
    </Dialog>
  );
}
