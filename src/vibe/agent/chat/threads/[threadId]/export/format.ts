/**
 * Thread export format: one structured JSON document plus a readable Markdown
 * transcript, built from the same thread + messages on the server (private,
 * shared, public threads) and in the browser (incognito threads).
 *
 * Pure module: no DB, no storage, no React. Safe on every platform.
 *
 * Secrets never leave through an export: provider replay blobs, vote
 * identities and client-only flags are dropped, secret-looking keys in tool
 * args/results are redacted, and inline `data:` payloads are replaced by a
 * size note.
 */

import { DefaultFolderId } from "next-vibe/core/execution-context";
import { type WidgetData, WidgetDataSchema } from "next-vibe/core/utils/json";
import { z } from "zod";

import type { ChatMessage } from "../../../db";
import { ChatMessageRole } from "../../../enum";

export const THREAD_EXPORT_FORMAT = "unbottled-thread-export" as const;
export const THREAD_EXPORT_VERSION = 1 as const;

/** A support attachment caps every string so one huge tool result can't bloat it. */
export const SUPPORT_EXPORT_MAX_FIELD_CHARS = 20_000;
/** Upper bound for a stored support attachment (serialized JSON). */
export const SUPPORT_EXPORT_MAX_CHARS = 5_000_000;
/** Code blocks in the Markdown transcript stay readable. */
const MARKDOWN_MAX_BLOCK_CHARS = 4_000;

/** Metadata keys that never belong in an export. */
const DROPPED_METADATA_KEYS = new Set<string>([
  "toolCall", // exported as its own field
  "reasoningSignature",
  "reasoningRedactedData",
  "voterIds",
  "voteDetails",
  "isOptimistic",
  "isLocalOnly",
  "hasOlderHistory",
  "hasNewerHistory",
  "newerAnchorId",
  "gapFillStatus",
  "isStreaming",
  "isTranscribing",
  "isUploadingAttachments",
  "argsText",
]);

const SECRET_KEYS = new Set<string>([
  "password",
  "passwd",
  "pwd",
  "secret",
  "token",
  "accesstoken",
  "refreshtoken",
  "idtoken",
  "sessiontoken",
  "apikey",
  "authorization",
  "auth",
  "cookie",
  "setcookie",
  "privatekey",
  "clientsecret",
  "bearer",
  "otp",
]);

const SECRET_SUFFIXES = [
  "password",
  "secret",
  "apikey",
  "privatekey",
  "accesstoken",
  "refreshtoken",
  "sessiontoken",
];

const REDACTED = "[redacted]";

export function isSecretKey(key: string): boolean {
  const normalized = key.toLowerCase().replaceAll(/[-_\s]/g, "");
  return (
    SECRET_KEYS.has(normalized) ||
    SECRET_SUFFIXES.some((suffix) => normalized.endsWith(suffix))
  );
}

interface SanitizeOptions {
  /** Truncate every string longer than this. Undefined = keep full length. */
  maxFieldChars?: number;
}

/** Long runs of pure base64 are inline file bytes, never readable text. */
const BASE64_BLOB = /^[A-Za-z0-9+/=\r\n]{1024,}$/;

function sanitizeString(value: string, options: SanitizeOptions): string {
  if (value.startsWith("data:") || BASE64_BLOB.test(value)) {
    // eslint-disable-next-line i18next/no-literal-string -- machine-readable export marker
    return `[inline data omitted: ${value.length} chars]`;
  }
  if (
    options.maxFieldChars !== undefined &&
    value.length > options.maxFieldChars
  ) {
    // eslint-disable-next-line i18next/no-literal-string -- machine-readable export marker
    return `${value.slice(0, options.maxFieldChars)}... [truncated ${value.length - options.maxFieldChars} chars]`;
  }
  return value;
}

/** Deep copy of a payload with secrets redacted, inline data dropped, dates as ISO strings. */
export function sanitizeExportValue(
  value: WidgetData,
  options: SanitizeOptions,
): WidgetData {
  if (value === undefined || value === null) {
    return null;
  }
  if (typeof value === "string") {
    return sanitizeString(value, options);
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString();
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeExportValue(item, options));
  }
  const out: { [key: string]: WidgetData } = {};
  for (const key of Object.keys(value)) {
    if (key === "__proto__" || !Object.hasOwn(value, key)) {
      continue;
    }
    const entry = value[key];
    if (entry === undefined) {
      continue;
    }
    out[key] = isSecretKey(key)
      ? REDACTED
      : sanitizeExportValue(entry, options);
  }
  return out;
}

const exportedMessageSchema = z.object({
  id: z.string(),
  parentId: z.string().nullable(),
  role: z.enum(ChatMessageRole),
  createdAt: z.string(),
  updatedAt: z.string(),
  authorName: z.string().nullable(),
  isAI: z.boolean(),
  model: z.string().nullable(),
  skill: z.string().nullable(),
  content: z.string().nullable(),
  error: z
    .object({
      type: z.string().nullable(),
      message: z.string().nullable(),
      code: z.string().nullable(),
    })
    .nullable(),
  toolCall: WidgetDataSchema,
  metadata: z.record(z.string(), WidgetDataSchema),
});

