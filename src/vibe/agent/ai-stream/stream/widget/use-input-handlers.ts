/**
 * Input Handlers Hook
 * Handles input submission, keyboard events, model changes, and prompt filling
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { TextareaKeyboardEvent } from "next-vibe/ui/components/textarea";
import { useSilentHistory } from "next-vibe/ui/hooks/use-navigation";
import { useCallback, useLayoutEffect, useMemo, useRef } from "react";

import type { DefaultFolderId } from "../../../../core/execution-context";
import { useChatStore } from "../../../chat/hooks/store";
import {
  useChatNavigationStore,
  useChatNavigationStoreApi,
} from "../../../chat/hooks/use-chat-navigation-store";
import { useChatInputStore } from "../hooks/input-store";
import type { SendMessageResult } from "../hooks/send-message";
import {
  clearDraft,
  saveDraft,
  saveDraftAttachments,
} from "../hooks/use-input-autosave";
import {
  getCommittedThreadUrl,
  ownsSendNavigation,
  shouldWarnOnNavigationRevert,
} from "./send-navigation";

// Utility functions
const isValidInput = (input: string): boolean => input.trim().length > 0;
const isSubmitKeyPress = (e: TextareaKeyboardEvent): boolean =>
  e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey;

interface UseInputHandlersProps {
  sendMessage: (
    params: {
      content: string;
      threadId?: string;
      parentId?: string;
      toolConfirmations?: Array<{
        messageId: string;
        confirmed: boolean;
        updatedArgs?: Record<string, string | number | boolean | null>;
      }>;
      /** Audio input for voice-to-voice mode */
      audioInput?: { file: File };
      /** File attachments */
      attachments: File[];
      /** Image generation settings */
      imageSize?: string;
      imageQuality?: string;
      /** Music generation settings */
      musicDuration?: string;
    },
    onNewThread?: (
      threadId: string,
      rootFolderId: DefaultFolderId,
      subFolderId: string | null,
    ) => void,
  ) => Promise<SendMessageResult>;
  setInput: (input: string) => void;
  locale: CountryLanguage;
  logger: EndpointLogger;
  draftKey: string;
  /**
   * Checked before the composer is cleared. false = do not send now (e.g.
   * the uncensored-model consent dialog opened); the text stays as typed.
   */
  canSend?: () => boolean;
  canSendMedia?: (content: string, attachments: readonly File[]) => boolean;
}

interface UseInputHandlersReturn {
  submitMessage: () => Promise<void>;
  /** Submit with explicit content - bypasses async state issues */
  submitWithContent: (content: string) => Promise<void>;
  /** Submit with audio file - for voice-to-voice mode (server transcribes) */
  submitWithAudio: (audioFile: File) => Promise<void>;
  handleSubmit: () => Promise<void>;
  handleKeyDown: (e: TextareaKeyboardEvent) => void;
  handleScreenshot: () => Promise<void>;
}

