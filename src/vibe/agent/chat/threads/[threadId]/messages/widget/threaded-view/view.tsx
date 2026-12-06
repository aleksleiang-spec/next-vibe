"use client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ErrorBoundary } from "next-vibe/ui/components/error-boundary";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import { CornerDownRight } from "next-vibe/ui/components/icons/CornerDownRight";
import { useTouchDevice } from "next-vibe/ui/hooks/use-touch-device";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { useWidgetItem } from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import React, { useCallback, useState } from "react";

import { LAYOUT } from "@/_pages/chat/lib/config/constants";
import { chatAnimations } from "@/_pages/chat/lib/design-tokens";

import { useSkill } from "../../../../../../skills/[id]/hooks";
import { processMessageGroupForTTS } from "../../../../../../text-to-speech/content-processing";
import { useTTSAudio } from "../../../../../../text-to-speech/hooks";
import type { TtsModelId } from "../../../../../../text-to-speech/models";
import type { ChatMessage } from "../../../../../db";
import { useChatNavigationStore } from "../../../../../hooks/use-chat-navigation-store";
import { getVoteStatus } from "../../[messageId]/vote/utils";
import type messagesDefinition from "../../definition";
import { loadMessageAttachments } from "../../hooks/load-message-attachments";
import type { CollapseStateStore } from "../../hooks/use-collapse-state";
import { useMessageEditorStore } from "../../hooks/use-message-editor-store";
import { scopedTranslation } from "../../i18n";
import { useMessageGroupName } from "../embedded-context";
import { MessageEditor } from "../message-editor";
import type { MessageGroup } from "../message-grouping";
import { ModelSkillSelectorModal } from "../model-skill-selector-modal";
import { ReplyInput } from "../reply-input";
import { UserProfileCard } from "../user-profile-card";
import { ThreadedMessageActions } from "./actions";
import { ThreadedMessageContent } from "./content";
import type { ThreadSegment } from "./thread-tree";

interface ThreadedSharedProps {
  /** All messages of the thread (user profile card post counts) */
  allMessages: ChatMessage[];
  depth: number;
  locale: CountryLanguage;
  logger: EndpointLogger;
  maxDepth?: number;
  /** Collapse state management callbacks */
  collapseState?: CollapseStateStore;
  currentUserId?: string;
  /** Message operations - passed from parent (no context dependency) */
  onBranchMessage?: (
    messageId: string,
    content: string,
    audioInput: { file: File } | undefined,
    attachments: File[] | undefined,
  ) => Promise<void>;
  onRetryMessage?: (
    messageId: string,
    attachments: File[] | undefined,
  ) => Promise<void>;
  onAnswerAsModel?: (
    messageId: string,
    content: string,
    attachments: File[] | undefined,
  ) => Promise<void>;
  onReplyMessage?: (
    parentMessageId: string,
    content: string,
    attachments: File[],
  ) => Promise<void>;
  onVoteMessage?: (messageId: string, vote: 1 | -1 | 0) => Promise<void>;
  user: JwtPayloadType;
  ttsAutoplay: boolean;
  voiceId: TtsModelId | undefined;
}

interface ThreadedSegmentProps extends ThreadedSharedProps {
  segment: ThreadSegment;
}

/**
 * One linear run of the conversation. Every message of the run renders at the
 * same depth; only the forks of the last message nest one level deeper.
 */
export function ThreadedSegment({
  segment,
  ...shared
}: ThreadedSegmentProps): JSX.Element {
  const lastIndex = segment.groups.length - 1;
  return (
    <Div
      className={cn("flex flex-col", shared.depth === 0 ? "gap-5" : "gap-3")}
    >
      {segment.groups.map((group, index) => (
        <ErrorBoundary key={group.primary.id} locale={shared.locale}>
          <ThreadedMessage
            {...shared}
            messageGroup={group}
            forks={index === lastIndex ? segment.forks : EMPTY_FORKS}
          />
        </ErrorBoundary>
      ))}
    </Div>
  );
}

