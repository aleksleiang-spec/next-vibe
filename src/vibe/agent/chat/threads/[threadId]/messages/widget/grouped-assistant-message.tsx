"use client";
import type { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import { Audio } from "next-vibe/ui/components/audio";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Check } from "next-vibe/ui/components/icons/Check";
import { Copy } from "next-vibe/ui/components/icons/Copy";
import { Download } from "next-vibe/ui/components/icons/Download";
import { Image } from "next-vibe/ui/components/image";
import { Markdown } from "next-vibe/ui/components/markdown";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { Video } from "next-vibe/ui/components/video";
import {
  copyImageToClipboard,
  copyToClipboard,
} from "next-vibe/ui/lib/clipboard";
import { downloadFromUrl } from "next-vibe/ui/lib/download";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import { useWidgetLogger } from "next-vibe/unified-ui/_shared/use-widget-context";
import {
  type JSX,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { FieldValues } from "react-hook-form";

import { chatProse } from "@/_pages/chat/lib/design-tokens";

import { getChatModelById } from "../../../../../ai-stream/models";
import type { SendMessageParams } from "../../../../../ai-stream/stream/hooks/send-message";
import { calculateCreditCost } from "../../../../../models/models";
import { useSkill } from "../../../../../skills/[id]/hooks";
import {
  processMessageGroupForCopy,
  processMessageGroupForTTS,
} from "../../../../../text-to-speech/content-processing";
import type { TtsModelId } from "../../../../../text-to-speech/models";
import type { ChatMessage } from "../../../../db";
import { useChatBootContext } from "../../../../hooks/context";
import { DeletedMediaPlaceholder } from "../../../../storage/deleted-media-placeholder";
import type { CollapseStateStore } from "../hooks/use-collapse-state";
import { scopedTranslation } from "../i18n";
import { collapseRepetitionLoops } from "../repetition-loop";
import { AssistantMessageActions } from "./assistant-message-actions";
import { CompactingMessage } from "./compacting-message";
import {
  buildTurnSegments,
  isCompactDisplay,
  isToolRunning,
  type StepImage,
  useDetailsDisplay,
} from "./details-display";
import { useMessageGroupName } from "./embedded-context";
import { ErrorMessageBubble } from "./error-message-bubble";
import { FileAttachments } from "./file-attachments";
import { MessageAuthorInfo } from "./message-author";
import { type MessageGroup, sumGroupCreditCost } from "./message-grouping";
import { StepsGroup } from "./steps-group";
import { type ToolDecision, ToolDisplay } from "./tool-display";

interface GroupedAssistantMessageProps {
  group: MessageGroup;
  locale: CountryLanguage;
  onAnswerAsModel: ((messageId: string) => void) | null;
  showAuthor: boolean;
  logger: EndpointLogger;
  /** Hide action buttons (copy, TTS, delete). Used for read-only demos. */
  readOnly: boolean;
  /** Override the platform used for tool definition loading */
  platformOverride: Platform | null;
  /** Collapse state management callbacks */
  collapseState: CollapseStateStore | null;
  /** Root folder ID for author display */
  rootFolderId: DefaultFolderId;
  /** User for rendering */
  user: JwtPayloadType;
  /** Send message callback for tool confirmations (null in read-only mode) */
  sendMessage: ((params: SendMessageParams) => void) | null;
  /** TTS autoplay setting */
  ttsAutoplay: boolean;
  /** TTS voice preference */
  voiceId: TtsModelId | undefined;
  /** Extra class on root element */
  className?: string;
  /** Vote callback - null when voting is not available */
  onVote: ((messageId: string, vote: 1 | -1 | 0) => Promise<void>) | null;
  userVote: "up" | "down" | null;
  voteScore: number;
}

// ============================================================================
// Sub-components for better performance during streaming
// ============================================================================

/**
 * Batch Confirmation Banner - memoized to prevent re-renders
 */
interface BatchConfirmationBannerProps {
  batchDecisions: Map<string, ToolDecision>;
  locale: CountryLanguage;
}

const BatchConfirmationBanner = memo(function BatchConfirmationBanner({
  batchDecisions,
  locale,
}: BatchConfirmationBannerProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);

  // Calculate counts from decisions
  const pendingCount = [...batchDecisions.values()].filter(
    (d) => d.type === "pending",
  ).length;
  const confirmedCount = [...batchDecisions.values()].filter(
    (d) => d.type === "confirmed",
  ).length;
  const declinedCount = [...batchDecisions.values()].filter(
    (d) => d.type === "declined",
  ).length;

  return (
    <Div className="mb-3 rounded-lg border border-warning/20 bg-warning/10 p-3">
      <Div className="flex items-center justify-between">
        <Span className="text-sm font-medium text-warning">
          {t("widget.batchToolConfirmation.title")}
        </Span>
        <Div className="flex items-center gap-2 text-xs">
          <Span className="text-success">✓ {confirmedCount}</Span>
          <Span className="text-destructive">✕ {declinedCount}</Span>
          <Span className="text-muted-foreground">{pendingCount}</Span>
        </Div>
      </Div>
    </Div>
  );
});

