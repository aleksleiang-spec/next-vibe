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
import {
  ErrorResponseTypes,
  type ResponseType,
} from "next-vibe/core/route/response.schema";
import {
  isBrowserNetworkLossMessage,
  parseError,
} from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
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
import {
  confirmSendAdmitted,
  followAdmittedSend,
} from "./confirm-admitted-send";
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

export const CANCEL_STREAM_FINISHED_SAFETY_MS = 15_000;

export interface CancelStreamInFlightPost {
  accepted: Promise<boolean>;
  attempt: { requestId?: string };
  startedAt: number;
  hasMultipartUpload: boolean;
  abortController: AbortController;
  cancelledByUser: boolean;
}

export interface ExecuteCancelStreamParams {
  threadId: string;
  logger: EndpointLogger;
  postAtCancel: CancelStreamInFlightPost | null;
  sendCancel: (params: {
    requestData: { threadId: string };
    onRequestId: (id: string) => void;
  }) => Promise<ResponseType<{ cancelled: boolean }>>;
  setAborting: (threadId: string, aborting: boolean) => void;
  clearThread: (threadId: string) => void;
  isAborting: (threadId: string) => boolean;
  isPending: (threadId: string) => boolean;
  isIncognito: (threadId: string) => boolean;
  stopAudio: () => void;
  getOnline?: () => boolean;
  getVisibility?: () => string;
}

/**
 * Execute the full client-side cancel lifecycle for a thread.
 *
 * The 15 s safety timeout bounds ONLY the post-ACK wait for the server's
 * `stream-finished` WebSocket event (after the server's 8 s orphan reap).
 * Arming it before the HTTP cancel POST returned previously cut off slow-link
 * 200 OK cancels at 15 s and logged duplicate warnings (prod `qSytvZ4ohW0zNIoh`
 * + `XzHm8gI4yBGhTdRQ`), and could also expire before the server's 8 s orphan
 * reap whenever the HTTP cancel took >7 s.
 */
