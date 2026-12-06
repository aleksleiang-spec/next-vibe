/**
 * Route stall failover (Max 2026-12-06): GLM 5.3 Uncensored keeps
 * OpenUncensored as its first route, and fails over to NanoGPT, then
 * Refuseless, when the route's upstream stalls. The trigger is the
 * evidenced stall the tool-call buffer sees on the wire (prod 2026-12-03..05:
 * OpenUncensored "terminated" bodies after 90-151 s of silence and
 * "stream stalled" error parts), never a timer of ours. Busy answers and our
 * own aborts never open a hold.
 */

import { afterEach, describe, expect, it, mock } from "bun:test";
import type { JSONValue } from "ai";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import type { AgentEnvAvailability } from "../../env-availability";
import { ApiProvider } from "../../models/models";
import { ChatModelId, getChatModelForUser } from "../models";
import { AbortReason, StreamAbortError } from "../repository/core/constants";
import {
  clearRouteStalls,
  isRouteStalled,
  recordRouteStall,
  ROUTE_STALL_HOLD_MS,
  type RouteStallEvidence,
} from "./route-stall-breaker";
import { withBufferedToolCalls } from "./shared/tool-call-delta-buffer";

const logger = createEndpointLogger(false, defaultLocale);
const encoder = new TextEncoder();

const publicUser: JwtPayloadType = {
  isPublic: true,
  leadId: "00000000-0000-4000-8000-000000000001",
  roles: [UserPermissionRole.PUBLIC],
};

const availability: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  voice: false,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
  anySearch: false,
  uncensoredAI: false,
  freedomGPT: false,
  gabAI: false,
  veniceAI: true,
  nanoGPT: true,
  openUncensored: true,
  refuseless: true,
  scrappey: false,
  openAiImages: false,
  openAiStt: false,
  replicate: false,
  falAi: false,
  modelsLab: false,
  edenAiStt: false,
  deepgram: false,
  openAiTts: false,
  edenAiTts: false,
  elevenlabs: false,
  unbottledSystem: false,
  unbottledForce: false,
};

function sse(events: readonly string[]): Response {
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller): void {
        for (const event of events) {
          controller.enqueue(encoder.encode(event));
        }
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } },
  );
}

/** A body whose upstream sends some output, then terminates the socket. */
function terminatedSse(events: readonly string[]): Response {
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller): void {
        for (const event of events) {
          controller.enqueue(encoder.encode(event));
        }
        controller.error(new TypeError("terminated"));
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } },
  );
}

function data(payload: Record<string, JSONValue>): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

const partial = data({
  id: "gen-1",
  choices: [{ index: 0, delta: { content: "Partial." }, finish_reason: null }],
});
const stalled = data({ error: { message: "stream stalled (ReadTimeout)" } });
const busy = data({ error: { message: "Provider overloaded, please retry" } });
const timedOut = data({ error: { message: "Request timed out" } });

function glmRoute(): { apiProvider: ApiProvider; providerModel: string } {
  const route = getChatModelForUser(
    ChatModelId.GLM_5_3_UNCENSORED,
    publicUser,
    availability,
    (option) => isRouteStalled(option),
  );
  return { apiProvider: route.apiProvider, providerModel: route.providerModel };
}

/** Pipe one OpenUncensored attempt through the buffer like the provider does. */
async function streamOpenUncensored(
  upstream: Response,
): Promise<RouteStallEvidence[]> {
  const seen: RouteStallEvidence[] = [];
  await withBufferedToolCalls(upstream, {
    provider: "OpenUncensored",
    requiresTerminalEvent: true,
    logger,
    onUpstreamStall: (evidence) => {
      seen.push(evidence);
      recordRouteStall(
        ApiProvider.OPENUNCENSORED,
        "glm-5.3-uncensored",
        evidence,
      );
    },
  })
    .text()
    .catch(() => "");
  return seen;
}

afterEach(() => {
  clearRouteStalls();
});

