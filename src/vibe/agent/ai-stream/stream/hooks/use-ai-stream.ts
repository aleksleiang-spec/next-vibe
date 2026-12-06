/**
 * AI Stream Hook - POST Trigger + Cancel
 *
 * Pure fire-and-forget: makes the POST request to start a stream,
 * handles HTTP errors, and provides cancel functionality.
 *
 * All WS event handling (deltas, stream lifecycle, etc.) is owned
 * by useMessagesSubscription in the messages widget.
 *
 * Streaming state is derived from the framework's cache (streamingState
 * on messagesDefinition.GET), NOT from this hook.
 */

import { MAX_UPLOAD_BYTES } from "next-vibe/core/route/body-limit";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import {
  isBrowserNetworkLossMessage,
  parseError,
} from "next-vibe/core/utils/parse-error";
import { preWarmChannel } from "next-vibe/realtime/client/client";
import { buildWsChannel } from "next-vibe/realtime/core/channel";
import { toast } from "next-vibe/ui/hooks/use-toast";
import { getVisibilityState } from "next-vibe/ui/lib/dom";
import { isOnline } from "next-vibe/ui/lib/media";
import {
  useWidgetLocale,
  useWidgetLogger,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useApiMutation } from "next-vibe/unified-ui/hooks/use-api-mutation";
import { useCallback, useMemo } from "react";
import { z } from "zod";

import { creditPolicyReason } from "@/credits/anti-farming/reason";

import { DefaultFolderId } from "../../../../core/execution-context";
import { nearbyBrowserTransportFailure } from "../../../../logger/browser-transport-evidence";
import { resourceTiming } from "../../../../logger/resource-diagnostics";
import messagesDefinitions from "../../../chat/threads/[threadId]/messages/definition";
import {
  addErrorMessageToChat,
  discardOptimisticTurn,
  removeAllOptimistic,
} from "../../../chat/threads/[threadId]/messages/hooks/update-messages";
import { isUncensoredContent } from "../../../models/uncensored-consent/constants";
import {
  getCachedUncensoredConsent,
  markUncensoredConsentMissing,
  useUncensoredConsentGate,
} from "../../../models/uncensored-consent/hooks";
import cancelEndpoints from "../../cancel/definition";
import { getChatModelById } from "../../models";
import type { AiStreamPostRequestOutput } from "../definition";
import definitions from "../definition";
import { scopedTranslation } from "../i18n";
import { getAudioQueue } from "./audio-queue";
import { useAIStreamStore } from "./store";
import {
  fitIncognitoMessageHistoryToBodyLimit,
  getStreamBodyLimitFailure,
} from "./upload-limit";

/**
 * Stream POSTs still in flight, per thread: resolves true when the server
 * accepted the stream. A cancel sent in this window can reach the server
 * before the run subscribed to its control channel (incognito) or before the
 * thread was marked streaming (stored threads): the server then has nothing to
 * stop, the run starts anyway and no stream-finished ever answers the cancel.
 * cancelStream waits for the POST and sends the cancel again.
 */
const streamPostsInFlight = new Map<
  string,
  {
    accepted: Promise<boolean>;
    attempt: { requestId?: string };
    startedAt: number;
    abortController: AbortController;
    cancelledByUser: boolean;
    hasMultipartUpload: boolean;
  }
>();

/**
 * Hook return type
 */
export interface StreamFailure {
  stage:
    | "consent"
    | "upload-limit"
    | "transport"
    | "non-api-response"
    | "server-rejection";
  requestId?: string;
  errorKey?: string;
  errorCode?: number;
}

export interface UseAIStreamReturn {
  startStream: (
    data: AiStreamPostRequestOutput,
    onFailure?: (failure: StreamFailure) => void,
  ) => Promise<boolean>;
  cancelStream: (threadId: string) => Promise<void>;
}

/**
 * Hook for AI streaming operations.
 *
 * POST is fire-and-forget - it returns immediately with threadId.
 * All stream events arrive via WebSocket and are handled by
 * useMessagesSubscription in the messages widget.
 *
 * Cancel sends a server-side abort via the cancel endpoint.
 */
/**
 * `cancelMutation.mutateAsync` runs through `callApi`, which (or the server
 * for echoed 4xx refusals) already logs the canonical failure under the same
 * `requestId`. Only log the hook-level fallback at `error` when no `requestId`
 * was issued before the failure.
 */
