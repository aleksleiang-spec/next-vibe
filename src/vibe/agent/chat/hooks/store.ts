/**
 * Central Chat Store
 * Zustand store for managing all chat state
 */

import { create } from "zustand";

import type { EndpointLogger } from "../../../logger/types";
import type { ChatFolder, ChatThread } from "../db";
import { saveThread as saveIncognitoThread } from "../incognito/storage";

export type { ChatFolder, ChatThread };

/**
 * UI tool model - used by the tool selection modal.
 * Converted to/from availableTools/pinnedTools when persisting to settings.
 */
export interface EnabledTool {
  id: string;
  requiresConfirmation: boolean;
  /** true = tool is pinned to the AI context window (always loaded) */
  pinned: boolean;
}

/**
 * Chat state
 */
interface ChatState {
  // Data
  threads: Record<string, ChatThread>;
  folders: Record<string, ChatFolder>;

  // Tracks threads created this session that haven't been persisted to server yet.
  // Prevents useLazyBranchLoader from fetching messages for brand-new threads (404).
  pendingNewThreadIds: Set<string>;

  // Lazy loading state - tracks whether a thread's messages are fully or partially loaded
  // 'full' = all messages loaded (original behavior), 'partial' = only active branch path
  threadLoadMode: Record<string, "full" | "partial">;

  // Thread actions
  addThread: (thread: ChatThread, logger: EndpointLogger) => void;
  updateThread: (
    threadId: string,
    updates: Partial<ChatThread>,
    logger: EndpointLogger,
  ) => void;
  deleteThread: (threadId: string, logger: EndpointLogger) => void;

  // Folder actions
  addFolder: (folder: ChatFolder) => void;
  updateFolder: (folderId: string, updates: Partial<ChatFolder>) => void;
  deleteFolder: (folderId: string) => void;

  // Thread load mode
  setThreadLoadMode: (threadId: string, mode: "full" | "partial") => void;

  // Pending new threads
  markThreadPendingCreate: (threadId: string) => void;
  clearThreadPendingCreate: (threadId: string) => void;
  isThreadPendingCreate: (threadId: string) => boolean;

  // Reset
  reset: () => void;
}

/**
 * Create chat store
 */
export const useChatStore = create<ChatState>((set, get) => ({
  // Initial state
  threads: {},
  folders: {},
  threadLoadMode: {},
  pendingNewThreadIds: new Set<string>(),

  // Thread actions
  addThread: (thread: ChatThread, logger: EndpointLogger): void => {
    set((state) => ({
      threads: {
        ...state.threads,
        [thread.id]: thread,
      },
    }));

    // Only save to localStorage for incognito threads
    if (thread.rootFolderId === "incognito") {
      void saveIncognitoThread(thread, logger);
    }
  },

  updateThread: (
    threadId: string,
    updates: Partial<ChatThread>,
    logger: EndpointLogger,
  ): void =>
    set((state) => {
      const thread = state.threads[threadId];
      if (!thread) {
        return state;
      }

      const updatedThread = {
        ...thread,
        ...updates,
        updatedAt: new Date(),
      };

      // Only save to localStorage for incognito threads
      if (updatedThread.rootFolderId === "incognito") {
        void saveIncognitoThread(updatedThread, logger);
      }

      return {
        threads: {
          ...state.threads,
          [threadId]: updatedThread,
        },
      };
    }),

  deleteThread: (threadId: string, logger: EndpointLogger): void =>
    set((state) => {
      const thread = state.threads[threadId];

      // If incognito thread, also delete from localStorage
      if (thread?.rootFolderId === "incognito") {
        void import("../incognito/storage")
          .then(({ deleteThread }) => {
            return deleteThread(threadId, logger);
          })
          .catch((error: Error) => {
            // Not critical (the in-memory thread is gone), but never silent
            logger.warn("[incognito] thread localStorage cleanup failed", {
              threadId,
              errorName: error instanceof Error ? error.name : "UnknownError",
              errorMessage:
                error instanceof Error ? error.message : String(error),
            });
          });
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [threadId]: _deleted, ...remainingThreads } = state.threads;
      return {
        threads: remainingThreads,
      };
    }),

  // Thread load mode
  setThreadLoadMode: (threadId: string, mode: "full" | "partial"): void =>
    set((state) => ({
      threadLoadMode: {
        ...state.threadLoadMode,
        [threadId]: mode,
      },
    })),

  // Folder actions
  addFolder: (folder: ChatFolder): void =>
    set((state) => ({
      folders: {
        ...state.folders,
        [folder.id]: folder,
      },
    })),

  updateFolder: (folderId: string, updates: Partial<ChatFolder>): void =>
    set((state) => {
      const folder = state.folders[folderId];
      if (!folder) {
        return state;
      }

      return {
        folders: {
          ...state.folders,
          [folderId]: {
            ...folder,
            ...updates,
            updatedAt: new Date(),
          },
        },
      };
    }),

  deleteFolder: (folderId: string): void =>
    set((state) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [folderId]: _deleted, ...remainingFolders } = state.folders;
      return {
        folders: remainingFolders,
      };
    }),

  // Loading state
  // Pending new threads
  markThreadPendingCreate: (threadId: string): void =>
    set((state) => {
      if (state.pendingNewThreadIds.has(threadId)) {
        return state;
      }
      return {
        pendingNewThreadIds: new Set([...state.pendingNewThreadIds, threadId]),
      };
    }),

  clearThreadPendingCreate: (threadId: string): void =>
    set((state) => {
      if (!state.pendingNewThreadIds.has(threadId)) {
        return state;
      }
      const next = new Set(state.pendingNewThreadIds);
      next.delete(threadId);
      return { pendingNewThreadIds: next };
    }),

  isThreadPendingCreate: (threadId: string): boolean =>
    get().pendingNewThreadIds.has(threadId),

  // Reset
  reset: (): void => {
    set({
      threads: {},
      folders: {},
      threadLoadMode: {},
      pendingNewThreadIds: new Set<string>(),
    });
  },
}));