/**
 * Tool Message - one tool card. In Compact (beta) only a tool waiting for
 * the user's decision renders here: it always shows outside the folded steps,
 * hiding it would stall the turn.
 */
interface ToolMessageProps {
  message: ChatMessage;
  locale: CountryLanguage;
  user: JwtPayloadType;
  primaryId: string;
  decision: ToolDecision | null;
  onConfirm: ((formData: FieldValues) => void) | null;
  onCancel: (() => void) | null;
  collapseState: CollapseStateStore | null;
  logger: EndpointLogger;
  platformOverride: Platform | null;
}

const ToolMessage = memo(
  function ToolMessage({
    message,
    locale,
    user,
    primaryId,
    decision,
    onConfirm,
    onCancel,
    collapseState,
    logger,
    platformOverride,
  }: ToolMessageProps): JSX.Element | null {
    const detailsDisplay = useDetailsDisplay();
    if (!message.metadata?.toolCall) {
      return null;
    }

    // Synthetic tool messages (image_gen, audio_gen, video_gen) exist only for LLM context.
    // The media is already shown via generatedMedia on the ASSISTANT message above.
    if (message.metadata.toolCall.toolName.endsWith("_gen")) {
      return null;
    }

    return (
      <ToolDisplay
        // Remount on a settings change: the card keeps its open state locally.
        key={detailsDisplay}
        toolCall={message.metadata.toolCall}
        locale={locale}
        user={user}
        platformOverride={platformOverride ?? undefined}
        threadId={message.threadId}
        messageId={message.id}
        collapseState={collapseState ?? undefined}
        onConfirm={onConfirm ?? undefined}
        onCancel={onCancel ?? undefined}
        parentId={primaryId}
        decision={decision ?? undefined}
        logger={logger}
      />
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison for better performance
    return (
      prevProps.message.id === nextProps.message.id &&
      prevProps.message.metadata?.toolCall ===
        nextProps.message.metadata?.toolCall &&
      prevProps.decision === nextProps.decision &&
      prevProps.onConfirm === nextProps.onConfirm &&
      prevProps.onCancel === nextProps.onCancel &&
      prevProps.collapseState === nextProps.collapseState
    );
  },
);

/**
 * Assistant Content Message - renders a single assistant message.
 * Custom memo comparator ensures re-renders only when this specific message changes,
 * preventing cascading re-renders across all messages during streaming.
 */
interface AssistantContentMessageProps {
  message: ChatMessage;
  /**
   * The text to render. Compact (beta): reasoning removed (it shows in the
   * steps row). Other modes: the raw content, <think> sections included.
   */
  text: string;
  hasContentAfter: boolean;
  collapseState: CollapseStateStore | null;
  locale: CountryLanguage;
}

/**
 * Copy/Download action buttons for generated media (image or audio).
 */
function MediaActions({
  url,
  type,
  locale,
}: {
  url: string;
  type: "image" | "audio" | "video";
  locale: CountryLanguage;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const logger = useWidgetLogger();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback((): void => {
    const reportCopyFailure = (copiedOk: boolean): void => {
      if (!copiedOk) {
        logger.warn("Clipboard write failed", {
          component: "MediaActions",
          operation: type === "image" ? "copyImage" : "copyMediaUrl",
          mediaType: type,
          isSecureContext: globalThis.isSecureContext,
        });
      }
    };
    if (type === "image") {
      void copyImageToClipboard(url, logger).then((copiedOk) => {
        reportCopyFailure(copiedOk);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return undefined;
      });
    } else {
      void copyToClipboard(url, logger).then((copiedOk) => {
        reportCopyFailure(copiedOk);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return undefined;
      });
    }
  }, [url, type, logger]);

  const handleDownload = useCallback((): void => {
    const ext = type === "image" ? "jpg" : type === "audio" ? "mp3" : "mp4";
    const filename = `generated-${type}-${Date.now()}.${ext}`;
    downloadFromUrl(filename, url);
  }, [url, type]);

  const copyLabel = copied
    ? t("widget.common.generatedMediaActions.copied")
    : t("widget.common.generatedMediaActions.copy");

  return (
    <Div className="flex items-center gap-1 mt-1.5">
      <Button
        variant="ghost"
        size="unset"
        onClick={handleCopy}
        title={copyLabel}
        className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs text-muted-foreground hover:text-foreground"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-success" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        {copyLabel}
      </Button>
      <Button
        variant="ghost"
        size="unset"
        onClick={handleDownload}
        title={t("widget.common.generatedMediaActions.download")}
        className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs text-muted-foreground hover:text-foreground"
      >
        <Download className="h-3.5 w-3.5" />
        {t("widget.common.generatedMediaActions.download")}
      </Button>
    </Div>
  );
}

/**
 * Generated image with prompt toggle.
 * Shows the image by default; clicking "Show prompt" swaps it for the refined prompt text.
 */
function GeneratedImageWithPrompt({
  url,
  prompt,
  locale,
  onError,
}: {
  url: string;
  prompt: string;
  locale: CountryLanguage;
  onError: () => void;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <Div className="mt-2 max-w-lg">
      {showPrompt ? (
        <P className="text-sm text-muted-foreground italic px-1">{prompt}</P>
      ) : (
        <Image
          src={url}
          alt={prompt || "Generated image"}
          unoptimized
          width={1024}
          height={1024}
          onError={onError}
          className="rounded-lg w-full h-auto"
        />
      )}
      <Div className="flex items-center gap-1 mt-1.5">
        <MediaActions url={url} type="image" locale={locale} />
        {prompt ? (
          <Button
            variant="ghost"
            size="unset"
            onClick={() => setShowPrompt((v) => !v)}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs text-muted-foreground hover:text-foreground"
          >
            {showPrompt
              ? t("widget.common.generatedMediaActions.hidePrompt")
              : t("widget.common.generatedMediaActions.showPrompt")}
          </Button>
        ) : null}
      </Div>
    </Div>
  );
}

/** An image a tool generated, shown inline in the answer below the steps row. */
function ToolGeneratedImage({
  url,
  prompt,
  locale,
}: {
  url: string;
  prompt: string;
  locale: CountryLanguage;
}): JSX.Element {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <DeletedMediaPlaceholder locale={locale} unavailable />;
  }
  return (
    <GeneratedImageWithPrompt
      url={url}
      prompt={prompt}
      locale={locale}
      onError={() => setFailed(true)}
    />
  );
}

/** Images the tools of a steps run generated: part of the answer, never folded. */
function StepImages({
  images,
  locale,
}: {
  images: StepImage[];
  locale: CountryLanguage;
}): JSX.Element {
  return (
    <Div className="mt-1">
      {images.map((image) => (
        <ToolGeneratedImage
          key={image.key}
          url={image.url}
          prompt={image.prompt}
          locale={locale}
        />
      ))}
    </Div>
  );
}

const AssistantContentMessage = memo(
  function AssistantContentMessage({
    message,
    text,
    hasContentAfter,
    collapseState,
    locale,
  }: AssistantContentMessageProps): JSX.Element | null {
    // Answers stored before the stream cut model loops (4,173 "Done." in one
    // answer) show the looping phrase once.
    const content = useMemo(() => collapseRepetitionLoops(text), [text]);
    const generatedMedia = message.metadata?.generatedMedia;
    const mediaUrl = generatedMedia?.url;
    const [failedUrl, setFailedUrl] = useState<string>();
    const handleMediaError = (): void => setFailedUrl(mediaUrl);

    if (!content.trim() && !generatedMedia) {
      return null;
    }

    return (
      <Div className="mb-3 last:mb-0">
        {content.trim() ? (
          <Markdown
            content={content}
            messageId={message.id}
            hasContentAfter={hasContentAfter}
            collapseState={collapseState ?? undefined}
            isMessageStreaming={Boolean(message.metadata?.isStreaming)}
          />
        ) : null}
        {/* Generated Media (image / audio / video) */}
        {mediaUrl && failedUrl === mediaUrl ? (
          <DeletedMediaPlaceholder locale={locale} unavailable />
        ) : generatedMedia ? (
          generatedMedia.type === "image" && generatedMedia.url ? (
            <GeneratedImageWithPrompt
              url={generatedMedia.url}
              prompt={generatedMedia.prompt ?? ""}
              locale={locale}
              onError={handleMediaError}
            />
          ) : generatedMedia.type === "audio" && generatedMedia.url ? (
            <Div className="mt-2 w-full">
              <Audio
                src={generatedMedia.url}
                controls
                className="w-full"
                onError={handleMediaError}
              />
              <MediaActions
                url={generatedMedia.url}
                type="audio"
                locale={locale}
              />
            </Div>
          ) : generatedMedia.type === "video" && generatedMedia.url ? (
            <Div className="mt-2 max-w-lg">
              <Video
                src={generatedMedia.url}
                controls
                onError={handleMediaError}
                className="rounded-lg w-full h-auto"
              />
              <MediaActions
                url={generatedMedia.url}
                type="video"
                locale={locale}
              />
            </Div>
          ) : null
        ) : null}
        {/* File Attachments */}
        {message.metadata?.attachments &&
          message.metadata.attachments.length > 0 && (
            <FileAttachments attachments={message.metadata.attachments} />
          )}
      </Div>
    );
  },
  (prev, next) =>
    prev.message === next.message &&
    prev.text === next.text &&
    prev.hasContentAfter === next.hasContentAfter &&
    prev.collapseState === next.collapseState,
);

/**
 * Messages List with Tool Confirmation - handles all tool confirmation logic
 */
interface MessagesListProps {
  allMessages: ChatMessage[];
  primaryId: string;
  primaryThreadId: string;
  locale: CountryLanguage;
  user: JwtPayloadType;
  logger: EndpointLogger;
  collapseState: CollapseStateStore | null;
  sendMessage: ((params: SendMessageParams) => void) | null;
  platformOverride: Platform | null;
  rootFolderId: DefaultFolderId;
}

const MessagesList = memo(function MessagesList({
  allMessages,
  primaryId,
  primaryThreadId,
  locale,
  user,
  logger,
  collapseState,
  sendMessage,
  platformOverride,
  rootFolderId,
}: MessagesListProps): JSX.Element {
  // Find tools waiting for confirmation
  const toolsWaitingForConfirmation = useMemo(
    () =>
      allMessages
        .filter(
          (msg) =>
            msg.role === "tool" &&
            msg.metadata?.toolCall?.waitingForConfirmation,
        )
        .map((msg) => ({
          messageId: msg.id,
          parentId: msg.parentId,
          toolCall: msg.metadata!.toolCall!,
        })),
    [allMessages],
  );

  const hasToolWaitingForConfirmation = toolsWaitingForConfirmation.length > 0;

  // Confirmation state - used for both single and multiple tools
  const [batchDecisions, setBatchDecisions] = useState<
    Map<string, ToolDecision>
  >(new Map());

  // Track if we've already submitted to prevent double submission
  const hasSubmittedRef = useRef(false);

  // Initialize/update batch decisions when tools arrive (adjusted during render).
  // Runs whenever the tool list changes so that tools arriving after the
  // first one (sequential streaming) are also added to the batch map.
  const hasNewTools = toolsWaitingForConfirmation.some(
    (tool) => !batchDecisions.has(tool.messageId),
  );
  if (hasNewTools) {
    const next = new Map(batchDecisions);
    for (const tool of toolsWaitingForConfirmation) {
      if (!next.has(tool.messageId)) {
        next.set(tool.messageId, { type: "pending" });
      }
    }
    setBatchDecisions(next);
  }

  // Batch confirmation handlers
  const handleBatchConfirm = useCallback(
    (messageId: string, formData: FieldValues) => {
      const argsRecord: Record<string, string | number | boolean | null> = {};
      for (const [key, value] of Object.entries(formData)) {
        if (
          typeof value === "string" ||
          typeof value === "number" ||
          typeof value === "boolean" ||
          value === null
        ) {
          argsRecord[key] = value;
        }
      }

      const newDecisions = new Map(batchDecisions);
      newDecisions.set(messageId, {
        type: "confirmed",
        updatedArgs: argsRecord,
      });
      setBatchDecisions(newDecisions);

      const allDecided = toolsWaitingForConfirmation.every((tool) => {
        const decision = newDecisions.get(tool.messageId);
        return decision && decision.type !== "pending";
      });

      if (
        allDecided &&
        hasToolWaitingForConfirmation &&
        !hasSubmittedRef.current
      ) {
        hasSubmittedRef.current = true;

        const toolConfirmations = toolsWaitingForConfirmation
          .map((tool) => {
            const decision = newDecisions.get(tool.messageId);
            if (!decision || decision.type === "pending") {
              return null;
            }

            return {
              messageId: tool.messageId,
              confirmed: decision.type === "confirmed",
              updatedArgs:
                decision.type === "confirmed"
                  ? decision.updatedArgs
                  : undefined,
            };
          })
          .filter((conf): conf is NonNullable<typeof conf> => conf !== null);

        // Pass the tool message's parentId as the confirm stream's parent.
        // All approve tools in a batch share the same parentId (children of the
        // same assistant placeholder). Using this ensures the confirm stream
        // always continues from the correct branch - even if a wakeUp revival
        // has added new messages to the thread since the approve was issued.
        // If parentId is null (incognito / root), send-message falls back to leafMessageId.
        const confirmParentId =
          toolsWaitingForConfirmation[0]?.parentId ?? null;
        sendMessage?.({
          content: "",
          attachments: [],
          threadId: primaryThreadId,
          parentId: confirmParentId ?? undefined,
          toolConfirmations,
        });
      }
    },
    [
      batchDecisions,
      hasToolWaitingForConfirmation,
      toolsWaitingForConfirmation,
      sendMessage,
      primaryThreadId,
    ],
  );

  const handleBatchCancel = useCallback(
    (messageId: string) => {
      const newDecisions = new Map(batchDecisions);
      newDecisions.set(messageId, { type: "declined" });
      setBatchDecisions(newDecisions);

      const allDecided = toolsWaitingForConfirmation.every((tool) => {
        const decision = newDecisions.get(tool.messageId);
        return decision && decision.type !== "pending";
      });

      if (
        allDecided &&
        hasToolWaitingForConfirmation &&
        !hasSubmittedRef.current
      ) {
        hasSubmittedRef.current = true;

        const toolConfirmations = toolsWaitingForConfirmation
          .map((tool) => {
            const decision = newDecisions.get(tool.messageId);
            if (!decision || decision.type === "pending") {
              return null;
            }

            return {
              messageId: tool.messageId,
              confirmed: decision.type === "confirmed",
              updatedArgs:
                decision.type === "confirmed"
                  ? decision.updatedArgs
                  : undefined,
            };
          })
          .filter((conf): conf is NonNullable<typeof conf> => conf !== null);

        // Same as handleBatchConfirm: use the tool message's parentId.
        const cancelParentId = toolsWaitingForConfirmation[0]?.parentId ?? null;
        sendMessage?.({
          content: "",
          attachments: [],
          threadId: primaryThreadId,
          parentId: cancelParentId ?? undefined,
          toolConfirmations,
        });
      }
    },
    [
      batchDecisions,
      hasToolWaitingForConfirmation,
      toolsWaitingForConfirmation,
      sendMessage,
      primaryThreadId,
    ],
  );

  // Create stable callback references for tool handlers
  const createConfirmHandler = useCallback(
    (messageId: string): ((formData: FieldValues) => void) => {
      return (formData: FieldValues): void => {
        handleBatchConfirm(messageId, formData);
      };
    },
    [handleBatchConfirm],
  );

  const createCancelHandler = useCallback(
    (messageId: string): (() => void) => {
      return (): void => {
        handleBatchCancel(messageId);
      };
    },
    [handleBatchCancel],
  );

  const detailsDisplay = useDetailsDisplay();
  const compact = isCompactDisplay(detailsDisplay);

  // Compact (beta): folded runs of thinking + tool calls, answer text,
  // pending tools, errors and compaction notices.
  const segments = useMemo(
    () => (compact ? buildTurnSegments(allMessages) : []),
    [allMessages, compact],
  );

  // Other modes: index of the first tool waiting for confirmation (banner placement)
  const firstPendingToolIndex = useMemo(() => {
    return allMessages.findIndex(
      (msg) =>
        msg.role === "tool" && msg.metadata?.toolCall?.waitingForConfirmation,
    );
  }, [allMessages]);

  // Precompute hasContentAfter for every index in O(N) rather than O(N²)
  const hasContentAfterMap = useMemo(() => {
    const map = new Map<string, boolean>();
    let hasContent = false;
    for (let i = allMessages.length - 1; i >= 0; i--) {
      map.set(allMessages[i].id, hasContent);
      if ((allMessages[i].content ?? "").trim().length > 0) {
        hasContent = true;
      }
    }
    return map;
  }, [allMessages]);

  const renderToolMessage = (
    message: ChatMessage,
    key: string,
    showBatchBanner: boolean,
  ): JSX.Element => {
    const decision = hasToolWaitingForConfirmation
      ? (batchDecisions.get(message.id) ?? null)
      : null;
    return (
      <Div key={key}>
        {/* Batch confirmation status banner - rendered just above the first pending tool */}
        {toolsWaitingForConfirmation.length > 1 && showBatchBanner && (
          <BatchConfirmationBanner
            batchDecisions={batchDecisions}
            locale={locale}
          />
        )}
        <ToolMessage
          message={message}
          locale={locale}
          user={user}
          primaryId={primaryId}
          decision={decision}
          onConfirm={
            hasToolWaitingForConfirmation
              ? createConfirmHandler(message.id)
              : null
          }
          onCancel={
            hasToolWaitingForConfirmation
              ? createCancelHandler(message.id)
              : null
          }
          collapseState={collapseState}
          logger={logger}
          platformOverride={platformOverride}
        />
      </Div>
    );
  };

  const renderCompacting = (message: ChatMessage, key: string): JSX.Element => {
    const { metadata, content } = message;
    const isFailed = metadata?.compactingFailed === true;
    // Use metadata.isStreaming during live session (set by COMPACTING_DELTA/DONE handlers).
    // Fall back to !content for page refresh where metadata.isStreaming is not persisted.
    const isStreaming =
      !isFailed &&
      (metadata?.isStreaming === true ||
        (metadata?.isStreaming === undefined && !content));
    return (
      <CompactingMessage
        key={key}
        content={content ?? ""}
        isStreaming={isStreaming}
        isFailed={isFailed}
        compactedMessageCount={metadata?.compactedMessageCount}
        locale={locale}
      />
    );
  };

  if (!compact) {
    return (
      <>
        {allMessages.map((message, index) => {
          if (message.role === "tool" && message.metadata?.toolCall) {
            return renderToolMessage(
              message,
              message.id,
              index === firstPendingToolIndex,
            );
          }

          if (message.role === "error") {
            return (
              <ErrorMessageBubble
                key={message.id}
                message={message}
                rootFolderId={rootFolderId}
                messages={allMessages}
              />
            );
          }

          if (message.role === "assistant") {
            if (message.metadata?.isCompacting) {
              return renderCompacting(message, message.id);
            }
            return (
              <AssistantContentMessage
                key={message.id}
                message={message}
                text={message.content ?? ""}
                hasContentAfter={hasContentAfterMap.get(message.id) ?? false}
                collapseState={collapseState}
                locale={locale}
              />
            );
          }

          return null;
        })}
      </>
    );
  }

  const isTurnStreaming = allMessages.some((msg) => msg.metadata?.isStreaming);
  const firstPendingSegmentKey = segments.find(
    (segment) => segment.kind === "pendingTool",
  )?.key;

  return (
    <>
      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;

        if (segment.kind === "steps") {
          const lastStep = segment.steps.at(-1);
          const active =
            isLast &&
            (isTurnStreaming ||
              (lastStep?.kind === "thinking" && lastStep.isOpen) ||
              (lastStep?.kind === "tool" && isToolRunning(lastStep.toolCall)));
          return (
            <Div key={segment.key} className="mb-3 last:mb-0">
              <StepsGroup
                segment={segment}
                active={active}
                streaming={isTurnStreaming}
                locale={locale}
                user={user}
                logger={logger}
                platformOverride={platformOverride}
                collapseState={collapseState}
                primaryId={primaryId}
              />
              {segment.images.length > 0 && (
                <StepImages images={segment.images} locale={locale} />
              )}
            </Div>
          );
        }

        if (segment.kind === "pendingTool") {
          return renderToolMessage(
            segment.message,
            segment.key,
            segment.key === firstPendingSegmentKey,
          );
        }

        if (segment.kind === "error") {
          return (
            <ErrorMessageBubble
              key={segment.key}
              message={segment.message}
              rootFolderId={rootFolderId}
              messages={allMessages}
            />
          );
        }

        if (segment.kind === "compacting") {
          return renderCompacting(segment.message, segment.key);
        }

        return (
          <AssistantContentMessage
            key={segment.key}
            message={segment.message}
            text={segment.text}
            hasContentAfter={!isLast}
            collapseState={collapseState}
            locale={locale}
          />
        );
      })}
    </>
  );
});

