"use client";

import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import type { DefaultFolderId } from "next-vibe/core/execution-context";
import { useTranslation } from "next-vibe/core/i18n/core/client";
import { scopedTranslation as vibeScopedTranslation } from "next-vibe/core/i18n/shared";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
} from "next-vibe/core/route/response.schema";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { AlertCircle } from "next-vibe/ui/components/icons/AlertCircle";
import { CheckCircle2 } from "next-vibe/ui/components/icons/CheckCircle2";
import { Play } from "next-vibe/ui/components/icons/Play";
import { RotateCcw } from "next-vibe/ui/components/icons/RotateCcw";
import { Sparkles } from "next-vibe/ui/components/icons/Sparkles";
import { StopCircle } from "next-vibe/ui/components/icons/StopCircle";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { Span } from "next-vibe/ui/components/span";
import { useTouchDevice } from "next-vibe/ui/hooks/use-touch-device";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetPlatform,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import type { ContactRequest } from "@/contact/definition";
import { creditPolicyReason } from "@/credits/anti-farming/reason";
import { useUser } from "@/user/private/me/hooks";

import { getChatModelForUser } from "../../../../../ai-stream/models";
import { StreamErrorType } from "../../../../../ai-stream/repository/core/constants";
import { scopedTranslation as streamScopedTranslation } from "../../../../../ai-stream/stream/i18n";
import {
  getAttachmentMedia,
  recommendMediaModel,
} from "../../../../../ai-stream/stream/widget/media-compatibility";
import { OutOfCreditsCard } from "../../../../../ai-stream/stream/widget/out-of-credits-card";
import { useProviderAvailability } from "../../../../../env-availability-store";
import type { ChatMessage } from "../../../../db";
import { useModelSelectorState } from "../../../../model-selector-state";
import { useChatSettings } from "../../../../settings/hooks";
import { scopedTranslation } from "../i18n";
import { isBalanceCutStreamError } from "./balance-cut";
import { CopyButton } from "./copy-button";
import { useMessageGroupName } from "./embedded-context";
import { classifyErrorBubbleLog } from "./error-bubble-log-policy";
import { useErrorContinue, useErrorRetry } from "./error-retry-context";
import { MessageActionButton } from "./message-action-button";
import { TurnPauseNotice } from "./turn-pause-notice";

/**
 * Error bubbles already reported this page session - a bubble re-mounts on
 * every scroll/branch switch, report it once.
 */
const reportedErrorMessageIds = new Set<string>();

/** Only report errors that just happened - old error rows in history are already known. */
const ERROR_REPORT_MAX_AGE_MS = 10 * 60 * 1000;

function MediaRouteNotice({
  failedTurn,
  onRetry,
}: {
  failedTurn: ChatMessage | undefined;
  onRetry?: () => void;
}): JSX.Element {
  const { locale } = useTranslation();
  const { t } = streamScopedTranslation.scopedT(locale);
  const { t: ts } = scopedTranslation.scopedT(locale);
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const availability = useProviderAvailability();
  const { settings, updateSettings } = useChatSettings(user, logger);
  const selectedModelId = settings?.selectedModel;
  const failedModelId = failedTurn?.model ?? selectedModelId;
  const failedModel = failedModelId
    ? getChatModelForUser(failedModelId, user, availability)
    : null;
  const attachments = failedTurn?.metadata?.attachments ?? [];
  const media = getAttachmentMedia(
    attachments.map(({ mimeType }) => ({ type: mimeType })),
  );
  if (media.length === 0) {
    media.push("image");
  }
  const model = failedModel
    ? recommendMediaModel({
        model: failedModel,
        media,
        imageOutput: false,
        user,
        availability,
      })
    : null;
  const activeModel = selectedModelId
    ? getChatModelForUser(selectedModelId, user, availability)
    : null;
  const switched =
    activeModel &&
    activeModel.id !== failedModelId &&
    media.every((input) => activeModel.inputs.includes(input));
  return (
    <Div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/40 bg-muted/40 px-4 py-2.5">
      <Span className="text-sm">
        {t("mediaCompatibility.providerMediaUnsupported")}
      </Span>
      {switched
        ? onRetry && (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              {ts("errorActions.retry")}
            </Button>
          )
        : model && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(): void => {
                void updateSettings({
                  activeFavoriteId: null,
                  selectedModel: model.id,
                });
              }}
            >
              {t("mediaCompatibility.switchModel", { model: model.name })}
            </Button>
          )}
    </Div>
  );
}

