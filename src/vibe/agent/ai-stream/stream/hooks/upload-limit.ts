/**
 * Client-side body size guard for the stream POST.
 *
 * Bodies above MAX_REQUEST_BODY_BYTES are truncated by the Next.js proxy, so
 * the server parses nothing and reports every field as missing (prod
 * 2026-11-18: 47 MB and 138 MB attachments surfaced as "rootFolderId: Invalid
 * option"). Checked before the request goes out.
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { scopedTranslation as sharedScopedTranslation } from "next-vibe/core/i18n/shared";
import {
  bytesToMegabytes,
  getOversizedUploadBytes,
  MAX_UPLOAD_BYTES,
  MAX_UPLOAD_MEGABYTES,
} from "next-vibe/core/route/body-limit";

import type { ChatMessage } from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";

interface UploadSizeInput {
  attachments?: ReadonlyArray<{ size: number }> | null;
  audioInput?: { file?: { size: number } | null } | null;
  messageHistory?: readonly ChatMessage[] | null;
  content?: string | null;
}

/**
 * Walk the active incognito branch (oldest first), drop client-only error or
 * optimistic bubbles, and trim to the last successful compacting message so
 * the client wire payload matches the server's own context window.
 */
export function selectIncognitoBranchHistory(
  threadMessages: readonly ChatMessage[],
  parentMessageId: string | null,
): ChatMessage[] {
  if (!parentMessageId || threadMessages.length === 0) {
    return [];
  }
  const messageMap = new Map(threadMessages.map((msg) => [msg.id, msg]));
  const branch: ChatMessage[] = [];
  const visited = new Set<string>();
  let currentId: string | null = parentMessageId;

  while (currentId && !visited.has(currentId)) {
    visited.add(currentId);
    const msg = messageMap.get(currentId);
    if (!msg) {
      break;
    }
    branch.push(msg);
    currentId = msg.parentId;
  }

  branch.reverse();
  const filtered = branch.filter(
    (msg) =>
      msg.role !== ChatMessageRole.ERROR &&
      msg.metadata?.isLocalOnly !== true &&
      msg.metadata?.isOptimistic !== true,
  );
  const lastSuccessfulCompactingIdx = filtered.findLastIndex(
    (msg) =>
      msg.metadata?.isCompacting === true &&
      msg.metadata.compactingFailed !== true,
  );
  return lastSuccessfulCompactingIdx >= 0
    ? filtered.slice(lastSuccessfulCompactingIdx)
    : filtered;
}

/**
 * Fit an incognito wire `messageHistory` inside `maxBytes` without mutating
 * cached/IndexedDB messages.
 *
 * Incognito turns store base64 `attachment.data` locally so thumbnails keep
 * rendering, but a single ~24 MB upload becomes ~32 MB of base64 in history
 * and permanently blocks every later text message (`UQNC6zvA6T06_p_R`,
 * `LIFC96tdo7ABI82u`, `IHp7UoI4FR--o9d5`). Strip `attachment.data` from the
 * wire copy only — first where a cached text variant already exists, then
 * oldest-first — leaving metadata and local IndexedDB intact.
 */
export function fitIncognitoMessageHistoryToBodyLimit(
  data: UploadSizeInput,
  maxBytes: number = MAX_UPLOAD_BYTES,
): {
  messageHistory: ChatMessage[];
  trimmedInlineAttachments: number;
  trimmedBytes: number;
} {
  const history = data.messageHistory ?? [];
  if (history.length === 0) {
    return {
      messageHistory: [],
      trimmedInlineAttachments: 0,
      trimmedBytes: 0,
    };
  }
  const files = [...(data.attachments ?? []), data.audioInput?.file];
  if (getOversizedUploadBytes(files) !== null) {
    return {
      messageHistory: [...history],
      trimmedInlineAttachments: 0,
      trimmedBytes: 0,
    };
  }

  const uploadBytes = files.reduce(
    (total, file) => total + (file?.size ?? 0),
    0,
  );
  const contentBytes = data.content ? jsonBytes(data.content) : 0;
  const messageSizes = history.map((message) => jsonBytes(message));
  let historyBytes = history.length + 1;
  for (const size of messageSizes) {
    historyBytes += size;
  }

  if (uploadBytes + contentBytes + historyBytes <= maxBytes) {
    return {
      messageHistory: [...history],
      trimmedInlineAttachments: 0,
      trimmedBytes: 0,
    };
  }

  const nextHistory: ChatMessage[] = [...history];
  let trimmedInlineAttachments = 0;
  let trimmedBytes = 0;

  const stripMessageInlineAttachments = (
    index: number,
    onlyWithCachedTextVariant: boolean,
  ): void => {
    const message = nextHistory[index];
    const attachments = message?.metadata?.attachments;
    if (!message || !attachments || attachments.length === 0) {
      return;
    }
    if (onlyWithCachedTextVariant) {
      const hasCachedText = message.metadata?.variants?.some(
        (variant) => variant.modality === "text" && Boolean(variant.content),
      );
      if (!hasCachedText) {
        return;
      }
    }
    let strippedCount = 0;
    const nextAttachments = attachments.map((attachment) => {
      if (!attachment.data) {
        return attachment;
      }
      strippedCount++;
      return {
        id: attachment.id,
        url: attachment.url,
        filename: attachment.filename,
        mimeType: attachment.mimeType,
        size: attachment.size,
      };
    });
    if (strippedCount === 0) {
      return;
    }
    const updatedMessage: ChatMessage = {
      ...message,
      metadata: {
        ...message.metadata,
        attachments: nextAttachments,
      },
    };
    const nextBytes = jsonBytes(updatedMessage);
    const savedBytes = Math.max(
      0,
      (messageSizes[index] ?? nextBytes) - nextBytes,
    );
    nextHistory[index] = updatedMessage;
    messageSizes[index] = nextBytes;
    historyBytes -= savedBytes;
    trimmedBytes += savedBytes;
    trimmedInlineAttachments += strippedCount;
  };

  for (let i = 0; i < nextHistory.length; i++) {
    if (uploadBytes + contentBytes + historyBytes <= maxBytes) {
      break;
    }
    stripMessageInlineAttachments(i, true);
  }
  for (let i = 0; i < nextHistory.length; i++) {
    if (uploadBytes + contentBytes + historyBytes <= maxBytes) {
      break;
    }
    stripMessageInlineAttachments(i, false);
  }

  return {
    messageHistory: nextHistory,
    trimmedInlineAttachments,
    trimmedBytes,
  };
}