/**
 * Message Actions - memoized to prevent re-renders
 * Handles content processing internally to avoid re-renders in parent
 */
interface MessageActionsWrapperProps {
  primaryId: string;
  primaryThreadId: string;
  allMessages: ChatMessage[];
  /** True when any message in the group is still streaming - suppresses content processing */
  isGroupStreaming: boolean;
  locale: CountryLanguage;
  onAnswerAsModel: ((messageId: string) => void) | null;
  rootFolderId: DefaultFolderId;
  logger: EndpointLogger;
  model: ChatMessage["model"];
  promptTokens: number | null;
  completionTokens: number | null;
  cachedInputTokens: number | null;
  cacheWriteTokens: number | null;
  timeToFirstToken: number | null;
  streamingTime: number | null;
  /** Server-computed credit cost (preferred over client recalculation) */
  serverCreditCost: number | null;
  readOnly: boolean;
  user: JwtPayloadType;
  ttsAutoplay: boolean;
  voiceId: TtsModelId | undefined;
  onVote: ((messageId: string, vote: 1 | -1 | 0) => Promise<void>) | null;
  userVote: "up" | "down" | null;
  voteScore: number;
}

const MessageActionsWrapper = memo(function MessageActionsWrapper({
  primaryId,
  primaryThreadId,
  allMessages,
  isGroupStreaming,
  locale,
  onAnswerAsModel,
  rootFolderId,
  logger,
  model,
  promptTokens,
  completionTokens,
  cachedInputTokens,
  cacheWriteTokens,
  timeToFirstToken,
  streamingTime,
  serverCreditCost,
  readOnly,
  user,
  ttsAutoplay,
  voiceId,
  onVote,
  userVote,
  voteScore,
}: MessageActionsWrapperProps): JSX.Element {
  // The last assistant message in the group is the correct parent for "answer as AI".
  // Using primaryId (the first message) would anchor the new response at the wrong place.
  const lastAssistantId = useMemo(() => {
    for (let i = allMessages.length - 1; i >= 0; i--) {
      if (allMessages[i].role === "assistant") {
        return allMessages[i].id;
      }
    }
    return primaryId;
  }, [allMessages, primaryId]);

  // Process content for actions - skip while streaming: the actions bar is hidden
  // during streaming and these async calls (TTS/copy processing) are expensive.
  // They run once when streaming completes (isGroupStreaming flips to false).
  const [allContent, setAllContent] = useState<string>("");
  const [contentMarkdown, setContentMarkdown] = useState<string>("");
  const [contentText, setContentText] = useState<string>("");

  useEffect(() => {
    if (isGroupStreaming) {
      return;
    }

    // Process for TTS (used by speech)
    void processMessageGroupForTTS(allMessages, locale, logger, user).then(
      setAllContent,
    );

    // Process for copying - markdown format (includes tool calls with formatting)
    void processMessageGroupForCopy(
      allMessages,
      locale,
      true,
      logger,
      user,
    ).then(setContentMarkdown);

    // Process for copying - plain text format (includes tool calls, strips markdown)
    void processMessageGroupForCopy(
      allMessages,
      locale,
      false,
      logger,
      user,
    ).then(setContentText);
  }, [isGroupStreaming, allMessages, locale, logger, user]);

  // Use server-computed credit cost when available (correctly accounts for cache pricing).
  // Fall back to client-side calculation for older persisted messages that pre-date this feature.
  const creditCost = useMemo(() => {
    if (serverCreditCost !== null) {
      return serverCreditCost;
    }
    if (!model || !promptTokens || !completionTokens) {
      return null;
    }
    try {
      return calculateCreditCost(
        getChatModelById(model),
        promptTokens,
        completionTokens,
        cachedInputTokens ?? 0,
        cacheWriteTokens ?? 0,
      );
    } catch (error) {
      logger.error(
        "Error calculating credit cost",
        error instanceof Error ? error : new Error(String(error)),
      );
      return null;
    }
  }, [
    serverCreditCost,
    model,
    promptTokens,
    completionTokens,
    cachedInputTokens,
    cacheWriteTokens,
    logger,
  ]);

  return (
    <AssistantMessageActions
      messageId={lastAssistantId}
      threadId={primaryThreadId}
      rootFolderId={rootFolderId}
      content={allContent}
      contentMarkdown={contentMarkdown}
      contentText={contentText}
      locale={locale}
      onAnswerAsModel={onAnswerAsModel}
      className={null}
      logger={logger}
      promptTokens={promptTokens}
      completionTokens={completionTokens}
      cachedInputTokens={cachedInputTokens}
      cacheWriteTokens={cacheWriteTokens}
      timeToFirstToken={timeToFirstToken}
      streamingTime={streamingTime}
      creditCost={creditCost}
      readOnly={readOnly}
      user={user}
      ttsAutoplay={ttsAutoplay}
      voiceId={voiceId}
      onVote={onVote}
      userVote={userVote}
      voteScore={voteScore}
    />
  );
});

