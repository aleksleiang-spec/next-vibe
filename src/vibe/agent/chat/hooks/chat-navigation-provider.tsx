"use client";

import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { JSX, ReactNode } from "react";
import { useState } from "react";

import {
  ChatNavigationContext,
  createChatNavigationStore,
} from "./use-chat-navigation-store";

/**
 * Provider that creates a scoped store instance.
 * ChatProvider uses this for the main page store.
 * AI run (or any nested embed) uses this with isEmbedded=true.
 */
export function ChatNavigationProvider({
  children,
  activeThreadId,
  currentRootFolderId = DefaultFolderId.PRIVATE,
  currentSubFolderId,
  leafMessageId,
  isEmbedded = false,
}: {
  children: ReactNode;
  activeThreadId: string | null;
  currentRootFolderId: DefaultFolderId;
  currentSubFolderId: string | null;
  leafMessageId: string | null;
  isEmbedded?: boolean;
}): JSX.Element {
  const [store] = useState(() =>
    createChatNavigationStore({
      activeThreadId,
      currentRootFolderId,
      currentSubFolderId,
      leafMessageId,
      isEmbedded,
    }),
  );
  return (
    <ChatNavigationContext.Provider value={store}>
      {children}
    </ChatNavigationContext.Provider>
  );
}
