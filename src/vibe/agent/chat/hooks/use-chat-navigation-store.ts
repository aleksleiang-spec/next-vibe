/**
 * Chat Navigation Store (Context-wrapped Zustand)
 *
 * Provider-based store so nested renders (e.g. AI-run embedded messages)
 * can supply their own navigation context without leaking into the
 * outer page store.
 *
 * Source of truth flow:
 * 1. Server parses URL → passes initial values to ChatNavigationProvider (once on mount)
 * 2. Page wraps children in <ChatNavigationProvider> with initial values
 * 3. After init, the scoped Zustand store is the single source of truth
 * 4. Components read from store via useChatNavigationStore()
 * 5. Navigation functions update store + push URL (store leads, URL follows)
 * 6. Nested providers (AI run) can override with their own store instance
 */

"use client";

import { DefaultFolderId } from "next-vibe/core/execution-context";
import {
  getCurrentUrl,
  silentPushState,
  silentReplaceState,
} from "next-vibe/ui/lib/location";
import { createContext, useContext } from "react";
import type { StoreApi } from "zustand";
import { createStore, useStore } from "zustand";

/**
 * Navigation state shape
 */
export interface ChatNavigationState {
  /** Active thread ID (null = no thread, "new" = new thread) */
  activeThreadId: string | null;
  /** Current root folder (private, shared, public, incognito, cron) */
  currentRootFolderId: DefaultFolderId;
  /** Current subfolder ID (null = root level) */
  currentSubFolderId: string | null;
  /** Active leaf message ID for branch navigation (?message= param) */
  leafMessageId: string | null;
  /** Whether this store is for an embedded/nested context (e.g. AI run) */
  isEmbedded: boolean;
  /** Sidebar search query - persisted across sidebar mount/unmount cycles */
  sidebarSearchQuery: string;
  // --- Actions ---
  /** Set active thread ID */
  setActiveThreadId: (threadId: string | null) => void;
  /** Set root folder ID */
  setCurrentRootFolderId: (rootFolderId: DefaultFolderId) => void;
  /** Set subfolder ID */
  setCurrentSubFolderId: (subFolderId: string | null) => void;
  /** Set leaf message ID - updates store and pushes ?message= to URL */
  setLeafMessageId: (leafMessageId: string | null) => void;
  /** Set sidebar search query */
  setSidebarSearchQuery: (query: string) => void;
  /** Batch update all navigation state at once (avoids multiple re-renders) */
  setNavigation: (state: {
    activeThreadId?: string | null;
    currentRootFolderId?: DefaultFolderId;
    currentSubFolderId?: string | null;
  }) => void;
  /** Seed from server-parsed URL state (called once on mount by ChatProvider) */
  initNavigation: (
    activeThreadId: string | null,
    currentRootFolderId: DefaultFolderId,
    currentSubFolderId: string | null,
    leafMessageId: string | null,
  ) => void;
}

type ChatNavigationStore = StoreApi<ChatNavigationState>;

/**
 * Factory: creates a new store instance.
 */
export function createChatNavigationStore(opts?: {
  activeThreadId: string | null;
  currentRootFolderId: DefaultFolderId;
  currentSubFolderId: string | null;
  leafMessageId: string | null;
  isEmbedded: boolean;
}): ChatNavigationStore {
  return createStore<ChatNavigationState>((set, get) => ({
    activeThreadId: opts?.activeThreadId ?? null,
    currentRootFolderId: opts?.currentRootFolderId ?? DefaultFolderId.PRIVATE,
    currentSubFolderId: opts?.currentSubFolderId ?? null,
    leafMessageId: opts?.leafMessageId ?? null,
    isEmbedded: opts?.isEmbedded ?? false,
    sidebarSearchQuery: "",

    setActiveThreadId: (threadId): void => set({ activeThreadId: threadId }),
    setCurrentRootFolderId: (rootFolderId): void =>
      set({ currentRootFolderId: rootFolderId }),
    setCurrentSubFolderId: (subFolderId): void =>
      set({ currentSubFolderId: subFolderId }),
    setSidebarSearchQuery: (query): void => set({ sidebarSearchQuery: query }),
    setLeafMessageId: (leafMessageId): void => {
      set({ leafMessageId });
      // Sync to URL without triggering server re-render
      const currentUrl = getCurrentUrl();
      if (currentUrl) {
        const url = new URL(currentUrl);
        if (leafMessageId) {
          url.searchParams.set("message", leafMessageId);
        } else {
          url.searchParams.delete("message");
        }
        silentPushState(url.toString());
      }
    },
    setNavigation: (state): void => {
      // When navigating to a different thread, clear leafMessageId so the
      // new thread resolves its own latest branch rather than using the
      // stale leaf from the previous thread.
      const current = get();
      const threadChanged =
        state.activeThreadId !== undefined &&
        state.activeThreadId !== current.activeThreadId;
      if (threadChanged) {
        const currentUrl = getCurrentUrl();
        if (currentUrl) {
          const url = new URL(currentUrl);
          url.searchParams.delete("message");
          silentReplaceState(url.toString());
        }
      }
      set(threadChanged ? { ...state, leafMessageId: null } : state);
    },
    initNavigation: (
      activeThreadId,
      currentRootFolderId,
      currentSubFolderId,
      leafMessageId,
    ): void =>
      set({
        activeThreadId,
        currentRootFolderId,
        currentSubFolderId,
        leafMessageId,
      }),
  }));
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const ChatNavigationContext = createContext<ChatNavigationStore | null>(
  null,
);

// ─── Fallback store (outside provider) ───────────────────────────────────────

const NULL_NAVIGATION_STORE = createChatNavigationStore();

// ─── Hook ────────────────────────────────────────────────────────────────────

/**
 * Read from the nearest ChatNavigationProvider.
 * Returns null-safe defaults when used outside a provider.
 */
export function useChatNavigationStoreApi(): ChatNavigationStore {
  return useContext(ChatNavigationContext) ?? NULL_NAVIGATION_STORE;
}

export function useChatNavigationStore<T>(
  selector: (state: ChatNavigationState) => T,
): T {
  return useStore(useChatNavigationStoreApi(), selector);
}