/**
 * Message Author Header - memoized and handles all author display logic internally
 */
interface MessageAuthorHeaderProps {
  primary: ChatMessage;
  locale: CountryLanguage;
  rootFolderId: DefaultFolderId;
  user: JwtPayloadType;
  logger: EndpointLogger;
}

const MessageAuthorHeader = memo(function MessageAuthorHeader({
  primary,
  locale,
  rootFolderId,
  user,
  logger,
}: MessageAuthorHeaderProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);

  // Get character for assistant messages
  const character =
    primary.role === "assistant" || primary.role === "user"
      ? primary.skill
      : null;

  // Fetch character name from character ID - seed from SSR boot data to avoid hydration mismatch
  // Only use initialSkillData if it belongs to this message's skill (not the currently active skill)
  const { initialSkillData, initialSettingsData } = useChatBootContext();
  const skillInitialData =
    character &&
    initialSkillData &&
    initialSettingsData?.selectedSkill === character
      ? initialSkillData
      : null;
  const characterHook = useSkill(
    character || undefined,
    user,
    logger,
    skillInitialData,
  );
  const characterName = characterHook.read?.data?.name ?? null;

  // Get display name for assistant
  const displayName = primary.model
    ? getChatModelById(primary.model).name
    : t("widget.messages.assistant");

  return (
    <Div className="mb-2">
      <MessageAuthorInfo
        authorName={displayName}
        authorId={primary.authorId}
        currentUserId={undefined}
        isAI={primary.isAI}
        model={primary.model}
        timestamp={primary.createdAt}
        edited={false}
        character={character}
        characterName={characterName}
        locale={locale}
        rootFolderId={rootFolderId}
        compact
      />
    </Div>
  );
});