/**
 * Schema of a complete export document. The server re-validates every
 * client-built export (incognito support attachments) against it.
 */
export const threadExportDocumentSchema = z.object({
  format: z.literal(THREAD_EXPORT_FORMAT),
  version: z.literal(THREAD_EXPORT_VERSION),
  exportedAt: z.string(),
  thread: z.object({
    id: z.string(),
    title: z.string(),
    rootFolderId: z.enum(DefaultFolderId),
    folderId: z.string().nullable(),
    createdAt: z.string(),
    updatedAt: z.string(),
    defaultModel: z.string().nullable(),
    defaultSkill: z.string().nullable(),
  }),
  messageCount: z.number().int().nonnegative(),
  messages: z.array(exportedMessageSchema),
});

export type ThreadExportDocument = z.infer<typeof threadExportDocumentSchema>;
export type ThreadExportMessage = ThreadExportDocument["messages"][number];

export interface ThreadExportSource {
  id: string;
  title: string | null;
  rootFolderId: DefaultFolderId;
  folderId: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  defaultModel: string | null;
  defaultSkill: string | null;
}

function toIso(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toISOString();
}

/** Incognito attachments carry their file bytes in `data`: keep only the descriptor. */
function withoutInlineBytes(value: WidgetData): WidgetData {
  if (!Array.isArray(value)) {
    return value;
  }
  return value.map((item) => {
    if (
      item === null ||
      item === undefined ||
      typeof item !== "object" ||
      item instanceof Date ||
      Array.isArray(item)
    ) {
      return item;
    }
    return Object.fromEntries(
      Object.entries(item).filter(([key]) => key !== "data"),
    );
  });
}

function sanitizeMetadata(
  metadata: { [key: string]: WidgetData } | null,
  options: SanitizeOptions,
): { [key: string]: WidgetData } {
  const out: { [key: string]: WidgetData } = {};
  if (!metadata) {
    return out;
  }
  for (const key of Object.keys(metadata)) {
    if (
      key === "__proto__" ||
      DROPPED_METADATA_KEYS.has(key) ||
      !Object.hasOwn(metadata, key)
    ) {
      continue;
    }
    const entry =
      key === "attachments" ? withoutInlineBytes(metadata[key]) : metadata[key];
    if (entry === undefined) {
      continue;
    }
    out[key] = isSecretKey(key)
      ? REDACTED
      : sanitizeExportValue(entry, options);
  }
  return out;
}

function sanitizeToolCall(
  metadata: ChatMessage["metadata"],
  options: SanitizeOptions,
): WidgetData {
  const toolCall = metadata?.toolCall;
  if (!toolCall) {
    return null;
  }
  const rest: { [key: string]: WidgetData } = Object.fromEntries(
    Object.entries(toolCall).filter(([key]) => key !== "argsText"),
  );
  return sanitizeExportValue(rest, options);
}

export function buildThreadExport(
  thread: ThreadExportSource,
  messages: readonly ChatMessage[],
  options: SanitizeOptions & { exportedAt?: Date } = {},
): ThreadExportDocument {
  const sorted = messages.toSorted(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );
  const exported: ThreadExportMessage[] = sorted.map((message) => ({
    id: message.id,
    parentId: message.parentId,
    role: message.role,
    createdAt: toIso(message.createdAt),
    updatedAt: toIso(message.updatedAt),
    authorName: message.authorName,
    isAI: message.isAI,
    model: message.model,
    skill: message.skill,
    content:
      message.content === null
        ? null
        : sanitizeString(message.content, options),
    error:
      message.errorType || message.errorMessage || message.errorCode
        ? {
            type: message.errorType,
            message: message.errorMessage,
            code: message.errorCode,
          }
        : null,
    toolCall: sanitizeToolCall(message.metadata, options),
    metadata: sanitizeMetadata(message.metadata, options),
  }));
  return {
    format: THREAD_EXPORT_FORMAT,
    version: THREAD_EXPORT_VERSION,
    exportedAt: (options.exportedAt ?? new Date()).toISOString(),
    thread: {
      id: thread.id,
      title: thread.title ?? "",
      rootFolderId: thread.rootFolderId,
      folderId: thread.folderId,
      createdAt: toIso(thread.createdAt),
      updatedAt: toIso(thread.updatedAt),
      defaultModel: thread.defaultModel,
      defaultSkill: thread.defaultSkill,
    },
    messageCount: exported.length,
    messages: exported,
  };
}

/**
 * Re-sanitize a document that came from a client: a browser is never
 * trusted to have stripped secrets or capped sizes.
 */
export function resanitizeThreadExport(
  doc: ThreadExportDocument,
  options: SanitizeOptions,
): ThreadExportDocument {
  return {
    ...doc,
    thread: {
      ...doc.thread,
      title: sanitizeString(doc.thread.title, options),
    },
    messageCount: doc.messages.length,
    messages: doc.messages.map((message) => ({
      ...message,
      content:
        message.content === null
          ? null
          : sanitizeString(message.content, options),
      toolCall: sanitizeExportValue(message.toolCall, options),
      metadata: sanitizeMetadata(message.metadata, options),
    })),
  };
}

