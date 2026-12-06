/**
 * OpenRouter generation attempts at the fetch layer, replayed from recorded
 * OpenRouter responses (no live calls): the id is captured from the response
 * headers before any chunk, the streamed usage.cost is read, every resend is
 * its own attempt, and only attempts whose usage was billed are handed to the
 * step. Media (image, video job) and embedding calls are recorded the same
 * way from their JSON bodies.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";
import { describe, expect, it } from "bun:test";
import { z } from "zod";

import {
  type GenerationAttemptRecord,
  type GenerationAttemptRecorder,
  OpenRouterGenerationAttempts,
} from "./generation-attempts";

const FIXTURES = join(
  import.meta.dir,
  "../../../../../generated/ai-fixtures/http-cache/compacting-first-tool",
);
const URL_CHAT = "https://openrouter.ai/api/v1/chat/completions";
const HTTP_CACHE = join(
  import.meta.dir,
  "../../../../../generated/ai-fixtures/http-cache",
);

const recordedJsonSchema = z.object({
  status: z.number(),
  headers: z.record(z.string(), z.string()),
  body: z.record(z.string(), z.json()),
});

/** A recorded OpenRouter JSON response (images, videos, embeddings). */
function recordedJson(path: string): () => Response {
  const fixture = recordedJsonSchema.parse(
    JSON.parse(readFileSync(join(HTTP_CACHE, path), "utf8")),
  );
  const headers = Object.fromEntries(
    Object.entries(fixture.headers).filter(
      ([name]) => name !== "content-encoding" && name !== "transfer-encoding",
    ),
  );
  return () =>
    new Response(JSON.stringify(fixture.body), {
      status: fixture.status,
      headers,
    });
}

const recordedSchema = z.object({
  status: z.number(),
  headers: z.record(z.string(), z.string()),
  events: z.array(z.string()),
});

/** A recorded OpenRouter SSE response (tool-call step with usage.cost). */
function recorded(name: string): z.infer<typeof recordedSchema> {
  return recordedSchema.parse(
    JSON.parse(readFileSync(join(FIXTURES, name), "utf8")),
  );
}
const FIRST = recorded("0001-atlas-deepseek-deepseek-v4-1-flash-1017-res.json");
const SECOND = recorded(
  "0003-atlas-deepseek-deepseek-v4-1-flash-1017-res.json",
);
const FIRST_ID = "gen-1794848461-UF154O8ZjiTM2jscVkdb";
const SECOND_ID = "gen-1794848464-A0ngoE5CLdIU2aIMVrxl";

function toResponse(
  fixture: z.infer<typeof recordedSchema>,
  options: { holdBody?: boolean } = {},
): Response {
  const encoder = new TextEncoder();
  let index = 0;
  const body = new ReadableStream<Uint8Array>({
    pull: async (controller): Promise<void> => {
      if (options.holdBody) {
        // Upstream still processing: no chunk ever arrives.
        await new Promise<void>(() => undefined);
      }
      const event = fixture.events[index];
      index += 1;
      if (event === undefined) {
        controller.close();
        return;
      }
      controller.enqueue(encoder.encode(`${event}\n\n`));
    },
  });
  return new Response(body, {
    status: fixture.status,
    headers: fixture.headers,
  });
}

function replay(
  responses: Array<() => Response>,
): typeof globalThis.fetch & { calls: number } {
  let calls = 0;
  const impl = (): Promise<Response> => {
    const next = responses[Math.min(calls, responses.length - 1)];
    calls += 1;
    return Promise.resolve(next ? next() : new Response(null, { status: 500 }));
  };
  return Object.assign(impl, {
    get calls(): number {
      return calls;
    },
    preconnect: fetch.preconnect,
  });
}