interface ErrorMessageBubbleProps {
  message: ChatMessage;
  rootFolderId: DefaultFolderId;
  /** Surrounding messages for history context in bug reports */
  messages?: ChatMessage[];
}

export function ErrorMessageBubble({
  message,
  rootFolderId,
  messages,
}: ErrorMessageBubbleProps): JSX.Element {
  const { locale } = useTranslation();
  const { t: ts } = scopedTranslation.scopedT(locale);
  // A paused turn displays its reason and a Continue action.
  const isStepLimit =
    message.errorType === StreamErrorType.TURN_OUTPUT_LIMIT ||
    message.errorType === StreamErrorType.TURN_STEP_LIMIT ||
    message.errorType === StreamErrorType.TURN_CREDIT_LIMIT ||
    message.errorType === StreamErrorType.TURN_REPEATED_TOOL_CALL;
  // `errorType.errorKey` is keyed to the framework's own shared scope, not the
  // app's, so it has to be rendered by that scope's translator.
  const { t: vibeT } = vibeScopedTranslation.scopedT(locale);
  const { push: navigate } = useWidgetNavigation();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const platform = useWidgetPlatform();
  const { user: profileData } = useUser(user, logger);
  const isTouch = useTouchDevice();
  const { group, groupHover } = useMessageGroupName();
  const [contactEndpoint, setContactEndpoint] =
    useState<CreateApiEndpointAny | null>(null);
  const [contactPrefill, setContactPrefill] =
    useState<Partial<ContactRequest> | null>(null);
  const retryMessage = useErrorRetry();
  const continueAfterError = useErrorContinue();
  const setModelSelectorOpen = useModelSelectorState(
    (state) => state.setModelSelectorOpen,
  );
  const failedUserMessageId = findParentUserMessageId(message, messages);
  const followsPartial = followsPartialAnswer(message, messages);
  const canRetry = retryMessage !== null && failedUserMessageId !== null;
  const canContinue = continueAfterError !== null && followsPartial;

  // Report a freshly-rendered error bubble once - the user is looking at it.
  useEffect(() => {
    // STREAM_INTERRUPTED = user pressed stop - a user-initiated cancel, not a fault
    // REPETITION_LOOP = the loop guard stopped a model repeating itself (logged server-side)
    if (
      isStepLimit ||
      reportedErrorMessageIds.has(message.id) ||
      message.errorType === StreamErrorType.STREAM_INTERRUPTED ||
      message.errorType === StreamErrorType.REPETITION_LOOP
    ) {
      return;
    }
    const ageMs = Date.now() - new Date(message.createdAt).getTime();
    if (!(ageMs <= ERROR_REPORT_MAX_AGE_MS)) {
      return;
    }
    reportedErrorMessageIds.add(message.id);
    let structuredErrorCode: number | undefined;
    let structuredErrorKey: string | undefined;
    // What the user actually reads - without it the report is undiagnosable
    let errorText = message.content ?? "";
    try {
      const parsed = JSON.parse(message.content || "{}") as ErrorResponseType;
      if (parsed && typeof parsed === "object") {
        structuredErrorCode = parsed.errorType?.errorCode;
        structuredErrorKey = parsed.errorType?.errorKey;
        if (typeof parsed.message === "string") {
          errorText = parsed.message;
        }
      }
    } catch {
      // Plain-text error content - no structured error type to extract
    }
    // Credit refusal (402) is an expected outcome rendered as a top-up card
    const isCreditRefusal =
      structuredErrorCode === ErrorResponseTypes.PAYMENT_REQUIRED.errorCode ||
      isBalanceCutStreamError(message);
    // A provider content-filter refusal: the server already logged it once
    // with provider, model, finish reasons and request ids. The bubble row
    // keeps what the user saw, under refusalDetail, linked by threadId.
    const isServerLoggedRefusal =
      isCreditRefusal || message.errorType === StreamErrorType.CONTENT_FILTERED;
    const occurrence = {
      messageId: message.id,
      threadId: message.threadId,
      parentId: message.parentId,
      rootFolderId,
      model: message.model,
      skill: message.skill,
      errorText: errorText.slice(0, 300),
    };
    const clientFailure = message.metadata?.clientStreamFailure;
    // Credit refusals render as OutOfCreditsCard; server-persisted provider
    // content-filter refusals are already logged server-side and unbilled;
    // verified third-party network-portal intercepts are counted once by callApi.
    const logClassification = classifyErrorBubbleLog({
      errorType: message.errorType,
      isCreditRefusal,
      isLocalOnly: message.metadata?.isLocalOnly === true,
      isExpectedClientFailure: clientFailure?.expected === true,
      isReportedByTransport: clientFailure?.reportedByTransport === true,
    });
    const logFn =
      logClassification.level === "info"
        ? logger.info
        : logClassification.level === "warn"
          ? logger.warn
          : logger.error;
    logFn.bind(logger)(logClassification.message, {
      component: "ErrorMessageBubble",
      errorType: message.errorType,
      errorCode: message.errorCode,
      structuredErrorCode,
      structuredErrorKey,
      streamErrorKey: message.metadata?.streamError?.key ?? clientFailure?.key,
      streamErrorStatus:
        message.metadata?.streamError?.status ?? clientFailure?.status,
      followsPartialAnswer: followsPartial,
      presentedErrorCode:
        message.metadata?.streamError?.status ??
        clientFailure?.status ??
        structuredErrorCode ??
        message.errorCode,
      errorPayloadFormat: structuredErrorKey ? "structured" : "plain",
      localOnly: message.metadata?.isLocalOnly === true,
      presentationContext: {
        hasFailedUserMessage: failedUserMessageId !== null,
        actor: user.isPublic ? "guest" : "account",
        retriesAvailable: canRetry,
        continuesAvailable: canContinue,
        messageCreatedAheadOfClient: ageMs < 0,
        hasStructuredStreamMetadata:
          message.metadata?.streamError !== undefined,
      },
      ageMs,
      // A credit refusal bubble is one class per error key: the translated
      // amounts, model and thread go outside the fingerprint (2026-11-27:
      // 58 rows, one per sentence x locale x folder). The server's
      // "[AI Stream] Turn cut short" / "Setup failed" row holds the numbers.
      serverRow:
        message.errorType === StreamErrorType.CONTENT_FILTERED
          ? "[AI Stream] Provider content filter triggered"
          : null,
      ...(isServerLoggedRefusal ? {} : occurrence),
      ...(isServerLoggedRefusal ||
      message.metadata?.streamError?.runId ||
      clientFailure
        ? {
            refusalDetail: {
              ...(isServerLoggedRefusal ? occurrence : {}),
              runId: message.metadata?.streamError?.runId,
              requestId: clientFailure?.requestId,
            },
          }
        : {}),
    });
  }, [
    canContinue,
    canRetry,
    failedUserMessageId,
    followsPartial,
    isStepLimit,
    logger,
    message,
    rootFolderId,
    user.isPublic,
  ]);

  // The turn that failed: nearest user message up the parent chain. Retry
  // re-sends it through the same op as the user-message retry button.
  const handleRetry = (): void => {
    if (retryMessage && failedUserMessageId) {
      void retryMessage(failedUserMessageId, undefined);
    }
  };

  // The turn broke off after writing something (time limit, malformed tool
  // call, restart): Continue picks it up, Retry would start over.
  const handleContinue = (): void => {
    if (continueAfterError) {
      void continueAfterError(message.id);
    }
  };

  if (isStepLimit) {
    return (
      <TurnPauseNotice
        message={message}
        locale={locale}
        isPublic={user.isPublic}
        onContinue={continueAfterError ? handleContinue : undefined}
      />
    );
  }

  if (message.errorType === StreamErrorType.MEDIA_ROUTE_UNAVAILABLE) {
    return (
      <MediaRouteNotice
        failedTurn={messages?.find(({ id }) => id === failedUserMessageId)}
        onRetry={canRetry ? handleRetry : undefined}
      />
    );
  }

  // Stopped streams (user stop, server restart mid-answer, a model stuck
  // repeating itself) get a compact "stopped" indicator with a retry, not an
  // error bubble. Continue is not offered after a loop: it would resume it.
  const isRepetitionLoop =
    message.errorType === StreamErrorType.REPETITION_LOOP;
  if (
    message.errorType === StreamErrorType.STREAM_INTERRUPTED ||
    isRepetitionLoop
  ) {
    return (
      <Div className={cn("flex items-start gap-3", group)}>
        <Div className="max-w-full">
          <Div
            className={cn(
              "rounded-2xl px-4 py-2.5 border",
              "bg-muted/40 border-border/40",
            )}
          >
            <Div className="flex items-center gap-2">
              <StopCircle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <Div className="flex-1">
                <Span className="text-sm font-medium text-muted-foreground">
                  {isRepetitionLoop
                    ? ts("repetitionLoop.label")
                    : ts("streamInterrupted.label")}
                </Span>
                <Span className="text-xs text-muted-foreground/70 ml-2">
                  {isRepetitionLoop
                    ? ts("repetitionLoop.hint")
                    : ts("streamInterrupted.hint")}
                </Span>
              </Div>
              {canContinue && !isRepetitionLoop && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 gap-1.5 px-2 flex-shrink-0"
                  onClick={handleContinue}
                >
                  <Play className="h-3.5 w-3.5" />
                  {ts("errorActions.continue")}
                </Button>
              )}
              {canRetry && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 gap-1.5 px-2 flex-shrink-0"
                  onClick={handleRetry}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {ts("errorActions.retry")}
                </Button>
              )}
            </Div>
          </Div>
          <Div
            className={cn(
              "flex items-center gap-1 mt-1",
              "transition-opacity duration-150",
              isTouch
                ? "opacity-70 active:opacity-100"
                : `opacity-0 ${groupHover} focus-within:opacity-100`,
            )}
          >
            <MessageActionButton
              icon={Trash2}
              onClick={(): void => {
                void (async (): Promise<void> => {
                  const messageIdDefs =
                    await import("../[messageId]/definition");
                  navigate(messageIdDefs.default.DELETE, {
                    urlPathParams: {
                      threadId: message.threadId,
                      messageId: message.id,
                    },
                    data: { rootFolderId },
                    renderInModal: true,
                    popNavigationOnSuccess: 1,
                  });
                })();
              }}
              title={ts("widget.common.userMessageActions.deleteMessage")}
              variant="destructive"
            />
          </Div>
        </Div>
      </Div>
    );
  }

  let errorData: ErrorResponseType | null = null;
  let displayContent: string;
  let errorTypeDisplay: string | null = null;

  // Try to parse the message content as ErrorResponse JSON
  try {
    const parsed = JSON.parse(message.content || "{}") as ErrorResponseType;
    if (parsed && typeof parsed === "object" && "message" in parsed) {
      errorData = parsed;
      displayContent = parsed.message;

      if (parsed.errorType?.errorKey) {
        errorTypeDisplay = vibeT(parsed.errorType.errorKey);
      }

      if (parsed.cause) {
        const causeLabel = ts("errorFeedback.causeLabel");
        const causeMessage = translateErrorRecursive(parsed.cause, causeLabel);
        displayContent = `${displayContent}\n\n${causeLabel}: ${causeMessage}`;
      }
    } else {
      displayContent = message.content ?? "";
    }
  } catch {
    // Plain-text error content (e.g. a network failure message) - shown as-is
    displayContent = message.content ?? "";
  }

  // Credit refusals (402) are not faults: offer the way forward instead of an
  // error. That includes a reply the balance cut off mid-stream (plain-text
  // content, the 402 lives in streamError): it used to render as a red
  // "auto-reported" error bubble (prod 2026-11-26).
  if (
    errorData?.errorType?.errorCode ===
      ErrorResponseTypes.PAYMENT_REQUIRED.errorCode ||
    isBalanceCutStreamError(message)
  ) {
    return (
      <Div className={cn("flex items-start gap-3", group)}>
        <OutOfCreditsCard
          locale={locale}
          isGuest={user.isPublic}
          reason={creditPolicyReason(
            errorData?.errorType?.errorKey ??
              message.metadata?.streamError?.key,
          )}
          allowance={
            errorData?.allowance ?? message.metadata?.streamError?.allowance
          }
          currentModelId={message.model ?? undefined}
        />
      </Div>
    );
  }

  const handleTryAnotherModel = (): void => {
    setModelSelectorOpen(true);
  };

  const handleDelete = (): void => {
    void (async (): Promise<void> => {
      const messageIdDefs = await import("../[messageId]/definition");
      navigate(messageIdDefs.default.DELETE, {
        urlPathParams: { threadId: message.threadId, messageId: message.id },
        data: { rootFolderId },
        renderInModal: true,
        popNavigationOnSuccess: 1,
      });
    })();
  };

  const handleReport = (): void => {
    void (async (): Promise<void> => {
      const [contactDefs, { ContactSubject, ContactPriority }, supportThread] =
        await Promise.all([
          import("@/contact/definition"),
          import("@/contact/enum"),
          import("../../export/support-attachment"),
        ]);
      // "Share this thread with support" starts checked; the form lets the
      // user uncheck it before sending.
      const threadFields = await supportThread.buildSupportThreadFields({
        threadId: message.threadId,
        rootFolderId,
        logger,
        locale,
      });

      const errorSummary = displayContent.slice(0, 300);

      // Build context block
      const contextLines: string[] = [];
      if (message.model) {
        contextLines.push(`Model: ${message.model}`);
      }
      if (message.skill) {
        contextLines.push(`Skill: ${message.skill}`);
      }
      const favConfig = message.metadata?.queuedSettings?.favoriteConfig;
      if (favConfig) {
        contextLines.push(`Favorite: ${favConfig.skillId}`);
      }

      // Build message history block (last 10 messages, user+assistant only)
      let historyBlock = "";
      if (messages && messages.length > 0) {
        const relevant = messages
          .filter((m) => m.role === "user" || m.role === "assistant")
          .slice(-10);
        if (relevant.length > 0) {
          historyBlock = `\n\n--- Message History ---\n${relevant
            .map((m) => {
              const role = m.role === "user" ? "User" : "Assistant";
              const content = (m.content ?? "").slice(0, 500);
              return `[${role}]: ${content}`;
            })
            .join("\n")}`;
        }
      }

      const errorBlock = [
        ts("errorFeedback.autoContext"),
        errorTypeDisplay ? `${ts("errorCode")}: ${errorTypeDisplay}` : null,
        errorData?.errorType?.errorCode
          ? `Code: ${errorData.errorType.errorCode}`
          : null,
        `${ts("errorFeedback.errorLabel")}: ${errorSummary}`,
        contextLines.length > 0 ? contextLines.join("\n") : null,
      ]
        .filter(Boolean)
        .join("\n");

      const prefill: Partial<ContactRequest> = {
        subject: ContactSubject.BUG_REPORT,
        priority: ContactPriority.HIGH,
        name:
          profileData && !profileData.isPublic ? profileData.privateName : "",
        email: profileData && !profileData.isPublic ? profileData.email : "",
        message: `${ts("errorFeedback.userContextLabel")}:\n\n\n---\n${errorBlock}${historyBlock}`,
        ...threadFields,
      };

      setContactPrefill(prefill);
      setContactEndpoint(contactDefs.default.POST as CreateApiEndpointAny);
    })();
  };

  return (
    <Div className={cn("flex items-start gap-3", group)}>
      <Div className="max-w-full">
        <Div
          className={cn(
            "rounded-2xl px-4 py-3 border",
            "bg-destructive/5 border-destructive/30",
          )}
        >
          <Div className="flex items-start gap-2">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <Div className="flex-1 space-y-2">
              {errorTypeDisplay && (
                <Div className="text-xs font-semibold text-destructive uppercase tracking-wide">
                  {errorTypeDisplay}
                </Div>
              )}
              <Div className="text-sm text-destructive-foreground whitespace-pre-wrap">
                {displayContent}
              </Div>
              {errorData?.errorType?.errorCode && (
                <Span className="text-xs text-destructive/80">
                  {ts("errorCode")}: {errorData.errorType.errorCode}
                </Span>
              )}
            </Div>
          </Div>

          {/* The way forward: continue, retry the turn or switch models */}
          {(canRetry || canContinue) && (
            <Div className="mt-3 flex flex-wrap items-center gap-2">
              {canContinue && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5"
                  onClick={handleContinue}
                >
                  <Play className="h-3.5 w-3.5" />
                  {ts("errorActions.continue")}
                </Button>
              )}
              {canRetry && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5"
                  onClick={handleRetry}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {ts("errorActions.retry")}
                </Button>
              )}
              {canRetry && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-8 gap-1.5"
                  onClick={handleTryAnotherModel}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {ts("errorActions.tryAnotherModel")}
                </Button>
              )}
            </Div>
          )}

          {/* Error feedback section */}
          <Div className="mt-3 pt-2 border-t border-destructive/10">
            {!contactEndpoint ? (
              <Div className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3 w-3 text-muted-foreground/60 flex-shrink-0" />
                <Span>{ts("errorFeedback.autoReported")}</Span>
                <Span className="text-muted-foreground/40">
                  {ts("errorFeedback.separator")}
                </Span>
                <Span
                  className="text-muted-foreground/70 hover:text-foreground cursor-pointer transition-colors underline underline-offset-2"
                  onClick={handleReport}
                >
                  {ts("errorFeedback.helpFix")}
                </Span>
              </Div>
            ) : (
              <EndpointsPage
                logger={logger}
                endpoint={{ POST: contactEndpoint }}
                locale={locale}
                user={user}
                platform={platform}
                endpointOptions={{
                  create: { autoPrefillData: contactPrefill ?? undefined },
                }}
                className="mt-2"
              />
            )}
          </Div>
        </Div>

        {/* Actions - same hover pattern as other messages */}
        <Div
          className={cn(
            "flex items-center gap-1 mt-1",
            "transition-opacity duration-150",
            isTouch
              ? "opacity-70 active:opacity-100"
              : `opacity-0 ${groupHover} focus-within:opacity-100`,
          )}
        >
          <CopyButton
            content={message.content ?? undefined}
            locale={locale}
            logger={logger}
          />
          <MessageActionButton
            icon={Trash2}
            onClick={handleDelete}
            title={ts("widget.common.userMessageActions.deleteMessage")}
            variant="destructive"
          />
        </Div>
      </Div>
    </Div>
  );
}