export function shouldLogCancelFailureAsError(
  requestId: string | null,
): boolean {
  return requestId === null;
}

/**
 * When `callApi` already logged the canonical client error row for this exact
 * `requestId` (via `onTransportFailureReported`, covering both `Endpoint
 * transport failed: POST request` and 5xx `Endpoint call failed` such as a
 * Caddy 503), avoid opening duplicate client warn/error rows in `useAIStream`
 * and `ErrorMessageBubble` for the same failed send (prod `LD1dHf8oQocKHib6` +
 * `aze-O4EY80c7Fm-i`, and `FSXtwp72UB1zSOoB` + `6uShU0rNTwGyIIMF` paired with
 * `IAO0_mU8LVcHmExR`).
 */
export function isStreamTransportAlreadyReported(
  requestId: string | undefined,
  transportFailureReportedId: string | undefined,
): boolean {
  return requestId !== undefined && transportFailureReportedId === requestId;
}

/**
 * When the user presses Stop while a multipart attachment/audio stream POST is
 * still uploading (e.g. 1.1 MB on a 3G link, prod u1S3UPXklgqEioeR /
 * jQbvbk8S_xl76JAP / 7mQjHuOLKyynwx73), aborting the upload frees the shared
 * HTTP/2 connection so `POST /cancel` is not queued behind the upload for tens
 * of seconds. Small JSON POSTs keep waiting for `postAtCancel.accepted` so the
 * follow-up resend cancel handles any server-side registration race.
 */
export function shouldAbortInFlightStreamPost(params: {
  hasMultipartUpload: boolean;
}): boolean {
  return params.hasMultipartUpload;
}