export function useInputHandlers({
  sendMessage,
  setInput,
  locale,
  logger,
  draftKey,
  canSend,
  canSendMedia,
}: UseInputHandlersProps): UseInputHandlersReturn {
  const { pushState, replaceState } = useSilentHistory();
  const navigationStore = useChatNavigationStoreApi();
  const setNavigation = useChatNavigationStore((s) => s.setNavigation);
  const setLeafMessageId = useChatNavigationStore((s) => s.setLeafMessageId);
  const navActiveThreadId = useChatNavigationStore((s) => s.activeThreadId);
  const navRootFolderId = useChatNavigationStore((s) => s.currentRootFolderId);
  const navSubFolderId = useChatNavigationStore((s) => s.currentSubFolderId);

  // Keep a ref to sendMessage to avoid stale closures when React batches
  // state updates during navigation. The ref always points to the latest
  // sendMessage callback (which captures up-to-date settings, model, etc.).
  const sendMessageRef = useRef(sendMessage);
  const canSendRef = useRef(canSend);
  const canSendMediaRef = useRef(canSendMedia);
  useLayoutEffect(() => {
    sendMessageRef.current = sendMessage;
    canSendRef.current = canSend;
    canSendMediaRef.current = canSendMedia;
  }, [sendMessage, canSend, canSendMedia]);

  const publishThreadUrl = useCallback(
    (result: SendMessageResult, updateUrl: (url: string) => void): void => {
      const url = getCommittedThreadUrl(
        locale,
        navigationStore.getState(),
        result,
      );
      if (url) {
        updateUrl(url);
      }
    },
    [locale, navigationStore],
  );

  const submitMessage = useCallback(async () => {
    // Read current input from store at invocation time (not closure time)
    // to prevent stale values during navigation transitions.
    const currentInput = useChatInputStore.getState().input;
    const currentAttachments = useChatInputStore.getState().attachments;
    const currentImageSize = useChatInputStore.getState().imageSize;
    const currentImageQuality = useChatInputStore.getState().imageQuality;
    const currentMusicDuration = useChatInputStore.getState().musicDuration;

    logger.debug("Chat", "submitMessage called", {
      hasInput: Boolean(currentInput),
      isValidInput: isValidInput(currentInput),
      attachmentsCount: currentAttachments?.length || 0,
    });

    if (isValidInput(currentInput)) {
      if (
        canSendMediaRef.current?.(currentInput, currentAttachments) === false
      ) {
        return;
      }
      if (canSendRef.current && !canSendRef.current()) {
        logger.debug("Chat", "submitMessage held by canSend guard");
        return;
      }
      logger.debug("Chat", "submitMessage calling sendMessage");

      // Clear input immediately so the UI feels instant.
      // On failure the optimistic user message is removed from the chat and
      // we restore the input so the user can resend without retyping.
      useChatInputStore.getState().reset();
      // Mark submitting so the stop button appears instantly, before the first WS event.
      useChatInputStore.getState().setIsSubmitting(true);

      // Snapshot navigation state before sending - needed to revert on failure
      // These closure values are captured at render time (pre-navigation state).
      const preNavSnapshot = {
        activeThreadId: navActiveThreadId,
        currentRootFolderId: navRootFolderId,
        currentSubFolderId: navSubFolderId,
      };

      // Use ref to get latest sendMessage (avoids stale closure during navigation)
      const result = await sendMessageRef.current(
        {
          content: currentInput,
          attachments: currentAttachments,
          imageSize: currentImageSize,
          imageQuality: currentImageQuality,
          musicDuration: currentMusicDuration,
        },
        (threadId, rootFolderId, subFolderId) => {
          // Navigate to the newly created thread
          logger.debug("Chat", "Navigating to newly created thread", {
            threadId,
            rootFolderId,
            subFolderId,
          });

          // Update navigation store immediately for instant reactivity
          setNavigation({
            activeThreadId: threadId,
            currentRootFolderId: rootFolderId,
            currentSubFolderId: subFolderId,
          });

          // New thread - clear ?message= since it starts fresh (no branch to track)
          setLeafMessageId(null);
        },
      );
      publishThreadUrl(result, replaceState);

      if (!result.success) {
        // Restore input so the user can resend without retyping.
        // The optimistic user message was already removed from chat by addErrorMessageToChat.
        const current = navigationStore.getState();
        const ownsComposer = ownsSendNavigation(
          current,
          preNavSnapshot,
          result.createdThreadId,
        );
        if (ownsComposer) {
          useChatInputStore.getState().setIsSubmitting(false);
          useChatInputStore.getState().setInput(currentInput);
          useChatInputStore.getState().setAttachments(currentAttachments);
        }
        // The pre-send context's draft was autosaved empty by the reset above;
        // reverting navigation reloads that draft. Write the text back first
        // so the restore survives the revert.
        await saveDraft(draftKey, currentInput, logger);
        await saveDraftAttachments(draftKey, currentAttachments, logger);

        if (result.createdThreadId) {
          const ownsThread = ownsSendNavigation(
            navigationStore.getState(),
            preNavSnapshot,
            result.createdThreadId,
          );
          if (ownsThread) {
            setNavigation(preNavSnapshot);
          }
          useChatStore
            .getState()
            .clearThreadPendingCreate(result.createdThreadId);
          const revert = {
            ...result.failure,
            navigationRestored: ownsThread,
            threadId: result.createdThreadId,
            restoredDraftText: currentInput.length > 0,
            restoredDraftAttachments: currentAttachments.length,
          };
          if (!shouldWarnOnNavigationRevert(ownsThread, result.failure)) {
            // Designed recovery from a stream failure that startStream already
            // logged under result.failure.requestId while the user stayed on
            // the provisional thread; draft text and attachments were restored.
            logger.debug(
              "Stream failed - reverted navigation store to pre-send state",
              {
                ...revert,
                requestId: result.failure?.requestId,
              },
            );
          } else {
            // logger.warn(message, ...metadata) - "Chat" was being passed as
            // the message with the real description silently dropped
            // (metadata only keeps plain objects), so this reached the server
            // as a bare "[client] Chat" with no useful detail.
            logger.warn(
              ownsThread
                ? "Stream failed - reverted navigation store to pre-send state"
                : "Stream failed after the active thread changed",
              revert,
            );
          }
        }
      }

      // Clear the draft after successful send
      if (result.success) {
        logger.debug("Chat", "submitMessage completed, clearing draft");
        await clearDraft(draftKey, logger);
        logger.debug("Chat", "Draft cleared");
      }
    } else {
      logger.debug("Chat", "submitMessage blocked");
    }
  }, [
    logger,
    draftKey,
    navigationStore,
    setNavigation,
    setLeafMessageId,
    navActiveThreadId,
    navRootFolderId,
    navSubFolderId,
    replaceState,
    publishThreadUrl,
  ]);

  /**
   * Submit with explicit content - bypasses async state issues
   * Used for voice input direct submit where we need to send immediately
   */
  const submitWithContent = useCallback(
    async (content: string) => {
      const currentAttachments = useChatInputStore.getState().attachments;
      const currentImageSize = useChatInputStore.getState().imageSize;
      const currentImageQuality = useChatInputStore.getState().imageQuality;
      const currentMusicDuration = useChatInputStore.getState().musicDuration;

      logger.debug("Chat", "submitWithContent called", {
        contentLength: content.length,
        attachmentsCount: currentAttachments?.length || 0,
      });

      if (isValidInput(content)) {
        setInput(content);
        if (canSendMediaRef.current?.(content, currentAttachments) === false) {
          return;
        }
        logger.debug("Chat", "submitWithContent calling sendMessage");

        const preNavSnapshot = {
          activeThreadId: navActiveThreadId,
          currentRootFolderId: navRootFolderId,
          currentSubFolderId: navSubFolderId,
        };

        const result = await sendMessageRef.current(
          {
            content,
            attachments: currentAttachments,
            imageSize: currentImageSize,
            imageQuality: currentImageQuality,
            musicDuration: currentMusicDuration,
          },
          (threadId, rootFolderId, subFolderId) => {
            logger.debug("Chat", "Navigating to newly created thread", {
              threadId,
              rootFolderId,
              subFolderId,
            });
            // Update store immediately
            setNavigation({
              activeThreadId: threadId,
              currentRootFolderId: rootFolderId,
              currentSubFolderId: subFolderId,
            });
            // New thread - clear ?message= since it starts fresh
            setLeafMessageId(null);
          },
        );
        publishThreadUrl(result, pushState);

        if (!result.success) {
          if (result.createdThreadId) {
            if (
              ownsSendNavigation(
                navigationStore.getState(),
                preNavSnapshot,
                result.createdThreadId,
              )
            ) {
              setNavigation(preNavSnapshot);
            }
            useChatStore
              .getState()
              .clearThreadPendingCreate(result.createdThreadId);
          }
        }

        if (result.success) {
          await clearDraft(draftKey, logger);
          // Clear input after send
          setInput("");
        }
      } else {
        logger.debug("Chat", "submitWithContent blocked");
      }
    },
    [
      setInput,
      logger,
      draftKey,
      navigationStore,
      setNavigation,
      setLeafMessageId,
      navActiveThreadId,
      navRootFolderId,
      navSubFolderId,
      pushState,
      publishThreadUrl,
    ],
  );

  /**
   * Submit with audio file - for voice-to-voice mode
   * Server will transcribe audio and respond with TTS
   */
  const submitWithAudio = useCallback(
    async (audioFile: File) => {
      const currentAttachments = useChatInputStore.getState().attachments;

      logger.debug("Chat", "submitWithAudio called", {
        fileSize: audioFile.size,
        fileType: audioFile.type,
      });

      if (canSendMediaRef.current?.("", currentAttachments) === false) {
        return;
      }
      logger.debug("Chat", "submitWithAudio calling sendMessage with audio");

      const preNavSnapshot = {
        activeThreadId: navActiveThreadId,
        currentRootFolderId: navRootFolderId,
        currentSubFolderId: navSubFolderId,
      };

      const result = await sendMessageRef.current(
        {
          content: "", // Server will use transcribed audio as content
          audioInput: { file: audioFile },
          attachments: currentAttachments,
        },
        (threadId, rootFolderId, subFolderId) => {
          logger.debug("Chat", "Navigating to newly created thread", {
            threadId,
            rootFolderId,
            subFolderId,
          });
          // Update store immediately
          setNavigation({
            activeThreadId: threadId,
            currentRootFolderId: rootFolderId,
            currentSubFolderId: subFolderId,
          });
          // New thread - clear ?message= since it starts fresh
          setLeafMessageId(null);
        },
      );
      publishThreadUrl(result, pushState);

      if (!result.success) {
        if (result.createdThreadId) {
          setNavigation(preNavSnapshot);
          useChatStore
            .getState()
            .clearThreadPendingCreate(result.createdThreadId);
        }
      }
      if (result.success) {
        await clearDraft(draftKey, logger);
      }
    },
    [
      logger,
      draftKey,
      setNavigation,
      setLeafMessageId,
      navActiveThreadId,
      navRootFolderId,
      navSubFolderId,
      pushState,
      publishThreadUrl,
    ],
  );

  const handleKeyDown = useCallback(
    (e: TextareaKeyboardEvent) => {
      if (isSubmitKeyPress(e)) {
        e.preventDefault();
        void submitMessage();
      }
    },
    [submitMessage],
  );

  const handleScreenshot = useCallback(() => {
    // Screenshot functionality to be implemented
    logger.info("Screenshot requested");
    return Promise.resolve();
  }, [logger]);

  return useMemo(
    () => ({
      submitMessage,
      submitWithContent,
      submitWithAudio,
      handleSubmit: submitMessage,
      handleKeyDown,
      handleScreenshot,
    }),
    [
      submitMessage,
      submitWithContent,
      submitWithAudio,
      handleKeyDown,
      handleScreenshot,
    ],
  );
}
