import "server-only";

/**
 * Threads Virtual Mount
 * Renders chat threads as markdown files at /threads/<rootFolder>/<folder>/<thread>.md
 */
import { and, count as drizzleCount, desc, eq, isNull } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { db } from "next-vibe/database";

import { isDefaultFolderId } from "../../chat/config";
import {
  CHAT_MESSAGE_COLUMNS,
  chatFolders,
  type ChatMessage,
  chatMessages,
  chatThreads,
} from "../../chat/db";
import { ChatMessageRole } from "../../chat/enum";
import { isUuid } from "../../chat/slugify";
import type { VirtualListEntry, VirtualReadResult } from "./resolver";

const ROOT_FOLDERS: readonly DefaultFolderId[] = [
  DefaultFolderId.PRIVATE,
  DefaultFolderId.SHARED,
  DefaultFolderId.PUBLIC,
  DefaultFolderId.BACKGROUND,
];

/**
 * Slugify a thread title for use as a filename
 */
function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replaceAll(/^-|-$/g, "")
      .slice(0, 60) || "untitled"
  );
}

/** Messages a thread file shows: the newest ones. */
export const THREAD_FILE_MESSAGE_LIMIT = 100;

type ThreadFileMessage = Pick<
  ChatMessage,
  "role" | "content" | "model" | "metadata" | "createdAt"
>;

/**
 * Markdown lines for a thread file. `messages` are the newest rows, oldest
 * first; `total` is the thread's message count, so a cut is stated instead of
 * looking like the end of the thread. Empty assistant placeholders (the row
 * between sequential tool calls) are skipped: rendered, they were bare
 * headers that read as phantom turns. Error rows (a stopped generation)
 * are shown, so an interruption is visible in the log.
 */
export function renderThreadMessages(
  messages: readonly ThreadFileMessage[],
  total: number,
): string[] {
  const messageLines: string[] = [];
  const omitted = total - messages.length;
  if (omitted > 0) {
    messageLines.push(
      `\n*[${String(omitted)} earlier messages not shown. This file holds the latest ${String(messages.length)} of ${String(total)}.]*`,
    );
  }
  for (const msg of messages) {
    const timestamp = msg.createdAt
      .toISOString()
      .slice(0, 16)
      .replace("T", " ");

    if (msg.role === ChatMessageRole.USER) {
      messageLines.push(`\n**User** (${timestamp}):\n${msg.content ?? ""}`);
    } else if (msg.role === ChatMessageRole.ASSISTANT) {
      const content = msg.content ?? "";
      if (!content.trim()) {
        continue;
      }
      const model = msg.model ? ` [${msg.model}]` : "";
      messageLines.push(`\n**Assistant**${model} (${timestamp}):\n${content}`);
    } else if (msg.role === ChatMessageRole.TOOL) {
      const toolCall = msg.metadata?.toolCall;
      if (toolCall) {
        const argsStr = toolCall.args
          ? JSON.stringify(toolCall.args, null, 2)
          : "";
        const resultStr = toolCall.result
          ? typeof toolCall.result === "string"
            ? toolCall.result
            : JSON.stringify(toolCall.result, null, 2)
          : "";
        messageLines.push(
          `\n**Tool** \`${toolCall.toolName ?? "unknown"}\` (${timestamp}):\n\`\`\`\n${argsStr}\n\`\`\`\nResult:\n\`\`\`\n${resultStr}\n\`\`\``,
        );
      }
    } else if (msg.role === ChatMessageRole.SYSTEM) {
      messageLines.push(`\n*[System]* (${timestamp}):\n${msg.content ?? ""}`);
    } else if (msg.role === ChatMessageRole.ERROR && msg.content) {
      messageLines.push(`\n*[Error]* (${timestamp}):\n${msg.content}`);
    }
  }
  return messageLines;
}

/**
 * Read a thread rendered as markdown.
 * Path formats:
 *   /threads/private/<threadId>.md
 *   /threads/private/<folderId>/<threadId>.md
 */
export async function readThreadPath(
  userId: string,
  path: string,
): Promise<VirtualReadResult | null> {
  // Extract the thread ID from the path - it's always the last segment ending in .md
  const segments = path.split("/").filter(Boolean);
  // threads / rootFolder / [folder /] threadId.md
  if (segments.length < 3) {
    return null;
  }

  const lastSegment = segments[segments.length - 1];
  if (!lastSegment) {
    return null;
  }

  // The threadId is the UUID at the END of the filename: "<slug>-<threadId>.md".
  // Anchor to the tail (before the optional .md) so a UUID embedded in the slug
  // (from a title that contained one) cannot shadow the real threadId.
  const uuidMatch = lastSegment.match(
    /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:\.md)?$/i,
  );

  if (!uuidMatch) {
    return null;
  }

  const threadId = uuidMatch[1];
  const thread = await db
    .select()
    .from(chatThreads)
    .where(and(eq(chatThreads.id, threadId), eq(chatThreads.userId, userId)))
    .limit(1)
    .then((rows) => rows[0]);

  if (!thread) {
    return null;
  }

  // The NEWEST messages, rendered oldest first. Ordering ascending with a
  // limit rendered the first 100 rows: on a long thread the file ended
  // hours before the latest turn (prod 2026-12-06: the log stopped at
  // 20:18 while the thread ran until 20:27, so the model "found" turns
  // missing and blamed the loop).
  const [newest, [totals]] = await Promise.all([
    db
      .select(CHAT_MESSAGE_COLUMNS)
      .from(chatMessages)
      .where(eq(chatMessages.threadId, threadId))
      .orderBy(desc(chatMessages.createdAt))
      .limit(THREAD_FILE_MESSAGE_LIMIT),
    db
      .select({ total: drizzleCount() })
      .from(chatMessages)
      .where(eq(chatMessages.threadId, threadId)),
  ]);
  const messages = newest.toReversed();

  // Build markdown
  const frontmatterLines = [
    "---",
    `threadId: "${thread.id}"`,
    `title: "${(thread.title ?? "Untitled").replaceAll('"', '\\"')}"`,
  ];

  if (thread.defaultModel) {
    frontmatterLines.push(`model: "${thread.defaultModel}"`);
  }
  if (thread.defaultSkill) {
    frontmatterLines.push(`skill: "${thread.defaultSkill}"`);
  }
  if (thread.tags && thread.tags.length > 0) {
    frontmatterLines.push(`tags: [${thread.tags.join(", ")}]`);
  }
  frontmatterLines.push(
    `status: "${thread.status}"`,
    `rootFolder: "${thread.rootFolderId}"`,
    `created: "${thread.createdAt.toISOString()}"`,
    `updated: "${thread.updatedAt.toISOString()}"`,
    "---",
  );

  const messageLines = renderThreadMessages(messages, totals?.total ?? 0);

  const content = `${frontmatterLines.join("\n")}\n${messageLines.join("\n")}`;

  return {
    content,
    nodeType: "file",
    updatedAt: thread.updatedAt.toISOString(),
  };
}

