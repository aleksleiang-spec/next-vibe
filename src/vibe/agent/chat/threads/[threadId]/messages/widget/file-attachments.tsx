"use client";

/**
 * File Attachments Display Component
 * Per-type rendering: images (preview), video (player), audio (player), generic (icon row).
 * Handles server-stored files (URL) and incognito files (base64 → blob URL).
 */
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Audio } from "next-vibe/ui/components/audio";
import { Div } from "next-vibe/ui/components/div";
import { Download } from "next-vibe/ui/components/icons/Download";
import { FileText } from "next-vibe/ui/components/icons/FileText";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Image as ImageIcon } from "next-vibe/ui/components/icons/Image";
import { Music } from "next-vibe/ui/components/icons/Music";
import { Image } from "next-vibe/ui/components/image";
import { ExternalLink } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { Video } from "next-vibe/ui/components/video";
import {
  addDocumentListener,
  addWindowListener,
  getVisibilityState,
} from "next-vibe/ui/lib/dom";
import { isOnline } from "next-vibe/ui/lib/media";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { useWidgetLogger } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import {
  inlineAttachmentMimeType,
  safeAttachmentUrl,
} from "../../../../attachment-safety";

interface FileAttachment {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  data?: string; // base64 for incognito mode
}

interface FileAttachmentsProps {
  attachments: FileAttachment[];
  className?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) {
    return "0 B";
  }
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Math.round((bytes / Math.pow(k, i)) * 100) / 100} ${sizes[i]}`;
}

function isImage(mimeType: string): boolean {
  return mimeType.startsWith("image/");
}

function isVideo(mimeType: string): boolean {
  return mimeType.startsWith("video/");
}

function isAudio(mimeType: string): boolean {
  return mimeType.startsWith("audio/");
}

function FileTypeIcon({
  mimeType,
  className,
}: {
  mimeType: string;
  className?: string;
}): JSX.Element {
  if (isImage(mimeType)) {
    return <ImageIcon className={cn("h-4 w-4", className)} />;
  }
  if (isVideo(mimeType)) {
    return <Film className={cn("h-4 w-4", className)} />;
  }
  if (isAudio(mimeType)) {
    return <Music className={cn("h-4 w-4", className)} />;
  }
  return <FileText className={cn("h-4 w-4", className)} />;
}

export function FileAttachments({
  attachments,
  className,
}: FileAttachmentsProps): JSX.Element | null {
  if (!attachments || attachments.length === 0) {
    return null;
  }

  return (
    <Div className={cn("flex flex-col gap-2 mt-2", className)}>
      {attachments.map((attachment) => (
        <FileAttachmentItem key={attachment.id} attachment={attachment} />
      ))}
    </Div>
  );
}

/**
 * Decode base64 data into a blob URL. Returns null when decoding fails.
 */
function createBlobUrlFromBase64(
  data: string,
  mimeType: string,
  logger: EndpointLogger,
  attachmentId: string,
): string | null {
  try {
    const byteString = atob(data);
    const ab = new ArrayBuffer(byteString.length);
    const ua = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ua[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeType });
    return URL.createObjectURL(blob);
  } catch (error) {
    // Failed to generate blob URL - attachment falls back to generic card
    logger.error(
      "Chat: Failed to decode inline attachment to blob URL",
      parseError(error),
      {
        component: "FileAttachmentItem",
        operation: "createBlobUrlFromBase64",
        attachmentId,
        mimeType,
        base64Length: data.length,
      },
    );
    return null;
  }
}

/**
 * Single file attachment - picks the right renderer per media type.
 */
function FileAttachmentItem({
  attachment,
}: {
  attachment: FileAttachment;
}): JSX.Element {
  const logger = useWidgetLogger();
  const safeUrl = safeAttachmentUrl(attachment.url, { allowBlob: true });
  const [blobDisplayUrl, setBlobDisplayUrl] = useState<string | null>(null);
  const displayUrl = safeUrl ?? blobDisplayUrl;
  // Inline bytes become a blob: URL on our own origin. Their declared type is
  // message metadata anyone posting in a shared thread can write, so it only
  // survives when the browser renders it without running script.
  const mimeType =
    attachment.data && !safeUrl
      ? inlineAttachmentMimeType(attachment.mimeType)
      : attachment.mimeType;

  // Generate blob URL from base64 for incognito mode
  useEffect(() => {
    const data = attachment.data;
    if (!data || safeUrl) {
      return;
    }
    let cancelled = false;
    let blobUrl: string | null = null;
    // Decode off the effect body (microtask) - the blob URL is an external
    // resource whose lifecycle this effect owns.
    void Promise.resolve().then(() => {
      if (cancelled) {
        return;
      }
      blobUrl = createBlobUrlFromBase64(data, mimeType, logger, attachment.id);
      if (blobUrl) {
        setBlobDisplayUrl(blobUrl);
      }
      return;
    });
    return (): void => {
      cancelled = true;
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [attachment.data, safeUrl, mimeType, attachment.id, logger]);

  if (!displayUrl) {
    return <GenericAttachment attachment={attachment} displayUrl={null} />;
  }
  if (isImage(mimeType)) {
    return <ImageAttachment attachment={attachment} displayUrl={displayUrl} />;
  }
  if (isVideo(mimeType)) {
    return <VideoAttachment attachment={attachment} displayUrl={displayUrl} />;
  }
  if (isAudio(mimeType)) {
    return <AudioAttachment attachment={attachment} displayUrl={displayUrl} />;
  }
  return <GenericAttachment attachment={attachment} displayUrl={displayUrl} />;
}

const MAX_IMAGE_ATTACHMENT_RETRIES = 1;
const IMAGE_ATTACHMENT_RETRY_DELAY_MS = 500;

/**
 * Only retry network-fetched attachment URLs (root-relative or http/https).
 * Local blob:/data: URLs cannot benefit from a network retry.
 */
export function canRetryAttachmentImageUrl(url: string | null): boolean {
  if (!url) {
    return false;
  }
  return (
    url.startsWith("/") ||
    url.startsWith("https://") ||
    url.startsWith("http://")
  );
}

function ImageAttachment({
  attachment,
  displayUrl,
}: {
  attachment: FileAttachment;
  displayUrl: string | null;
}): JSX.Element {
  const [retryState, setRetryState] = useState<{
    url: string | null;
    attempts: number;
    pending: boolean;
  }>({
    url: displayUrl,
    attempts: 0,
    pending: false,
  });

  const attempts = retryState.url === displayUrl ? retryState.attempts : 0;
  const retryPending = retryState.url === displayUrl && retryState.pending;

  useEffect(() => {
    if (!retryPending || !displayUrl) {
      return;
    }
    let timer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRetryWhenReady = (): void => {
      if (getVisibilityState() !== "visible" || !isOnline()) {
        return;
      }
      if (timer !== null) {
        return;
      }
      timer = setTimeout(() => {
        timer = null;
        setRetryState((prev) => {
          if (prev.url !== displayUrl || !prev.pending) {
            return prev;
          }
          return {
            url: displayUrl,
            attempts: prev.attempts + 1,
            pending: false,
          };
        });
      }, IMAGE_ATTACHMENT_RETRY_DELAY_MS);
    };

    scheduleRetryWhenReady();
    const removeVisibility = addDocumentListener(
      "visibilitychange",
      scheduleRetryWhenReady,
    );
    const removeOnline = addWindowListener("online", scheduleRetryWhenReady);

    return (): void => {
      if (timer !== null) {
        clearTimeout(timer);
      }
      removeVisibility();
      removeOnline();
    };
  }, [retryPending, displayUrl]);

  return (
    <Div className="rounded-xl overflow-hidden bg-muted/20 border border-border/50">
      <ExternalLink
        href={displayUrl ?? ""}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <Image
          key={`${displayUrl ?? ""}:${attempts}`}
          src={displayUrl ?? ""}
          alt={attachment.filename}
          width={800}
          height={600}
          unoptimized={true}
          className="w-full max-h-72 object-contain"
          onLoad={(): void => {
            if (retryPending) {
              setRetryState({ url: displayUrl, attempts, pending: false });
            }
          }}
          onError={(): void => {
            if (
              !canRetryAttachmentImageUrl(displayUrl) ||
              attempts >= MAX_IMAGE_ATTACHMENT_RETRIES ||
              retryPending
            ) {
              return;
            }
            setRetryState({ url: displayUrl, attempts, pending: true });
          }}
        />
      </ExternalLink>
      <FileFooter attachment={attachment} displayUrl={displayUrl} />
    </Div>
  );
}

function VideoAttachment({
  attachment,
  displayUrl,
}: {
  attachment: FileAttachment;
  displayUrl: string | null;
}): JSX.Element {
  return (
    <Div className="rounded-xl overflow-hidden bg-black/80 border border-border/50">
      <Video
        src={displayUrl ?? ""}
        controls
        preload="metadata"
        className="w-full max-h-72 object-contain"
        style={{ display: "block" }}
      />
      <FileFooter attachment={attachment} displayUrl={displayUrl} />
    </Div>
  );
}

function AudioAttachment({
  attachment,
  displayUrl,
}: {
  attachment: FileAttachment;
  displayUrl: string | null;
}): JSX.Element {
  return (
    <Div className="rounded-xl bg-muted/30 border border-border/50 px-3 py-2.5">
      <Div className="flex items-center gap-2 mb-2">
        <Music className="h-4 w-4 text-primary/70 shrink-0" />
        <Span className="text-xs font-medium truncate flex-1">
          {attachment.filename}
        </Span>
        <Span className="text-xs text-muted-foreground shrink-0">
          {formatFileSize(attachment.size)}
        </Span>
        {displayUrl && (
          <ExternalLink
            href={displayUrl}
            download={attachment.filename}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 p-1 hover:bg-muted rounded transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
          </ExternalLink>
        )}
      </Div>
      <Audio
        src={displayUrl ?? ""}
        controls
        preload="metadata"
        className="w-full h-9"
        style={{ display: "block" }}
      />
    </Div>
  );
}

function GenericAttachment({
  attachment,
  displayUrl,
}: {
  attachment: FileAttachment;
  displayUrl: string | null;
}): JSX.Element {
  return (
    <Div className="rounded-xl bg-muted/30 border border-border/50">
      <FileFooter attachment={attachment} displayUrl={displayUrl} showIcon />
    </Div>
  );
}

function FileFooter({
  attachment,
  displayUrl,
  showIcon = false,
}: {
  attachment: FileAttachment;
  displayUrl: string | null;
  showIcon?: boolean;
}): JSX.Element {
  return (
    <Div className="flex items-center gap-2 px-3 py-2">
      {showIcon && (
        <FileTypeIcon
          mimeType={attachment.mimeType}
          className="text-muted-foreground shrink-0"
        />
      )}
      <Div className="flex-1 min-w-0">
        <Div className="text-xs font-medium truncate">
          {attachment.filename}
        </Div>
        <Div className="text-[10px] text-muted-foreground">
          {formatFileSize(attachment.size)}
        </Div>
      </Div>
      {displayUrl && (
        <ExternalLink
          href={displayUrl}
          download={attachment.filename}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 p-1.5 hover:bg-muted rounded-md transition-colors"
          title="Download"
        >
          <Download className="h-3.5 w-3.5" />
        </ExternalLink>
      )}
    </Div>
  );
}
