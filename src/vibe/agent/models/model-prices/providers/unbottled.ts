/**
 * Unbottled AI price fetcher
 *
 * For each model, reads the static primary provider entry (cheapest public
 * non-UNBOTTLED route, see compareStaticPrimaryRoutes),
 * applies provider fees and the standard markup to all cost fields, and emits a typed ProviderEntryOperation.
 * All non-cost fields (supportedResolutions, minDurationSeconds, etc.) are copied verbatim.
 *
 * "add"    → model has no UNBOTTLED entry yet, insert a new entry
 * "update" → model already has an UNBOTTLED entry; the repository patches only
 *            its price fields in place (capabilities of the relay row are kept)
 *
 * Prices are derived from THIS run's fresh primary prices (the results of the
 * other fetchers), not from the definitions as loaded, so a relay row never
 * lags one refresh behind its primary.
 *
 * NOTE: When unbottled.ai cloud is deployed, fetch live prices from:
 * GET /api/<locale>/agent/ai-stream/ws-provider/models on the cloud instance
 * (resolve the instance via the system inference-provider connection, falling
 * back to local). Use the returned creditCost values instead of computed markup.
 */

import "server-only";

import type { EndpointLogger } from "next-vibe/logger/types";

import { STANDARD_MARKUP_PERCENTAGE } from "@/products/constants";

import {
  chatModelDefinitions,
  ChatModelId,
  compareStaticPrimaryRoutes,
} from "../../../ai-stream/models";
import {
  imageGenModelDefinitions,
  ImageGenModelId,
} from "../../../image-generation/models";
import {
  musicGenModelDefinitions,
  MusicGenModelId,
} from "../../../music-generation/models";
import {
  sttModelDefinitions,
  SttModelId,
} from "../../../speech-to-text/models";
import {
  ttsModelDefinitions,
  TtsModelId,
} from "../../../text-to-speech/models";
import {
  videoGenModelDefinitions,
  VideoGenModelId,
} from "../../../video-generation/models";
import type { ModelDefinition, ModelProviderConfig } from "../../models";
import {
  ApiProvider,
  getProviderFundingFactor,
  getProviderSettlementFactor,
} from "../../models";
import { tokenTariffs } from "../../token-tariffs";
import { parseNumberMap } from "../source-patch";
import type {
  PriceUpdate,
  ProviderEntryOperation,
  ProviderPriceResult,
} from "./base";
import { PriceFetcher, roundUpPrice } from "./base";

const MODEL_ID_ENUMS: Record<string, Record<string, string>> = {
  chat: ChatModelId,
  "image-gen": ImageGenModelId,
  "music-gen": MusicGenModelId,
  "video-gen": VideoGenModelId,
  tts: TtsModelId,
  stt: SttModelId,
};

function getAllDefsByRole(): Record<string, Record<string, ModelDefinition>> {
  return {
    chat: { ...chatModelDefinitions },
    "image-gen": { ...imageGenModelDefinitions },
    "music-gen": { ...musicGenModelDefinitions },
    "video-gen": { ...videoGenModelDefinitions },
    tts: { ...ttsModelDefinitions },
    stt: { ...sttModelDefinitions },
  };
}

function findEnumKey(
  modelIdValue: string,
  enumObj: Record<string, string>,
): string | null {
  for (const [key, value] of Object.entries(enumObj)) {
    if (value === modelIdValue) {
      return key;
    }
  }
  return null;
}

function markup(value: number, apiProvider: ApiProvider): number {
  const raw =
    value *
    getProviderSettlementFactor(apiProvider) *
    getProviderFundingFactor(apiProvider) *
    (1 + STANDARD_MARKUP_PERCENTAGE);
  return roundUpPrice(raw, 4);
}

function markupRecord(
  record: Partial<Record<string, number>>,
  apiProvider: ApiProvider,
): Partial<Record<string, number>> {
  const result: Partial<Record<string, number>> = {};
  for (const [key, val] of Object.entries(record)) {
    result[key] = val !== undefined ? markup(val, apiProvider) : undefined;
  }
  return result;
}

