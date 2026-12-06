import { describe, expect, test } from "bun:test";
import {
  ChatModelId,
  chatModelOptionsPool,
} from "next-vibe/agent/ai-stream/models";
import type { AgentEnvAvailability } from "next-vibe/agent/env-availability";
import { ImageGenModelId } from "next-vibe/agent/image-generation/models";
import {
  calculateCreditCost,
  CHAT_MESSAGE_PRICE_REFERENCE,
  estimateTurnCredits,
} from "next-vibe/agent/models/models";
import { ContentLevel } from "next-vibe/agent/skills/enum";

import { collectSitemapEntries } from "../../_root/sitemap.xml/build-sitemap";
import { listCatalogEntries } from "./model-catalog-entries";
import {
  buildComparePickers,
  buildPickerModels,
  canonicalComparisonPath,
  FEATURED_COMPARISON_PAIRS,
  findModelPageAlias,
  findPublicModelId,
  getModelFacts,
  isChatModelAvailable,
  isModelPageAlias,
  listModelFacts,
  orderPickerModels,
  OWN_WORLDVIEW_UNCENSORED_MODEL_ID,
  PUBLIC_CHAT_MODEL_IDS,
  suggestComparisons,
  toModelSlug,
  warmModelFacts,
} from "./model-facts";
import { findMediaFacts, listMediaFacts } from "./model-media-facts";
import { isMediaApiCallable } from "./model-page-loaders";

/** Every provider key configured: the registry-level public set. */
const ALL: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: true,
  voice: true,
  braveSearch: true,
  kagiSearch: true,
  mojeekSearch: true,
  yepSearch: true,
  anySearch: true,
  uncensoredAI: true,
  freedomGPT: true,
  gabAI: true,
  veniceAI: true,
  nanoGPT: true,
  scrappey: true,
  openAiImages: true,
  openAiStt: true,
  replicate: true,
  falAi: true,
  modelsLab: true,
  edenAiStt: true,
  deepgram: true,
  openAiTts: true,
  edenAiTts: true,
  elevenlabs: true,
  unbottledSystem: false,
  unbottledForce: false,
};

/** Prod's key set (2026-11-17): no OpenAI, Replicate, fal, Deepgram, ElevenLabs. */
const PROD_LIKE: AgentEnvAvailability = {
  ...ALL,
  claudeCode: false,
  openAiImages: false,
  openAiStt: false,
  openAiTts: false,
  replicate: false,
  falAi: false,
  deepgram: false,
  elevenlabs: false,
};

const CLAUDE_CODE_ALIASES: readonly (readonly [ChatModelId, ChatModelId])[] = [
  [ChatModelId.CLAUDE_CODE_HAIKU, ChatModelId.CLAUDE_HAIKU_5_5],
  [ChatModelId.CLAUDE_CODE_SONNET, ChatModelId.CLAUDE_SONNET_5_5],
  [ChatModelId.CLAUDE_CODE_OPUS, ChatModelId.CLAUDE_OPUS_5_5],
  [ChatModelId.CLAUDE_CODE_FABLE, ChatModelId.CLAUDE_FABLE_5_1],
];

