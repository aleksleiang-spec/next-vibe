import { afterEach, describe, expect, it, mock } from "bun:test";
import { eq } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { Environment } from "next-vibe/env/env-util";
import { createEndpointLogger } from "next-vibe/logger/server";

import {
  agentEnv,
  getUncensoredAiApiKeyEnvName,
  isLocalUncensoredAiEnvironment,
  resolveUncensoredAiApiKey,
} from "../../env";
import { ChatModelId, getChatModelById } from "../models";
import { getMissingProviderKeyMessage } from "../repository/setup/model-credit-phase";
import { hasActiveFixtureReplay } from "../testing/fetch-cache";
import { seedFixtureThread } from "../testing/fixture-seed";
import { fixtures } from "../testing/fixtures.db";
import { createUncensoredAI } from "./uncensored-ai";

const originalProdKey = agentEnv.UNCENSORED_AI_API_KEY;
const originalDevKey = agentEnv.UNCENSORED_AI_DEV_API_KEY;
const originalReplayOnly = process.env["VIBE_FIXTURE_REPLAY_ONLY"];
const fixtureCleanups: Array<() => Promise<void>> = [];

afterEach(async () => {
  agentEnv.UNCENSORED_AI_API_KEY = originalProdKey;
  agentEnv.UNCENSORED_AI_DEV_API_KEY = originalDevKey;
  if (originalReplayOnly === undefined) {
    delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
  } else {
    process.env["VIBE_FIXTURE_REPLAY_ONLY"] = originalReplayOnly;
  }
  for (const cleanup of fixtureCleanups.splice(0).reverse()) {
    await cleanup();
  }
});