describe("GLM 5.3 Uncensored route failover on an evidenced stall", () => {
  it("serves OpenUncensored first while no stall is recorded", () => {
    expect(glmRoute()).toEqual({
      apiProvider: ApiProvider.OPENUNCENSORED,
      providerModel: "glm-5.3-uncensored",
    });
  });

  it("fails over to NanoGPT after OpenUncensored reports a stalled stream", async () => {
    const seen = await streamOpenUncensored(sse([partial, stalled]));
    expect(seen.map((evidence) => evidence.kind)).toEqual(["interrupted"]);
    expect(glmRoute()).toEqual({
      apiProvider: ApiProvider.NANO_GPT,
      providerModel: "z-ai/glm-5.3-uncensored",
    });
  });

  it("fails over when the OpenUncensored body is terminated upstream", async () => {
    const seen = await streamOpenUncensored(terminatedSse([partial]));
    expect(seen.map((evidence) => evidence.kind)).toEqual(["body-terminated"]);
    expect(glmRoute().apiProvider).toBe(ApiProvider.NANO_GPT);
  });

  it("fails over when the stream ends before its terminal event", async () => {
    const seen = await streamOpenUncensored(sse([partial]));
    expect(seen.map((evidence) => evidence.kind)).toEqual([
      "eof-before-finish",
    ]);
    expect(glmRoute().apiProvider).toBe(ApiProvider.NANO_GPT);
  });

  it("fails over after an in-band upstream timeout part mid-stream", async () => {
    const seen = await streamOpenUncensored(sse([partial, timedOut]));
    expect(seen.map((evidence) => evidence.kind)).toEqual(["upstream-timeout"]);
    expect(glmRoute().apiProvider).toBe(ApiProvider.NANO_GPT);
  });

  it("then fails over to Refuseless when NanoGPT stalls too", () => {
    recordRouteStall(ApiProvider.OPENUNCENSORED, "glm-5.3-uncensored", {
      kind: "interrupted",
    });
    recordRouteStall(ApiProvider.NANO_GPT, "z-ai/glm-5.3-uncensored", {
      kind: "body-terminated",
    });
    expect(glmRoute()).toEqual({
      apiProvider: ApiProvider.REFUSELESS,
      providerModel: "glm-5.3-abliterated",
    });
  });

  it("keeps the first route when every route stalled", () => {
    const routes = [
      [ApiProvider.OPENUNCENSORED, "glm-5.3-uncensored"],
      [ApiProvider.NANO_GPT, "z-ai/glm-5.3-uncensored"],
      [ApiProvider.REFUSELESS, "glm-5.3-abliterated"],
      [ApiProvider.NANO_GPT, "abliteration-ai/abliterated-model-large-v2"],
      [ApiProvider.VENICE_AI, "abliteration-abliterated-model-large-v2"],
    ] as const;
    for (const [apiProvider, providerModel] of routes) {
      recordRouteStall(apiProvider, providerModel, { kind: "interrupted" });
    }
    expect(glmRoute().apiProvider).toBe(ApiProvider.OPENUNCENSORED);
  });

  it("re-admits OpenUncensored once the hold after its last stall passed", () => {
    const now = Date.now();
    recordRouteStall(
      ApiProvider.OPENUNCENSORED,
      "glm-5.3-uncensored",
      { kind: "interrupted" },
      now - ROUTE_STALL_HOLD_MS - 1,
    );
    expect(glmRoute().apiProvider).toBe(ApiProvider.OPENUNCENSORED);
  });

  it("never opens a hold for a busy answer or a user stop", async () => {
    expect(await streamOpenUncensored(sse([busy]))).toEqual([]);

    const controller = new AbortController();
    controller.abort(new StreamAbortError(AbortReason.USER_CANCELLED));
    const resend = mock(async () => sse([]));
    const seen: RouteStallEvidence[] = [];
    await withBufferedToolCalls(terminatedSse([partial]), {
      provider: "OpenUncensored",
      requiresTerminalEvent: true,
      logger,
      retry: { resend, replaceVisible: true, signal: controller.signal },
      onUpstreamStall: (evidence) => {
        seen.push(evidence);
      },
    })
      .text()
      .catch(() => "");
    expect(seen).toEqual([]);
    expect(glmRoute().apiProvider).toBe(ApiProvider.OPENUNCENSORED);
  });
});
