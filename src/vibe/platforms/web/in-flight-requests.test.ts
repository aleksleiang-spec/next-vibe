import { describe, expect, it } from "bun:test";

import {
  inFlightRequestCount,
  oldestInFlightRequest,
  stalestInFlightRequest,
  trackInFlightRequest,
  trackStreamingResponse,
} from "./in-flight-requests";

const request = {
  endpoint: "v1/models",
  method: "GET",
  requestId: "fixture-request-1",
};

describe("HTTP drain", () => {
  it("reports the oldest request and treats duplicate request IDs independently", () => {
    const finishFirst = trackInFlightRequest(request);
    const finishSecond = trackInFlightRequest({ ...request, method: "HEAD" });
    try {
      expect(oldestInFlightRequest()).toEqual({
        ...request,
        phase: "handler",
        ageMs: expect.any(Number),
      });
      finishFirst();
      finishFirst();
      expect(inFlightRequestCount()).toBe(1);
      expect(oldestInFlightRequest()?.method).toBe("HEAD");
    } finally {
      finishFirst();
      finishSecond();
    }
    expect(oldestInFlightRequest()).toBeUndefined();
  });

  it("keeps a streaming API response in flight after its handler returns", async () => {
    let emitLast: (() => void) | undefined;
    const body = new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(Uint8Array.of(1));
        emitLast = (): void => {
          controller.enqueue(Uint8Array.of(2));
          controller.close();
        };
      },
    });
    const finishHandler = trackInFlightRequest(request);
    const response = trackStreamingResponse(
      new Response(body, {
        headers: { "content-type": "text/event-stream" },
      }),
      request,
    );
    finishHandler();

    expect(response.headers.get("content-type")).toBe("text/event-stream");
    const reader = response.body?.getReader();
    expect((await reader?.read())?.value).toEqual(Uint8Array.of(1));
    expect(inFlightRequestCount()).toBe(1);
    expect(oldestInFlightRequest()?.phase).toBe("response");
    emitLast?.();
    expect((await reader?.read())?.value).toEqual(Uint8Array.of(2));
    expect((await reader?.read())?.done).toBe(true);
    expect(inFlightRequestCount()).toBe(0);
  });

  it("reports the request longest without progress, not the oldest", async () => {
    let push: ((chunk: number) => void) | undefined;
    let end: (() => void) | undefined;
    const body = new ReadableStream<Uint8Array>({
      start(controller): void {
        push = (chunk): void => controller.enqueue(Uint8Array.of(chunk));
        end = (): void => controller.close();
      },
    });
    const response = trackStreamingResponse(new Response(body), {
      ...request,
      endpoint: "agent/stream",
    });
    const reader = response.body?.getReader();
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 40);
    });
    const finishHandler = trackInFlightRequest({ ...request, method: "POST" });
    try {
      // The stream is older and silent: it is the stalest.
      expect(stalestInFlightRequest()?.endpoint).toBe("agent/stream");
      push?.(1);
      expect((await reader?.read())?.value).toEqual(Uint8Array.of(1));
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 20);
      });
      // A streamed chunk is progress: the newer silent handler is stalest now.
      expect(stalestInFlightRequest()).toEqual({
        ...request,
        method: "POST",
        phase: "handler",
        ageMs: expect.any(Number),
        idleMs: expect.any(Number),
      });
      expect(oldestInFlightRequest()?.endpoint).toBe("agent/stream");
    } finally {
      finishHandler();
      end?.();
      await reader?.read();
    }
    expect(stalestInFlightRequest()).toBeUndefined();
  });

  it("releases the drain counter even when client cancellation fails", async () => {
    const body = new ReadableStream<Uint8Array>({
      cancel: (): Promise<void> =>
        Promise.reject(new Error("upstream already disconnected")),
    });
    const response = trackStreamingResponse(new Response(body), request);
    expect(inFlightRequestCount()).toBe(1);
    await expect(response.body?.cancel()).rejects.toThrow(
      "upstream already disconnected",
    );
    expect(inFlightRequestCount()).toBe(0);
  });

  it("releases the drain counter immediately even when upstream cancel stalls", async () => {
    const stalledCancel = Promise.withResolvers<void>();
    const body = new ReadableStream<Uint8Array>({
      cancel: (): Promise<void> => stalledCancel.promise,
    });
    const response = trackStreamingResponse(new Response(body), request);
    expect(inFlightRequestCount()).toBe(1);

    const cancelPromise = response.body?.cancel("client-disconnect");
    // Flush microtasks so the ReadableStream cancel callback runs up to its await.
    await Promise.resolve();
    expect(inFlightRequestCount()).toBe(0);

    stalledCancel.resolve();
    await cancelPromise;
    expect(inFlightRequestCount()).toBe(0);
  });
});