describe("one public page per model", () => {
  test("warms a cold catalog across event loop turns", async () => {
    const availability = { ...ALL, kagiSearch: false };
    let yielded = false;
    setImmediate(() => {
      yielded = true;
    });
    await warmModelFacts(availability);
    expect(yielded).toBe(true);
    expect(listModelFacts(availability).length).toBeGreaterThan(0);
  });

  test("public model names are unique", () => {
    const names = listModelFacts(ALL).map((f) => f.name);
    expect(new Set(names).size).toBe(names.length);
  });

  test("Claude Code entries are aliases of the regular Claude models", () => {
    for (const [alias, canonical] of CLAUDE_CODE_ALIASES) {
      expect(isModelPageAlias(alias)).toBe(true);
      expect(PUBLIC_CHAT_MODEL_IDS).not.toContain(alias);
      expect(PUBLIC_CHAT_MODEL_IDS).toContain(canonical);
      // Old duplicate URL resolves to the canonical page (redirect target).
      expect(findModelPageAlias(toModelSlug(alias))).toBe(canonical);
      expect(findPublicModelId(toModelSlug(alias))).toBe(canonical);
      // The canonical slug is not an alias (no redirect loop).
      expect(findModelPageAlias(toModelSlug(canonical))).toBeNull();
    }
  });

  test("public catalog lists each model once", () => {
    const names = listCatalogEntries("text").map((e) => e.name);
    expect(new Set(names).size).toBe(names.length);
    const ids = listCatalogEntries("text").map((e) => e.modelId);
    for (const [alias] of CLAUDE_CODE_ALIASES) {
      expect(ids).not.toContain(alias);
    }
  });

  test("sitemap has no duplicate model pages", () => {
    const paths = collectSitemapEntries(ALL).map((e) => e.path);
    for (const [alias, canonical] of CLAUDE_CODE_ALIASES) {
      expect(paths).not.toContain(`/models/${toModelSlug(alias)}`);
      expect(paths).toContain(`/models/${toModelSlug(canonical)}`);
      expect(paths.some((p) => p.includes(`/${toModelSlug(alias)}`))).toBe(
        false,
      );
    }
  });
});

describe("compare picker payload", () => {
  test("shares candidates while preserving the suggestions for each side", () => {
    const left = getModelFacts(ChatModelId.CLAUDE_OPUS_5_5, PROD_LIKE);
    const right = getModelFacts(ChatModelId.CLAUDE_SONNET_5_5, PROD_LIKE);
    if (left === null || right === null) {
      return expect.unreachable("expected two available models");
    }
    const { models, suggestedLeft, suggestedRight } = buildComparePickers(
      left,
      right,
      PROD_LIKE,
    );

    expect(models).toHaveLength(listModelFacts(PROD_LIKE).length - 2);
    expect(orderPickerModels(models, suggestedLeft)).toEqual(
      buildPickerModels(right, PROD_LIKE, [left.id]),
    );
    expect(orderPickerModels(models, suggestedRight)).toEqual(
      buildPickerModels(left, PROD_LIKE, [right.id]),
    );
  });
});

describe("own-worldview uncensored model comparisons", () => {
  test("the own-worldview uncensored model has a public page", () => {
    expect(PUBLIC_CHAT_MODEL_IDS).toContain(OWN_WORLDVIEW_UNCENSORED_MODEL_ID);
  });

  test("every uncensored-tier text model links to it first", () => {
    for (const facts of listModelFacts(ALL)) {
      if (
        facts.isLegacy ||
        facts.id === OWN_WORLDVIEW_UNCENSORED_MODEL_ID ||
        facts.content !== ContentLevel.UNCENSORED ||
        facts.outputs.join() !== "text"
      ) {
        continue;
      }
      expect(suggestComparisons(facts, ALL)[0]?.id).toBe(
        OWN_WORLDVIEW_UNCENSORED_MODEL_ID,
      );
    }
  });

  test("its page links every featured pair, and the sitemap lists them", () => {
    const facts = getModelFacts(OWN_WORLDVIEW_UNCENSORED_MODEL_ID, ALL);
    expect(facts).not.toBeNull();
    if (facts === null) {
      return;
    }
    const linked = suggestComparisons(facts, ALL).map((pick) => pick.id);
    const paths = new Set(
      collectSitemapEntries(ALL).map((entry) => entry.path),
    );
    for (const [a, b] of FEATURED_COMPARISON_PAIRS) {
      expect(linked).toContain(a === facts.id ? b : a);
      expect(paths.has(canonicalComparisonPath(a, b))).toBe(true);
    }
  });
});

