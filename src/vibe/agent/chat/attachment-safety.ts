/**
 * Message attachments are partly client-written data: the POST messages
 * endpoint stores the metadata a caller sends, and legacy rows still carry
 * inline base64. Viewers of shared and public threads render other people's
 * attachments, so neither the stored bytes nor their declared type are
 * trusted.
 */

import type { MessageMetadata } from "./db";

type StoredAttachment = NonNullable<MessageMetadata["attachments"]>[number];

/**
 * Types a browser shows from a same-origin blob: URL without running script.
 * An `image/svg+xml` or `text/html` blob opened in a tab executes as our own
 * origin, so every other type is downgraded to a plain download.
 */
const INLINE_RENDERABLE_TYPE =
  /^(?:image\/(?:png|jpe?g|gif|webp|avif|bmp)|audio\/[a-z0-9.+-]+|video\/[a-z0-9.+-]+)$/;

/** The type to give a blob built from an attachment's inline bytes. */
export function inlineAttachmentMimeType(mimeType: string): string {
  const mediaType = mimeType.split(";", 1)[0]?.trim().toLowerCase() ?? "";
  return INLINE_RENDERABLE_TYPE.test(mediaType)
    ? mediaType
    : "application/octet-stream";
}

/**
 * Filter attachment URLs to safe navigable schemes. Persisted attachments may
 * only use root-relative paths (`/api/...`) or `http(s):` URLs; client-side
 * optimistic previews may also use `blob:`. Rejects `javascript:`, `data:`,
 * `vbscript:`, `file:`, and protocol-relative `//` URLs.
 */
export function safeAttachmentUrl(
  url: string | undefined,
  options?: { allowBlob?: boolean },
): string | null {
  if (!url) {
    return null;
  }
  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.startsWith("/")) {
    return trimmed.startsWith("//") || trimmed.startsWith("/\\")
      ? null
      : trimmed;
  }
  const parsed = URL.parse(trimmed);
  if (!parsed) {
    return null;
  }
  if (parsed.protocol === "https:" || parsed.protocol === "http:") {
    return trimmed;
  }
  if (options?.allowBlob && parsed.protocol === "blob:") {
    return trimmed;
  }
  return null;
}

/**
 * Metadata as persisted: attachments keep their stored fields only. Bytes
 * live in storage behind the access-checked file route, never in the row, and
 * unsafe URL schemes are cleared so posted metadata cannot inject links.
 */
export function withoutAttachmentBytes(
  metadata: MessageMetadata | undefined,
): MessageMetadata {
  if (!metadata) {
    return {};
  }
  if (!Array.isArray(metadata.attachments)) {
    return metadata;
  }
  return {
    ...metadata,
    attachments: metadata.attachments.flatMap(
      (attachment: StoredAttachment | null): StoredAttachment[] =>
        attachment && typeof attachment === "object"
          ? [
              {
                id: attachment.id,
                url: safeAttachmentUrl(attachment.url) ?? "",
                filename: attachment.filename,
                mimeType: attachment.mimeType,
                size: attachment.size,
              },
            ]
          : [],
    ),
  };
}
