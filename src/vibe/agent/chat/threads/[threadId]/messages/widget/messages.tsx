"use client";

import { platform } from "next-vibe/core/env-client";
import { success } from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { Button } from "next-vibe/ui/components/button";
import type { DivRefObject } from "next-vibe/ui/components/div";
import { Div } from "next-vibe/ui/components/div";
import { ErrorBoundary } from "next-vibe/ui/components/error-boundary";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { Span } from "next-vibe/ui/components/span";
import { getElementById, querySelector } from "next-vibe/ui/lib/dom";
import { getCurrentUrl, silentReplaceState } from "next-vibe/ui/lib/location";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetEndpointMutations,
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetSelector,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { executeQuery } from "next-vibe/unified-ui/hooks/query-executor";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import type { JSX } from "react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Logo } from "@/_pages/_components/logo";
import {
  DOM_IDS,
  LAYOUT,
  QUOTE_CHARACTER,
  useInputHeight,
} from "@/_pages/chat/lib/config/constants";
import {
  buildMessagePath,
  getRootMessages,
} from "@/_pages/chat/lib/utils/thread-builder";

import {
  chatModelDefinitions,
  isRetiredChatModel,
  resolveChatModelForUser,
} from "../../../../../ai-stream/models";
import { useChatInputStore } from "../../../../../ai-stream/stream/hooks/input-store";
import { useAIStream } from "../../../../../ai-stream/stream/hooks/use-ai-stream";
import { scopedTranslation as aiStreamTranslation } from "../../../../../ai-stream/stream/i18n";
import { useProviderAvailability } from "../../../../../env-availability-store";
import characterDefinitions from "../../../../../skills/[id]/definition";
import { ModelSelectionType } from "../../../../../skills/enum";
import type { FavoriteConfig } from "../../../../../skills/favorites/db";
import { ChatFavoritesRepositoryClient } from "../../../../../skills/favorites/repository-client";
import type { TtsModelId } from "../../../../../text-to-speech/models";
import type { ChatMessage, MessageMetadata } from "../../../../db";
import { ChatMessageRole, NEW_MESSAGE_ID, ViewMode } from "../../../../enum";
import { useChatBootContext } from "../../../../hooks/context";
import { useChatNavigationStore } from "../../../../hooks/use-chat-navigation-store";
import { useChatSettings } from "../../../../settings/hooks";
import { ChatSettingsRepositoryClient } from "../../../../settings/repository-client";
import messagesDefinition from "../definition";
import { loadMessageAttachments } from "../hooks/load-message-attachments";
import { patchMessage, upsertMessage } from "../hooks/update-messages";
import { useBranchManagement } from "../hooks/use-branch-management";
import { useCollapseState } from "../hooks/use-collapse-state";
import { useMessageEditorStore } from "../hooks/use-message-editor-store";
import { useMessageOperations } from "../hooks/use-operations";
import { scopedTranslation } from "../i18n";
import pathDefinitions from "../path/definition";
import { ErrorRetryContext } from "./error-retry-context";
import { getDirectReplies } from "./flat-view/helpers";
import { FlatMessageView } from "./flat-view/view";
import { LinearMessageView } from "./linear-view/view";
import { DebugLinearMessageView } from "./linear-view/view-debug";
import { LoadingIndicator } from "./loading-indicator";
import { groupMessagesBySequence } from "./message-grouping";
import { normalizeMessage } from "./normalize-message";
import { shouldShowStreamProgress } from "./stream-progress";
import { ThreadedMessage } from "./threaded-view/view";
/**
 * Find compaction point indices in a message path.
 * Returns indices where messages have isCompacting = true, sorted ascending.
 */
function findCompactionIndices(path: ChatMessage[]): number[] {
  const indices: number[] = [];
  for (let i = 0; i < path.length; i++) {
    if (path[i].metadata?.isCompacting) {
      indices.push(i);
    }
  }
  return indices;
}

/**
 * Compute the render window start index based on compaction boundaries.
 * Default: keep the last 2 compaction boundaries visible.
 * Each "expansion" step reveals one more older compaction segment.
 *
 * e.g. 4 compaction points [0, 10, 40, 70], expansions=0 → startIndex=10 (shows last 2: idx 1..3)
 *      expansions=1 → startIndex=0 (shows all)
 */
function computeRenderWindowStart(
  path: ChatMessage[],
  expansions: number,
): { startIndex: number; hasTrimmedMessages: boolean } {
  const compactionIndices = findCompactionIndices(path);

  // Keep 2 compactions visible by default. Each expansion adds one more.
  const VISIBLE_COMPACTIONS = 2;

  if (compactionIndices.length <= VISIBLE_COMPACTIONS) {
    // Not enough compactions to trim anything
    return { startIndex: 0, hasTrimmedMessages: false };
  }

  // How many compactions to hide: total - visible - extra expansions
  const toHide = compactionIndices.length - VISIBLE_COMPACTIONS - expansions;

  if (toHide <= 0) {
    // Expanded to show everything
    return { startIndex: 0, hasTrimmedMessages: false };
  }

  // Start from the compaction at position toHide (0-indexed)
  const startIndex = compactionIndices[toHide];
  return { startIndex, hasTrimmedMessages: startIndex > 0 };
}

interface ChatMessagesProps {
  /** Whether to show the branding logo (sticky inside scroll container) */
  showBranding: boolean;
}