function buildOp(
  action: "add" | "update",
  role: string,
  enumKey: string,
  modelId: string,
  providerModel: string,
  primary: ModelProviderConfig,
): ProviderEntryOperation {
  const op: ProviderEntryOperation = {
    action,
    role,
    enumKey,
    modelId,
    provider: ApiProvider.UNBOTTLED,
    providerModel,
    source: "unbottled.ai",
  };

  // Cost fields - apply funding, settlement and markup
  if ("inputTokenCost" in primary && primary.inputTokenCost !== undefined) {
    op.inputTokenCost = markup(primary.inputTokenCost, primary.apiProvider);
  }
  if ("outputTokenCost" in primary && primary.outputTokenCost !== undefined) {
    op.outputTokenCost = markup(primary.outputTokenCost, primary.apiProvider);
  }
  if (
    "cacheReadTokenCost" in primary &&
    primary.cacheReadTokenCost !== undefined
  ) {
    op.cacheReadTokenCost = markup(
      primary.cacheReadTokenCost,
      primary.apiProvider,
    );
  }
  if (
    "cacheWriteTokenCost" in primary &&
    primary.cacheWriteTokenCost !== undefined
  ) {
    op.cacheWriteTokenCost = markup(
      primary.cacheWriteTokenCost,
      primary.apiProvider,
    );
  }
  if (
    "cacheWrite1hTokenCost" in primary &&
    primary.cacheWrite1hTokenCost !== undefined
  ) {
    op.cacheWrite1hTokenCost = markup(
      primary.cacheWrite1hTokenCost,
      primary.apiProvider,
    );
  }
  if (typeof primary.inputTokenCost === "number") {
    op.pricingTiers = tokenTariffs(primary).map((tier) => ({
      ...tier,
      inputTokenCost:
        tier.inputTokenCost === undefined
          ? undefined
          : markup(tier.inputTokenCost, primary.apiProvider),
      outputTokenCost:
        tier.outputTokenCost === undefined
          ? undefined
          : markup(tier.outputTokenCost, primary.apiProvider),
      cacheReadTokenCost:
        tier.cacheReadTokenCost === undefined
          ? undefined
          : markup(tier.cacheReadTokenCost, primary.apiProvider),
      cacheWriteTokenCost:
        tier.cacheWriteTokenCost === undefined
          ? undefined
          : markup(tier.cacheWriteTokenCost, primary.apiProvider),
      cacheWrite1hTokenCost:
        tier.cacheWrite1hTokenCost === undefined
          ? undefined
          : markup(tier.cacheWrite1hTokenCost, primary.apiProvider),
    }));
  }
  if (
    "imageOutputTokenCost" in primary &&
    primary.imageOutputTokenCost !== undefined
  ) {
    op.imageOutputTokenCost = markup(
      primary.imageOutputTokenCost,
      primary.apiProvider,
    );
  }
  if (typeof primary.creditCost === "number") {
    op.creditCost = markup(primary.creditCost, primary.apiProvider);
  }
  if (
    "creditCostPerImage" in primary &&
    primary.creditCostPerImage !== undefined
  ) {
    op.creditCostPerImage = markup(
      primary.creditCostPerImage,
      primary.apiProvider,
    );
  }
  if (
    "creditCostPerSecond" in primary &&
    primary.creditCostPerSecond !== undefined
  ) {
    op.creditCostPerSecond = markup(
      primary.creditCostPerSecond,
      primary.apiProvider,
    );
  }
  if (
    "creditCostPerClip" in primary &&
    primary.creditCostPerClip !== undefined
  ) {
    op.creditCostPerClip = markup(
      primary.creditCostPerClip,
      primary.apiProvider,
    );
  }
  if (
    "creditCostPerCharacter" in primary &&
    primary.creditCostPerCharacter !== undefined
  ) {
    op.creditCostPerCharacter = markup(
      primary.creditCostPerCharacter,
      primary.apiProvider,
    );
  }

  // Non-cost fields - copied verbatim
  if (
    "defaultDurationSeconds" in primary &&
    primary.defaultDurationSeconds !== undefined
  ) {
    op.defaultDurationSeconds = primary.defaultDurationSeconds;
  }
  if (
    "minDurationSeconds" in primary &&
    primary.minDurationSeconds !== undefined
  ) {
    op.minDurationSeconds = primary.minDurationSeconds;
  }
  if (
    "maxDurationSeconds" in primary &&
    primary.maxDurationSeconds !== undefined
  ) {
    op.maxDurationSeconds = primary.maxDurationSeconds;
  }
  if (
    "supportedDurations" in primary &&
    primary.supportedDurations !== undefined
  ) {
    op.supportedDurations = primary.supportedDurations;
  }
  if (
    "supportedResolutions" in primary &&
    primary.supportedResolutions !== undefined
  ) {
    op.supportedResolutions = primary.supportedResolutions;
  }
  if (
    "supportedAspectRatios" in primary &&
    primary.supportedAspectRatios !== undefined
  ) {
    op.supportedAspectRatios = primary.supportedAspectRatios;
  }
  if ("supportedSizes" in primary && primary.supportedSizes !== undefined) {
    op.supportedSizes = primary.supportedSizes;
  }
  if (
    "supportedQualities" in primary &&
    primary.supportedQualities !== undefined
  ) {
    op.supportedQualities = primary.supportedQualities;
  }

  // Pricing maps - apply markup to all values
  if (
    "pricingByResolution" in primary &&
    primary.pricingByResolution !== undefined
  ) {
    op.pricingByResolution = markupRecord(
      primary.pricingByResolution,
      primary.apiProvider,
    );
  }
  if ("pricingBySize" in primary && primary.pricingBySize !== undefined) {
    op.pricingBySize = markupRecord(primary.pricingBySize, primary.apiProvider);
  }
  if ("pricingByQuality" in primary && primary.pricingByQuality !== undefined) {
    op.pricingByQuality = markupRecord(
      primary.pricingByQuality,
      primary.apiProvider,
    );
  }

  return op;
}