describe("uncensored.ai environment key isolation", () => {
  it("classifies development, test, preview, and localhost runtimes as local", () => {
    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.DEVELOPMENT,
        isPreviewMode: false,
        appUrl: "http://localhost:3000",
      }),
    ).toBe(true);

    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.TEST,
        isPreviewMode: false,
        appUrl: "https://unbottled.ai",
      }),
    ).toBe(true);

    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: true,
        appUrl: "https://unbottled.ai",
      }),
    ).toBe(true);

    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: false,
        appUrl: "http://localhost:3000",
      }),
    ).toBe(true);

    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: false,
        appUrl: "http://127.0.0.1:3001",
      }),
    ).toBe(true);

    expect(
      isLocalUncensoredAiEnvironment({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: false,
        appUrl: "https://unbottled.ai",
      }),
    ).toBe(false);
  });

  it("never falls back to the production key on local/dev runtimes", () => {
    expect(
      resolveUncensoredAiApiKey({
        nodeEnv: Environment.DEVELOPMENT,
        isPreviewMode: false,
        appUrl: "http://localhost:3000",
        prodKey: "prod-secret-fixture",
        devKey: undefined,
      }),
    ).toBeUndefined();

    expect(
      resolveUncensoredAiApiKey({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: true,
        appUrl: "http://localhost:3001",
        prodKey: "prod-secret-fixture",
        devKey: "   ",
      }),
    ).toBeUndefined();

    expect(
      resolveUncensoredAiApiKey({
        nodeEnv: Environment.DEVELOPMENT,
        isPreviewMode: false,
        appUrl: "http://localhost:3000",
        prodKey: "prod-secret-fixture",
        devKey: "dev-secret-fixture",
      }),
    ).toBe("dev-secret-fixture");
  });

  it("uses the production key only on non-preview non-localhost production", () => {
    expect(
      resolveUncensoredAiApiKey({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: false,
        appUrl: "https://unbottled.ai",
        prodKey: "prod-secret-fixture",
        devKey: "dev-secret-fixture",
      }),
    ).toBe("prod-secret-fixture");

    expect(
      getUncensoredAiApiKeyEnvName({
        nodeEnv: Environment.PRODUCTION,
        isPreviewMode: false,
        appUrl: "https://unbottled.ai",
      }),
    ).toBe("UNCENSORED_AI_API_KEY");

    expect(
      getUncensoredAiApiKeyEnvName({
        nodeEnv: Environment.DEVELOPMENT,
        isPreviewMode: false,
        appUrl: "http://localhost:3000",
      }),
    ).toBe("UNCENSORED_AI_DEV_API_KEY");
  });

  it("blocks local calls when only UNCENSORED_AI_API_KEY is set and never sends it", async () => {
    agentEnv.UNCENSORED_AI_API_KEY = "prod-secret-fixture";
    agentEnv.UNCENSORED_AI_DEV_API_KEY = undefined;

    const modelConfig = getChatModelById(ChatModelId.UNCENSORED_LM_V1_2);
    const missingMessage = getMissingProviderKeyMessage(modelConfig);
    expect(missingMessage).not.toBeNull();
    expect(missingMessage).toContain("UNCENSORED_AI_DEV_API_KEY");

    const seenAuthHeaders: Array<string | null> = [];
    const fakeFetch = mock(
      (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const headers = new Headers(init?.headers);
        seenAuthHeaders.push(headers.get("authorization"));
        return Promise.resolve(
          Response.json({
            id: "fixture",
            model: "uncensored-lm",
            choices: [
              {
                index: 0,
                message: { role: "assistant", content: "ok" },
                finish_reason: "stop",
              },
            ],
          }),
        );
      },
    );

    const provider = createUncensoredAI(
      createEndpointLogger(false, defaultLocale),
      Object.assign(fakeFetch, { preconnect: fetch.preconnect }),
    );
    await provider.chat("uncensored-lm").doGenerate({
      prompt: [{ role: "user", content: [{ type: "text", text: "hi" }] }],
    });

    expect(seenAuthHeaders).toEqual([null]);
  });

  it("uses UNCENSORED_AI_DEV_API_KEY locally when configured", async () => {
    agentEnv.UNCENSORED_AI_API_KEY = "prod-secret-fixture";
    agentEnv.UNCENSORED_AI_DEV_API_KEY = "dev-secret-fixture";

    const modelConfig = getChatModelById(ChatModelId.UNCENSORED_LM_V1_2);
    expect(getMissingProviderKeyMessage(modelConfig)).toBeNull();

    const seenAuthHeaders: Array<string | null> = [];
    const fakeFetch = mock(
      (_input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const headers = new Headers(init?.headers);
        seenAuthHeaders.push(headers.get("authorization"));
        return Promise.resolve(
          Response.json({
            id: "fixture",
            model: "uncensored-lm",
            choices: [
              {
                index: 0,
                message: { role: "assistant", content: "ok" },
                finish_reason: "stop",
              },
            ],
          }),
        );
      },
    );

    const provider = createUncensoredAI(
      createEndpointLogger(false, defaultLocale),
      Object.assign(fakeFetch, { preconnect: fetch.preconnect }),
    );
    await provider.chat("uncensored-lm").doGenerate({
      prompt: [{ role: "user", content: [{ type: "text", text: "hi" }] }],
    });

    expect(seenAuthHeaders).toEqual(["Bearer dev-secret-fixture"]);
  });

  it("allows fixture replay without any dev key only when VIBE_FIXTURE_REPLAY_ONLY and a fixtures row exist", async () => {
    const scopeId = crypto.randomUUID();
    fixtureCleanups.push(async () => {
      await db.delete(fixtures).where(eq(fixtures.threadId, scopeId));
    });
    await seedFixtureThread(scopeId, "flat-request-billing", false);

    // Without VIBE_FIXTURE_REPLAY_ONLY, fixture bypass stays off (no live leak).
    delete process.env["VIBE_FIXTURE_REPLAY_ONLY"];
    expect(await hasActiveFixtureReplay({ fixtureScopeId: scopeId })).toBe(
      false,
    );

    // With VIBE_FIXTURE_REPLAY_ONLY=1 and a seeded fixtures row, replay is allowed.
    process.env["VIBE_FIXTURE_REPLAY_ONLY"] = "1";
    expect(await hasActiveFixtureReplay({ fixtureScopeId: scopeId })).toBe(
      true,
    );

    // Unknown thread without a fixtures row is still rejected.
    expect(
      await hasActiveFixtureReplay({ fixtureScopeId: crypto.randomUUID() }),
    ).toBe(false);
  });
});