function findParentUserMessageId(
  message: ChatMessage,
  messages: ChatMessage[] | undefined,
): string | null {
  if (!messages) {
    return null;
  }
  const byId = new Map(messages.map((m) => [m.id, m]));
  let parentId = message.parentId;
  // Bounded walk: a malformed parent cycle must not hang the render
  for (let hops = 0; parentId && hops < 50; hops++) {
    const parent = byId.get(parentId);
    if (!parent) {
      return null;
    }
    if (parent.role === "user") {
      return parent.id;
    }
    parentId = parent.parentId;
  }
  return null;
}

/**
 * True when the error row hangs under assistant output (text or a tool call)
 * rather than directly under the user's message: something was written, so
 * the turn can be continued instead of redone.
 */
function followsPartialAnswer(
  message: Pick<ChatMessage, "parentId">,
  messages: Pick<ChatMessage, "id" | "role">[] | undefined,
): boolean {
  if (!messages || !message.parentId) {
    return false;
  }
  const parent = messages.find((m) => m.id === message.parentId);
  return parent?.role === "assistant" || parent?.role === "tool";
}

function translateErrorRecursive(
  error: ErrorResponseType,
  causeLabel: string,
): string {
  const mainMessage = error.message;

  if (error.cause) {
    const causeMessage = translateErrorRecursive(error.cause, causeLabel);
    return `${mainMessage}\n\n${causeLabel}: ${causeMessage}`;
  }

  return mainMessage;
}