export async function executeCancelStream({
  threadId,
  logger,
  postAtCancel,
  sendCancel,
  setAborting,
  clearThread,
  isAborting,
  isPending,
  isIncognito,
  stopAudio,
  getOnline = isOnline,
  getVisibility = getVisibilityState,
}: ExecuteCancelStreamParams): Promise<void> {
  logger.info("Cancel stream requested by user", { threadId });
  const pendingAtStart = isPending(threadId);
  const incognitoAtStart = isIncognito(threadId);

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
  stopAudio();

  // Set aborting - shows spinner on stop button until stream-finished arrives
  setAborting(threadId, true);

  const cancelStartedAt = Date.now();
  const attempt: {
    outcome: "pending" | "cancelled" | "idle";
    ackMs: number | null;
    requestId: string | null;
    requestStartedAt: number | null;
    resend: {
      postStarted: boolean;
      outcome: "pending" | "cancelled" | "idle" | "failed";
      ackMs: number | null;
      requestId: string | null;
    } | null;
  } = {
    outcome: "pending",
    ackMs: null,
    requestId: null,
    requestStartedAt: null,
    resend: null,
  };

  let safetyTimeout: ReturnType<typeof setTimeout> | null = null;
  const clearSafetyTimeout = (): void => {
    if (safetyTimeout !== null) {
      clearTimeout(safetyTimeout);
      safetyTimeout = null;
    }
  };
  const onSafetyTimeout = (): void => {
    safetyTimeout = null;
    if (!isAborting(threadId)) {
      return;
    }
    const resend = attempt.resend;
    logger.warn("Cancel safety timeout fired - force-clearing aborting state", {
      threadId,
      cancelOutcome: resend ? resend.outcome : attempt.outcome,
      cancelAckMs: resend ? resend.ackMs : attempt.ackMs,
      requestId: resend ? resend.requestId : attempt.requestId,
      cancelDispatchMs:
        attempt.requestStartedAt === null
          ? null
          : attempt.requestStartedAt - cancelStartedAt,
      elapsedMs: Date.now() - cancelStartedAt,
      isPending: isPending(threadId),
      postInFlightAtCancel: postAtCancel !== null,
      cancelDeliveryStage: "awaiting-stream-finished",
      missingAck: "stream-finished-ws-event",
      cancelStreamContext: {
        pendingAtStart,
        incognitoAtStart,
        incognitoAtTimeout: isIncognito(threadId),
        postInFlightAtCancel: postAtCancel !== null,
        resend: attempt.resend,
        deliveryStage: "awaiting-stream-finished",
      },
      cancelRequestAcknowledged: true,
      online: getOnline(),
      visibilityState: getVisibility(),
    });
    clearThread(threadId);
  };
  const armStreamFinishedSafetyTimeout = (): void => {
    clearSafetyTimeout();
    // If stream-finished already arrived over WS before the HTTP 200 body
    // finished reading, aborting is already cleared and no timer is needed.
    if (!isAborting(threadId)) {
      return;
    }
    safetyTimeout = setTimeout(
      onSafetyTimeout,
      CANCEL_STREAM_FINISHED_SAFETY_MS,
    );
  };
  const finish = (): void => {
    clearSafetyTimeout();
    clearThread(threadId);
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
    const result = await sendCancel({
      requestData: { threadId },
      onRequestId: (id) => {
        attempt.requestId = id;
        attempt.requestStartedAt = Date.now();
      },
    });
    const elapsedMs = Date.now() - cancelStartedAt;

    if (!result.success) {
      const logCancelFailure = shouldLogCancelFailureAsError(attempt.requestId)
        ? logger.error.bind(logger)
        : logger.debug.bind(logger);
      logCancelFailure("Cancel endpoint returned error", {
        message: result.message,
        threadId,
        requestId: attempt.requestId,
        elapsedMs,
        errorKey: result.errorType.errorKey,
        status: result.errorType.errorCode,
      });
      // Even if cancel endpoint fails, clear aborting UI
      finish();
      return;
    }

    attempt.ackMs = elapsedMs;
    attempt.outcome = result.data.cancelled ? "cancelled" : "idle";
    logger.info("Cancel endpoint called successfully", {
      threadId,
      requestId: attempt.requestId,
      cancelOutcome: attempt.outcome,
      cancelAckMs: attempt.ackMs,
      postInFlightAtCancel: postAtCancel !== null,
    });
    if (!postAtCancel) {
      // "idle": the server saw no live stream and already reset the thread
      // to IDLE. Its stream-finished WS event is only a courtesy copy and
      // is lost whenever the socket is suspended (hidden mobile tab).
      // The HTTP answer is authoritative: unlock now.
      if (result.data.cancelled) {
        armStreamFinishedSafetyTimeout();
      } else {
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
  };
  attempt.resend = resend;
  if (!postStarted) {
    // The server refused the stream: nothing runs, nothing to stop.
    finish();
    return;
  }
  // Keep the spinner up (a courtesy stream-finished from the first answer
  // may have cleared it) until the authoritative resend settles.
  setAborting(threadId, true);
  const resendStartedAt = Date.now();
  try {
    const second = await sendCancel({
      requestData: { threadId },
      onRequestId: (id) => {
        resend.requestId = id;
      },
    });
    if (!second.success) {
      resend.outcome = "failed";
      const logResendFailure = shouldLogCancelFailureAsError(resend.requestId)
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
    logger.info("Cancel resent after the in-flight stream POST settled", {
      threadId,
      requestId: resend.requestId,
      firstRequestId: attempt.requestId,
      firstOutcome: attempt.outcome,
      resendOutcome: resend.outcome,
      resendAckMs: resend.ackMs,
    });
    if (second.data.cancelled) {
      armStreamFinishedSafetyTimeout();
    } else {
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
        lostResponseAdmitted?: boolean;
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
        confirmLostWrite: async () => {
          attempt.lostResponseAdmitted = await confirmSendAdmitted({
            data: requestData,
            logger,
            user,
            locale,
          });
          return attempt.lostResponseAdmitted;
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
        // The browser lost the response, but the server stored this send
        // (callApi counted it): the run goes on, and WS events or the refetch
        // bring its reply. Its user message is confirmed, so not pending.
        if (attempt.lostResponseAdmitted && threadId) {
          storeSetPending(threadId, false);
          useAIStreamStore.getState().setCreditRefusal(false);
          followAdmittedSend(threadId, data.rootFolderId, logger);
          return true;
        }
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
    [logger, t, streamMutation, locale, storeSetPending, holdForConsent, user],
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
    (threadId: string): Promise<void> =>
      executeCancelStream({
        threadId,
        logger,
        postAtCancel: streamPostsInFlight.get(threadId) ?? null,
        sendCancel: (params) => cancelMutation.mutateAsync(params),
        setAborting: storeSetAborting,
        clearThread: storeClearThread,
        isAborting: (id) => useAIStreamStore.getState().isAborting(id),
        isPending: (id) => useAIStreamStore.getState().isPending(id),
        isIncognito: (id) =>
          useAIStreamStore.getState().incognitoStreams.has(id),
        stopAudio: () => getAudioQueue(logger).stop(),
      }),
    [logger, storeSetAborting, storeClearThread, cancelMutation],
  );

  return {
    startStream,
    cancelStream,
  };
}