const EMPTY_FORKS: ThreadSegment[] = [];

interface ThreadedMessageProps extends ThreadedSharedProps {
  messageGroup: MessageGroup;
  /** Branches below this message (empty, or two or more alternatives) */
  forks: ThreadSegment[];
}

function ThreadedMessage({
  messageGroup,
  forks,
  allMessages,
  depth,
  locale,
  logger,
  collapseState,
  maxDepth = LAYOUT.MAX_THREAD_DEPTH,
  currentUserId,
  onBranchMessage,
  onRetryMessage,
  onAnswerAsModel,
  onReplyMessage,
  onVoteMessage,
  user,
  ttsAutoplay,
  voiceId,
}: ThreadedMessageProps): JSX.Element {
  const message = messageGroup.primary;
  // Navigation state from Zustand store
  const rootFolderId = useChatNavigationStore((s) => s.currentRootFolderId);

  const { t } = scopedTranslation.scopedT(locale);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showDeepReplies, setShowDeepReplies] = useState(false);
  const [hoveredUserId, setHoveredUserId] = useState<string | null>(null);
  const [userCardPosition, setUserCardPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Editor state from Zustand store (shared across all view modes)
  const editingMessageId = useMessageEditorStore((s) => s.editingMessageId);
  const retryingMessageId = useMessageEditorStore((s) => s.retryingMessageId);
  const answeringMessageId = useMessageEditorStore((s) => s.answeringMessageId);
  const replyingToMessageId = useMessageEditorStore(
    (s) => s.replyingToMessageId,
  );
  const answerContent = useMessageEditorStore((s) => s.answerContent);
  const editorAttachments = useMessageEditorStore((s) => s.editorAttachments);
  const cancelAction = useMessageEditorStore((s) => s.cancelAction);
  const setAnswerContent = useMessageEditorStore((s) => s.setAnswerContent);
  const setLoadingRetryAttachments = useMessageEditorStore(
    (s) => s.setLoadingRetryAttachments,
  );
  const setEditorAttachments = useMessageEditorStore(
    (s) => s.setEditorAttachments,
  );
  const setRetrying = useMessageEditorStore((s) => s.setRetrying);
  const clearAnswering = useMessageEditorStore((s) => s.clearAnswering);
  const clearReplying = useMessageEditorStore((s) => s.clearReplying);

  // Async startRetry - loads attachments then sets retrying state
  const startRetry = useCallback(
    async (msg: ChatMessage) => {
      cancelAction();
      setLoadingRetryAttachments(true);
      const attachments = await loadMessageAttachments(msg, logger);
      setEditorAttachments(attachments);
      setRetrying(msg.id);
    },
    [
      cancelAction,
      setLoadingRetryAttachments,
      setEditorAttachments,
      setRetrying,
      logger,
    ],
  );

  const handleBranchEdit = useCallback(
    async (
      messageId: string,
      content: string,
      onBranch?: (
        id: string,
        content: string,
        audioInput: { file: File } | undefined,
        attachments: File[] | undefined,
      ) => Promise<void>,
    ) => {
      if (!onBranch) {
        return;
      }
      try {
        await onBranch(
          messageId,
          content,
          undefined,
          editorAttachments.length > 0 ? editorAttachments : undefined,
        );
        // Editor closed via event-handlers.ts when USER MESSAGE_CREATED arrives
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error(String(error));
        logger.error(
          "widget.messages.actions.handleBranchEdit.error",
          errorObj,
        );
      }
    },
    [logger, editorAttachments],
  );

  const handleConfirmRetry = useCallback(
    async (
      messageId: string,
      onRetry?: (id: string, attachments: File[] | undefined) => Promise<void>,
    ) => {
      if (!onRetry) {
        return;
      }
      try {
        await onRetry(
          messageId,
          editorAttachments.length > 0 ? editorAttachments : undefined,
        );
        // Editor closed via event-handlers.ts when USER MESSAGE_CREATED arrives
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error(String(error));
        logger.error(
          "widget.messages.actions.handleConfirmRetry.error",
          errorObj,
        );
      }
    },
    [logger, editorAttachments],
  );

  const handleConfirmAnswer = useCallback(
    async (
      messageId: string,
      onAnswer?: (
        id: string,
        content: string,
        attachments: File[] | undefined,
      ) => Promise<void>,
    ) => {
      if (!onAnswer) {
        return;
      }
      try {
        await onAnswer(
          messageId,
          answerContent,
          editorAttachments.length > 0 ? editorAttachments : undefined,
        );
        clearAnswering();
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error(String(error));
        logger.error(
          "widget.messages.actions.handleConfirmAnswer.error",
          errorObj,
        );
      }
    },
    [logger, answerContent, editorAttachments, clearAnswering],
  );

  const handleConfirmReply = useCallback(
    async (
      messageId: string,
      onReply:
        | ((
            parentMessageId: string,
            content: string,
            attachments: File[],
          ) => Promise<void>)
        | undefined,
      content: string,
      attachments: File[],
    ) => {
      if (!onReply) {
        return;
      }
      try {
        await onReply(messageId, content, attachments);
        clearReplying();
      } catch (error) {
        const errorObj =
          error instanceof Error ? error : new Error(String(error));
        logger.error(
          "widget.messages.actions.handleConfirmReply.error",
          errorObj,
        );
      }
    },
    [logger, clearReplying],
  );

  // Detect touch device for proper action visibility
  const isTouch = useTouchDevice();
  const { group: messageGroupClass } = useMessageGroupName();

  // Check if this message is currently streaming
  const liveMessage = useWidgetItem<typeof messagesDefinition.GET>()(
    (d) => d?.messages ?? [],
    (m) => m.id,
    message.id,
  );
  const isMessageStreaming = liveMessage?.metadata?.isStreaming ?? false;

  // TTS support for assistant messages
  // Process entire message group (primary + continuations) for sequential playback
  const allMessagesInGroup = React.useMemo(
    () => [messageGroup.primary, ...messageGroup.continuations],
    [messageGroup],
  );

  // Process messages for TTS (async operation)
  const [ttsText, setTtsText] = React.useState<string>("");

  React.useEffect(() => {
    void processMessageGroupForTTS(
      allMessagesInGroup,
      locale,
      logger,
      user,
    ).then(setTtsText);
  }, [allMessagesInGroup, locale, logger, user]);

  const {
    isLoading: isTTSLoading,
    isPlaying,
    playAudio,
    stopAudio,
    cancelLoading,
    currentChunk,
    totalChunks,
  } = useTTSAudio({
    messageId: message.id,
    text: ttsText,
    enabled: message.role === "assistant" && ttsAutoplay,
    isStreaming: isMessageStreaming,
    locale,
    user,
    logger,
    voiceId,
  });

  const hasReplies = forks.length > 0;
  const isEditing = editingMessageId === message.id;
  const isRetrying = retryingMessageId === message.id;
  const isAnswering = answeringMessageId === message.id;
  const isReplying = replyingToMessageId === message.id;

  // Get vote status
  const { userVote, voteScore } = getVoteStatus(message, currentUserId);

  const characterHook = useSkill(message.skill || undefined, user, logger);
  const characterName = characterHook.read?.data?.name ?? null;

  // Minimal fixed indent - just THREAD_INDENT for any nested level (no increase with depth)
  const indent = depth > 0 ? LAYOUT.THREAD_INDENT * 2 : 0;

  // Stable callback: hover user ID
  const handleUserIdHover = useCallback(
    (userId: string | null, position: { x: number; y: number } | null) => {
      setHoveredUserId(userId);
      setUserCardPosition(position);
    },
    [],
  );

  // Stable callback: start retry wrapper (sync → async)
  const handleStartRetry = useCallback(
    (msg: ChatMessage): void => {
      void startRetry(msg);
    },
    [startRetry],
  );

  // Stable style objects for indent
  const connectorStyle = React.useMemo(
    () => ({
      marginLeft: `${indent - LAYOUT.THREAD_LINE_MARGIN_OFFSET}px`,
      width: `${LAYOUT.THREAD_LINE_WIDTH}px`,
    }),
    [indent],
  );

  const containerPaddingStyle = React.useMemo(
    () => ({ paddingLeft: depth > 0 ? `${indent}px` : "0" }),
    [depth, indent],
  );

  const collapseButtonStyle = React.useMemo(
    () => ({
      left: depth > 0 ? `${indent - 26}px` : "-26px",
      position: "absolute" as const,
      top: "1rem",
    }),
    [depth, indent],
  );

  return (
    <Div className={cn(chatAnimations.slideIn, "relative")}>
      {/* Thread connector line - vertical line on the left */}
      {depth > 0 && (
        <Div style={connectorStyle}>
          <Div className="absolute left-0 top-0 bottom-0 bg-linear-to-b from-primary/30 via-primary/20 to-transparent" />
        </Div>
      )}

      {/* Message container */}
      <Div style={containerPaddingStyle}>
        <Div className={cn("relative group/thread-item", depth > 0 && "pl-4")}>
          {/* Collapse/Expand button for messages with replies */}
          {hasReplies && (
            <Div style={collapseButtonStyle}>
              <Div className="z-10">
                <Button
                  variant="ghost"
                  size="unset"
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className={cn(
                    "h-5 w-5 rounded",
                    "bg-card backdrop-blur-sm border border-border/60",
                    "flex items-center justify-center",
                    "hover:bg-primary/10 hover:border-primary/40 transition-all",
                    "text-muted-foreground hover:text-primary",
                    "shadow-sm",
                  )}
                  title={
                    isCollapsed
                      ? t("widget.threadedView.expandReplies")
                      : t("widget.threadedView.collapseReplies")
                  }
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </Button>
              </Div>
            </Div>
          )}

          {/* Message content */}
          <Div
            id={`thread-msg-${message.id}`}
            className={cn(messageGroupClass, "relative")}
          >
            {isEditing ? (
              <Div
                className={cn(
                  message.role === "user" ? "flex justify-end" : "",
                )}
              >
                <MessageEditor
                  message={message}
                  onBranch={(id, content) =>
                    handleBranchEdit(id, content, onBranchMessage)
                  }
                  onCancel={cancelAction}
                  locale={locale}
                  logger={logger}
                  user={user}
                />
              </Div>
            ) : isRetrying ? (
              <Div className="flex justify-end">
                <ModelSkillSelectorModal
                  titleKey="widget.threadedView.retryModal.title"
                  descriptionKey="widget.threadedView.retryModal.description"
                  onConfirm={(): Promise<void> =>
                    handleConfirmRetry(message.id, onRetryMessage)
                  }
                  onCancel={cancelAction}
                  confirmLabelKey="widget.threadedView.retryModal.confirmLabel"
                  locale={locale}
                  logger={logger}
                  user={user}
                />
              </Div>
            ) : (
              <ThreadedMessageContent
                message={message}
                messageGroup={messageGroup}
                depth={depth}
                locale={locale}
                user={user}
                collapseState={collapseState}
                currentUserId={currentUserId}
                onUserIdHover={handleUserIdHover}
                logger={logger}
                characterName={characterName}
                rootFolderId={rootFolderId}
              />
            )}

            {/* Reddit-style action bar - All features */}
            <ThreadedMessageActions
              message={message}
              locale={locale}
              isTouch={isTouch}
              onStartRetry={handleStartRetry}
              isTTSLoading={isTTSLoading}
              isPlaying={isPlaying}
              playAudio={playAudio}
              stopAudio={stopAudio}
              cancelLoading={cancelLoading}
              currentChunk={currentChunk}
              totalChunks={totalChunks}
              ttsText={ttsText}
              voiceId={voiceId}
              userVote={userVote}
              voteScore={voteScore}
              onVoteMessage={onVoteMessage}
              replyCount={forks.length}
              hasReplies={hasReplies}
              isCollapsed={isCollapsed}
              onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
              isEditing={isEditing}
              isRetrying={isRetrying}
              isAnswering={isAnswering}
              isReplying={isReplying}
            />
          </Div>

          {/* Show Answer-as-AI dialog below the message */}
          {isAnswering && (
            <Div className="mt-3">
              <ModelSkillSelectorModal
                titleKey="widget.threadedView.answerModal.title"
                descriptionKey="widget.threadedView.answerModal.description"
                showInput={true}
                inputValue={answerContent}
                onInputChange={setAnswerContent}
                inputPlaceholderKey="widget.threadedView.answerModal.inputPlaceholder"
                onConfirm={(): Promise<void> =>
                  handleConfirmAnswer(message.id, onAnswerAsModel)
                }
                onCancel={cancelAction}
                confirmLabelKey="widget.threadedView.answerModal.confirmLabel"
                locale={locale}
                logger={logger}
                user={user}
              />
            </Div>
          )}

          {/* Show Reply input below the message */}
          {isReplying && (
            <Div className="mt-3">
              <ReplyInput
                parentMessageId={message.id}
                onReply={async (parentId, content, attachments) => {
                  await handleConfirmReply(
                    parentId,
                    onReplyMessage,
                    content,
                    attachments,
                  );
                }}
                onCancel={cancelAction}
                locale={locale}
                logger={logger}
                user={user}
              />
            </Div>
          )}

          {/* Nested replies */}
          {hasReplies &&
            !isCollapsed &&
            (depth < maxDepth || showDeepReplies) && (
              <Div className="mt-3 flex flex-col gap-4">
                {forks.map((fork) => (
                  <ErrorBoundary
                    key={fork.groups[0]?.primary.id}
                    locale={locale}
                  >
                    <ThreadedSegment
                      segment={fork}
                      allMessages={allMessages}
                      depth={depth + 1}
                      locale={locale}
                      logger={logger}
                      collapseState={collapseState}
                      maxDepth={maxDepth}
                      currentUserId={currentUserId}
                      onBranchMessage={onBranchMessage}
                      onRetryMessage={onRetryMessage}
                      onAnswerAsModel={onAnswerAsModel}
                      onReplyMessage={onReplyMessage}
                      onVoteMessage={onVoteMessage}
                      user={user}
                      ttsAutoplay={ttsAutoplay}
                      voiceId={voiceId}
                    />
                  </ErrorBoundary>
                ))}
              </Div>
            )}

          {/* "Continue thread" button for deeply nested conversations */}
          {hasReplies &&
            !isCollapsed &&
            depth >= maxDepth &&
            !showDeepReplies && (
              <Button
                variant="ghost"
                size="unset"
                onClick={(): void => setShowDeepReplies(true)}
                className="mt-3 text-sm text-primary hover:text-primary cursor-pointer hover:underline transition-all flex items-center gap-1"
              >
                <CornerDownRight className="h-3.5 w-3.5" />
                {t("widget.threadedView.continueThread", {
                  count: forks.length,
                  replyText:
                    forks.length === 1
                      ? t("widget.threadedView.reply")
                      : t("widget.threadedView.replies"),
                })}
              </Button>
            )}
        </Div>
      </Div>

      {/* User Profile Hover Card */}
      {hoveredUserId && userCardPosition && (
        <UserProfileCard
          userId={hoveredUserId}
          userName={
            rootFolderId === "public" || rootFolderId === "shared"
              ? (message.authorName ??
                (message.authorId
                  ? message.authorId.slice(0, 8)
                  : t("widget.threadedView.userFallback")))
              : t("widget.threadedView.youLabel")
          }
          messages={allMessages}
          position={userCardPosition}
          locale={locale}
        />
      )}
    </Div>
  );
}
