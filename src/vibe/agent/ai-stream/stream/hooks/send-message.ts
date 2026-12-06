/**
 * Send Message Operation
 * Handles sending new messages in both incognito and server modes
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { success } from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { toast } from "next-vibe/ui/hooks/use-toast";
import { getCurrentUrl, silentReplaceState } from "next-vibe/ui/lib/location";
import { apiClient } from "next-vibe/unified-ui/hooks/store";

import { DefaultFolderId } from "../../../../core/execution-context";
import type { ChatMessage } from "../../../chat/db";
import { ThreadStatus, ThreadStreamingState } from "../../../chat/enum";
import folderContentsDefinition from "../../../chat/folder-contents/[rootFolderId]/definition";
import { useChatStore } from "../../../chat/hooks/store";
import { scopedTranslation as chatScopedTranslation } from "../../../chat/i18n";
import messagesDefinition from "../../../chat/threads/[threadId]/messages/definition";
import pathDefinitions from "../../../chat/threads/[threadId]/messages/path/definition";
import threadsDefinition from "../../../chat/threads/definition";
import type { FavoriteConfig } from "../../../skills/favorites/db";
import type { ChatModelId } from "../../models";
import { scopedTranslation } from "../i18n";
import { findUnreadableAttachment } from "./attachment-readability";
import { getAudioQueue } from "./audio-queue";
import { resolveSendParentId } from "./send-parent";
import type { StartStreamFn } from "./shared";
import { createAndSendUserMessage } from "./shared";
import { selectIncognitoBranchHistory } from "./upload-limit";
import type { StreamFailure } from "./use-ai-stream";

export interface SendMessageParams {
  content: string;
  threadId?: string;
  parentId?: string;
  toolConfirmations?: Array<{
    messageId: string;
    confirmed: boolean;
    updatedArgs?: Record<string, string | number | boolean | null>;
  }>;
  audioInput?: { file: File };
  attachments: File[];
  /** Image generation settings */
  imageSize?: string;
  imageQuality?: string;
  /** Music generation settings */
  musicDuration?: string;
}

export interface SendMessageDeps {
  logger: EndpointLogger;
  startStream: StartStreamFn;
  activeThreadId: string | null;
  currentRootFolderId: DefaultFolderId;
  currentSubFolderId: string | null;
  /** leafMessageId from the navigation store - used as starting point for branch-aware parent resolution */
  leafMessageId: string | null;
  user: JwtPayloadType;
  settings: {
    selectedModel: ChatModelId;
    selectedSkill: string;
    ttsAutoplay: boolean;
  };
  favoriteConfig: FavoriteConfig | null;
  locale: CountryLanguage;
}

export interface SendMessageResult {
  success: boolean;
  createdThreadId: string | null;
  failure?: StreamFailure;
}

/**
 * `startStream` already logs the canonical client row under `failure.requestId`
 * for transport, non-API, and server-rejection failures (including 402 credit
 * refusals). Rolling back the provisional optimistic thread after a reported
 * failure is the designed recovery, not a second warning.
 */
export function shouldWarnOnThreadRollback(
  failure: StreamFailure | undefined,
): boolean {
  return !failure?.requestId;
}

