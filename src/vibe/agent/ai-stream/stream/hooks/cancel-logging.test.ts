import { afterEach, describe, expect, it, jest } from "bun:test";
import {
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { EndpointLogger, LoggerMetadata } from "next-vibe/logger/types";

import {
  CANCEL_STREAM_FINISHED_SAFETY_MS,
  executeCancelStream,
  isStreamTransportAlreadyReported,
  shouldAbortInFlightStreamPost,
  shouldLogCancelFailureAsError,
} from "./use-ai-stream";

function createTestLogger(): {
  logger: EndpointLogger;
  infos: Array<{ message: string; context?: LoggerMetadata }>;
  warnings: Array<{ message: string; context?: LoggerMetadata }>;
  errors: Array<{ message: string; context?: LoggerMetadata }>;
} {
  const infos: Array<{ message: string; context?: LoggerMetadata }> = [];
  const warnings: Array<{ message: string; context?: LoggerMetadata }> = [];
  const errors: Array<{ message: string; context?: LoggerMetadata }> = [];
  const logger: EndpointLogger = {
    isDebugEnabled: false,
    debug: () => undefined,
    info: (message, context) => {
      infos.push({ message, context });
    },
    warn: (message, context) => {
      warnings.push({ message, context });
    },
    vibe: () => undefined,
    error: (message, context) => {
      errors.push({ message, context });
    },
  };
  return { logger, infos, warnings, errors };
}

describe("shouldLogCancelFailureAsError", () => {
  it("suppresses duplicate hook-level error logs when callApi already logged a requestId", () => {
    expect(
      shouldLogCancelFailureAsError("35ec0047-b2c3-460a-a972-0afff6183293"),
    ).toBe(false);
  });

  it("keeps error logging when cancel failed before callApi issued a requestId", () => {
    expect(shouldLogCancelFailureAsError(null)).toBe(true);
  });
});

describe("isStreamTransportAlreadyReported", () => {
  it("returns true when callApi already logged the canonical error for the same requestId (network loss or 5xx)", () => {
    const id = "e66e1a64-9688-4e94-a317-8e0f6c2b98be";
    expect(isStreamTransportAlreadyReported(id, id)).toBe(true);
    expect(isStreamTransportAlreadyReported(undefined, id)).toBe(false);
    expect(isStreamTransportAlreadyReported(id, undefined)).toBe(false);
    expect(
      isStreamTransportAlreadyReported(
        id,
        "c823ef33-d49d-4c34-87c9-0c83d9cb832b",
      ),
    ).toBe(false);
  });
});

describe("shouldAbortInFlightStreamPost", () => {
  it("aborts in-flight multipart uploads on user cancel while preserving JSON POST resend semantics", () => {
    expect(shouldAbortInFlightStreamPost({ hasMultipartUpload: true })).toBe(
      true,
    );
    expect(shouldAbortInFlightStreamPost({ hasMultipartUpload: false })).toBe(
      false,
    );
  });
});

function createDeferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T) => void;
} {
  let resolveFn: (value: T) => void = () => undefined;
  const promise = new Promise<T>((resolve) => {
    resolveFn = resolve;
  });
  return { promise, resolve: resolveFn };
}

