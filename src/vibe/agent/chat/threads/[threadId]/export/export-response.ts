/**
 * Turns an export document into the endpoint response (JSON + Markdown +
 * file names). Shared by the server repository and the incognito client
 * repository so both paths return the identical shape.
 */

import { DefaultFolderId } from "next-vibe/core/execution-context";

import { ChatMessageRole } from "../../../enum";
import type { ThreadExportResponseOutput } from "./definition";
import {
  renderThreadExportMarkdown,
  type ThreadExportDocument,
  threadExportFileBaseName,
  type ThreadExportMarkdownLabels,
} from "./format";
import type { ThreadExportT } from "./i18n";

export function threadExportMarkdownLabels(
  t: ThreadExportT,
): ThreadExportMarkdownLabels {
  return {
    untitled: t("markdown.untitled"),
    threadId: t("markdown.threadId"),
    folder: t("markdown.folder"),
    created: t("markdown.created"),
    updated: t("markdown.updated"),
    exported: t("markdown.exported"),
    messages: t("markdown.messages"),
    model: t("markdown.model"),
    toolCall: t("markdown.toolCall"),
    arguments: t("markdown.arguments"),
    result: t("markdown.result"),
    error: t("markdown.error"),
    roles: {
      [ChatMessageRole.USER]: t("markdown.roles.user"),
      [ChatMessageRole.ASSISTANT]: t("markdown.roles.assistant"),
      [ChatMessageRole.SYSTEM]: t("markdown.roles.system"),
      [ChatMessageRole.TOOL]: t("markdown.roles.tool"),
      [ChatMessageRole.ERROR]: t("markdown.roles.error"),
    },
    folderNames: {
      [DefaultFolderId.PRIVATE]: t("markdown.folders.private"),
      [DefaultFolderId.SHARED]: t("markdown.folders.shared"),
      [DefaultFolderId.PUBLIC]: t("markdown.folders.public"),
      [DefaultFolderId.INCOGNITO]: t("markdown.folders.incognito"),
      [DefaultFolderId.BACKGROUND]: t("markdown.folders.background"),
      [DefaultFolderId.REMOTE]: t("markdown.folders.remote"),
    },
  };
}

export function buildThreadExportResponse(
  doc: ThreadExportDocument,
  t: ThreadExportT,
): ThreadExportResponseOutput {
  const base = threadExportFileBaseName(doc);
  return {
    title: doc.thread.title || t("markdown.untitled"),
    messageCount: doc.messageCount,
    json: JSON.stringify(doc, null, 2),
    // eslint-disable-next-line i18next/no-literal-string -- file extension
    jsonFilename: `${base}.json`,
    markdown: renderThreadExportMarkdown(doc, threadExportMarkdownLabels(t)),
    // eslint-disable-next-line i18next/no-literal-string -- file extension
    markdownFilename: `${base}.md`,
  };
}