/**
 * Shows a toggle button when a message has gap-fill variants.
 * e.g. "Show transcript" for voice messages, "Show description" for images.
 */
function VariantToggle({
  variants,
  inputModality,
}: {
  variants?: Array<{ modality: string; content: string }> | null;
  inputModality?: string | null;
}): JSX.Element | null {
  const [showVariant, setShowVariant] = useState(false);

  if (!variants || variants.length === 0) {
    return null;
  }
  const textVariant = variants.find((v) => v.modality === "text");
  if (!textVariant) {
    return null;
  }

  const label =
    inputModality === "audio"
      ? showVariant
        ? "Hide transcript"
        : "Show transcript"
      : inputModality === "image"
        ? showVariant
          ? "Hide description"
          : "Show description"
        : showVariant
          ? "Hide text"
          : "Show text";

  return (
    <Div className="mt-1 pl-2">
      <Button
        onClick={() => setShowVariant((v) => !v)}
        className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 h-auto p-0"
        variant="ghost"
        size="sm"
      >
        {label}
      </Button>
      {showVariant && (
        <P className="mt-1 text-xs text-muted-foreground italic">
          {textVariant.content}
        </P>
      )}
    </Div>
  );
}

/**
 * Grouped Assistant Message Component
 * Displays a sequence of AI messages as a single grouped message
 * Shows one header/avatar for the entire sequence
 */