/** Recorder that keeps every write in arrays (start and end). */
function recorder(): {
  recorder: GenerationAttemptRecorder;
  started: GenerationAttemptRecord[];
  ended: GenerationAttemptRecord[];
} {
  const started: GenerationAttemptRecord[] = [];
  const ended: GenerationAttemptRecord[] = [];
  return {
    started,
    ended,
    recorder: {
      started: (record): Promise<void> => {
        started.push({ ...record });
        return Promise.resolve();
      },
      ended: (record): Promise<void> => {
        ended.push({ ...record });
        return Promise.resolve();
      },
    },
  };
}

const chatInit = (body: object): RequestInit => ({
  method: "POST",
  body: JSON.stringify(body),
});

describe("OpenRouterGenerationAttempts", () => {
  it("records the header id before any chunk and the streamed cost at the end", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: "deepseek-v4.1-flash",
      context: () => ({
        threadId: "04f27bf2-fb3d-4061-9fce-d8904f9b8466",
        messageId: "not-a-uuid",
      }),
    });
    const fetchImpl = attempts.scope(replay([() => toResponse(FIRST)]));

    const response = await fetchImpl(
      URL_CHAT,
      chatInit({ model: "deepseek/deepseek-v4.1-flash-1017", stream: true }),
    );
    // Headers arrived, body untouched: the attempt is already persisted.
    expect(rec.started).toHaveLength(1);
    expect(rec.started[0]?.generationId).toBe(FIRST_ID);
    expect(rec.started[0]?.endedBy).toBeNull();
    expect(rec.started[0]?.threadId).toBe(
      "04f27bf2-fb3d-4061-9fce-d8904f9b8466",
    );
    expect(rec.started[0]?.messageId).toBeNull();
    expect(attempts.latestGenerationIdSince(0)).toBe(FIRST_ID);

    const text = await response.text();
    expect(text).toContain("data: [DONE]");
    await attempts.flush();
    expect(rec.ended).toHaveLength(1);
    expect(rec.ended[0]).toMatchObject({
      generationId: FIRST_ID,
      providerModel: "deepseek/deepseek-v4.1-flash-1017",
      upstreamProvider: "Relace",
      attempt: 1,
      httpStatus: 200,
      endedBy: "body",
      finishReason: "tool_calls",
      reportedCostUsd: 0.00101168,
    });
    expect(attempts.takeBilledGenerationIds()).toEqual([FIRST_ID]);
    expect(attempts.takeBilledGenerationIds()).toEqual([]);
    // Billed by its step: no longer the request in flight.
    expect(attempts.latestGenerationIdSince(0)).toBeNull();
  });

  it("keeps the id of a request cancelled before its first chunk", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: null,
    });
    const fetchImpl = attempts.scope(
      replay([() => toResponse(FIRST, { holdBody: true })]),
    );
    const stepStart = Date.now();
    const response = await fetchImpl(URL_CHAT, chatInit({ stream: true }));
    const reader = response.body?.getReader();
    const pending = reader?.read();
    await reader?.cancel("user stop");
    void pending?.catch(() => undefined);
    await attempts.flush();

    expect(attempts.latestGenerationIdSince(stepStart)).toBe(FIRST_ID);
    expect(rec.ended[0]).toMatchObject({
      generationId: FIRST_ID,
      endedBy: "cancelled",
      reportedCostUsd: null,
    });
    // Nothing billed by the step: the deferred lookup prices it.
    expect(attempts.takeBilledGenerationIds()).toEqual([]);
    // A later step does not see the earlier step's attempt.
    expect(attempts.latestGenerationIdSince(Date.now() + 1)).toBeNull();
  });

  it("numbers a resend in the same request and bills only the resend", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: null,
    });
    const source = replay([
      () => toResponse(FIRST, { holdBody: true }),
      () => toResponse(SECOND),
    ]);
    const fetchImpl = attempts.scope(source);

    // Guard-style: abort the first attempt, then re-send.
    const abort = new AbortController();
    const first = await fetchImpl(URL_CHAT, {
      ...chatInit({ stream: true }),
      signal: abort.signal,
    });
    abort.abort();
    await first.body?.cancel();
    const second = await fetchImpl(URL_CHAT, chatInit({ stream: true }));
    await second.text();
    await attempts.flush();

    expect(rec.ended.map((r) => [r.attempt, r.generationId, r.endedBy])).toEqual(
      [
        [1, FIRST_ID, "cancelled"],
        [2, SECOND_ID, "body"],
      ],
    );
    expect(attempts.takeBilledGenerationIds()).toEqual([SECOND_ID]);

    // A new SDK request starts its own numbering.
    const next = attempts.scope(replay([() => toResponse(FIRST)]));
    await (await next(URL_CHAT, chatInit({ stream: true }))).text();
    await attempts.flush();
    expect(rec.ended.at(-1)?.attempt).toBe(1);
  });

  it("records HTTP errors and passes non-chat requests straight through", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: null,
    });
    const errorFetch = attempts.scope(
      replay([
        () =>
          Response.json(
            { error: { message: "Provider returned error", code: 502 } },
            { status: 502, headers: { "x-generation-id": "gen-1-ErrOr" } },
          ),
      ]),
    );
    const failed = await errorFetch(URL_CHAT, chatInit({ stream: true }));
    expect(failed.status).toBe(502);
    await attempts.flush();
    expect(rec.ended[0]).toMatchObject({
      generationId: "gen-1-ErrOr",
      endedBy: "http-error",
      httpStatus: 502,
    });

    const passthrough = attempts.scope(replay([() => new Response("{}")]));
    await passthrough("https://openrouter.ai/api/v1/models", { method: "GET" });
    await attempts.flush();
    expect(rec.started).toHaveLength(1);
  });

  it("hands the AI SDK an unchanged stream and the billed id per step", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: null,
    });
    const provider = createOpenRouter({
      apiKey: "fixture",
      fetch: attempts.scope(replay([() => toResponse(FIRST)])),
    });
    const result = streamText({
      model: provider.chat("deepseek/deepseek-v4.1-flash-1017"),
      prompt: "fixture",
    });
    await result.consumeStream();
    const [response, finishReason, usage] = await Promise.all([
      result.response,
      result.finishReason,
      result.usage,
    ]);
    expect(finishReason).toBe("tool-calls");
    expect(usage.inputTokens).toBe(7764);
    expect(response.headers?.["x-generation-id"]).toBe(FIRST_ID);
    await attempts.flush();
    expect(attempts.takeBilledGenerationIds()).toEqual([FIRST_ID]);
    expect(rec.ended[0]?.reportedCostUsd).toBe(0.00101168);
  });
});

