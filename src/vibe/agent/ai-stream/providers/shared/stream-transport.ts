import "server-only";

import { z } from "zod";

import { extractHeaderRequestId } from "../../../shared/provider-job-id";
import { wireToolValidationReceipts } from "../../repository/core/tool-validation-delivery";
import type { TurnTiming } from "../../repository/core/turn-timing";

const streamingRequest = z.looseObject({ stream: z.literal(true) });

/**
 * A quiet chat connection can still be healthy. Leave its lifetime to the
 * transport, provider events and the run's abort signal. Keep Bun's ordinary
 * idle deadline for catalog, polling and other non-streaming requests.
 */
export function waitForProviderStream(
  fetchImpl: typeof globalThis.fetch,
  timing?: TurnTiming,
): typeof globalThis.fetch {
  return Object.assign(
    (
      input: RequestInfo | URL,
      init?: BunFetchRequestInit,
    ): Promise<Response> => {
      if (
        init?.method?.toUpperCase() !== "POST" ||
        typeof init.body !== "string"
      ) {
        return fetchImpl(input, init);
      }
      let receipts: string[];
      try {
        const request = streamingRequest.safeParse(JSON.parse(init.body));
        if (!request.success) {
          return fetchImpl(input, init);
        }
        receipts = timing ? wireToolValidationReceipts(request.data) : [];
      } catch {
        return fetchImpl(input, init);
      }
      const attempt = timing?.startAttempt(receipts);
      const response = fetchImpl(input, { ...init, timeout: false });
      if (!attempt) {
        return response;
      }
      return response.then(
        (received) => {
          attempt.headers(
            received.status,
            extractHeaderRequestId(received.headers, [
              "x-request-id",
              "x-generation-id",
              "request-id",
              "cf-ray",
            ]),
          );
          if (!received.body) {
            attempt.end("no-body");
            return received;
          }
          const reader = received.body.getReader();
          const body = new ReadableStream<Uint8Array>(
            {
              async pull(controller): Promise<void> {
                const readStartedAt = performance.now();
                let result: Awaited<ReturnType<typeof reader.read>>;
                try {
                  result = await reader.read();
                } catch (error) {
                  attempt.observeRead(0, readStartedAt, "failed");
                  attempt.end("body-read-failed");
                  controller.error(error);
                  return;
                }
                attempt.observeRead(
                  result.done ? 0 : result.value.byteLength,
                  readStartedAt,
                  result.done ? "eof" : "chunk",
                );
                if (result.done) {
                  attempt.end("eof");
                  controller.close();
                } else {
                  controller.enqueue(result.value);
                }
              },
              async cancel(reason): Promise<void> {
                attempt.end("cancelled");
                await reader.cancel(reason);
              },
            },
            { highWaterMark: 0 },
          );
          const observed = new Response(body, received);
          Object.defineProperties(observed, {
            url: { value: received.url },
            redirected: { value: received.redirected },
            type: { value: received.type },
          });
          return observed;
        },
        (error: Error) => {
          attempt.end("request-failed");
          return Promise.reject(error);
        },
      );
    },
    { preconnect: fetchImpl.preconnect },
  );
}