export async function sendMessage(
  params: SendMessageParams,
  deps: SendMessageDeps,
  onThreadCreated?: (
    threadId: string,
    rootFolderId: DefaultFolderId,
    subFolderId: string | null,
  ) => void,
): Promise<SendMessageResult> {
  const {
    logger,
    startStream,
    activeThreadId,
    currentRootFolderId,
    currentSubFolderId,
    leafMessageId,
    user,
    settings,
    favoriteConfig,
    locale,
  } = deps;
  const { content } = params;
  // Per send: a failure before startStream must not inherit the previous
  // send's credit refusal (rollback logging reads it).
  let failure: StreamFailure | undefined;
  let sendStage = "prepare-thread";
  let createdThreadIdForNewThread: string | null = null;
  if (settings.ttsAutoplay) {
    getAudioQueue(logger).primeForGesture();
  }

  logger.debug("Send message operation", {
    content: content.slice(0, 50),
    activeThreadId,
    currentRootFolderId,
  });

  try {
    if (params.attachments.length > 0) {
      sendStage = "check-attachments";
      const failed = await findUnreadableAttachment(params.attachments);
      if (failed) {
        logger.error("Chat attachment is unreadable before send", {
          sendStage,
          errorName: failed.errorName,
          attachmentIndex: failed.index,
          attachmentBytes: failed.bytes,
          attachmentCount: params.attachments.length,
          rootFolderId: currentRootFolderId,
        });
        const { t } = scopedTranslation.scopedT(locale);
        toast({
          description: t("input.attachments.unreadable"),
          variant: "destructive",
        });
        return { success: false, createdThreadId: null };
      }
      sendStage = "prepare-thread";
    }

    // Determine thread ID to use
    let threadIdToUse: string | null;
    const hasToolConfirmations =
      params.toolConfirmations && params.toolConfirmations.length > 0;
    if (hasToolConfirmations) {
      threadIdToUse = params.threadId ?? null;
    } else {
      threadIdToUse = activeThreadId === "new" ? null : activeThreadId;
    }

    let parentMessageId: string | null = null;
    let messageHistory: ChatMessage[] | null | undefined;

    // Load messages and determine parent
    if (threadIdToUse) {
      let threadMessages: ChatMessage[];
      if (currentRootFolderId === DefaultFolderId.INCOGNITO) {
        const { getMessagesForThread } =
          await import("../../../chat/incognito/storage");
        threadMessages = await getMessagesForThread(threadIdToUse, logger);
      } else {
        // Read from apiClient cache
        const cached = apiClient.getEndpointData(
          messagesDefinition.GET,
          logger,
          {
            urlPathParams: { threadId: threadIdToUse },
            requestData: { rootFolderId: currentRootFolderId },
          },
        );
        threadMessages = cached?.success ? cached.data.messages : [];
      }

      parentMessageId = resolveSendParentId({
        threadMessages,
        explicitParentId: params.parentId ?? null,
        leafMessageId,
      });

      // Server threads: never send messageHistory - server fetches from DB.
      // Incognito: send only the active branch from the latest compaction onward
      // (excluding local error bubbles and abandoned branches).
      messageHistory =
        currentRootFolderId === DefaultFolderId.INCOGNITO
          ? selectIncognitoBranchHistory(threadMessages, parentMessageId)
          : null;
    }

    // Ensure thread ID (create for new threads)
    if (!threadIdToUse) {
      createdThreadIdForNewThread = crypto.randomUUID();
      const newThreadId: string = createdThreadIdForNewThread;

      // Pre-seed both caches with empty data so queries find existing cache
      // entries on mount and staleTime prevents an immediate refetch.
      // Also mark the provisional thread pending-create until the server confirms
      // it (WS event or POST 200), so tab-resume/WS-gap resyncs do not GET a
      // non-existent thread and overwrite the optimistic cache with 404.
      if (currentRootFolderId !== DefaultFolderId.INCOGNITO) {
        useChatStore.getState().markThreadPendingCreate(newThreadId);
        apiClient.updateEndpointData(
          messagesDefinition.GET,
          logger,
          (old) =>
            old ??
            success({
              streamingState: ThreadStreamingState.IDLE,
              backgroundTasks: [],
              messages: [],
            }),
          {
            urlPathParams: { threadId: newThreadId },
            requestData: { rootFolderId: currentRootFolderId },
          },
        );
        apiClient.updateEndpointData(
          pathDefinitions.GET,
          logger,
          (old) =>
            old ??
            success({
              messages: [],
              hasOlderHistory: false,
              hasNewerMessages: false,
              resolvedLeafMessageId: null,
              oldestLoadedMessageId: null,
              compactionBoundaryId: null,
              newerChunkAnchorId: null,
            }),
          {
            urlPathParams: { threadId: newThreadId },
          },
        );
      }

      if (currentRootFolderId === DefaultFolderId.INCOGNITO) {
        const { createIncognitoThread } =
          await import("../../../chat/incognito/storage");
        await createIncognitoThread(
          chatScopedTranslation.scopedT(locale).t("common.newChat"),
          currentRootFolderId,
          currentSubFolderId,
          createdThreadIdForNewThread,
          logger,
        );
      }
      // Optimistically add new thread to sidebar cache.
      // urlPathParams must match what the sidebar passes - { rootFolderId, subFolderId, search }.
      const now = new Date();
      apiClient.updateEndpointData(
        threadsDefinition.GET,
        logger,
        (oldData) => {
          if (!oldData?.success) {
            return oldData;
          }
          type ThreadItem = (typeof oldData.data.threads)[number];
          const newThreadItem: ThreadItem = {
            id: newThreadId,
            title: chatScopedTranslation.scopedT(locale).t("common.newChat"),
            rootFolderId: currentRootFolderId,
            folderId: currentSubFolderId,
            status: ThreadStatus.ACTIVE,
            description: null,
            pinned: false,
            archived: false,
            streamingState: ThreadStreamingState.IDLE,
            rolesView: null,
            rolesEdit: null,
            rolesPost: null,
            rolesModerate: null,
            rolesAdmin: null,
            canEdit: true,
            canPost: true,
            canModerate: false,
            canDelete: true,
            canManagePermissions: false,
            createdAt: now,
            updatedAt: now,
          };
          return success({
            ...oldData.data,
            threads: [newThreadItem, ...oldData.data.threads],
            totalCount: oldData.data.totalCount + 1,
          });
        },
        {
          requestData: {
            subFolderId: currentSubFolderId,
            rootFolderId: currentRootFolderId,
          },
        },
      );

      // Optimistically add new thread to folder-contents cache
      type FolderItem =
        (typeof folderContentsDefinition.GET.types.ResponseOutput)["items"][number];
      const newFolderItem: FolderItem = {
        type: "thread",
        sortOrder: 0,
        id: newThreadId,
        userId: null,
        rootFolderId: currentRootFolderId,
        createdAt: now,
        updatedAt: now,
        // thread fields
        title: chatScopedTranslation.scopedT(locale).t("common.newChat"),
        folderId: currentSubFolderId,
        status: ThreadStatus.ACTIVE,
        description: null,
        pinned: false,
        archived: false,
        streamingState: ThreadStreamingState.IDLE,
        canEdit: true,
        canPost: true,
        canDelete: true,
        canModerate: false,
        canManagePermissions: false,
        rolesView: null,
        rolesEdit: null,
        rolesPost: null,
        rolesModerate: null,
        rolesAdmin: null,
        // folder-only fields (null for thread)
        name: null,
        icon: null,
        color: null,
        parentId: null,
        expanded: null,
        canManage: null,
        canCreateThread: null,
        rolesManage: null,
        rolesCreateThread: null,
        activeShareCount: null,
        lastSharedAt: null,
      };
      apiClient.updateEndpointData(
        folderContentsDefinition.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: [newFolderItem, ...old.data.items],
          });
        },
        {
          urlPathParams: { rootFolderId: currentRootFolderId },
          requestData: {
            subFolderId: currentSubFolderId,
            threadIds: null,
          },
        },
      );
    }

    const finalThreadId = threadIdToUse || createdThreadIdForNewThread;

    if (!finalThreadId) {
      logger.error("No thread ID available");
      return { success: false, createdThreadId: createdThreadIdForNewThread };
    }

    // Snapshot URL before navigation - needed for revert on failure
    const preNavigationUrl = getCurrentUrl();

    // Navigate immediately BEFORE creating messages - only for new threads
    if (onThreadCreated && createdThreadIdForNewThread) {
      onThreadCreated(finalThreadId, currentRootFolderId, currentSubFolderId);
    }

    const optimisticNavigationUrl = getCurrentUrl();

    // Use shared function for message creation and sending.
    // If the thread is already streaming, the server auto-queues the message.
    sendStage = "start-stream";
    const streamStarted = await createAndSendUserMessage(
      {
        content,
        parentMessageId,
        threadId: finalThreadId,
        audioInput: params.audioInput,
        attachments: params.attachments,
        operation: "send",
        messageHistory, // Pass pre-loaded message history for incognito mode
        toolConfirmations: params.toolConfirmations,
        imageSize: params.imageSize,
        imageQuality: params.imageQuality,
        musicDuration: params.musicDuration,
      },
      {
        logger,
        startStream: (data) =>
          startStream(data, (reason) => {
            failure = reason;
          }),
        currentRootFolderId,
        currentSubFolderId,
        user,
        settings,
        favoriteConfig,
        locale,
      },
    );

    // If stream failed and we created a new thread optimistically, revert everything
    if (!streamStarted && createdThreadIdForNewThread) {
      sendStage = "rollback-thread";
      const rollback = {
        ...failure,
        threadId: createdThreadIdForNewThread,
        rootFolderId: currentRootFolderId,
        model: settings.selectedModel,
        attachmentCount: params.attachments?.length ?? 0,
      };
      if (!shouldWarnOnThreadRollback(failure)) {
        // Designed recovery from a stream failure that startStream already
        // logged under failure.requestId (402 credit refusal, transport loss,
        // non-API proxy response, or server rejection). Avoid emitting a
        // duplicate warning row for the same send attempt.
        logger.debug("Stream failed - reverting optimistic new thread", {
          ...rollback,
          requestId: failure?.requestId,
        });
      } else {
        logger.warn(
          "Stream failed - reverting optimistic new thread",
          rollback,
        );
      }

      // Remove from threads sidebar cache
      apiClient.updateEndpointData(
        threadsDefinition.GET,
        logger,
        (oldData) => {
          if (!oldData?.success) {
            return oldData;
          }
          return success({
            ...oldData.data,
            threads: oldData.data.threads.filter(
              (t) => t.id !== createdThreadIdForNewThread,
            ),
            totalCount: Math.max(0, oldData.data.totalCount - 1),
          });
        },
        {
          requestData: {
            subFolderId: currentSubFolderId,
            rootFolderId: currentRootFolderId,
          },
        },
      );

      // Remove from folder-contents cache
      apiClient.updateEndpointData(
        folderContentsDefinition.GET,
        logger,
        (old) => {
          if (!old?.success) {
            return old;
          }
          return success({
            ...old.data,
            items: old.data.items.filter(
              (item) => item.id !== createdThreadIdForNewThread,
            ),
          });
        },
        {
          urlPathParams: { rootFolderId: currentRootFolderId },
          requestData: {
            subFolderId: currentSubFolderId,
            threadIds: null,
          },
        },
      );

      // Revert navigation back to where the user was
      if (preNavigationUrl && getCurrentUrl() === optimisticNavigationUrl) {
        silentReplaceState(preNavigationUrl);
      }
      if (!onThreadCreated) {
        useChatStore
          .getState()
          .clearThreadPendingCreate(createdThreadIdForNewThread);
      }
      return {
        success: false,
        createdThreadId: createdThreadIdForNewThread,
        failure,
      };
    }

    if (streamStarted && createdThreadIdForNewThread) {
      useChatStore
        .getState()
        .clearThreadPendingCreate(createdThreadIdForNewThread);
    }

    return {
      success: streamStarted,
      createdThreadId: createdThreadIdForNewThread,
    };
  } catch (error) {
    if (createdThreadIdForNewThread) {
      useChatStore
        .getState()
        .clearThreadPendingCreate(createdThreadIdForNewThread);
    }
    logger.error("Failed to send message", parseError(error), {
      sendStage,
      rootFolderId: currentRootFolderId,
      isExistingThread: Boolean(activeThreadId && activeThreadId !== "new"),
      model: settings.selectedModel,
      attachmentCount: params.attachments?.length ?? 0,
    });
    return { success: false, createdThreadId: null };
  }
}