/**
 * List threads/folders at a virtual path
 */
export async function listThreadPath(
  userId: string,
  path: string,
): Promise<VirtualListEntry[]> {
  if (path === "/threads") {
    // List root folders
    return ROOT_FOLDERS.map((id) => ({
      name: id,
      path: `/threads/${id}`,
      nodeType: "dir" as const,
      size: null,
      updatedAt: new Date().toISOString(),
    }));
  }

  // /threads/<rootFolder>
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 2) {
    const rootFolderSegment = segments[1];
    if (!isDefaultFolderId(rootFolderSegment)) {
      return [];
    }
    const rootFolderId = rootFolderSegment;

    // Get subfolders at root level
    const folders = await db
      .select()
      .from(chatFolders)
      .where(
        and(
          eq(chatFolders.userId, userId),
          eq(chatFolders.rootFolderId, rootFolderId),
          isNull(chatFolders.parentId),
        ),
      )
      .orderBy(chatFolders.sortOrder);

    // Get threads at root level (no folder)
    const threads = await db
      .select()
      .from(chatThreads)
      .where(
        and(
          eq(chatThreads.userId, userId),
          eq(chatThreads.rootFolderId, rootFolderId),
          isNull(chatThreads.folderId),
        ),
      )
      .orderBy(desc(chatThreads.updatedAt));

    const entries: VirtualListEntry[] = [];

    for (const folder of folders) {
      entries.push({
        name: folder.name,
        path: `/threads/${rootFolderId}/${folder.id}`,
        nodeType: "dir",
        size: null,
        updatedAt: folder.updatedAt.toISOString(),
      });
    }

    for (const thread of threads) {
      const slug = slugify(thread.title ?? "untitled");
      entries.push({
        name: `${slug}-${thread.id}.md`,
        path: `/threads/${rootFolderId}/${slug}-${thread.id}.md`,
        nodeType: "file",
        size: null,
        updatedAt: thread.updatedAt.toISOString(),
      });
    }

    return entries;
  }

  // /threads/<rootFolder>/<folderId> - list threads in a subfolder
  if (segments.length === 3) {
    if (!isDefaultFolderId(segments[1])) {
      return [];
    }
    const rootFolderId = segments[1];
    const folderId = segments[2];
    if (!isUuid(folderId)) {
      return [];
    }

    // Get threads in this folder
    const threads = await db
      .select()
      .from(chatThreads)
      .where(
        and(
          eq(chatThreads.userId, userId),
          eq(chatThreads.rootFolderId, rootFolderId),
          eq(chatThreads.folderId, folderId),
        ),
      )
      .orderBy(desc(chatThreads.updatedAt));

    // Get subfolders
    const subfolders = await db
      .select()
      .from(chatFolders)
      .where(
        and(eq(chatFolders.userId, userId), eq(chatFolders.parentId, folderId)),
      )
      .orderBy(chatFolders.sortOrder);

    const entries: VirtualListEntry[] = [];

    for (const folder of subfolders) {
      entries.push({
        name: folder.name,
        path: `/threads/${rootFolderId}/${folderId}/${folder.id}`,
        nodeType: "dir",
        size: null,
        updatedAt: folder.updatedAt.toISOString(),
      });
    }

    for (const thread of threads) {
      const slug = slugify(thread.title ?? "untitled");
      entries.push({
        name: `${slug}-${thread.id}.md`,
        path: `/threads/${rootFolderId}/${folderId}/${slug}-${thread.id}.md`,
        nodeType: "file",
        size: null,
        updatedAt: thread.updatedAt.toISOString(),
      });
    }

    return entries;
  }

  return [];
}

/**
 * Get thread counts by root folder
 */
export async function getThreadCounts(
  userId: string,
): Promise<{ total: number; byRoot: Record<string, number> }> {
  const rows = await db
    .select({
      rootFolderId: chatThreads.rootFolderId,
      count: drizzleCount(),
    })
    .from(chatThreads)
    .where(eq(chatThreads.userId, userId))
    .groupBy(chatThreads.rootFolderId);

  let total = 0;
  const byRoot: Record<string, number> = {};
  for (const row of rows) {
    byRoot[row.rootFolderId] = row.count;
    total += row.count;
  }

  return { total, byRoot };
}