describe("executeCancelStream safety timeout lifecycle", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("waits for a slow 20s HTTP 200 idle cancel without firing a 15s safety warning", async () => {
    jest.useFakeTimers();
    const { logger, infos, warnings, errors } = createTestLogger();
    const threadId = "cd5e9211-6ecd-40cc-9dc5-d88257364ff3";
    let aborting = false;
    let cleared = 0;
    const cancelRequest = createDeferred<ResponseType<{ cancelled: boolean }>>();

    const cancelPromise = executeCancelStream({
      threadId,
      logger,
      postAtCancel: null,
      sendCancel: ({ onRequestId }) => {
        onRequestId("3ad9a040-2982-4265-a819-87dcd91e4558");
        return cancelRequest.promise;
      },
      setAborting: (_id, value) => {
        aborting = value;
      },
      clearThread: () => {
        aborting = false;
        cleared++;
      },
      isAborting: () => aborting,
      isPending: () => false,
      isIncognito: () => false,
      stopAudio: () => undefined,
      getOnline: () => true,
      getVisibility: () => "visible",
    });

    // At 15s-20s while HTTP 200 is still being read (prod qSytvZ4ohW0zNIoh +
    // XzHm8gI4yBGhTdRQ), aborting stays active and zero warnings fire.
    jest.advanceTimersByTime(20_000);
    expect(aborting).toBe(true);
    expect(cleared).toBe(0);
    expect(warnings).toHaveLength(0);
    expect(errors).toHaveLength(0);

    cancelRequest.resolve(success({ cancelled: false }));
    await cancelPromise;

    expect(aborting).toBe(false);
    expect(cleared).toBe(1);
    expect(warnings).toHaveLength(0);
    expect(errors).toHaveLength(0);
    expect(infos).toContainEqual(
      expect.objectContaining({
        message: "Cancel endpoint called successfully",
        context: expect.objectContaining({
          threadId,
          requestId: "3ad9a040-2982-4265-a819-87dcd91e4558",
          cancelOutcome: "idle",
        }),
      }),
    );

    jest.advanceTimersByTime(30_000);
    expect(warnings).toHaveLength(0);
  });

  it("gives stream-finished a full 15s window AFTER a slow HTTP cancelled ack", async () => {
    jest.useFakeTimers();
    const { logger, warnings, errors } = createTestLogger();
    const threadId = "cd5e9211-6ecd-40cc-9dc5-d88257364ff3";
    let aborting = false;
    let cleared = 0;
    const cancelRequest = createDeferred<ResponseType<{ cancelled: boolean }>>();

    const cancelPromise = executeCancelStream({
      threadId,
      logger,
      postAtCancel: null,
      sendCancel: ({ onRequestId }) => {
        onRequestId("11111111-1111-4111-8111-111111111111");
        return cancelRequest.promise;
      },
      setAborting: (_id, value) => {
        aborting = value;
      },
      clearThread: () => {
        aborting = false;
        cleared++;
      },
      isAborting: () => aborting,
      isPending: () => false,
      isIncognito: () => false,
      stopAudio: () => undefined,
      getOnline: () => true,
      getVisibility: () => "visible",
    });

    // HTTP cancel takes 10s to acknowledge.
    jest.advanceTimersByTime(10_000);
    cancelRequest.resolve(success({ cancelled: true }));
    await cancelPromise;

    // At 19s total (9s post-ACK, after server's 8s orphan reap), still within
    // the full 15s post-ACK window — zero premature timeout.
    jest.advanceTimersByTime(9_000);
    expect(aborting).toBe(true);
    expect(warnings).toHaveLength(0);

    // At 14.999s post-ACK, still waiting; at 15.000s post-ACK, safety timeout
    // fires and clears aborting.
    jest.advanceTimersByTime(CANCEL_STREAM_FINISHED_SAFETY_MS - 9_001);
    expect(warnings).toHaveLength(0);
    jest.advanceTimersByTime(1);

    expect(aborting).toBe(false);
    expect(cleared).toBe(1);
    expect(errors).toHaveLength(0);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toMatchObject({
      message: "Cancel safety timeout fired - force-clearing aborting state",
      context: {
        threadId,
        requestId: "11111111-1111-4111-8111-111111111111",
        cancelOutcome: "cancelled",
        cancelDeliveryStage: "awaiting-stream-finished",
        missingAck: "stream-finished-ws-event",
        cancelRequestAcknowledged: true,
      },
    });
  });

  it("skips arming the safety timeout if stream-finished already cleared aborting during HTTP", async () => {
    jest.useFakeTimers();
    const { logger, warnings } = createTestLogger();
    const threadId = "cd5e9211-6ecd-40cc-9dc5-d88257364ff3";
    let aborting = false;
    let cleared = 0;
    const cancelRequest = createDeferred<ResponseType<{ cancelled: boolean }>>();

    const cancelPromise = executeCancelStream({
      threadId,
      logger,
      postAtCancel: null,
      sendCancel: ({ onRequestId }) => {
        onRequestId("22222222-2222-4222-8222-222222222222");
        return cancelRequest.promise;
      },
      setAborting: (_id, value) => {
        aborting = value;
      },
      clearThread: () => {
        aborting = false;
        cleared++;
      },
      isAborting: () => aborting,
      isPending: () => false,
      isIncognito: () => false,
      stopAudio: () => undefined,
      getOnline: () => true,
      getVisibility: () => "visible",
    });

    // WS stream-finished arrived before HTTP 200 finished reading.
    aborting = false;
    cancelRequest.resolve(success({ cancelled: true }));
    await cancelPromise;

    jest.advanceTimersByTime(CANCEL_STREAM_FINISHED_SAFETY_MS + 5_000);
    expect(cleared).toBe(0);
    expect(warnings).toHaveLength(0);
  });

  it("arms the post-ACK safety timeout only after the authoritative resend when stream POST was in flight", async () => {
    jest.useFakeTimers();
    const { logger, warnings } = createTestLogger();
    const threadId = "cd5e9211-6ecd-40cc-9dc5-d88257364ff3";
    let aborting = false;
    let callCount = 0;
    const acceptedDeferred = createDeferred<boolean>();

    const cancelPromise = executeCancelStream({
      threadId,
      logger,
      postAtCancel: {
        accepted: acceptedDeferred.promise,
        attempt: { requestId: "stream-post-req" },
        startedAt: 0,
        hasMultipartUpload: false,
        abortController: new AbortController(),
        cancelledByUser: false,
      },
      sendCancel: ({ onRequestId }) => {
        callCount++;
        onRequestId(
          callCount === 1
            ? "33333333-3333-4333-8333-333333333333"
            : "44444444-4444-4444-8444-444444444444",
        );
        return Promise.resolve(success({ cancelled: callCount === 2 }));
      },
      setAborting: (_id, value) => {
        aborting = value;
      },
      clearThread: () => {
        aborting = false;
      },
      isAborting: () => aborting,
      isPending: () => false,
      isIncognito: () => false,
      stopAudio: () => undefined,
      getOnline: () => true,
      getVisibility: () => "visible",
    });

    // Wait 16s while the stream POST is still settling: no premature warning.
    await Promise.resolve();
    jest.advanceTimersByTime(16_000);
    expect(warnings).toHaveLength(0);
    expect(aborting).toBe(true);

    acceptedDeferred.resolve(true);
    await cancelPromise;

    jest.advanceTimersByTime(CANCEL_STREAM_FINISHED_SAFETY_MS - 1);
    expect(warnings).toHaveLength(0);
    jest.advanceTimersByTime(1);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toMatchObject({
      message: "Cancel safety timeout fired - force-clearing aborting state",
      context: {
        requestId: "44444444-4444-4444-8444-444444444444",
        cancelDeliveryStage: "awaiting-stream-finished",
        missingAck: "stream-finished-ws-event",
      },
    });
  });
});
