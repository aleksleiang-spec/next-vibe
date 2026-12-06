/**
 * A user stop must close the upstream provider request at once, on every chat
 * provider path. OpenRouter (and some direct providers) keep generating and
 * bill the whole answer while the connection stays open, so the fetch signal
 * of the upstream request has to be aborted in the same tick as the run's
 * controller: no await, no timer, no wrapper that forgets to link the signal.
 *
 * Runs each provider through the real ProviderFactory chat-stream chain
 * (stream transport, garbled guard, tool-call buffer, provider-specific
 * wrappers) against a fake upstream that streams until its signal aborts.
 */

import { afterEach, describe, expect, it, spyOn } from "bun:test";
import { streamText } from "ai";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ApiProvider } from "../../../models/models";
import { chatModelOptionsPool } from "../../models";
import { AbortReason, StreamAbortError } from "./constants";
import { ProviderFactory } from "./infra";

const encoder = new TextEncoder();

function sseChunk(index: number): Uint8Array {
  return encoder.encode(
    `data: ${JSON.stringify({
      id: "chatcmpl-abort-test",
      object: "chat.completion.chunk",
      created: 1,
      model: "fixture",
      choices: [
        { index: 0, delta: { role: "assistant", content: `tok${index} ` } },
      ],
    })}\n\n`,
  );
}

interface UpstreamCall {
  signal: AbortSignal | null | undefined;
  streaming: Promise<void>;
}

/** Fake upstream: streams forever, errors its body when the signal aborts. */
function fakeUpstream(calls: UpstreamCall[]): typeof globalThis.fetch {
  return Object.assign(
    (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const signal = init?.signal;
      const streaming = Promise.withResolvers<void>();
      calls.push({ signal, streaming: streaming.promise });
      let interval: ReturnType<typeof setInterval> | undefined;
      const body = new ReadableStream<Uint8Array>({
        start(controller): void {
          let sent = 0;
          interval = setInterval(() => {
            controller.enqueue(sseChunk(sent));
            sent += 1;
            if (sent === 3) {
              streaming.resolve();
            }
          }, 2);
          signal?.addEventListener(
            "abort",
            () => {
              clearInterval(interval);
              controller.error(signal.reason);
            },
            { once: true },
          );
        },
        cancel(): void {
          clearInterval(interval);
        },
      });
      return Promise.resolve(
        new Response(body, {
          status: 200,
          headers: { "content-type": "text/event-stream" },
        }),
      );
    },
    { preconnect: (): void => undefined },
  );
}

const providerModels = [
  ...new Map(
    chatModelOptionsPool
      .filter((model) => model.apiProvider !== ApiProvider.CLAUDE_CODE)
      .map((model) => [model.apiProvider, model] as const),
  ).values(),
];

describe("user stop closes the upstream request in the same tick", () => {
  const restore: Array<() => void> = [];
  afterEach(() => {
    for (const undo of restore.splice(0)) {
      undo();
    }
  });

  it("covers more than one provider path", () => {
    expect(providerModels.length).toBeGreaterThan(3);
    expect(providerModels.map((m) => m.apiProvider)).toContain(
      ApiProvider.OPENROUTER,
    );
  });

  it.each(providerModels.map((m) => [m.apiProvider, m] as const))(
    "%s",
    async (_apiProvider, model) => {
      const calls: UpstreamCall[] = [];
      const fetchSpy = spyOn(globalThis, "fetch").mockImplementation(
        fakeUpstream(calls),
      );
      restore.push(() => fetchSpy.mockRestore());
      const logger = createEndpointLogger(false, defaultLocale);
      const controller = new AbortController();
      const provider = ProviderFactory.getProviderForModel(
        model,
        logger,
        makeHeadlessContext(controller.signal, undefined, "UTC"),
        undefined,
        "chat-stream",
      );
      const result = streamText({
        model: provider.chat(model.providerModel),
        prompt: "hi",
        abortSignal: controller.signal,
      });
      // Drain in the background; the abort ends it.
      const drained = (async (): Promise<void> => {
        try {
          for await (const part of result.fullStream) {
            if (part.type === "abort") {
              return;
            }
          }
        } catch {
          // An abort may also surface as a rejection; both are fine here.
        }
      })();

      while (calls.length === 0) {
        await new Promise<void>((resolve) => {
          setTimeout(resolve, 1);
        });
      }
      const upstream = calls[calls.length - 1];
      if (!upstream) {
        throw new Error("no upstream request");
      }
      await upstream.streaming;
      expect(upstream.signal?.aborted ?? false).toBe(false);

      controller.abort(new StreamAbortError(AbortReason.USER_CANCELLED));
      // Same tick: no await between the stop and this check.
      expect(upstream.signal?.aborted).toBe(true);

      await drained;
    },
  );
});