describe("model page price per message", () => {
  test("image-output models include one image at the image token rate", () => {
    const imageModelIds = new Set(
      chatModelOptionsPool
        .filter(
          (o) =>
            "imageOutputTokenCost" in o &&
            o.imageOutputTokenCost !== undefined &&
            PUBLIC_CHAT_MODEL_IDS.includes(o.id),
        )
        .map((o) => o.id),
    );
    expect(imageModelIds.size).toBeGreaterThan(0);
    for (const id of imageModelIds) {
      const options = chatModelOptionsPool.filter(
        (o) => o.id === id && !o.adminOnly,
      );
      const cheapestText = Math.min(
        ...options.map((o) =>
          calculateCreditCost(
            o,
            CHAT_MESSAGE_PRICE_REFERENCE.inputTokens,
            CHAT_MESSAGE_PRICE_REFERENCE.outputTokens,
          ),
        ),
      );
      const cheapestEstimate = Math.min(
        ...options.map((o) =>
          estimateTurnCredits(
            o,
            CHAT_MESSAGE_PRICE_REFERENCE.inputTokens,
            CHAT_MESSAGE_PRICE_REFERENCE.outputTokens,
          ),
        ),
      );
      const shown = getModelFacts(id, ALL)?.creditsPerMessage ?? 0;
      expect({ id, shown }).toEqual({
        id,
        shown: Math.round(cheapestEstimate * 100) / 100,
      });
      expect(shown).toBeGreaterThan(cheapestText);
    }
  });
});

describe("models without a configured provider key are hidden", () => {
  test("media API access requires the exact model and its provider route", () => {
    const current = {
      type: "image",
      modelId: ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
    } satisfies Parameters<typeof isMediaApiCallable>[0];
    expect(isMediaApiCallable(current, ALL)).toBe(true);
    expect(
      isMediaApiCallable(
        { type: "image", modelId: ImageGenModelId.IMAGEN_4_ULTRA },
        ALL,
      ),
    ).toBe(false);
    expect(
      isMediaApiCallable(current, {
        ...ALL,
        unbottledForce: true,
        unbottledSystem: false,
      }),
    ).toBe(false);
  });

  test("a voice only the direct ElevenLabs key serves stays off the catalog, sitemap and media facts", () => {
    const tts = listCatalogEntries("tts", { availability: PROD_LIKE });
    expect(tts.length).toBeGreaterThan(0);
    expect(tts.some((entry) => entry.modelId === "elevenlabs-rachel")).toBe(
      false,
    );
    expect(
      listMediaFacts(PROD_LIKE).some(
        (facts) => facts.type === "tts" && facts.modelId === "elevenlabs-rachel",
      ),
    ).toBe(false);
    expect(findMediaFacts("elevenlabs-rachel", PROD_LIKE)).toBeNull();
    const paths = collectSitemapEntries(PROD_LIKE).map((e) => e.path);
    expect(paths.some((p) => p.includes("elevenlabs-rachel"))).toBe(false);
  });

  test("ElevenLabs voices reach prod through OpenRouter", () => {
    const tts = listCatalogEntries("tts", { availability: PROD_LIKE });
    expect(tts.some((entry) => entry.labId === "elevenlabs")).toBe(true);
    expect(findMediaFacts("elevenlabs-george-v3", PROD_LIKE)).not.toBeNull();
  });

  test("the voices exist when the key is configured", () => {
    expect(findMediaFacts("elevenlabs-rachel", ALL)).not.toBeNull();
    expect(
      listCatalogEntries("tts", { availability: ALL }).some(
        (entry) => entry.labId === "elevenlabs",
      ),
    ).toBe(true);
  });

  test("a chat model with no configured provider has no facts", () => {
    const none: AgentEnvAvailability = {
      openRouter: false,
      claudeCode: false,
      voice: false,
      braveSearch: false,
      kagiSearch: false,
      mojeekSearch: false,
      yepSearch: false,
      anySearch: false,
      uncensoredAI: false,
      freedomGPT: false,
      gabAI: false,
      veniceAI: false,
      nanoGPT: false,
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
    const available = getModelFacts(
      OWN_WORLDVIEW_UNCENSORED_MODEL_ID,
      PROD_LIKE,
    );
    expect(available).not.toBeNull();
    expect(listModelFacts(none)).toEqual([]);
    expect(getModelFacts(OWN_WORLDVIEW_UNCENSORED_MODEL_ID, none)).toBeNull();
    expect(getModelFacts(OWN_WORLDVIEW_UNCENSORED_MODEL_ID, PROD_LIKE)).toEqual(
      available,
    );
    expect(
      isChatModelAvailable(OWN_WORLDVIEW_UNCENSORED_MODEL_ID, PROD_LIKE),
    ).toBe(true);
  });
});
