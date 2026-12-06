"use client";

import type { DefaultFolderId } from "next-vibe/core/execution-context";
import type { JSX, ReactNode } from "react";
import { useMemo } from "react";

import { ChatBootContext, type ChatBootValue } from "./context";

/**
 * Chat boot provider props
 */
interface ChatBootProviderProps extends Omit<
  ChatBootValue,
  | "initialRootFolderId"
  | "initialThreadId"
  | "initialSubFolderContentsData"
  | "initialSubFolderId"
> {
  children: ReactNode;
  /** Active thread ID from URL (null if none) */
  activeThreadId: string | null;
  /** Current root folder ID from URL */
  currentRootFolderId: DefaultFolderId;
  /** Current subfolder ID from URL (null if none) */
  currentSubFolderId: string | null;
  initialSubFolderContentsData?: ChatBootValue["initialSubFolderContentsData"];
  initialSubFolderId?: ChatBootValue["initialSubFolderId"];
}

/**
 * Chat boot provider - provides stable server-origin values.
 * All dynamic chat state lives in scoped Zustand stores.
 */
export function ChatBootProvider({
  children,
  activeThreadId,
  currentRootFolderId,
  initialCredits,
  rootFolderPermissions,
  initialFoldersData = null,
  initialThreadsData = null,
  initialMessagesData = null,
  initialPathData = null,
  initialSettingsData = null,
  initialSkillData = null,
  initialPublicFeedData = null,
  initialFolderContentsData = null,
  initialSubFolderContentsData = null,
  initialSubFolderId = null,
}: ChatBootProviderProps): JSX.Element {
  const value = useMemo(
    (): ChatBootValue => ({
      initialCredits,
      rootFolderPermissions,
      initialFoldersData,
      initialThreadsData,
      initialRootFolderId: currentRootFolderId,
      initialMessagesData,
      initialPathData,
      initialSettingsData,
      initialSkillData,
      initialThreadId: activeThreadId,
      initialPublicFeedData,
      initialFolderContentsData,
      initialSubFolderContentsData,
      initialSubFolderId,
    }),
    [
      initialCredits,
      rootFolderPermissions,
      initialFoldersData,
      initialThreadsData,
      currentRootFolderId,
      initialMessagesData,
      initialPathData,
      initialSettingsData,
      initialSkillData,
      activeThreadId,
      initialPublicFeedData,
      initialFolderContentsData,
      initialSubFolderContentsData,
      initialSubFolderId,
    ],
  );

  return (
    <ChatBootContext.Provider value={value}>
      {children}
    </ChatBootContext.Provider>
  );
}