export function ChatMessages({ showBranding }: ChatMessagesProps): JSX.Element {
  const inputHeight = useInputHeight();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const locale = useWidgetLocale();
  const currentUserId = user?.id;
  const { t: ts } = scopedTranslation.scopedT(locale);

  // Boot context for stable server-origin values
  const {
    initialThreadId: bootInitialThreadId,
    initialSettingsData,
    initialSkillData,
  } = useChatBootContext();

  // Navigation state from Zustand store
  const activeThreadId = useChatNavigationStore((s) => s.activeThreadId);
  const currentRootFolderId = useChatNavigationStore(
    (s) => s.currentRootFolderId,
  );
  const currentSubFolderId = useChatNavigationStore(
    (s) => s.currentSubFolderId,
  );

  // Read messages from widget context - data flows from EndpointsPage which owns the
  // useEndpoint instance with initialData. No separate useEndpoint needed here.
  const endpointMutations = useWidgetEndpointMutations();
  const isLoading = endpointMutations?.read?.isLoading ?? false;

  const messagesData = useWidgetSelector<typeof messagesDefinition.GET>()(
    (d) => d,
  );

  const activeThreadMessages: ChatMessage[] = useMemo(() => {
    if (!activeThreadId || activeThreadId === NEW_MESSAGE_ID) {
      return [];
    }
    return (messagesData?.messages ?? []).map(normalizeMessage);
  }, [messagesData, activeThreadId]);

  // Settings - pass SSR initialData so no client fetch on hydration
  const availability = useProviderAvailability();
  const { settings } = useChatSettings(user, logger, initialSettingsData);
  const defaults = ChatSettingsRepositoryClient.getDefaults(user, availability);
  const effectiveSettings = settings ?? defaults;
  const viewMode = effectiveSettings.viewMode;
  const selectedSkill = effectiveSettings.selectedSkill;
  const selectedModel =
    effectiveSettings.selectedModel ?? defaults.selectedModel ?? null;

  // Pre-seed character React Query cache from SSR data so useSkill() callers
  // (grouped-assistant-message, threaded-view, flat-message) find it cached on mount.
  // Only seed once (ref guard) to avoid overwriting user-triggered updates.
  const characterSeedDoneRef = useRef(false);
  useEffect(() => {
    if (!characterSeedDoneRef.current && initialSkillData && selectedSkill) {
      characterSeedDoneRef.current = true;
      apiClient.updateEndpointData(
        characterDefinitions.GET,
        logger,
        (old) => old ?? success(initialSkillData),
        { urlPathParams: { id: selectedSkill } },
      );
    }
  }, [initialSkillData, selectedSkill, logger]);

  // AI Stream
  const aiStream = useAIStream();

  // Input store
  const setInput = useChatInputStore((s) => s.setInput);
  const chatInput = useChatInputStore((s) => s.input);
  const chatInputRef = useChatInputStore((s) => s.inputRef);

  // leafMessageId - read from nav store (single source of truth, syncs URL)
  // Written by setLeafMessageId which updates both the form field and the nav store.
  const navLeafMessageId = useChatNavigationStore((s) => s.leafMessageId);
  const navSetLeafMessageId = useChatNavigationStore((s) => s.setLeafMessageId);
  const messagesForm = useWidgetForm();
  const leafMessageId = navLeafMessageId;
  const setLeafMessageId = useCallback(
    (id: string | null) => {
      messagesForm?.setValue("leafMessageId", id ?? null);
      navSetLeafMessageId(id);
    },
    [messagesForm, navSetLeafMessageId],
  );

  // Build FavoriteConfig for public users from localStorage
  const activeFavoriteId = effectiveSettings.activeFavoriteId;
  const [loadedFavoriteConfig, setLoadedFavoriteConfig] =
    useState<FavoriteConfig | null>(null);
  // Only public users with an active favorite use the locally stored config
  const favoriteConfig =
    user.isPublic && activeFavoriteId ? loadedFavoriteConfig : null;
  useEffect(() => {
    if (!user.isPublic || !activeFavoriteId) {
      return;
    }
    void ChatFavoritesRepositoryClient.loadLocalFavorite(
      activeFavoriteId,
      logger,
    ).then((stored) =>
      setLoadedFavoriteConfig(
        stored
          ? ChatFavoritesRepositoryClient.buildLocalFavoriteConfig(stored)
          : null,
      ),
    );
  }, [user.isPublic, activeFavoriteId, logger]);

  // Resolve voiceId from favoriteConfig for TTS playback
  const resolvedVoiceId = useMemo((): TtsModelId | undefined => {
    const sel = favoriteConfig?.voiceModelSelection;
    if (sel?.selectionType === ModelSelectionType.MANUAL && sel.manualModelId) {
      return sel.manualModelId;
    }
    return undefined;
  }, [favoriteConfig?.voiceModelSelection]);

  // Message operations
  const messageOps = useMessageOperations({
    startStream: aiStream.startStream,
    cancelStream: aiStream.cancelStream,
    activeThreadId,
    currentRootFolderId,
    currentSubFolderId,
    leafMessageId,
    settings: {
      selectedModel,
      selectedSkill: effectiveSettings.selectedSkill,
      ttsAutoplay: effectiveSettings.ttsAutoplay,
    },
    favoriteConfig,
  });

  const {
    retryMessage,
    branchMessage,
    answerAsAI,
    sendMessage,
    deleteMessage,
    voteMessage,
  } = messageOps;

  /** Error bubble "Continue": a short user message under the error row picks
   *  up a reply that broke off (what users typed by hand before). */
  const continueAfterError = useCallback(
    async (errorMessageId: string): Promise<void> => {
      await sendMessage({
        content: scopedTranslation
          .scopedT(locale)
          .t("errorActions.continuePrompt"),
        parentId: errorMessageId,
        attachments: [],
      });
    },
    [sendMessage, locale],
  );
  const errorActions = useMemo(
    () => ({ retryMessage, continueAfterError }),
    [retryMessage, continueAfterError],
  );

  /** Cancel a queued message: delete it and restore its content to the input field */
  const cancelQueuedMessage = useCallback(
    (messageId: string, content: string) => {
      void deleteMessage(messageId);
      setInput(content);
    },
    [deleteMessage, setInput],
  );

  // Loading states for branch/history operations
  const [isLoadingBranch, setIsLoadingBranch] = useState(false);
  const [isLoadingOlderHistory, setIsLoadingOlderHistory] = useState(false);
  const [isLoadingNewerHistory, setIsLoadingNewerHistory] = useState(false);

  // Abort controllers for in-flight requests (independent lifecycle per thread)
  const olderHistoryAbortRef = useRef<AbortController | null>(null);
  const newerHistoryAbortRef = useRef<AbortController | null>(null);
  const branchLoadAbortRef = useRef<AbortController | null>(null);

  // Keep a ref to current leafMessageId for async callbacks
  const leafMessageIdRef = useRef<string | null>(leafMessageId);
  useLayoutEffect(() => {
    leafMessageIdRef.current = leafMessageId;
  });

  /**
   * Branch chunk load - fires when activeThreadId changes.
   * Boot thread: skipped - messages are pre-seeded via initialData on EndpointsPage.
   * Navigated threads: fetch via pathDefinitions.GET, upsert into messages cache.
   */
  useEffect(() => {
    if (
      !activeThreadId ||
      activeThreadId === NEW_MESSAGE_ID ||
      activeThreadId === bootInitialThreadId ||
      messagesData !== undefined
    ) {
      return;
    }

    // Also skip if path cache is already pre-seeded (new thread just created client-side).
    const cachedPath = apiClient.getEndpointData(pathDefinitions.GET, logger, {
      urlPathParams: { threadId: activeThreadId },
    });
    if (cachedPath !== undefined) {
      return;
    }

    branchLoadAbortRef.current?.abort();
    const controller = new AbortController();
    branchLoadAbortRef.current = controller;

    const load = async (): Promise<void> => {
      setIsLoadingBranch(true);
      try {
        // Pass the current leafMessageId so the server resolves the correct branch.
        // Without this, navigating away and back after a branch causes the server
        // to resolve to the newest-child chain (possibly the old branch).
        const currentLeafForLoad = leafMessageIdRef.current;
        const response = await executeQuery({
          endpoint: pathDefinitions.GET,
          logger,
          requestData: {
            rootFolderId: currentRootFolderId,
            ...(currentLeafForLoad
              ? { leafMessageId: currentLeafForLoad }
              : {}),
          },
          pathParams: { threadId: activeThreadId },
          locale,
          user,
        });

        if (controller.signal.aborted) {
          return;
        }

        if (response.success) {
          const data = response.data;
          for (const message of data.messages ?? []) {
            upsertMessage(activeThreadId, currentRootFolderId, logger, {
              ...message,
              createdAt: new Date(message.createdAt),
              updatedAt: new Date(message.updatedAt),
            });
          }
          const resolvedLeaf = data.resolvedLeafMessageId;
          const currentLeaf = leafMessageIdRef.current;
          if (resolvedLeaf && resolvedLeaf !== currentLeaf) {
            const currentHref = getCurrentUrl();
            if (currentHref) {
              const url = new URL(currentHref);
              url.searchParams.set("message", resolvedLeaf);
              silentReplaceState(url.toString());
            }
            setLeafMessageId(resolvedLeaf);
          }
        } else if (!response.success && response.errorType?.errorCode === 404) {
          // Thread not yet persisted (new thread just created) - skip silently.
          // Messages will arrive via WS events as they are created.
          logger.debug("Chat: Branch load skipped - thread not found yet", {
            threadId: activeThreadId,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          logger.error("Chat: Error loading branch chunk", {
            threadId: activeThreadId,
            error: parseError(error).message,
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingBranch(false);
        }
      }
    };

    void load();

    return (): void => {
      controller.abort();
    };
  }, [
    activeThreadId,
    bootInitialThreadId,
    currentRootFolderId,
    locale,
    logger,
    user,
    setLeafMessageId,
    messagesData,
  ]);

  // Abort in-flight history requests when thread changes
  useEffect(() => {
    const threadId = activeThreadId;
    return (): void => {
      if (olderHistoryAbortRef.current || newerHistoryAbortRef.current) {
        logger.debug("Chat: Aborting history loads on thread change", {
          threadId,
        });
      }
      olderHistoryAbortRef.current?.abort();
      newerHistoryAbortRef.current?.abort();
    };
  }, [activeThreadId, logger]);

  /**
   * Load older history (triggered by "Show older messages" button).
   */
  const loadOlderHistory = useCallback(
    (oldestMessageId: string): void => {
      if (!activeThreadId || isLoadingOlderHistory) {
        return;
      }
      olderHistoryAbortRef.current?.abort();
      const controller = new AbortController();
      olderHistoryAbortRef.current = controller;
      const threadId = activeThreadId;
      setIsLoadingOlderHistory(true);

      const load = async (): Promise<void> => {
        try {
          const response = await executeQuery({
            endpoint: pathDefinitions.GET,
            logger,
            requestData: {
              rootFolderId: currentRootFolderId,
              before: oldestMessageId,
            },
            pathParams: { threadId },
            locale,
            user,
          });

          if (controller.signal.aborted) {
            return;
          }

          if (response.success) {
            const data = response.data;

            // Clear hasOlderHistory flag on the current oldest message
            const cachedData = apiClient.getEndpointData(
              messagesDefinition.GET,
              logger,
              {
                urlPathParams: { threadId: activeThreadId },
                requestData: { rootFolderId: currentRootFolderId },
              },
            );
            const currentOldest = cachedData?.success
              ? (cachedData.data.messages.find(
                  (m) => m.id === oldestMessageId,
                ) ?? null)
              : null;
            if (currentOldest) {
              patchMessage(
                threadId,
                currentRootFolderId,
                logger,
                oldestMessageId,
                {
                  metadata: {
                    ...(currentOldest.metadata as MessageMetadata | null),
                    hasOlderHistory: false,
                  },
                },
              );
            }

            for (const message of data.messages ?? []) {
              upsertMessage(threadId, currentRootFolderId, logger, {
                ...message,
                createdAt: new Date(message.createdAt),
                updatedAt: new Date(message.updatedAt),
              });
            }

            // Clear stale hasNewerHistory flag if newer chunk already loaded
            if (data.newerChunkAnchorId) {
              const cachedAfter = apiClient.getEndpointData(
                messagesDefinition.GET,
                logger,
                {
                  urlPathParams: { threadId: activeThreadId },
                  requestData: { rootFolderId: currentRootFolderId },
                },
              );
              const msgs = cachedAfter?.success
                ? cachedAfter.data.messages
                : [];
              const alreadyLoaded = msgs.some(
                (m) => m.id === data.newerChunkAnchorId,
              );
              if (alreadyLoaded) {
                for (const msg of msgs) {
                  const meta = msg.metadata as MessageMetadata | null;
                  if (meta?.newerAnchorId === data.newerChunkAnchorId) {
                    patchMessage(
                      threadId,
                      currentRootFolderId,
                      logger,
                      msg.id,
                      {
                        metadata: {
                          ...meta,
                          hasNewerHistory: false,
                          newerAnchorId: null,
                        },
                      },
                    );
                    break;
                  }
                }
              }
            }
          }
        } catch (error) {
          if (!controller.signal.aborted) {
            logger.error("Chat: Error loading older history", {
              threadId,
              error: parseError(error).message,
            });
          }
        } finally {
          if (!controller.signal.aborted) {
            setIsLoadingOlderHistory(false);
          }
        }
      };

      void load();
    },
    [
      activeThreadId,
      isLoadingOlderHistory,
      currentRootFolderId,
      locale,
      logger,
      user,
    ],
  );

  /**
   * Load newer history (triggered by "Show newer messages" button).
   */
  const loadNewerHistory = useCallback(
    (anchorId: string): void => {
      if (!activeThreadId || isLoadingNewerHistory) {
        return;
      }
      newerHistoryAbortRef.current?.abort();
      const controller = new AbortController();
      newerHistoryAbortRef.current = controller;
      const threadId = activeThreadId;
      setIsLoadingNewerHistory(true);

      const load = async (): Promise<void> => {
        try {
          const response = await executeQuery({
            endpoint: pathDefinitions.GET,
            logger,
            requestData: {
              rootFolderId: currentRootFolderId,
              leafMessageId: anchorId,
            },
            pathParams: { threadId },
            locale,
            user,
          });

          if (controller.signal.aborted) {
            return;
          }

          if (response.success) {
            const data = response.data;

            // Clear hasNewerHistory flag on the message that triggered this load
            const cachedData = apiClient.getEndpointData(
              messagesDefinition.GET,
              logger,
              {
                urlPathParams: { threadId: activeThreadId },
                requestData: { rootFolderId: currentRootFolderId },
              },
            );
            const msgs = cachedData?.success ? cachedData.data.messages : [];
            for (const msg of msgs) {
              const meta = msg.metadata as MessageMetadata | null;
              if (meta?.newerAnchorId === anchorId) {
                patchMessage(threadId, currentRootFolderId, logger, msg.id, {
                  metadata: {
                    ...meta,
                    hasNewerHistory: false,
                    newerAnchorId: null,
                  },
                });
                break;
              }
            }

            for (const message of data.messages ?? []) {
              upsertMessage(threadId, currentRootFolderId, logger, {
                ...message,
                createdAt: new Date(message.createdAt),
                updatedAt: new Date(message.updatedAt),
              });
            }

            const resolvedLeaf = data.resolvedLeafMessageId;
            if (resolvedLeaf) {
              const url = new URL(getCurrentUrl());
              url.searchParams.set("message", resolvedLeaf);
              silentReplaceState(url.toString());
              setLeafMessageId(resolvedLeaf);
            }
          }
        } catch (error) {
          if (!controller.signal.aborted) {
            logger.error("Chat: Error loading newer history", {
              threadId,
              error: parseError(error).message,
            });
          }
        } finally {
          if (!controller.signal.aborted) {
            setIsLoadingNewerHistory(false);
          }
        }
      };

      void load();
    },
    [
      activeThreadId,
      isLoadingNewerHistory,
      currentRootFolderId,
      locale,
      logger,
      user,
      setLeafMessageId,
    ],
  );

  // Branch management - derives branchIndices from leafMessageId + loaded messages
  const { branchIndices, handleSwitchBranch } = useBranchManagement({
    activeThreadMessages,
    leafMessageId,
    setLeafMessageId,
    threadId: activeThreadId || "",
    logger,
  });

  // Editor state from Zustand store (decoupled from context)
  const editingMessageId = useMessageEditorStore((s) => s.editingMessageId);
  const retryingMessageId = useMessageEditorStore((s) => s.retryingMessageId);
  const answeringMessageId = useMessageEditorStore((s) => s.answeringMessageId);
  const answerContent = useMessageEditorStore((s) => s.answerContent);
  const editorAttachments = useMessageEditorStore((s) => s.editorAttachments);
  const isLoadingRetryAttachments = useMessageEditorStore(
    (s) => s.isLoadingRetryAttachments,
  );
  const startEdit = useMessageEditorStore((s) => s.startEdit);
  const startAnswer = useMessageEditorStore((s) => s.startAnswer);
  const cancelEditorAction = useMessageEditorStore((s) => s.cancelAction);
  const setAnswerContent = useMessageEditorStore((s) => s.setAnswerContent);
  const setLoadingRetryAttachments = useMessageEditorStore(
    (s) => s.setLoadingRetryAttachments,
  );
  const setEditorAttachments = useMessageEditorStore(
    (s) => s.setEditorAttachments,
  );
  const setRetrying = useMessageEditorStore((s) => s.setRetrying);

  // Async startRetry - loads attachments then sets retrying state
  const startRetry = useCallback(
    async (message: ChatMessage) => {
      cancelEditorAction();
      setLoadingRetryAttachments(true);
      const attachments = await loadMessageAttachments(message, logger);
      setEditorAttachments(attachments);
      setRetrying(message.id);
    },
    [
      cancelEditorAction,
      setLoadingRetryAttachments,
      setEditorAttachments,
      setRetrying,
      logger,
    ],
  );
  // Memoized callback: scroll to message when reference is clicked (flat view)
  const handleFlatMessageClick = useCallback((messageId: string): void => {
    const element = querySelector(
      `#${CSS.escape(`${DOM_IDS.MESSAGE_PREFIX}${messageId}`)}`,
    );
    element?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, []);

  // Memoized callback: insert quote character (flat view)
  const handleInsertQuote = useCallback(() => {
    setInput(chatInput + QUOTE_CHARACTER);
    chatInputRef.current?.focus();
  }, [setInput, chatInput, chatInputRef]);

  const collapseState = useCollapseState();
  const messagesContainerRef = useRef<DivRefObject>(null);
  const messagesEndRef = useRef<DivRefObject>(null);
  // Render window: number of compaction segments expanded backwards from the end.
  // 0 = show only from last compaction forward; 1 = include previous segment; etc.
  const [renderWindowExpansions, setRenderWindowExpansions] = useState(0);
  const renderWindowThreadRef = useRef<string | null>(null);
  // Sticky-bottom: true = we are pinned to the bottom and should stay there.
  // Flipped to false the moment the user scrolls up; flipped back when they
  // scroll back down to within BOTTOM_THRESHOLD px of the bottom.
  const stickyBottomRef = useRef<boolean>(true);
  // Whether user is actively touching (suppresses our instant-scroll during gesture)
  const touchActiveRef = useRef<boolean>(false);
  // Whether a smooth scroll-to-bottom animation is in progress (suppresses sticky snap)
  const smoothScrollingRef = useRef<boolean>(false);
  // Prevents scroll events triggered by our own programmatic scrollTop assignments from
  // releasing sticky. Set true before scrollTop =, cleared after the event fires (rAF).
  const programmaticScrollRef = useRef<boolean>(false);
  // Tracks last scrollHeight seen in handleScroll to distinguish user-scroll from
  // content-growth-induced apparent scroll position change.
  const lastScrollHandlerHeightRef = useRef<number>(0);
  // Track the last scrollHeight we snapped to - only snap when content grows.
  const lastSnapScrollHeightRef = useRef<number>(0);
  // Whether to show the scroll-to-bottom button (user has scrolled up)
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = useCallback((): void => {
    const container = messagesContainerRef.current;
    if (container) {
      smoothScrollingRef.current = true;
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      // Cap the smooth-scroll guard: if the container doesn't report "at bottom"
      // within 1.5 s (animation interrupted, content grew past target, etc.) we
      // clear the flag so sticky snaps can resume.  The scroll listener will also
      // clear it early when we genuinely arrive.
      const guard = smoothScrollingRef;
      setTimeout(() => {
        guard.current = false;
      }, 1500);
    }
  }, []);

  // All messages from cache are real messages - no merge or sentinel filtering needed.
  const realMessages = activeThreadMessages;
  const { path: realPath, branchInfo } = useMemo(
    () => buildMessagePath(realMessages, branchIndices, leafMessageId),
    [realMessages, branchIndices, leafMessageId],
  );
  const lastReplyModel = realPath.findLast(
    (message) => message.role === ChatMessageRole.ASSISTANT && message.model,
  )?.model;
  const retiredModel =
    selectedModel && isRetiredChatModel(selectedModel)
      ? selectedModel
      : lastReplyModel && isRetiredChatModel(lastReplyModel)
        ? lastReplyModel
        : null;
  let retiredModelNotice = null;
  if (retiredModel) {
    const { t } = aiStreamTranslation.scopedT(locale);
    const model = chatModelDefinitions[retiredModel].name;
    const successor = resolveChatModelForUser(retiredModel, user, availability);
    retiredModelNotice =
      successor === retiredModel
        ? t("errors.modelRetired", { model })
        : t("modelRetiredNotice", {
            model,
            successor: chatModelDefinitions[successor].name,
          });
  }

  // Flat view: sorted messages by timestamp (memoized)
  const flatSortedMessages = useMemo(
    () =>
      realMessages.toSorted(
        (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
      ),
    [realMessages],
  );
  const showStreamProgress =
    Boolean(activeThreadId) &&
    activeThreadId !== NEW_MESSAGE_ID &&
    shouldShowStreamProgress(
      viewMode === ViewMode.FLAT || viewMode === ViewMode.THREADED
        ? flatSortedMessages
        : realPath,
      messagesData?.streamingState,
    );

  // Threaded view: memoized grouping, primary messages, and root messages
  const threadedMessageGroups = useMemo(
    () => groupMessagesBySequence(realMessages),
    [realMessages],
  );

  const threadedMessageToGroupMap = useMemo(() => {
    const map = new Map<string, (typeof threadedMessageGroups)[0]>();
    for (const group of threadedMessageGroups) {
      map.set(group.primary.id, group);
      for (const continuation of group.continuations) {
        map.set(continuation.id, group);
      }
    }
    return map;
  }, [threadedMessageGroups]);

  const threadedPrimaryMessages = useMemo(
    () =>
      realMessages.filter((msg) => {
        const group = threadedMessageToGroupMap.get(msg.id);
        return !group || group.primary.id === msg.id;
      }),
    [realMessages, threadedMessageToGroupMap],
  );

  const threadedRootMessages = useMemo(
    () => getRootMessages(threadedPrimaryMessages, null),
    [threadedPrimaryMessages],
  );

  // Memoized callback: onStartRetry wrapper for linear view (looks up message by ID)
  const handleLinearStartRetry = useCallback(
    (messageId: string): void => {
      const msg = realMessages.find((m) => m.id === messageId);
      if (msg) {
        void startRetry(msg);
      }
    },
    [realMessages, startRetry],
  );

  // Track compaction count to auto-reset render window when a new compaction appears during streaming
  const compactionCount = realMessages.filter(
    (msg) => msg.metadata?.isCompacting === true,
  ).length;
  const prevCompactionCountRef = useRef(compactionCount);
  useEffect(() => {
    if (compactionCount > prevCompactionCountRef.current) {
      // New compaction just appeared - reset render window to show from latest compaction
      setRenderWindowExpansions(0);
    }
    prevCompactionCountRef.current = compactionCount;
  }, [compactionCount]);

  // Sticky-bottom scroll listener.
  // On scroll: update stickyBottomRef + userScrolledUp state.
  // Touch start/end: bracket the gesture so we never fight an in-progress swipe.
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }

    const BOTTOM_THRESHOLD = 80; // px - snap back to sticky when this close to bottom
    const BUTTON_THRESHOLD = 800; // px - show scroll button when this far from bottom

    const handleScroll = (): void => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const distFromBottom = scrollHeight - scrollTop - clientHeight;
      const atBottom = distFromBottom < BOTTOM_THRESHOLD;

      // If our programmatic snap just ran, the scroll event it triggers will
      // show scrollTop == scrollHeight (or very close). Treat that as "at bottom"
      // regardless of the flag timing — and clear the flag.
      if (programmaticScrollRef.current) {
        if (atBottom) {
          programmaticScrollRef.current = false;
          stickyBottomRef.current = true;
          smoothScrollingRef.current = false;
        }
        // Not at bottom yet during programmatic scroll (layout still settling) — ignore.
        return;
      }

      lastScrollHandlerHeightRef.current = scrollHeight;

      if (atBottom) {
        smoothScrollingRef.current = false;
        stickyBottomRef.current = true;
        // Reset snap height so the next content growth triggers a snap even if
        // scrollHeight is the same as last time (e.g. after compaction shrunk content).
        lastSnapScrollHeightRef.current = scrollHeight;
      } else if (stickyBottomRef.current) {
        // Not at bottom but sticky is set. This means content grew past the
        // viewport — a scroll event caused by content growth, not a user drag.
        // Only release sticky if the user is actually dragging up: detect that
        // by checking whether scrollHeight changed since the snap. If scrollHeight
        // equals what we last snapped to, the user scrolled up themselves.
        if (scrollHeight <= lastSnapScrollHeightRef.current) {
          // scrollHeight unchanged since last snap → genuine user upward drag
          stickyBottomRef.current = false;
          smoothScrollingRef.current = false;
        }
        // else: content grew, distFromBottom is large but we're still sticky —
        // leave sticky alone; ResizeObserver/useLayoutEffect will snap us down.
      }
      setShowScrollButton(distFromBottom > BUTTON_THRESHOLD);
    };

    const handleTouchStart = (): void => {
      touchActiveRef.current = true;
    };
    const handleTouchEnd = (): void => {
      touchActiveRef.current = false;
    };

    // Run once on mount to set initial button visibility
    handleScroll();

    container.addEventListener("scroll", handleScroll, { passive: true });
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    container.addEventListener("touchcancel", handleTouchEnd, {
      passive: true,
    });

    return (): void => {
      container.removeEventListener("scroll", handleScroll);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, []);

  // ResizeObserver: catches height changes that don't come from React renders —
  // image loads, code block expansion, font swap, etc. When the content div grows
  // and we're sticky, snap to bottom immediately (same guard logic as useLayoutEffect).
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }

    const snapIfSticky = (): void => {
      if (
        !stickyBottomRef.current ||
        touchActiveRef.current ||
        smoothScrollingRef.current ||
        programmaticScrollRef.current
      ) {
        return;
      }
      if (container.scrollHeight <= lastSnapScrollHeightRef.current) {
        return;
      }
      programmaticScrollRef.current = true;
      container.scrollTop = container.scrollHeight;
      lastSnapScrollHeightRef.current = container.scrollHeight;
      lastScrollHandlerHeightRef.current = container.scrollHeight;
      // Double-rAF: first frame lets the browser emit the scroll event triggered
      // by our scrollTop assignment; second frame clears the guard after it fires.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          programmaticScrollRef.current = false;
        });
      });
    };

    // Observe the messages content div (grows as messages stream in or expand)
    const content = getElementById(DOM_IDS.MESSAGES_CONTENT);
    const observer = new ResizeObserver(snapIfSticky);
    if (content) {
      observer.observe(content);
    }

    return (): void => {
      observer.disconnect();
    };
  }, []);

  // Re-evaluate button visibility whenever messages change (content height may have changed)
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }
    const { scrollTop, scrollHeight, clientHeight } = container;
    const distFromBottom = scrollHeight - scrollTop - clientHeight;
    setShowScrollButton(
      activeThreadMessages.length > 0 && distFromBottom > 800,
    );
  }, [activeThreadMessages]);

  // Track which threads have had their initial scroll-to-bottom performed.
  const initialScrollDoneRef = useRef<Set<string>>(new Set());

  // Reset render window + sticky state when thread changes
  useEffect(() => {
    const currentThreadId = activeThreadId ?? null;
    if (renderWindowThreadRef.current !== currentThreadId) {
      setRenderWindowExpansions(0);
      renderWindowThreadRef.current = currentThreadId;
      // New thread: start sticky, clear any in-progress scroll
      stickyBottomRef.current = true;
      smoothScrollingRef.current = false;
      programmaticScrollRef.current = false;
      lastSnapScrollHeightRef.current = 0;
      lastScrollHandlerHeightRef.current = 0;
      setShowScrollButton(false);
    }
  }, [activeThreadId]);

  const hasAnyMessages = activeThreadMessages.length > 0;

  // Sticky-bottom: after every render, if we're pinned and new content arrived, snap to bottom.
  // useLayoutEffect fires synchronously after DOM commit so scrollHeight is up to date.
  // Only snaps when scrollHeight increases (new content) - not on every render - so manual
  // scrolling near the bottom doesn't trigger a snap.
  useLayoutEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }

    // Initial scroll-to-bottom once per thread (not just during streaming)
    const currentThreadId = activeThreadId ?? null;
    if (
      currentThreadId &&
      !initialScrollDoneRef.current.has(currentThreadId) &&
      hasAnyMessages &&
      currentRootFolderId !== "public"
    ) {
      initialScrollDoneRef.current.add(currentThreadId);
      programmaticScrollRef.current = true;
      container.scrollTop = container.scrollHeight;
      lastSnapScrollHeightRef.current = container.scrollHeight;
      lastScrollHandlerHeightRef.current = container.scrollHeight;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          programmaticScrollRef.current = false;
        });
      });
      return;
    }

    // Ongoing sticky: snap only when scrollHeight has grown (new content streamed in).
    // Skip if smooth scroll in progress or touch active.
    if (
      !stickyBottomRef.current ||
      touchActiveRef.current ||
      smoothScrollingRef.current
    ) {
      return;
    }
    if (container.scrollHeight <= lastSnapScrollHeightRef.current) {
      return;
    }
    programmaticScrollRef.current = true;
    container.scrollTop = container.scrollHeight;
    lastSnapScrollHeightRef.current = container.scrollHeight;
    lastScrollHandlerHeightRef.current = container.scrollHeight;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        programmaticScrollRef.current = false;
      });
    });
  });

  // After older history inserts above (via button click): restore scroll position so the view doesn't jump.
  // Captures both scrollTop and scrollHeight at click time; restores after messages render.
  const prevScrollRef = useRef<{
    scrollTop: number;
    scrollHeight: number;
  } | null>(null);
  useLayoutEffect(() => {
    if (!prevScrollRef.current) {
      return;
    }
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }
    const { scrollTop: prevScrollTop, scrollHeight: prevScrollHeight } =
      prevScrollRef.current;
    const heightDiff = container.scrollHeight - prevScrollHeight;
    if (heightDiff > 0) {
      // New content inserted above - shift scrollTop by the height increase
      container.scrollTop = prevScrollTop + heightDiff;
      prevScrollRef.current = null;
    }
    // If heightDiff <= 0, content not yet rendered - keep ref so next render can adjust.
  });

  return (
    <ErrorRetryContext.Provider value={errorActions}>
      <Div className="flex flex-col flex-1 min-h-0 relative">
        <Div
          ref={messagesContainerRef}
          id={DOM_IDS.MESSAGES_CONTAINER}
          className={cn(
            "flex-1 min-h-0 overflow-y-auto",
            "scrollbar-thin scrollbar-track-transparent scrollbar-thumb-blue-400/30 hover:scrollbar-thumb-blue-500/50 scrollbar-thumb-rounded-full",
          )}
        >
          {/* Sticky logo - inside scroll container for proper sticky behavior */}
          {/* Uses h-0 overflow-visible so it doesn't push content down on md+ (same line layout) */}
          {/* Below md: content has pt-20 to position below logo (separate line) */}
          {/* z-[1] so message editors (z-10+) appear above the logo */}
          {showBranding && viewMode === ViewMode.LINEAR && (
            <Div className="sticky top-0 z-1 h-0 overflow-visible pointer-events-none">
              <Div className="max-w-3xl mx-auto px-4 sm:px-8 md:px-10 pt-15">
                <Div className="pointer-events-auto flex bg-background/20 backdrop-blur rounded-lg p-2 shadow-sm border border-border/20 w-fit">
                  <Logo locale={locale} disabled size="h-10" />
                </Div>
              </Div>
            </Div>
          )}

          {/* Inner container with consistent padding and dynamic bottom padding */}
          {/* On native: no bottom padding needed since input is in normal flow */}
          <Div
            id={DOM_IDS.MESSAGES_CONTENT}
            style={
              platform.isReactNative
                ? { paddingBottom: LAYOUT.MESSAGES_BOTTOM_PADDING }
                : {
                    paddingBottom: `${inputHeight + LAYOUT.MESSAGES_BOTTOM_PADDING}px`,
                  }
            }
          >
            {/*
          Responsive top padding:
          - With branding (LINEAR view):
            - Below md: pt-35 (logo on separate line above)
            - md+: pt-15 (first message next to logo)
          - Without branding (FLAT/THREADED/DEBUG views):
            - pt-15 to clear the top toolbar
        */}
            <Div
              className={cn(
                "max-w-3xl mx-auto px-4 sm:px-8 md:px-10 flex flex-col gap-5",
                showBranding && viewMode === ViewMode.LINEAR
                  ? "pt-35 md:pt-15"
                  : "pt-15",
              )}
            >
              {/* Loading spinner for older history - shown while request is in-flight */}
              {isLoadingOlderHistory && (
                <Div className="flex justify-center py-2">
                  <Div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
                    <Span className="text-xs text-muted-foreground">
                      {ts("loadingOlderMessages")}
                    </Span>
                  </Div>
                </Div>
              )}
              {realMessages.length === 0 && !isLoading && !isLoadingBranch ? (
                <Div
                  style={{ minHeight: `${LAYOUT.SUGGESTIONS_MIN_HEIGHT}vh` }}
                >
                  <Div className="flex items-center justify-center h-full">
                    {/* Empty state - no messages and not loading */}
                  </Div>
                </Div>
              ) : realMessages.length === 0 &&
                (isLoading || isLoadingBranch) ? (
                <Div
                  style={{ minHeight: `${LAYOUT.SUGGESTIONS_MIN_HEIGHT}vh` }}
                >
                  <Div className="flex items-center justify-center h-full">
                    <Div className="h-6 w-6 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
                  </Div>
                </Div>
              ) : viewMode === ViewMode.FLAT ? (
                // Flat view (4chan style) - ALL messages in chronological order
                <FlatMessageView
                  messages={flatSortedMessages}
                  locale={locale}
                  logger={logger}
                  onMessageClick={handleFlatMessageClick}
                  onInsertQuote={handleInsertQuote}
                  currentUserId={currentUserId}
                  user={user}
                  onBranchMessage={branchMessage}
                  onRetryMessage={retryMessage}
                  onAnswerAsModel={answerAsAI}
                  onReplyMessage={async (
                    parentMessageId,
                    content,
                    attachments,
                  ) => {
                    await sendMessage({
                      content,
                      parentId: parentMessageId,
                      attachments,
                    });
                  }}
                  onVoteMessage={voteMessage}
                />
              ) : viewMode === ViewMode.THREADED ? (
                // Threaded view (Reddit style) - Show ALL messages, not just current path
                threadedRootMessages.map((rootMessage) => (
                  <ErrorBoundary key={rootMessage.id} locale={locale}>
                    <ThreadedMessage
                      message={rootMessage}
                      messageGroup={threadedMessageToGroupMap.get(
                        rootMessage.id,
                      )}
                      replies={getDirectReplies(
                        threadedPrimaryMessages,
                        rootMessage.id,
                      )}
                      allMessages={threadedPrimaryMessages}
                      messageToGroupMap={threadedMessageToGroupMap}
                      depth={0}
                      locale={locale}
                      logger={logger}
                      collapseState={collapseState}
                      currentUserId={currentUserId}
                      onBranchMessage={branchMessage}
                      onRetryMessage={retryMessage}
                      onAnswerAsModel={answerAsAI}
                      onReplyMessage={async (
                        parentMessageId,
                        content,
                        attachments,
                      ) => {
                        await sendMessage({
                          content,
                          parentId: parentMessageId,
                          attachments,
                        });
                      }}
                      onVoteMessage={voteMessage}
                      user={user}
                      ttsAutoplay={effectiveSettings.ttsAutoplay}
                      voiceId={resolvedVoiceId}
                    />
                  </ErrorBoundary>
                ))
              ) : (
                // Linear view (ChatGPT style) - Build path through message tree
                ((): JSX.Element => {
                  // Render window trimming: only render from last compaction boundary forward
                  // to keep DOM size small in long sessions with multiple compactions.
                  // Expands backwards compaction-by-compaction on scroll-up.
                  const { startIndex, hasTrimmedMessages } =
                    computeRenderWindowStart(realPath, renderWindowExpansions);

                  const visiblePath =
                    startIndex > 0 ? realPath.slice(startIndex) : realPath;

                  // The oldest loaded message ID for the "load older" request.
                  // When there are trimmed messages, the oldest LOADED message is realPath[0].
                  // When nothing is trimmed, it's realPath[0] as well.
                  const oldestLoadedId = realPath[0]?.id ?? null;

                  return (
                    <>
                      {/* Load older history button - shown when oldest message has hasOlderHistory flag */}
                      {realPath[0]?.metadata?.hasOlderHistory === true &&
                        !isLoadingOlderHistory &&
                        oldestLoadedId && (
                          <Div className="flex justify-center py-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                              onClick={(): void => {
                                // Anchor the current leaf before loading older history.
                                if (!leafMessageId) {
                                  const currentLeaf = realPath.at(-1);
                                  if (currentLeaf) {
                                    setLeafMessageId(currentLeaf.id);
                                  }
                                }
                                const container = messagesContainerRef.current;
                                if (container) {
                                  prevScrollRef.current = {
                                    scrollTop: container.scrollTop,
                                    scrollHeight: container.scrollHeight,
                                  };
                                }
                                loadOlderHistory(oldestLoadedId);
                              }}
                            >
                              {ts("showOlderMessages")}
                            </Button>
                          </Div>
                        )}

                      {/* Render window expand button: expand already-loaded messages backwards */}
                      {hasTrimmedMessages && (
                        <Div className="flex justify-center py-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                            onClick={(): void => {
                              const container = messagesContainerRef.current;
                              if (container) {
                                prevScrollRef.current = {
                                  scrollTop: container.scrollTop,
                                  scrollHeight: container.scrollHeight,
                                };
                              }
                              setRenderWindowExpansions((prev) => prev + 1);
                            }}
                          >
                            {ts("showOlderMessages")}
                          </Button>
                        </Div>
                      )}

                      <ErrorBoundary locale={locale}>
                        {viewMode === ViewMode.DEBUG ? (
                          <DebugLinearMessageView
                            messages={visiblePath}
                            branchInfo={branchInfo}
                            locale={locale}
                            logger={logger}
                            currentUserId={currentUserId ?? null}
                            user={user}
                            collapseState={collapseState}
                            rootFolderId={currentRootFolderId}
                            subFolderId={currentSubFolderId}
                            onRetryMessage={retryMessage}
                            onSwitchBranch={handleSwitchBranch}
                            onBranchMessage={branchMessage}
                            onStartEdit={startEdit}
                            onStartRetry={handleLinearStartRetry}
                            onStartAnswer={startAnswer}
                            answerAsAI={answerAsAI}
                            onCancelAction={cancelEditorAction}
                            editingMessageId={editingMessageId}
                            retryingMessageId={retryingMessageId}
                            answeringMessageId={answeringMessageId}
                            answerContent={answerContent}
                            onSetAnswerContent={setAnswerContent}
                            editorAttachments={editorAttachments}
                            isLoadingRetryAttachments={
                              isLoadingRetryAttachments
                            }
                            selectedSkill={selectedSkill}
                            selectedModel={selectedModel ?? null}
                            sendMessage={sendMessage}
                            onLoadNewerHistory={loadNewerHistory}
                            isLoadingNewerHistory={isLoadingNewerHistory}
                            onCancelQueued={cancelQueuedMessage}
                            onVoteMessage={voteMessage}
                            ttsAutoplay={effectiveSettings.ttsAutoplay}
                            voiceId={resolvedVoiceId}
                            threadId={activeThreadId}
                          />
                        ) : (
                          <LinearMessageView
                            messages={visiblePath}
                            branchInfo={branchInfo}
                            locale={locale}
                            logger={logger}
                            currentUserId={currentUserId ?? null}
                            user={user}
                            collapseState={collapseState}
                            rootFolderId={currentRootFolderId}
                            subFolderId={currentSubFolderId}
                            onRetryMessage={retryMessage}
                            onSwitchBranch={handleSwitchBranch}
                            onBranchMessage={branchMessage}
                            onStartEdit={startEdit}
                            onStartRetry={handleLinearStartRetry}
                            onStartAnswer={startAnswer}
                            answerAsAI={answerAsAI}
                            onCancelAction={cancelEditorAction}
                            editingMessageId={editingMessageId}
                            retryingMessageId={retryingMessageId}
                            answeringMessageId={answeringMessageId}
                            answerContent={answerContent}
                            onSetAnswerContent={setAnswerContent}
                            editorAttachments={editorAttachments}
                            isLoadingRetryAttachments={
                              isLoadingRetryAttachments
                            }
                            selectedSkill={selectedSkill}
                            selectedModel={selectedModel ?? null}
                            sendMessage={sendMessage}
                            onLoadNewerHistory={loadNewerHistory}
                            isLoadingNewerHistory={isLoadingNewerHistory}
                            onCancelQueued={cancelQueuedMessage}
                            onVoteMessage={voteMessage}
                            ttsAutoplay={effectiveSettings.ttsAutoplay}
                            voiceId={resolvedVoiceId}
                            threadId={activeThreadId}
                          />
                        )}
                      </ErrorBoundary>
                    </>
                  );
                })()
              )}

              {/* Loading spinner for newer history - shown while request is in-flight */}
              {isLoadingNewerHistory && (
                <Div className="flex justify-center py-2">
                  <Div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
                    <Span className="text-xs text-muted-foreground">
                      {ts("loadingNewerMessages")}
                    </Span>
                  </Div>
                </Div>
              )}

              {retiredModelNotice && (
                <Div
                  aria-live="polite"
                  className="mx-auto max-w-3xl px-4 py-3 text-sm text-muted-foreground sm:px-8 md:px-10"
                >
                  {retiredModelNotice}
                </Div>
              )}
              {showStreamProgress && (
                <LoadingIndicator label={ts("generationProgress.thinking")} />
              )}
              <Div ref={messagesEndRef} />
            </Div>
          </Div>
        </Div>

        {/* Scroll-to-bottom button: absolute overlay, outside the scroll container */}
        {showScrollButton && !platform.isReactNative && (
          <Div
            style={{
              position: "absolute" as const,
              left: 0,
              right: 0,
              bottom: `${inputHeight + LAYOUT.MESSAGES_BOTTOM_PADDING + 12}px`,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <Button
              variant="secondary"
              size="icon"
              className="pointer-events-auto rounded-full shadow-lg border border-border/50 bg-background/90 backdrop-blur h-10 w-10 [&_svg]:size-6"
              onClick={scrollToBottom}
            >
              <ChevronDown />
            </Button>
          </Div>
        )}
      </Div>
    </ErrorRetryContext.Provider>
  );
}