describe("OpenRouterGenerationAttempts for media and embeddings", () => {
  const IMAGE =
    "e2e-vibe-agent-image-generation-generates-an-image-from-a-pr/0001-atlas-black-forest-labs-flux-2-klein-4b-res.json";
  const VIDEO = "v1-media-videos";
  const VIDEO_ID = "gen-vid-1794921311-YcqxGYRHWCZ2BRm6yg90";
  const post = (body: object): RequestInit => ({
    method: "POST",
    body: JSON.stringify(body),
  });

  it("records an image call with its header id, provider and usage.cost", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: "flux-2-klein-4b",
    });
    const fetchImpl = attempts.scope(replay([recordedJson(IMAGE)]));
    const response = await fetchImpl(
      "https://openrouter.ai/api/v1/images",
      post({ model: "black-forest-labs/flux.2-klein-4b", prompt: "fixture" }),
    );
    // The caller still reads the untouched body.
    expect(Object.keys(await response.json())).toContain("data");
    await attempts.flush();
    expect(rec.started[0]?.generationId).toBe(
      "gen-img-1794388569-3sCzPnnpnKPzJj4qk3eC",
    );
    expect(rec.ended).toHaveLength(1);
    expect(rec.ended[0]).toMatchObject({
      modelId: "flux-2-klein-4b",
      providerModel: "black-forest-labs/flux.2-klein-4b",
      upstreamProvider: "Black Forest Labs",
      attempt: 1,
      endedBy: "body",
      reportedCostUsd: 0.014,
    });
  });

  it("numbers an aspect-ratio retry as a second attempt", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: "flux-2-klein-4b",
    });
    const fetchImpl = attempts.scope(
      replay([
        () =>
          Response.json(
            { error: { message: "aspect_ratio 16:9 is not supported" } },
            { status: 400, headers: { "x-generation-id": "gen-img-1-Rej" } },
          ),
        recordedJson(IMAGE),
      ]),
    );
    const url = "https://openrouter.ai/api/v1/images";
    await (await fetchImpl(url, post({ aspect_ratio: "16:9" }))).text();
    await (await fetchImpl(url, post({}))).text();
    await attempts.flush();
    expect(
      rec.ended.map((r) => [r.attempt, r.endedBy, r.reportedCostUsd]),
    ).toEqual([
      [1, "http-error", null],
      [2, "body", 0.014],
    ]);
  });

  it("keeps a video job open until its terminal poll carries id and cost", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: "grok-imagine-video-1.5-lite",
    });
    const fetchImpl = attempts.scope(
      replay([
        recordedJson(
          `${VIDEO}/0001-atlas-x-ai-grok-imagine-video-1-5-lite-res.json`,
        ),
        recordedJson(`${VIDEO}/0002-atlas-openrouter-ai-videos-res.json`),
        recordedJson(`${VIDEO}/0006-atlas-openrouter-ai-videos-res.json`),
        () => new Response("mp4-bytes"),
      ]),
    );
    await (
      await fetchImpl(
        "https://openrouter.ai/api/v1/videos",
        post({ model: "x-ai/grok-imagine-video-1.5-lite" }),
      )
    ).text();
    await attempts.flush();
    // Submitted: recorded, but neither ended nor priced yet.
    expect(rec.started).toHaveLength(1);
    expect(rec.ended).toHaveLength(0);

    const pollUrl = `https://openrouter.ai/api/v1/videos/${VIDEO_ID}`;
    await (await fetchImpl(pollUrl, { method: "GET" })).text();
    await attempts.flush();
    expect(rec.ended).toHaveLength(0);

    await (await fetchImpl(pollUrl, { method: "GET" })).text();
    await (
      await fetchImpl(`${pollUrl}/content?index=0`, { method: "GET" })
    ).text();
    await attempts.flush();
    expect(rec.started).toHaveLength(1);
    expect(rec.ended).toHaveLength(1);
    expect(rec.ended[0]).toMatchObject({
      generationId: VIDEO_ID,
      providerModel: "x-ai/grok-imagine-video-1.5-lite",
      attempt: 1,
      endedBy: "body",
      reportedCostUsd: 0.03,
    });
  });

  it("records an embedding call with the id and cost from its body", async () => {
    const rec = recorder();
    const attempts = new OpenRouterGenerationAttempts({
      recorder: rec.recorder,
      modelId: "baai/bge-m3",
    });
    const fetchImpl = attempts.scope(
      replay([recordedJson("direct-cheap/emb-295c82ce64236373-res.json")]),
    );
    await (
      await fetchImpl(
        "https://openrouter.ai/api/v1/embeddings",
        post({ model: "baai/bge-m3", input: "fixture" }),
      )
    ).text();
    await attempts.flush();
    // No x-generation-id header on embeddings: the body id is used.
    expect(rec.started[0]?.generationId).toBeNull();
    expect(rec.ended[0]).toMatchObject({
      generationId: "gen-emb-1783638796-s1cjIQcwK8Lhv0n6kZB0",
      upstreamProvider: "DeepInfra",
      endedBy: "body",
      reportedCostUsd: 6.3e-7,
    });
  });
});