export function useAIStream(): UseAIStreamReturn {
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const locale = useWidgetLocale();
  const { t } = useMemo(() => scopedTranslation.scopedT(locale), [locale]);
  const storeSetAborting = useAIStreamStore((s) => s.setAborting);
  const storeClearThread = useAIStreamStore((s) => s.clearThread);
  const storeSetPending = useAIStreamStore((s) => s.setPending);
  const streamMutation = useApiMutation(definitions.POST, logger, user);
  const cancelMutation = useApiMutation(cancelEndpoints.POST, logger, user);

  /**
   * Consent missing for an uncensored model (client check or server 403
   * CONSENT_REQUIRED): drop the optimistic turn, keep the composer text (the
   * caller restores it) and open the consent dialog. A plain send goes out by
   * itself right after the person agrees. Never an error bubble or toast.
   */
  const holdForConsent = useCallback(
    (data: AiStreamPostRequestOutput, modelName: string): void => {
      if (data.threadId) {
        discardOptimisticTurn(
          data.threadId,
          data.rootFolderId,
          logger,
          data.userMessageId,
        );
      }
      logger.info("Stream held: uncensored model needs consent", {
        model: data.model,
        operation: data.operation,
        threadId: data.threadId,
      });
      useUncensoredConsentGate.getState().request({
        prompt: "send",
        modelName,
        resendOnAgree: data.operation === "send",
      });
    },
    [logger],
  );

  /**
   * Start an AI stream.
   *
   * 1. Pre-warms WS channel
   * 2. Makes the POST request (fire-and-forget on server)
   * 3. On HTTP error, adds error message to chat and cleans up
   *
   * WS subscription is handled by useMessagesSubscription (always-on).
   * Streaming state is tracked by the framework via WS events - not here.
   */
  const startStream = useCallback(
    async (
      data: AiStreamPostRequestOutput,
      onFailure?: (failure: StreamFailure) => void,
    ): Promise<boolean> => {
      const threadId = data.threadId ?? "";

      // Uncensored model without the one-time 18+ consent: hold the send and
      // show the consent dialog instead of a request the server refuses.
      // Tool confirmations continue a turn that already runs - never held.
      // Unknown status (never loaded) goes through; the server decides.
      const model = getChatModelById(data.model);
      const isContinuation =
        !!data.toolConfirmations && data.toolConfirmations.length > 0;
      if (
        !isContinuation &&
        isUncensoredContent(model?.content) &&
        getCachedUncensoredConsent(logger) === false
      ) {
        onFailure?.({ stage: "consent" });
        holdForConsent(data, model?.name ?? data.model);
        return false;
      }

      // For incognito turns, strip older inline base64 attachment bytes from
      // the wire copy (leaving local IndexedDB intact) if saved attachments
      // alone would push a follow-up send past MAX_UPLOAD_BYTES.
      let requestData = data;
      if (
        data.rootFolderId === DefaultFolderId.INCOGNITO &&
        data.messageHistory &&
        data.messageHistory.length > 0
      ) {
        const fitted = fitIncognitoMessageHistoryToBodyLimit(data);
        if (fitted.trimmedInlineAttachments > 0) {
          requestData = {
            ...data,
            messageHistory: fitted.messageHistory,
          };
          logger.info(
            "Trimmed older inline incognito attachments to fit stream body limit",
            {
              operation: data.operation,
              threadId: data.threadId,
              trimmedInlineAttachments: fitted.trimmedInlineAttachments,
              trimmedBytes: fitted.trimmedBytes,
              historyMessageCount: fitted.messageHistory.length,
            },
          );
        }
      }

      // The proxy limit includes incognito history and the current upload.
      const bodyLimitFailure = getStreamBodyLimitFailure(requestData, locale);
      if (bodyLimitFailure) {
        onFailure?.({ stage: "upload-limit" });
        if (
          requestData.rootFolderId === DefaultFolderId.INCOGNITO &&
          requestData.userMessageId
        ) {
          const unsentMessageId = requestData.userMessageId;
          const unsentThreadId = requestData.threadId ?? undefined;
          void import("../../../chat/incognito/storage").then(
            ({ deleteMessage }) =>
              deleteMessage(unsentMessageId, logger, unsentThreadId),
          );
        }
        const errorMessageId = requestData.threadId
          ? addErrorMessageToChat(
              requestData.threadId,
              requestData.rootFolderId,
              bodyLimitFailure.message,
              "HTTP_ERROR",
              null,
              null,
              logger,
              {
                key: ErrorResponseTypes.VALIDATION_ERROR.errorKey,
                status: 413,
                expected: true,
              },
            )
          : null;
        logger.info("Stream request blocked: upload too large", {
          operation: requestData.operation,
          threadId: requestData.threadId,
          errorMessageId,
          rootFolderId: requestData.rootFolderId,
          attachmentCount: requestData.attachments?.length ?? 0,
          uploadLimitBytes: MAX_UPLOAD_BYTES,
          audioUploadBytes: requestData.audioInput?.file?.size ?? 0,
          uploadBytes: bodyLimitFailure.uploadBytes,
          historyBytes: bodyLimitFailure.historyBytes,
          historyMessageCount: requestData.messageHistory?.length ?? 0,
          contentBytes: bodyLimitFailure.contentBytes,
          historySizeDetail: bodyLimitFailure.historySizeDetail,
        });
        toast({
          title: t("error.title"),
          description: bodyLimitFailure.message,
          variant: "destructive",
        });
        return false;
      }

      // Reset audio queue to prevent old audio from playing
      const audioQueue = getAudioQueue(logger);
      audioQueue.stop();

      // Incognito content exists ONLY in localStorage and arrives ONLY via WS
      // events — register the stream so the IncognitoStreamKeeper holds a
      // headless subscription even if the user navigates away mid-stream.
      // stream-finished (messages definition onEvent) unregisters it.
      const isIncognitoStream =
        data.rootFolderId === DefaultFolderId.INCOGNITO && !!threadId;
      if (isIncognitoStream) {
        useAIStreamStore.getState().addIncognitoStream(threadId);
      }

      // Pre-warm the WS channel BEFORE the POST so the connection is
      // established by the time the server starts emitting events.
      if (threadId) {
        preWarmChannel(
          buildWsChannel(
            messagesDefinitions.GET,
            { threadId },
            { rootFolderId: data.rootFolderId },
            logger,
          ),
          locale,
          logger,
          {
            endpointPath: messagesDefinitions.GET.path,
            method: messagesDefinitions.GET.method,
            urlPathParams: { threadId },
            requestData: { rootFolderId: data.rootFolderId },
          },
        );
      }

      // Mark thread as pending immediately — shows stop button before first WS event.
      if (threadId) {
        storeSetPending(threadId, true);
      }

      // Make the POST request via useApiMutation (type-safe, handles
      // FormData automatically when File objects are present).
      // The server fires-and-forgets the stream - POST returns immediately.
      // WS events (handled by useMessagesSubscription) drive all UI updates.
      logger.debug("Making AI stream request", {
        operation: requestData.operation,
        model: requestData.model,
        hasAudioInput: !!requestData.audioInput?.file,
        messageHistoryLength: requestData.messageHistory?.length ?? 0,
      });

      const attempt: {
        requestId?: string;
        transportFailureReportedId?: string;
      } = {};
      const requestStartedAt = performance.now();
      const requestVisibility = getVisibilityState();
      const abortController = new AbortController();
      const hasMultipartUpload =
        (requestData.attachments?.length ?? 0) > 0 ||
        Boolean(requestData.audioInput?.file);
      const post = streamMutation.mutateAsync({
        requestData,
        signal: abortController.signal,
        onRequestId: (id) => {
          attempt.requestId = id;
        },
        onTransportFailureReported: (id) => {
          attempt.transportFailureReportedId = id;
        },
      });
      const postStarted = post.then(
        (response) => response.success,
        () => false,
      );
      const inFlight = {
        accepted: postStarted,
        attempt,
        startedAt: requestStartedAt,
        abortController,
        cancelledByUser: false,
        hasMultipartUpload,
      };
      if (threadId) {
        streamPostsInFlight.set(threadId, inFlight);
      }
      const result = await post.finally(() => {
        if (streamPostsInFlight.get(threadId) === inFlight) {
          streamPostsInFlight.delete(threadId);
        }
      });
      if (!result.success) {
        if (threadId) {
          storeSetPending(threadId, false);
        }
        if (isIncognitoStream) {
          useAIStreamStore.getState().removeIncognitoStream(threadId);
        }
        if (inFlight.cancelledByUser) {
          if (data.threadId) {
            if (data.operation === "send") {
              discardOptimisticTurn(
                data.threadId,
                data.rootFolderId,
                logger,
                data.userMessageId,
              );
            } else {
              removeAllOptimistic(data.threadId, logger);
            }
          }
          logger.info("Stream upload aborted by user cancel", {
            threadId: data.threadId,
            requestId: attempt.requestId,
            operation: data.operation,
          });
          return false;
        }
        // mutateAsync resolves with the full ErrorResponseType on non-success
        // responses - BOTH a server-returned failure (403, 402, 500 ...) AND a
        // browser-level fetch failure (callApi wraps those as an
        // INTERNAL_ERROR "Request to ... failed: Failed to fetch").
        const parsedErr = parseError(result);
        const failMessage = parsedErr.message;
        const { errorType } = result;
        // Browser-level connectivity loss ("Load failed" on Safari, "Failed
        // to fetch" on Chrome, Firefox's NetworkError) is most likely the
        // user's network (a server outage looks the same) - warn. Anything
        // else (timeout, malformed response, server rejection) stays an error.
        const isBrowserNetworkLoss = isBrowserNetworkLossMessage(failMessage);
        // Credit refusal (402) is an expected outcome, shown as a card below.
        const isCreditRefusal =
          errorType.errorCode === ErrorResponseTypes.PAYMENT_REQUIRED.errorCode;
        // Consent refusal (403 CONSENT_REQUIRED) is expected too: dialog below.
        const isConsentRefusal =
          errorType.errorKey === ErrorResponseTypes.CONSENT_REQUIRED.errorKey;
        // HTTP_ERROR = callApi got a response that is not our API's JSON
        // (e.g. a 200 text/html page from a proxy, captive portal or content
        // filter). It is not a handler rejection: the HTTP status, headers and
        // body snippet live on the "callApi: non-JSON response" row with the
        // same tabId, and errorCode below is only the type's default (500).
        const isNonApiResponse =
          errorType.errorKey === ErrorResponseTypes.HTTP_ERROR.errorKey;
        const isExpectedNonApiResponse =
          isNonApiResponse && result.expected === true;
        const transportAlreadyReported = isStreamTransportAlreadyReported(
          attempt.requestId,
          attempt.transportFailureReportedId,
        );
        const userFailMessage = isBrowserNetworkLoss
          ? t("post.errors.network.description")
          : failMessage;
        // Only a request that never got a response is a "network error"; a
        // server answer (4xx/5xx) is labelled as such with its status.
        const label = isBrowserNetworkLoss
          ? "Stream request network error"
          : isNonApiResponse
            ? "Stream request got a non-API response"
            : "Stream request rejected by server";
        onFailure?.({
          stage: isBrowserNetworkLoss
            ? "transport"
            : isNonApiResponse
              ? "non-api-response"
              : "server-rejection",
          requestId: attempt.requestId,
          errorKey: errorType.errorKey,
          errorCode: errorType.errorCode,
        });
        const activeThreadId = data.threadId;
        const errorMessageId =
          activeThreadId && !isCreditRefusal && !isConsentRefusal
            ? addErrorMessageToChat(
                activeThreadId,
                data.rootFolderId,
                userFailMessage,
                "HTTP_ERROR",
                null,
                null,
                logger,
                {
                  key: errorType.errorKey,
                  status: errorType.errorCode,
                  requestId: attempt.requestId,
                  ...(isExpectedNonApiResponse ? { expected: true } : {}),
                  ...(transportAlreadyReported
                    ? { reportedByTransport: true }
                    : {}),
                },
              )
            : null;
        const occurrence = {
          message: failMessage,
          model: data.model,
          threadId: data.threadId,
          rootFolderId: data.rootFolderId,
        };
        // Credit refusal: a normal product state with its verified recovery
        // below (top-up / sign-up card), logged as an info business event.
        // Verified third-party HTML portal intercepts are already counted once
        // by callApi under OperationalOutcome.NETWORK_PORTAL_INTERCEPTED.
        // Browser network drops already logged as canonical error rows by
        // callApi under the same requestId stay at debug here.
        (isExpectedNonApiResponse || transportAlreadyReported
          ? logger.debug
          : isCreditRefusal
            ? logger.info
            : isBrowserNetworkLoss || isConsentRefusal
              ? logger.warn
              : logger.error
        ).bind(logger)(label, {
          requestId: attempt.requestId,
          errorKey: errorType.errorKey,
          errorCode: errorType.errorCode,
          errorName: parsedErr.name,
          operation: data.operation,
          errorMessageId,
          online: isOnline(),
          ...(isBrowserNetworkLoss
            ? {
                browserTransportDetail: nearbyBrowserTransportFailure(
                  "websocket",
                  Date.now(),
                ),
                refusalDetail: {
                  visibilityAtStart: requestVisibility,
                  visibilityAtFailure: getVisibilityState(),
                  requestDurationMs: Math.round(
                    performance.now() - requestStartedAt,
                  ),
                  chatErrorCached: errorMessageId !== null,
                },
              }
            : {}),
          // A credit refusal is ONE client row per refusal (callApi leaves it
          // to the server, the rollback below is its designed recovery). The
          // translated amounts, model and thread stay out of the fingerprint.
          ...(isCreditRefusal
            ? {
                refusalDetail: {
                  ...occurrence,
                  recovery: data.threadId
                    ? "optimistic turn discarded, draft restored, top-up card shown"
                    : "top-up card shown",
                },
              }
            : occurrence),
        });

        // Consent refusal (uncensored model, no 18+ confirmation yet): the
        // consent dialog, not an error. Status is stale - mark it missing.
        if (isConsentRefusal) {
          markUncensoredConsentMissing(logger);
          holdForConsent(data, model?.name ?? data.model);
          return false;
        }

        // Credit refusal (402): the composer shows a sign-up / top-up card
        // (visible on new and existing threads alike) - no error bubble, no
        // destructive toast.
        if (isCreditRefusal) {
          if (activeThreadId) {
            discardOptimisticTurn(
              activeThreadId,
              data.rootFolderId,
              logger,
              data.userMessageId,
            );
          }
          useAIStreamStore
            .getState()
            .setCreditRefusal(
              creditPolicyReason(errorType.errorKey) ?? true,
              result.message,
              result.allowance,
            );
          return false;
        }
        toast({
          title: t("error.title"),
          description: userFailMessage,
          variant: "destructive",
          duration: Infinity,
        });

        return false;
      }

      // POST returned successfully - stream is now running on the server.
      // WS events will drive all UI updates. stream-finished will clean up.
      useAIStreamStore.getState().setCreditRefusal(false);
      logger.debug("Stream triggered successfully (fire-and-forget)", {
        threadId,
      });
      return true;
    },
    [logger, t, streamMutation, locale, storeSetPending, holdForConsent],
  );

  /**
   * Cancel the stream for a specific thread.
   *
   * 1. Calls the server-side cancel endpoint (triggers AbortErrorHandler for credits).
   * 2. Stops audio playback immediately.
   * 3. Sets aborting state so the stop button shows a spinner.
   * 4. WS stream-finished event (handled by framework + onEvent) does final cleanup.
   * 5. Stop pressed while the stream POST was still in flight: the first cancel
   *    may have reached the server before the run could hear it, so the cancel
   *    is sent again once the POST settles.
   */
  const cancelStream = useCallback(
    async (threadId: string): Promise<void> => {
      logger.info("Cancel stream requested by user", { threadId });
      const startState = useAIStreamStore.getState();
      const pendingAtStart = startState.isPending(threadId);
      const incognitoAtStart = startState.incognitoStreams.has(threadId);
      const postAtCancel = streamPostsInFlight.get(threadId) ?? null;

      // Abort an in-flight multipart upload immediately so it stops saturating
      // the shared HTTP/2 connection while POST /cancel is dispatched.
      if (
        postAtCancel &&
        shouldAbortInFlightStreamPost({
          hasMultipartUpload: postAtCancel.hasMultipartUpload,
        })
      ) {
        postAtCancel.cancelledByUser = true;
        postAtCancel.abortController.abort();
      }

      // Stop audio immediately
      getAudioQueue(logger).stop();

      // Set aborting - shows spinner on stop button until stream-finished arrives
      storeSetAborting(threadId, true);

      // Safety timeout: if stream-finished doesn't arrive within 15s, force-clear
      // the aborting state so the stop button doesn't stay stuck indefinitely.
      // What the server answered decides where the stuck stream-finished got
      // lost: "pending" = the mutation has not settled, "cancelled" = the
      // stream was signalled but the UI did not receive stream-finished, and
      // "idle" = the server saw no live stream.
      // "cancelled" with no stream-finished is what a stream orphaned by a
      // server restart looks like; the cancel endpoint now reaps those after
      // 8s and emits stream-finished, so a timeout here with cancelOutcome
      // "cancelled" means that event was lost on the WS too. `resend` shows
      // whether the cancel had to be repeated after an in-flight stream POST.
      const cancelStartedAt = Date.now();
      const attempt: {
        outcome: "pending" | "cancelled" | "idle";
        ackMs: number | null;
        requestId: string | null;
        requestStartedAt: number | null;
        requestStartedAtMonotonic: number | null;
        timedOut: boolean;
        resend: {
          postStarted: boolean;
          outcome: "pending" | "cancelled" | "idle" | "failed";
          ackMs: number | null;
          requestId: string | null;
          requestStartedAtMonotonic: number | null;
          timedOut: boolean;
        } | null;
      } = {
        outcome: "pending",
        ackMs: null,
        requestId: null,
        requestStartedAt: null,
        requestStartedAtMonotonic: null,
        timedOut: false,
        resend: null,
      };
      const readCancelTiming = (
        startedAt: number | null,
      ): Record<string, string | number | null> => {
        if (startedAt === null) {
          return {};
        }
        const cancelPath = cancelEndpoints.POST.path.join("/");
        const timing = resourceTiming(
          `/api/${locale}/${cancelPath}`,
          startedAt,
        );
        return {
          resourceTimingCandidateCount: timing.resourceTimingCandidateCount,
          resourceTimingPhase: timing.resourceTimingPhase,
          responseStatus: timing.responseStatus,
          durationMs: timing.durationMs,
          responseWaitMs: timing.responseWaitMs,
          responseReadMs: timing.responseReadMs,
          resourceTimingAgeMs: timing.resourceTimingAgeMs,
          edgeRequestId: timing.edgeRequestId,
          edgeTimingNode: timing.edgeTimingNode,
          proxyTimingStage: timing.proxyTimingStage,
        };
      };
      const onSafetyTimeout = (): void => {
        const streamState = useAIStreamStore.getState();
        if (!streamState.isAborting(threadId)) {
          return;
        }
        const resend = attempt.resend;
        if (resend) {
          resend.timedOut = true;
        } else {
          attempt.timedOut = true;
        }
        const deliveryStage =
          attempt.ackMs === null
            ? attempt.requestStartedAt === null
              ? "request-not-dispatched"
              : "awaiting-http-ack"
            : postAtCancel !== null && attempt.resend === null
              ? "awaiting-stream-post"
              : attempt.resend?.outcome === "pending"
                ? "awaiting-resend-ack"
                : "awaiting-stream-finished";
        logger.warn(
          "Cancel safety timeout fired - force-clearing aborting state",
          {
            threadId,
            cancelOutcome: attempt.outcome,
            cancelAckMs: attempt.ackMs,
            requestId:
              deliveryStage === "awaiting-resend-ack"
                ? (resend?.requestId ?? null)
                : attempt.requestId,
            cancelDispatchMs:
              attempt.requestStartedAt === null
                ? null
                : attempt.requestStartedAt - cancelStartedAt,
            elapsedMs: Date.now() - cancelStartedAt,
            isPending: streamState.isPending(threadId),
            postInFlightAtCancel: postAtCancel !== null,
            cancelDeliveryStage: deliveryStage,
            ...(deliveryStage === "awaiting-http-ack"
              ? readCancelTiming(attempt.requestStartedAtMonotonic)
              : deliveryStage === "awaiting-resend-ack"
                ? readCancelTiming(resend?.requestStartedAtMonotonic ?? null)
                : {}),
            // The acknowledgement that never arrived: the cancel endpoint's
            // HTTP answer, or the stream-finished WS event that must follow a
            // "cancelled" answer (sent by the run's finalizer or the server's
            // orphan reap).
            missingAck:
              deliveryStage === "awaiting-stream-finished"
                ? "stream-finished-ws-event"
                : deliveryStage === "awaiting-stream-post"
                  ? "stream-post-response"
                  : "cancel-http-response",
            cancelStreamContext: {
              pendingAtStart,
              incognitoAtStart,
              incognitoAtTimeout: streamState.incognitoStreams.has(threadId),
              postInFlightAtCancel: postAtCancel !== null,
              resend: attempt.resend,
              deliveryStage,
            },
            ...(deliveryStage === "awaiting-stream-post" && postAtCancel
              ? {
                  browserTransportDetail: {
                    streamPost: {
                      requestId: postAtCancel.attempt.requestId ?? null,
                      elapsedMs: Math.round(
                        performance.now() - postAtCancel.startedAt,
                      ),
                      ...resourceTiming(
                        `/api/${locale}/${definitions.POST.path.join("/")}`,
                        postAtCancel.startedAt,
                      ),
                    },
                  },
                }
              : {}),
            cancelRequestAcknowledged: attempt.ackMs !== null,
            online: isOnline(),
            visibilityState: getVisibilityState(),
          },
        );
        storeClearThread(threadId);
      };
      let safetyTimeout = setTimeout(onSafetyTimeout, 15_000);
      const finish = (): void => {
        clearTimeout(safetyTimeout);
        storeClearThread(threadId);
      };

      // Placeholder ids (e.g. "new" before the thread exists) have nothing to
      // cancel server-side - the endpoint would just reject them as invalid UUIDs.
      if (!z.string().uuid().safeParse(threadId).success) {
        logger.warn("Cancel skipped: thread id is not a UUID", { threadId });
        finish();
        return;
      }

      // Call server-side cancel endpoint via typesafe mutation
      try {
        const result = await cancelMutation.mutateAsync({
          requestData: { threadId },
          onRequestId: (id) => {
            attempt.requestId = id;
            attempt.requestStartedAt = Date.now();
            attempt.requestStartedAtMonotonic = performance.now();
          },
        });
        const elapsedMs = Date.now() - cancelStartedAt;

        if (!result.success) {
          const logCancelFailure = shouldLogCancelFailureAsError(
            attempt.requestId,
          )
            ? logger.error.bind(logger)
            : logger.debug.bind(logger);
          logCancelFailure("Cancel endpoint returned error", {
            message: result.message,
            threadId,
            requestId: attempt.requestId,
            elapsedMs,
            safetyTimedOut: attempt.timedOut,
            errorKey: result.errorType.errorKey,
            status: result.errorType.errorCode,
          });
          // Even if cancel endpoint fails, clear aborting UI
          finish();
          return;
        }

        attempt.ackMs = elapsedMs;
        attempt.outcome = result.data.cancelled ? "cancelled" : "idle";
        const context = {
          threadId,
          requestId: attempt.requestId,
          cancelOutcome: attempt.outcome,
          cancelAckMs: attempt.ackMs,
          postInFlightAtCancel: postAtCancel !== null,
        };
        if (attempt.timedOut) {
          logger.warn("Cancel endpoint acknowledged after the safety timeout", {
            ...context,
            ...readCancelTiming(attempt.requestStartedAtMonotonic),
          });
        } else {
          logger.info("Cancel endpoint called successfully", context);
        }
        if (!postAtCancel) {
          // "idle": the server saw no live stream and already reset the thread
          // to IDLE. Its stream-finished WS event is only a courtesy copy and
          // is lost whenever the socket is suspended (hidden mobile tab), which
          // left the stop button spinning until the 15s safety timeout.
          // The HTTP answer is authoritative: unlock now.
          if (!result.data.cancelled) {
            finish();
          }
          return;
        }
      } catch (error) {
        logger.error("Failed to call cancel endpoint", {
          error: parseError(error).message,
          threadId,
          requestId: attempt.requestId,
          elapsedMs: Date.now() - cancelStartedAt,
          safetyTimedOut: attempt.timedOut,
        });
        // Even if cancel endpoint fails, clear aborting UI
        finish();
        return;
      }

      // Stop pressed while the stream POST was in flight. The answer above
      // ("idle" or "cancelled") may describe the moment before the run
      // existed, and a stream-finished from that answer is no proof the run
      // stopped. Once the POST settles the run is registered and subscribed:
      // cancel it again. That second answer is authoritative.
      const postStarted = await postAtCancel.accepted;
      const resend: NonNullable<typeof attempt.resend> = {
        postStarted,
        outcome: "pending",
        ackMs: null,
        requestId: null,
        requestStartedAtMonotonic: null,
        timedOut: false,
      };
      attempt.resend = resend;
      if (!postStarted) {
        // The server refused the stream: nothing runs, nothing to stop.
        finish();
        return;
      }
      // Keep the spinner up (a courtesy stream-finished from the first answer
      // may have cleared it) and give the second round its own full window.
      storeSetAborting(threadId, true);
      clearTimeout(safetyTimeout);
      safetyTimeout = setTimeout(onSafetyTimeout, 15_000);
      const resendStartedAt = Date.now();
      try {
        const second = await cancelMutation.mutateAsync({
          requestData: { threadId },
          onRequestId: (id) => {
            resend.requestId = id;
            resend.requestStartedAtMonotonic = performance.now();
          },
        });
        if (!second.success) {
          resend.outcome = "failed";
          const logResendFailure = shouldLogCancelFailureAsError(
            resend.requestId,
          )
            ? logger.error.bind(logger)
            : logger.debug.bind(logger);
          logResendFailure("Cancel resend after the stream POST failed", {
            message: second.message,
            threadId,
            requestId: resend.requestId,
            firstRequestId: attempt.requestId,
            errorKey: second.errorType.errorKey,
            status: second.errorType.errorCode,
          });
          finish();
          return;
        }
        resend.ackMs = Date.now() - resendStartedAt;
        resend.outcome = second.data.cancelled ? "cancelled" : "idle";
        const resendContext = {
          threadId,
          requestId: resend.requestId,
          firstRequestId: attempt.requestId,
          firstOutcome: attempt.outcome,
          resendOutcome: resend.outcome,
          resendAckMs: resend.ackMs,
        };
        if (resend.timedOut) {
          logger.warn("Cancel resend acknowledged after the safety timeout", {
            ...resendContext,
            ...readCancelTiming(resend.requestStartedAtMonotonic),
          });
        } else {
          logger.info(
            "Cancel resent after the in-flight stream POST settled",
            resendContext,
          );
        }
        if (!second.data.cancelled) {
          finish();
        }
      } catch (error) {
        resend.outcome = "failed";
        logger.error("Cancel resend after the stream POST failed", {
          error: parseError(error).message,
          threadId,
          requestId: resend.requestId,
          firstRequestId: attempt.requestId,
        });
        finish();
      }

      // Server will send stream-finished which triggers final cleanup
      // via useMessagesSubscription + onEvent handler.
    },
    [logger, locale, storeSetAborting, storeClearThread, cancelMutation],
  );

  return {
    startStream,
    cancelStream,
  };
}