/** Price fields a fresh primary PriceUpdate can carry over to the relay op. */
const OVERLAY_FIELDS = [
  "creditCost",
  "creditCostPerImage",
  "creditCostPerClip",
  "creditCostPerSecond",
  "creditCostPerCharacter",
  "inputTokenCost",
  "outputTokenCost",
  "cacheReadTokenCost",
  "cacheWriteTokenCost",
  "cacheWrite1hTokenCost",
  "imageOutputTokenCost",
] as const satisfies readonly PriceUpdate["field"][];

type OverlayField = (typeof OVERLAY_FIELDS)[number];

function isOverlayField(field: PriceUpdate["field"]): field is OverlayField {
  return OVERLAY_FIELDS.some((candidate) => candidate === field);
}

const PRICING_MAP_FIELDS = [
  "pricingByResolution",
  "pricingBySize",
  "pricingByQuality",
] as const;

type PricingMapField = (typeof PRICING_MAP_FIELDS)[number];

function isPricingMapField(field: string): field is PricingMapField {
  return PRICING_MAP_FIELDS.some((candidate) => candidate === field);
}

/**
 * Apply this run's fresh primary prices to a relay op built from the loaded
 * definition. Only updates for the same model, provider and providerModel as
 * the primary route count.
 */
export function overlayFreshPrimaryPrices(
  op: ProviderEntryOperation,
  primary: ModelProviderConfig,
  fresh: readonly ProviderPriceResult[],
): ProviderEntryOperation {
  const next: ProviderEntryOperation = { ...op };
  for (const result of fresh) {
    for (const update of result.updates) {
      if (
        update.modelId !== op.modelId ||
        update.provider !== primary.apiProvider ||
        update.providerModel !== primary.providerModel ||
        !isOverlayField(update.field)
      ) {
        continue;
      }
      if (update.field === "creditCost" && next.creditCost === undefined) {
        continue;
      }
      next[update.field] = markup(update.value, primary.apiProvider);
    }
    for (const update of result.settingsUpdates ?? []) {
      if (
        update.providerModel !== primary.providerModel ||
        (update.apiProvider !== undefined &&
          update.apiProvider !== primary.apiProvider) ||
        !isPricingMapField(update.field)
      ) {
        continue;
      }
      const map = parseNumberMap(update.tsLiteral);
      if (map) {
        next[update.field] = markupRecord(map, primary.apiProvider);
      }
    }
  }
  return next;
}

export class UnbottledPriceFetcher extends PriceFetcher {
  // eslint-disable-next-line i18next/no-literal-string
  readonly providerName = "unbottled";

  async fetch(
    logger: EndpointLogger,
    fresh: readonly ProviderPriceResult[] = [],
  ): Promise<ProviderPriceResult> {
    const providerEntryOps: ProviderEntryOperation[] = [];

    const allDefsByRole = getAllDefsByRole();
    let totalModels = 0;

    for (const [role, defs] of Object.entries(allDefsByRole)) {
      for (const [modelId, def] of Object.entries(defs)) {
        totalModels++;

        // The relay resells the route the cloud bills by default: the
        // static primary (public before route-only/admin-only, cheapest
        // first), never just the first row in definition order.
        const primaryProvider = def.providers
          .filter((p) => p.apiProvider !== ApiProvider.UNBOTTLED)
          .toSorted(compareStaticPrimaryRoutes)[0];
        if (!primaryProvider) {
          continue;
        }

        const enumObj = MODEL_ID_ENUMS[role];
        const enumKey = enumObj ? findEnumKey(modelId, enumObj) : null;
        if (!enumKey) {
          continue;
        }

        const unbottledProvider = def.providers.find(
          (p) => p.apiProvider === ApiProvider.UNBOTTLED,
        );

        const providerModel = unbottledProvider?.providerModel ?? modelId;
        const action = unbottledProvider ? "update" : "add";

        providerEntryOps.push(
          overlayFreshPrimaryPrices(
            buildOp(
              action,
              role,
              enumKey,
              modelId,
              providerModel,
              primaryProvider,
            ),
            primaryProvider,
            fresh,
          ),
        );
      }
    }

    logger.info(`[Unbottled] Computed ops from primary providers`, {
      adds: providerEntryOps.filter((op) => op.action === "add").length,
      updates: providerEntryOps.filter((op) => op.action === "update").length,
    });

    return {
      provider: this.providerName,
      modelsFound: totalModels,
      modelsUpdated: providerEntryOps.length,
      updates: [],
      providerEntryOps,
      failures: [],
    };
  }
}
