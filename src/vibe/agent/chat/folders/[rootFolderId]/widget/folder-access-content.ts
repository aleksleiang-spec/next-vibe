import { DefaultFolderId } from "next-vibe/core/execution-context";

import type { FolderByIdT, FolderByIdTranslationKey } from "../i18n";

interface FolderAccessContentKeys {
  readonly title: FolderByIdTranslationKey;
  readonly explanation: FolderByIdTranslationKey;
  readonly folderName: FolderByIdTranslationKey;
}

/**
 * Exhaustive map from every root folder ID to its modal translation keys.
 * Adding a new DefaultFolderId without entries here fails the type check.
 */
export const FOLDER_ACCESS_CONTENT = {
  [DefaultFolderId.PRIVATE]: {
    title: "widget.accessModal.privateTitle",
    explanation: "widget.accessModal.privateExplanation",
    folderName: "widget.common.privateChats",
  },
  [DefaultFolderId.SHARED]: {
    title: "widget.accessModal.sharedTitle",
    explanation: "widget.accessModal.sharedExplanation",
    folderName: "widget.common.sharedChats",
  },
  [DefaultFolderId.PUBLIC]: {
    title: "widget.accessModal.publicTitle",
    explanation: "widget.accessModal.publicExplanation",
    folderName: "widget.common.publicChats",
  },
  [DefaultFolderId.INCOGNITO]: {
    title: "widget.accessModal.incognitoTitle",
    explanation: "widget.accessModal.incognitoExplanation",
    folderName: "widget.common.incognitoChats",
  },
  [DefaultFolderId.BACKGROUND]: {
    title: "widget.accessModal.backgroundTitle",
    explanation: "widget.accessModal.backgroundExplanation",
    folderName: "widget.common.backgroundChats",
  },
  [DefaultFolderId.REMOTE]: {
    title: "widget.accessModal.remoteTitle",
    explanation: "widget.accessModal.remoteExplanation",
    folderName: "widget.common.remoteChats",
  },
} as const satisfies Record<DefaultFolderId, FolderAccessContentKeys>;

/**
 * Resolve localized modal copy for a root folder.
 */
export function getFolderAccessContent(
  folderId: DefaultFolderId,
  t: FolderByIdT,
): {
  title: string;
  explanation: string;
  folderName: string;
} {
  const keys = FOLDER_ACCESS_CONTENT[folderId];
  return {
    title: t(keys.title),
    explanation: t(keys.explanation),
    folderName: t(keys.folderName),
  };
}