export function getUploadTooLargeMessage(
  uploadBytes: number,
  locale: CountryLanguage,
): string {
  const { t } = sharedScopedTranslation.scopedT(locale);
  const formatMegabytes = new Intl.NumberFormat(toIntlLocale(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  // Round the refused total up so a file just above the cap cannot appear
  // to have the same size as the cap.
  const bytesPerMegabyte = 1024 * 1024;
  const roundedUploadMegabytes =
    Math.ceil((uploadBytes * 10) / bytesPerMegabyte) / 10;
  return t("errors.uploadTooLargeDetail", {
    size: formatMegabytes.format(roundedUploadMegabytes),
    limit: formatMegabytes.format(MAX_UPLOAD_BYTES / bytesPerMegabyte),
  });
}

/** Report oversized new files or serialized incognito history before sending. */
export function getStreamBodyLimitFailure(
  data: UploadSizeInput,
  locale: CountryLanguage,
): {
  message: string;
  uploadBytes: number;
  historyBytes: number;
  contentBytes: number;
  historySizeDetail?: {
    largestMessageBytes: number;
    largestMessageRole: ChatMessage["role"] | undefined;
    inlineAttachmentBytes: number;
    inlineAttachmentCount: number;
  };
} | null {
  const files = [...(data.attachments ?? []), data.audioInput?.file];
  const oversizedUpload = getOversizedUploadBytes(files);
  if (oversizedUpload !== null) {
    return {
      message: getUploadTooLargeMessage(oversizedUpload, locale),
      uploadBytes: oversizedUpload,
      historyBytes: 0,
      contentBytes: 0,
    };
  }
  // The wire's JSON includes old inline attachments as well as today's
  // separate multipart File objects. Size one entry at a time to avoid
  // materializing a second copy of the complete request in the browser.
  const uploadBytes = files.reduce(
    (total, file) => total + (file?.size ?? 0),
    0,
  );
  const contentBytes = data.content ? jsonBytes(data.content) : 0;
  const history = data.messageHistory ?? [];
  let historyBytes = history.length > 0 ? history.length + 1 : 0;
  let largestMessageBytes = 0;
  let largestMessageRole: ChatMessage["role"] | undefined;
  for (const message of history) {
    const bytes = jsonBytes(message);
    historyBytes += bytes;
    if (bytes > largestMessageBytes) {
      largestMessageBytes = bytes;
      largestMessageRole = message.role;
    }
  }
  const totalBytes = uploadBytes + contentBytes + historyBytes;
  if (totalBytes > MAX_UPLOAD_BYTES) {
    const { t } = sharedScopedTranslation.scopedT(locale);
    let inlineAttachmentBytes = 0;
    let inlineAttachmentCount = 0;
    for (const message of history) {
      for (const attachment of message.metadata?.attachments ?? []) {
        if (attachment.data) {
          inlineAttachmentBytes += attachment.data.length;
          inlineAttachmentCount++;
        }
      }
    }
    return {
      message: t("errors.streamBodyTooLargeDetail", {
        size: bytesToMegabytes(totalBytes),
        limit: MAX_UPLOAD_MEGABYTES,
      }),
      uploadBytes,
      historyBytes,
      contentBytes,
      historySizeDetail: {
        largestMessageBytes,
        largestMessageRole,
        inlineAttachmentBytes,
        inlineAttachmentCount,
      },
    };
  }
  return null;
}

function jsonBytes(value: ChatMessage | string): number {
  const serialized = JSON.stringify(value);
  if (!/[^\u0020-\u007e]/.test(serialized)) {
    return serialized.length;
  }
  return new TextEncoder().encode(serialized).length;
}