/**
 * Serialized export that fits `maxChars`, keeping the newest messages when the
 * full thread is too large (the problem is almost always at the end).
 * Null when even the last few messages do not fit.
 */
export function fitThreadExport(
  doc: ThreadExportDocument,
  maxChars: number,
): string | null {
  const full = JSON.stringify(doc);
  if (full.length <= maxChars) {
    return full;
  }
  for (const keep of [200, 50, 10]) {
    const messages = doc.messages.slice(-keep);
    const trimmed = JSON.stringify({
      ...doc,
      messageCount: messages.length,
      messages,
    });
    if (trimmed.length <= maxChars) {
      return trimmed;
    }
  }
  return null;
}

/** Localized labels for the Markdown transcript (built from the caller's `t`). */
export interface ThreadExportMarkdownLabels {
  untitled: string;
  threadId: string;
  folder: string;
  created: string;
  updated: string;
  exported: string;
  messages: string;
  roles: Record<ChatMessageRole, string>;
  model: string;
  toolCall: string;
  arguments: string;
  result: string;
  error: string;
  folderNames: Record<DefaultFolderId, string>;
}

function codeBlock(value: WidgetData): string {
  const text =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
  const clipped =
    text.length > MARKDOWN_MAX_BLOCK_CHARS
      ? `${text.slice(0, MARKDOWN_MAX_BLOCK_CHARS)}\n...`
      : text;
  // eslint-disable-next-line i18next/no-literal-string -- Markdown syntax
  return `\`\`\`json\n${clipped}\n\`\`\``;
}

function formatTimestamp(iso: string): string {
  // eslint-disable-next-line i18next/no-literal-string -- ISO timestamp in UTC
  return `${iso.replace("T", " ").slice(0, 19)} UTC`;
}

function readField(value: WidgetData, key: string): WidgetData {
  if (
    value === null ||
    value === undefined ||
    typeof value !== "object" ||
    value instanceof Date ||
    Array.isArray(value) ||
    !Object.hasOwn(value, key)
  ) {
    return undefined;
  }
  return value[key];
}

/* eslint-disable i18next/no-literal-string -- Markdown syntax only; every word comes from labels */
export function renderThreadExportMarkdown(
  doc: ThreadExportDocument,
  labels: ThreadExportMarkdownLabels,
): string {
  const lines: string[] = [];
  lines.push(`# ${doc.thread.title || labels.untitled}`, "");
  lines.push(`- ${labels.threadId}: \`${doc.thread.id}\``);
  lines.push(
    `- ${labels.folder}: ${labels.folderNames[doc.thread.rootFolderId]}`,
  );
  lines.push(`- ${labels.created}: ${formatTimestamp(doc.thread.createdAt)}`);
  lines.push(`- ${labels.updated}: ${formatTimestamp(doc.thread.updatedAt)}`);
  lines.push(`- ${labels.exported}: ${formatTimestamp(doc.exportedAt)}`);
  lines.push(`- ${labels.messages}: ${doc.messageCount}`, "");

  for (const message of doc.messages) {
    lines.push("---", "");
    const heading = [labels.roles[message.role]];
    if (message.model) {
      heading.push(`${labels.model}: ${message.model}`);
    }
    heading.push(formatTimestamp(message.createdAt));
    lines.push(`### ${heading.join(" · ")}`, "");

    if (message.content) {
      lines.push(message.content, "");
    }

    if (message.toolCall !== null && message.toolCall !== undefined) {
      const toolName = readField(message.toolCall, "toolName");
      lines.push(
        `**${labels.toolCall}:** \`${typeof toolName === "string" ? toolName : "?"}\``,
        "",
      );
      const args = readField(message.toolCall, "args");
      if (args !== undefined && args !== null) {
        lines.push(`${labels.arguments}:`, "", codeBlock(args), "");
      }
      const result = readField(message.toolCall, "result");
      if (result !== undefined && result !== null) {
        lines.push(`${labels.result}:`, "", codeBlock(result), "");
      }
      const toolError = readField(message.toolCall, "error");
      if (toolError !== undefined && toolError !== null) {
        lines.push(`${labels.error}:`, "", codeBlock(toolError), "");
      }
    }

    if (message.error) {
      const parts = [
        message.error.type,
        message.error.code,
        message.error.message,
      ]
        .filter((part): part is string => Boolean(part))
        .join(" | ");
      lines.push(`> **${labels.error}:** ${parts}`, "");
    }
  }
  return `${lines.join("\n").trimEnd()}\n`;
}
/* eslint-enable i18next/no-literal-string */

/** `thread-<slug>-<id8>.json` / `.md`: stable and safe on every filesystem. */
export function threadExportFileBaseName(doc: ThreadExportDocument): string {
  const slug = doc.thread.title
    .toLowerCase()
    .normalize("NFKD")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-+|-+$/g, "")
    .slice(0, 48);
  const id = doc.thread.id.slice(0, 8);
  // eslint-disable-next-line i18next/no-literal-string -- file name
  return slug ? `thread-${slug}-${id}` : `thread-${id}`;
}