export const GroupedAssistantMessage = memo(function GroupedAssistantMessage({
  group,
  locale,
  onAnswerAsModel,
  showAuthor,
  logger,
  readOnly,
  collapseState,
  platformOverride,
  rootFolderId,
  user,
  sendMessage,
  ttsAutoplay,
  voiceId,
  className: extraClassName,
  onVote,
  userVote,
  voteScore,
}: GroupedAssistantMessageProps): JSX.Element {
  const { primary, continuations } = group;
  const { group: hoverGroup } = useMessageGroupName();

  const allMessages = useMemo(
    () => [primary, ...continuations],
    [primary, continuations],
  );

  // True when any message in the group is still streaming (metadata.isStreaming).
  // Derived from the messages props - no separate store subscription needed.
  const isGroupStreaming = allMessages.some((m) => m.metadata?.isStreaming);

  // Calculate group totals by summing all messages in the sequence
  const groupTotals = useMemo(() => {
    let totalPromptTokens = 0;
    let totalCompletionTokens = 0;
    let totalCachedInputTokens = 0;
    let totalCacheWriteTokens = 0;
    let totalStreamingTime = 0;
    let timeToFirstToken: number | null = null;
    let hasAnyTokens = false;
    let hasAnyStreamingTime = false;

    for (const msg of allMessages) {
      if (msg.metadata?.promptTokens) {
        totalPromptTokens += msg.metadata.promptTokens;
        hasAnyTokens = true;
      }
      if (msg.metadata?.completionTokens) {
        totalCompletionTokens += msg.metadata.completionTokens;
        hasAnyTokens = true;
      }
      // Only take cachedInputTokens from messages that also have promptTokens.
      // In multi-step tool loops, finish-step messages have promptTokens=null but
      // the final step's cachedInputTokens already covers the full cached context —
      // summing across steps would inflate the cached count beyond the prompt count.
      if (msg.metadata?.cachedInputTokens && msg.metadata.promptTokens) {
        totalCachedInputTokens += msg.metadata.cachedInputTokens;
      }
      // cacheWriteTokens: sum across all steps - each step can write new tokens to cache
      if (msg.metadata?.cacheWriteTokens) {
        totalCacheWriteTokens += msg.metadata.cacheWriteTokens;
      }
      // TTFT is only meaningful for the first message in the sequence
      if (timeToFirstToken === null && msg.metadata?.timeToFirstToken) {
        timeToFirstToken = msg.metadata.timeToFirstToken;
      }
      // streamingTime: sum across all steps for multi-step tool loops
      if (msg.metadata?.streamingTime) {
        totalStreamingTime += msg.metadata.streamingTime;
        hasAnyStreamingTime = true;
      }
    }

    return {
      promptTokens: hasAnyTokens ? totalPromptTokens : null,
      completionTokens: hasAnyTokens ? totalCompletionTokens : null,
      cachedInputTokens:
        totalCachedInputTokens > 0 ? totalCachedInputTokens : null,
      cacheWriteTokens:
        totalCacheWriteTokens > 0 ? totalCacheWriteTokens : null,
      creditCost: sumGroupCreditCost(allMessages),
      timeToFirstToken,
      streamingTime: hasAnyStreamingTime ? totalStreamingTime : null,
    };
  }, [allMessages]);

  return (
    <Div className={cn("flex items-start gap-3", extraClassName)}>
      <Div className={cn("flex-1 max-w-full", hoverGroup)}>
        {/* Author info - shown once for the entire sequence */}
        {showAuthor && (
          <MessageAuthorHeader
            primary={primary}
            locale={locale}
            rootFolderId={rootFolderId}
            user={user}
            logger={logger}
          />
        )}

        <Div className={cn(chatProse.all, "pl-2 py-2.5 sm:py-3")}>
          <MessagesList
            allMessages={allMessages}
            primaryId={primary.id}
            primaryThreadId={primary.threadId}
            locale={locale}
            user={user}
            logger={logger}
            collapseState={collapseState}
            sendMessage={sendMessage}
            platformOverride={platformOverride}
            rootFolderId={rootFolderId}
          />
        </Div>

        {/* Actions - Fixed height container to maintain consistent spacing */}
        <Div className="h-10 sm:h-8 flex items-center">
          <MessageActionsWrapper
            primaryId={primary.id}
            primaryThreadId={primary.threadId}
            allMessages={allMessages}
            isGroupStreaming={isGroupStreaming}
            locale={locale}
            onAnswerAsModel={onAnswerAsModel}
            rootFolderId={rootFolderId}
            logger={logger}
            model={primary.model}
            promptTokens={groupTotals.promptTokens}
            completionTokens={groupTotals.completionTokens}
            cachedInputTokens={groupTotals.cachedInputTokens}
            cacheWriteTokens={groupTotals.cacheWriteTokens}
            timeToFirstToken={groupTotals.timeToFirstToken}
            streamingTime={groupTotals.streamingTime}
            serverCreditCost={groupTotals.creditCost}
            readOnly={readOnly}
            user={user}
            ttsAutoplay={ttsAutoplay}
            voiceId={voiceId}
            onVote={onVote}
            userVote={userVote}
            voteScore={voteScore}
          />
        </Div>
        {/* Variant toggle - shows "Show transcript" / "Show description" for gap-fill messages */}
        <VariantToggle
          variants={primary.metadata?.variants}
          inputModality={primary.metadata?.inputModality}
        />
      </Div>
    </Div>
  );
});
