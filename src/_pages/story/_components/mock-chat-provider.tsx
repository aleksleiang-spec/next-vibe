"use client";

/**
 * Lightweight mock ChatBootProvider for landing page chat demo.
 * Provides a mock ChatBootValue so the real chat components
 * can render without the full chat infrastructure.
 */

import { ChatNavigationProvider } from "next-vibe/agent/chat/hooks/chat-navigation-provider";
import type { ChatBootValue } from "next-vibe/agent/chat/hooks/context";
import { ChatBootContext } from "next-vibe/agent/chat/hooks/context";
import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { ReactWidgetContext } from "next-vibe/unified-ui/_shared/react-types";
import { WidgetContextStoreContext } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { WidgetContextStoreType } from "next-vibe/unified-ui/_shared/widget-context-store";
import type { UseNavigationStackReturn } from "next-vibe/unified-ui/hooks/use-navigation-stack";
import { NavigationStackProvider } from "next-vibe/unified-ui/hooks/use-navigation-stack";
import type { JSX, ReactNode } from "react";
import { useMemo } from "react";
import { create } from "zustand";

const MOCK_CREDITS: ChatBootValue["initialCredits"] = {
  total: 0,
  expiring: 0,
  permanent: 0,
  earned: 0,
  free: 0,
  expiresAt: null,
  capacity: 20,
};

const MOCK_NAVIGATION: UseNavigationStackReturn = {
  push: (): void => {
    /* no-op for demo */
  },
  pop: (): void => {
    /* no-op for demo */
  },
  replace: (): void => {
    /* no-op for demo */
  },
  stack: [],
  canGoBack: false,
  current: null,
  isPushPending: false,
};

const MOCK_WIDGET_STORE = create()(() => ({
  context: { navigation: MOCK_NAVIGATION },
  setContext: (): void => {
    /* no-op */
  },
})) as WidgetContextStoreType<
  CreateApiEndpointAny,
  ReactWidgetContext<CreateApiEndpointAny>
>;

export function MockChatProvider({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  const mockValue = useMemo(
    (): ChatBootValue => ({
      initialCredits: MOCK_CREDITS,
      rootFolderPermissions: { canCreateThread: false, canCreateFolder: false },
      initialFoldersData: null,
      initialThreadsData: null,
      initialRootFolderId: DefaultFolderId.PRIVATE,
      initialMessagesData: null,
      initialPathData: null,
      initialSettingsData: null,
      initialSkillData: null,
      initialPublicFeedData: null,
      initialThreadId: null,
      initialFolderContentsData: null,
      initialSubFolderContentsData: null,
      initialSubFolderId: null,
    }),
    [],
  );

  return (
    <WidgetContextStoreContext.Provider value={MOCK_WIDGET_STORE}>
      <ChatBootContext.Provider value={mockValue}>
        <NavigationStackProvider>
          <ChatNavigationProvider
            activeThreadId={null}
            currentRootFolderId={DefaultFolderId.PRIVATE}
            currentSubFolderId={null}
            leafMessageId={null}
            isEmbedded={false}
          >
            {children}
          </ChatNavigationProvider>
        </NavigationStackProvider>
      </ChatBootContext.Provider>
    </WidgetContextStoreContext.Provider>
  );
}
