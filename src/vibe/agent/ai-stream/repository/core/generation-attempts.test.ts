/**
 * OpenRouter generation attempts through the real ProviderFactory chain
 * (stream transport, garbled guard, tool-call buffer): a garbled first
 * attempt and its resend are each persisted with their own generation id,
 * and the step bills the resend's id, not the header id of the aborted
 * attempt that the SDK reports. Fake upstream, no live calls.
 */

import { afterAll, describe, expect, it, spyOn } from "bun:test";
import { streamText } from "ai";
import { and, eq, gte, inArray } from "drizzle-orm";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";

import { ApiProvider } from "../../../models/models";
import { chatModelOptionsPool } from "../../models";
import { providerGenerationAttempts } from "../../provider-costs/db";
import { ProviderFactory } from "./infra";

const encoder = new TextEncoder();
const stamp = Date.now();
const BAD_ID = `gen-${stamp}-BadHostAttempt`;
const GOOD_ID = `gen-${stamp}-ResendAttempt`;
const startedAt = new Date(stamp - 1000);

afterAll(async () => {
  await db
    .delete(providerGenerationAttempts)
    .where(
      inArray(providerGenerationAttempts.generationId, [BAD_ID, GOOD_ID]),
    );
});

function chunk(id: string, host: string, content: string): string {
  return `data: ${JSON.stringify({
    id,
    provider: host,
    model: "fixture",
    choices: [{ index: 0, delta: { content } }],
  })}\n\n`;
}

function finish(id: string, host: string, cost: number): string {
  return `data: ${JSON.stringify({
    id,
    provider: host,
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    usage: {
      prompt_tokens: 10,
      completion_tokens: 5,
      total_tokens: 15,
      cost,
    },
  })}\n\ndata: [DONE]\n\n`;
}

function words(id: string, host: string, text: string): string[] {
  return (text.match(/[\s\S]{1,6}/gu) ?? []).map((part) =>
    chunk(id, host, part),
  );
}

function sse(id: string, events: string[]): Response {
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller): void {
        for (const event of events) {
          controller.enqueue(encoder.encode(event));
        }
        controller.close();
      },
    }),
    {
      status: 200,
      headers: { "content-type": "text/event-stream", "x-generation-id": id },
    },
  );
}

const CLEAN =
  "Quantum computers use qubits, which can hold a superposition of 0 and 1. This lets some problems run much faster than on classical machines. ".repeat(
    2,
  );
const DSML =
  '<｜DSML｜ calls>\n<｜DSML｜ invoke name="execute-tool">\n<｜DSML｜ parameter name="toolName" string="true">rename-thread</｜DSML｜ parameter>';

describe("OpenRouter attempts through ProviderFactory", () => {
  it("persists both attempts of a guard resend and bills the resend's id", async () => {
    const responses = [
      (): Response =>
        sse(BAD_ID, [
          ...words(BAD_ID, "BadHost", "Sure. "),
          ...words(BAD_ID, "BadHost", DSML),
          finish(BAD_ID, "BadHost", 0.0002),
        ]),
      (): Response =>
        sse(GOOD_ID, [
          ...words(GOOD_ID, "Wafer", CLEAN),
          finish(GOOD_ID, "Wafer", 0.0001),
        ]),
    ];
    let call = 0;
    const fetchSpy = spyOn(globalThis, "fetch").mockImplementation(
      Object.assign(
        (): Promise<Response> => {
          const next = responses[call];
          call += 1;
          return Promise.resolve(
            next ? next() : new Response("none", { status: 500 }),
          );
        },
        { preconnect: (): void => undefined },
      ),
    );
    try {
      const model = chatModelOptionsPool.find(
        (option) => option.apiProvider === ApiProvider.OPENROUTER,
      );
      expect(model).toBeDefined();
      if (!model) {
        return;
      }
      const controller = new AbortController();
      const provider = ProviderFactory.getProviderForModel(
        model,
        createEndpointLogger(false, defaultLocale),
        makeHeadlessContext(controller.signal, undefined, "UTC"),
        undefined,
        "chat-stream",
      );
      expect("generationAttempts" in provider).toBe(true);
      if (!("generationAttempts" in provider)) {
        return;
      }
      const result = streamText({
        model: provider.chat(model.providerModel),
        prompt: "Explain quantum computing briefly.",
        abortSignal: controller.signal,
      });
      const text = await result.text;
      const response = await result.response;
      expect(call).toBe(2);
      expect(text).not.toContain("DSML");
      // The SDK reports the aborted attempt's header id ...
      expect(response.headers?.["x-generation-id"]).toBe(BAD_ID);
      // ... the step bills the resend.
      expect(provider.generationAttempts.takeBilledGenerationIds()).toEqual([
        GOOD_ID,
      ]);

      await provider.generationAttempts.flush();
      const rows = await db
        .select()
        .from(providerGenerationAttempts)
        .where(
          and(
            inArray(providerGenerationAttempts.generationId, [BAD_ID, GOOD_ID]),
            gte(providerGenerationAttempts.startedAt, startedAt),
          ),
        );
      const bad = rows.find((row) => row.generationId === BAD_ID);
      const good = rows.find((row) => row.generationId === GOOD_ID);
      expect(bad).toMatchObject({
        apiProvider: ApiProvider.OPENROUTER,
        modelId: model.id,
        attempt: 1,
        endedBy: "cancelled",
        upstreamProvider: "BadHost",
        lookupState: "pending",
      });
      expect(good).toMatchObject({
        attempt: 2,
        endedBy: "body",
        upstreamProvider: "Wafer",
        reportedCostUsd: 0.0001,
        providerCostUsd: 0.0001,
        costSource: "stream-usage",
        lookupState: "pending",
      });
      // The aborted attempt waits for the deferred lookup.
      const [pending] = await db
        .select({ next: providerGenerationAttempts.nextLookupAt })
        .from(providerGenerationAttempts)
        .where(eq(providerGenerationAttempts.generationId, BAD_ID));
      expect(pending?.next.getTime()).toBeGreaterThan(Date.now());
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
