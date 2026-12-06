/**
 * Model facts for the public /models pages (index, per-model, compare).
 *
 * Pure + static: everything derives from chatModelDefinitions and the chat
 * option pool, so the pages stay in sync with the registry without any DB or
 * hand-maintained copy. Only models a public visitor can actually use are
 * listed (at least one non-admin provider, not auto-disabled). Legacy models
 * keep their page - old names still get searched - and point at their
 * successor.
 */

import {
  chatModelDefinitions,
  ChatModelId,
  type ChatModelOption,
  chatModelOptionsPool,
  chatModelSuccessors,
} from "next-vibe/agent/ai-stream/models";
import type { AgentEnvAvailability } from "next-vibe/agent/env-availability";
import type { AgentTranslationKey } from "next-vibe/agent/i18n";
import {
  CHAT_MODEL_PAGE_ALIASES,
  isPublicChatDefinition,
} from "next-vibe/agent/models/all-models";
import {
  type Modality,
  ModelUtility,
  type ModelUtilityValue,
} from "next-vibe/agent/models/enum";
import {
  ApiProvider,
  apiProviderDisplayNames,
  estimateReferenceChatTurnCredits,
  isApiProviderAvailable,
  listedTokenRateToCredits,
  modelProviders,
  type UncensoredModelMethod,
} from "next-vibe/agent/models/models";
import {
  type TokenTariff,
  tokenTariffs,
} from "next-vibe/agent/models/token-tariffs";
import {
  ContentLevel,
  type ContentLevelValue,
  type IntelligenceLevelValue,
} from "next-vibe/agent/skills/enum";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";

import { canonicalComparisonPathForSlugs } from "./compare-canonical";
import { EDITORIAL_LEGACY_COMPARISON_PAIRS } from "./editorial-comparison-pairs";

/** Rough tokens per printed page of prose (~500 words). */
const TOKENS_PER_PAGE = 650;

/** Display order of the tiers on the index page: least filtered first. */
export const CONTENT_TIER_ORDER: readonly (typeof ContentLevelValue)[] = [
  ContentLevel.UNCENSORED,
  ContentLevel.OPEN,
  ContentLevel.MAINSTREAM,
];

export interface ModelRef {
  id: ChatModelId;
  slug: string;
  name: string;
}

export interface ModelFacts extends ModelRef {
  icon: IconKey;
  labName: string;
  description: AgentTranslationKey;
  content: typeof ContentLevelValue;
  uncensoredMethod: UncensoredModelMethod | null;
  intelligence: typeof IntelligenceLevelValue;
  contextWindow: number;
  /** Context window expressed as printed pages of prose. */
  contextPages: number;
  inputs: Modality[];
  outputs: Modality[];
  /** Public API providers serving this model, ordered by reference turn price. */
  providers: string[];
  /** Provider behind the displayed reference price and token rates. */
  priceProvider: string;
  priceApiProvider: ApiProvider;
  supportsTools: boolean;
  /** Credits for one reference message on the cheapest public provider. */
  creditsPerMessage: number;
  /**
   * Credits per 1M tokens on the provider behind creditsPerMessage, markup
   * included. Null for fixed-price routes (no per-token price exists).
   */
  pricingTiers: readonly TokenTariff[];
  tokenPrice: {
    inputCredits: number;
    outputCredits: number;
    cacheReadCredits: number | null;
    cacheWriteCredits: number | null;
    cacheWrite1hCredits: number | null;
    imageOutputCredits: number | null;
  } | null;
  /** Parameter count in billions, when the registry knows it. */
  parameterCount: number | null;
  /** Registry strengths (ModelUtility values), registry order, meta tags dropped. */
  strengths: (typeof ModelUtilityValue)[];
  weaknesses: (typeof ModelUtilityValue)[];
  isLegacy: boolean;
  successor: ModelRef | null;
}

/** Utilities that describe what a model is good at (not tier/meta tags). */
const STRENGTH_UTILITIES: ReadonlySet<string> = new Set<string>([
  ModelUtility.CODING,
  ModelUtility.REASONING,
  ModelUtility.ANALYSIS,
  ModelUtility.CREATIVE,
  ModelUtility.ROLEPLAY,
  ModelUtility.ROLEPLAY_DARK,
  ModelUtility.FAST,
  ModelUtility.VISION,
  ModelUtility.IMAGE_GEN,
]);

/** URL slug: dots and underscores break dev-server routing and read badly. */
export function toModelSlug(id: string): string {
  return id.toLowerCase().replaceAll(/[._]+/g, "-");
}

const publicOptionsById = new Map<ChatModelId, ChatModelOption[]>();
for (const option of chatModelOptionsPool) {
  if (option.adminOnly !== true) {
    const options = publicOptionsById.get(option.id);
    if (options === undefined) {
      publicOptionsById.set(option.id, [option]);
    } else {
      options.push(option);
    }
  }
}

/** Configured public routes allowed by this instance's relay policy. */
function availableOptionsFor(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): ChatModelOption[] {
  return (publicOptionsById.get(id) ?? []).filter(
    (option) =>
      (!availability.unbottledForce ||
        option.apiProvider === ApiProvider.UNBOTTLED) &&
      isApiProviderAvailable(option.apiProvider, availability),
  );
}

const aliasIds: ReadonlySet<string> = new Set<string>(
  CHAT_MODEL_PAGE_ALIASES.keys(),
);

/** True when this chat model id is a duplicate route of another model's page. */
export function isModelPageAlias(id: string): boolean {
  return aliasIds.has(id);
}

/** Every chat model a public visitor can use, in registry order. */
export const PUBLIC_CHAT_MODEL_IDS: readonly ChatModelId[] = Object.values(
  ChatModelId,
).filter(
  (id) =>
    !CHAT_MODEL_PAGE_ALIASES.has(id) &&
    isPublicChatDefinition(chatModelDefinitions[id]) &&
    publicOptionsById.has(id),
);

const publicChatModelIds = new Set(PUBLIC_CHAT_MODEL_IDS);

const idBySlug = new Map<string, ChatModelId>(
  PUBLIC_CHAT_MODEL_IDS.map((id) => [toModelSlug(id), id]),
);

const aliasBySlug = new Map<string, string>(
  [...CHAT_MODEL_PAGE_ALIASES].map(([alias, canonical]) => [
    toModelSlug(alias),
    canonical,
  ]),
);

function normalizeSegment(segment: string): string | null {
  try {
    return toModelSlug(decodeURIComponent(segment));
  } catch {
    return null;
  }
}

function findAliasBySlug(slug: string): ChatModelId | null {
  const canonical = aliasBySlug.get(slug);
  return canonical === undefined
    ? null
    : (idBySlug.get(toModelSlug(canonical)) ?? null);
}

/**
 * The canonical model for a URL segment that names a duplicate (alias) entry,
 * e.g. "claude-code-haiku" → claude-haiku-5.5. Null for any other segment.
 * Pages use it to redirect old duplicate URLs to the one canonical page.
 */
export function findModelPageAlias(segment: string): ChatModelId | null {
  const normalized = normalizeSegment(segment);
  return normalized === null ? null : findAliasBySlug(normalized);
}

/**
 * Delisted (enabled: false) chat models that have a successor, by slug. They
 * get no page of their own; their old URLs 308 to the successor's page.
 */
const retiredIdBySlug = new Map<string, ChatModelId>(
  Object.values(ChatModelId)
    .filter(
      (id) =>
        !isPublicChatDefinition(chatModelDefinitions[id]) &&
        chatModelSuccessors[id] !== undefined,
    )
    .map((id) => [toModelSlug(id), id]),
);

/** The delisted model a URL segment names, or null. */
export function findRetiredModelId(segment: string): ChatModelId | null {
  const normalized = normalizeSegment(segment);
  return normalized === null ? null : (retiredIdBySlug.get(normalized) ?? null);
}

/** Resolve a URL segment (slug, or the raw model id) to a public model. */
export function findPublicModelId(segment: string): ChatModelId | null {
  const normalized = normalizeSegment(segment);
  return normalized === null
    ? null
    : (idBySlug.get(normalized) ?? findAliasBySlug(normalized));
}

/**
 * True when a public visitor can use this model on this instance: a public
 * model (registry) with at least one route whose provider key is configured.
 * A model whose only providers lack a key gets no page, catalog row, sitemap
 * entry or llms.txt line.
 */
export function isChatModelAvailable(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): boolean {
  return (
    publicChatModelIds.has(id) &&
    availableOptionsFor(id, availability).length > 0
  );
}

function toRef(id: ChatModelId): ModelRef {
  return { id, slug: toModelSlug(id), name: chatModelDefinitions[id].name };
}

/**
 * The first current (non-legacy) successor of a model that is available here.
 * Also where an unavailable model's page redirects to.
 */
export function resolveSuccessor(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): ModelRef | null {
  const seen = new Set<ChatModelId>([id]);
  let next = chatModelSuccessors[id];
  while (next !== undefined && !seen.has(next)) {
    if (isChatModelAvailable(next, availability)) {
      const nextDef = chatModelDefinitions[next];
      if (!nextDef.utilities.includes(ModelUtility.LEGACY)) {
        return toRef(next);
      }
    }
    seen.add(next);
    next = chatModelSuccessors[next];
  }
  return null;
}

function roundCredits(value: number): number {
  return Math.round(value * 100) / 100;
}

/** USD per 1M tokens (provider list price) → credits per 1M, markup included. */
function perMillionCredits(
  usdPerMillion: number,
  apiProvider: ApiProvider,
): number;
function perMillionCredits(
  usdPerMillion: number | undefined,
  apiProvider: ApiProvider,
): number | null;
function perMillionCredits(
  usdPerMillion: number | undefined,
  apiProvider: ApiProvider,
): number | null {
  return usdPerMillion === undefined
    ? null
    : listedTokenRateToCredits(usdPerMillion, apiProvider);
}

function buildModelFacts(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): ModelFacts | null {
  const def = chatModelDefinitions[id];
  const options = availableOptionsFor(id, availability)
    .map((option) => ({
      option,
      cost: estimateReferenceChatTurnCredits(option),
    }))
    .toSorted((a, b) => a.cost - b.cost);
  const first = options[0];
  if (first === undefined) {
    return null;
  }

  const { option: cheapest, cost } = first;
  const creditsPerMessage = roundCredits(cost);
  const tokenPrice =
    "inputTokenCost" in cheapest &&
    typeof cheapest.inputTokenCost === "number" &&
    typeof cheapest.outputTokenCost === "number"
      ? {
          inputCredits: perMillionCredits(
            cheapest.inputTokenCost,
            cheapest.apiProvider,
          ),
          outputCredits: perMillionCredits(
            cheapest.outputTokenCost,
            cheapest.apiProvider,
          ),
          cacheReadCredits: perMillionCredits(
            cheapest.cacheReadTokenCost,
            cheapest.apiProvider,
          ),
          cacheWriteCredits: perMillionCredits(
            cheapest.cacheWriteTokenCost,
            cheapest.apiProvider,
          ),
          cacheWrite1hCredits: perMillionCredits(
            cheapest.cacheWrite1hTokenCost,
            cheapest.apiProvider,
          ),
          imageOutputCredits: perMillionCredits(
            cheapest.imageOutputTokenCost,
            cheapest.apiProvider,
          ),
        }
      : null;

  const providers: string[] = [];
  for (const { option } of options) {
    const label = apiProviderDisplayNames[option.apiProvider];
    if (!providers.includes(label)) {
      providers.push(label);
    }
  }

  const isLegacy = def.utilities.includes(ModelUtility.LEGACY);

  return {
    ...toRef(id),
    icon: def.icon,
    labName: modelProviders[def.by]?.name ?? def.by,
    description: def.description,
    content: def.content,
    uncensoredMethod: def.uncensoredMethod ?? null,
    intelligence: def.intelligence,
    contextWindow: def.contextWindow,
    contextPages: Math.max(1, Math.round(def.contextWindow / TOKENS_PER_PAGE)),
    inputs: def.inputs,
    outputs: def.outputs,
    providers,
    priceProvider: apiProviderDisplayNames[cheapest.apiProvider],
    supportsTools: def.supportsTools,
    creditsPerMessage,
    tokenPrice,
    priceApiProvider: cheapest.apiProvider,
    pricingTiers: tokenTariffs(cheapest),
    parameterCount: def.parameterCount ?? null,
    strengths: def.utilities.filter((utility) =>
      STRENGTH_UTILITIES.has(utility),
    ),
    weaknesses: def.weaknesses ?? [],
    isLegacy,
    successor: isLegacy ? resolveSuccessor(id, availability) : null,
  };
}

// Keep one bounded snapshot of public facts. The live availability flags
// select the snapshot, so connection changes take effect on the next lookup.
let modelFactsSnapshot:
  | { key: string; facts: Map<ChatModelId, ModelFacts | null> }
  | undefined;

function factsForFlags(
  availability: AgentEnvAvailability,
): Map<ChatModelId, ModelFacts | null> {
  const key = JSON.stringify(availability);
  if (modelFactsSnapshot?.key !== key) {
    modelFactsSnapshot = { key, facts: new Map() };
  }
  return modelFactsSnapshot.facts;
}

function getCachedModelFacts(
  id: ChatModelId,
  availability: AgentEnvAvailability,
  cached: Map<ChatModelId, ModelFacts | null>,
): ModelFacts | null {
  const existing = cached.get(id);
  if (existing !== undefined) {
    return existing;
  }
  const facts = buildModelFacts(id, availability);
  cached.set(id, facts);
  return facts;
}

export function getModelFacts(
  id: ChatModelId,
  availability: AgentEnvAvailability,
): ModelFacts | null {
  return publicChatModelIds.has(id)
    ? getCachedModelFacts(id, availability, factsForFlags(availability))
    : null;
}

/** Facts for every public model available on this instance, registry order. */
export function listModelFacts(
  availability: AgentEnvAvailability,
): ModelFacts[] {
  const result: ModelFacts[] = [];
  const cached = factsForFlags(availability);
  for (const id of PUBLIC_CHAT_MODEL_IDS) {
    const facts = getCachedModelFacts(id, availability, cached);
    if (facts !== null) {
      result.push(facts);
    }
  }
  return result;
}

/** Populate a cold catalog without holding the task runner for the full scan. */
export async function warmModelFacts(
  availability: AgentEnvAvailability,
): Promise<void> {
  const cached = factsForFlags(availability);
  if (cached.size === PUBLIC_CHAT_MODEL_IDS.length) {
    return;
  }
  const sliceSize = 12;
  for (const [index, id] of PUBLIC_CHAT_MODEL_IDS.entries()) {
    getCachedModelFacts(id, availability, cached);
    if ((index + 1) % sliceSize === 0) {
      await new Promise<void>((resolve) => {
        setImmediate(resolve);
      });
    }
  }
}

/**
 * The uncensored model with its own worldview (UncensoredLM: trained on books and
 * documents banned from the mainstream internet, contrary political takes), as opposed to the refusal-stripped
 * (abliterated) variants of mainstream/open models in the same tier, which
 * keep their base model's training and worldview.
 * Every other uncensored-tier text model links to it first.
 */
export const OWN_WORLDVIEW_UNCENSORED_MODEL_ID: ChatModelId =
  ChatModelId.UNCENSORED_LM_V1_2;

/**
 * Hand-picked comparison pairs, linked from both model pages ahead of the
 * price-based suggestions (and therefore sitemapped).
 */
export const FEATURED_COMPARISON_PAIRS: readonly (readonly [
  ChatModelId,
  ChatModelId,
])[] = [
  // Own worldview vs refusals removed (abliterated).
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.GLM_5_3_UNCENSORED],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.QWEN_3_6_PLUS_UNCENSORED],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.VENICE_UNCENSORED],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.GLM_5_3_FLASH_UNCENSORED],
  // Own worldview vs the roleplay/fiction picks (dark and taboo scenes).
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.VENICE_UNCENSORED_ROLEPLAY],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.QWEN_3_8_27B_UNCENSORED],
  [
    ChatModelId.UNCENSORED_LM_V1_2,
    ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
  ],
  // Own worldview vs the other platforms' own uncensored models (linked
  // from the Gab AI and FreedomGPT versus pages).
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.GAB_AI_ARYA],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.FREEDOMGPT_LIBERTY],
  // Own worldview vs the mainstream and open flagships.
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.GPT_6_2_SOL],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.CLAUDE_SONNET_5_5],
  [ChatModelId.UNCENSORED_LM_V1_2, ChatModelId.GROK_4_7],
];

/** Stable canonical URL for two models, independent of registry and display order. */
export function canonicalComparisonPath(
  leftModel: ChatModelId | ModelRef,
  rightModel: ChatModelId | ModelRef,
): string {
  const leftSlug =
    typeof leftModel === "string" ? toModelSlug(leftModel) : leftModel.slug;
  const rightSlug =
    typeof rightModel === "string" ? toModelSlug(rightModel) : rightModel.slug;
  return canonicalComparisonPathForSlugs(leftSlug, rightSlug);
}

/** True when a pair compares a legacy model directly against its current successor. */
export function isLegacyUpgradeComparison(
  left: Pick<ModelFacts, "id" | "isLegacy" | "successor">,
  right: Pick<ModelFacts, "id" | "isLegacy" | "successor">,
): boolean {
  return (
    (left.isLegacy && !right.isLegacy && left.successor?.id === right.id) ||
    (right.isLegacy && !left.isLegacy && right.successor?.id === left.id)
  );
}

/**
 * True when a comparison page should be indexed (and eligible for the sitemap):
 * - two current models, OR
 * - a legacy model compared directly against its current successor, OR
 * - a curated legacy comparison with its own editorial answer.
 * Other legacy pairs remain reachable with noindex, follow.
 */
export function isIndexableComparison(
  left: Pick<ModelFacts, "id" | "isLegacy" | "successor">,
  right: Pick<ModelFacts, "id" | "isLegacy" | "successor">,
): boolean {
  return (
    (!left.isLegacy && !right.isLegacy) ||
    isLegacyUpgradeComparison(left, right) ||
    (left.isLegacy !== right.isLegacy &&
      EDITORIAL_LEGACY_COMPARISON_PAIRS.some(
        ([a, b]) =>
          (a === left.id && b === right.id) ||
          (a === right.id && b === left.id),
      ))
  );
}

/** Featured partners of a model, in pair order, public text models only. */
function featuredComparisons(
  facts: ModelFacts,
  availability: AgentEnvAvailability,
): ModelRef[] {
  const ids: ChatModelId[] = [];
  for (const [a, b] of FEATURED_COMPARISON_PAIRS) {
    if (a === facts.id) {
      ids.push(b);
    } else if (b === facts.id) {
      ids.push(a);
    }
  }
  if (
    facts.id !== OWN_WORLDVIEW_UNCENSORED_MODEL_ID &&
    facts.content === ContentLevel.UNCENSORED &&
    !ids.includes(OWN_WORLDVIEW_UNCENSORED_MODEL_ID)
  ) {
    ids.unshift(OWN_WORLDVIEW_UNCENSORED_MODEL_ID);
  }
  const refs: ModelRef[] = [];
  for (const id of ids) {
    const other = getModelFacts(id, availability);
    if (
      other !== null &&
      !other.isLegacy &&
      other.outputs.join() === facts.outputs.join()
    ) {
      refs.push({ id: other.id, slug: other.slug, name: other.name });
    }
  }
  return refs;
}

/** "GLM-5.3" and "GLM 5.3 Uncensored" → "glm53", "glm53uncensored". */
function nameKey(name: string): string {
  return name.toLowerCase().replaceAll(/[^a-z0-9]/g, "");
}

const UNCENSORED_SUFFIXES = ["uncensored", "abliterated"];

/** True when `variant` is `base` with only an uncensored/abliterated suffix. */
export function isUncensoredVariantOf(
  variant: ModelFacts,
  base: ModelFacts,
): boolean {
  if (variant.content !== ContentLevel.UNCENSORED || variant.id === base.id) {
    return false;
  }
  const variantKey = nameKey(variant.name);
  const baseKey = nameKey(base.name);
  return UNCENSORED_SUFFIXES.some(
    (suffix) => variantKey === `${baseKey}${suffix}`,
  );
}

/** Find the same catalogued base model that the abliterated landing links to. */
export function findAbliteratedBase(
  model: ModelFacts,
  models: readonly ModelFacts[],
): ModelFacts | undefined {
  return models.find(
    (candidate) =>
      !candidate.isLegacy &&
      candidate.outputs.join() === model.outputs.join() &&
      isUncensoredVariantOf(model, candidate),
  );
}

export function isAvailableComparison(
  [a, b]: readonly [ChatModelId, ChatModelId],
  availability: AgentEnvAvailability,
): boolean {
  const left = getModelFacts(a, availability);
  const right = getModelFacts(b, availability);
  return left !== null && right !== null && isIndexableComparison(left, right);
}

/**
 * Comparison suggestions for a model page: its successor first (legacy), then
 * the featured pairs (always shown, may exceed `limit`), then known
 * base/uncensored variants and same-tier models, closest in price.
 * Feeds internal links and the sitemap.
 */
export function suggestComparisons(
  facts: ModelFacts,
  availability: AgentEnvAvailability,
  limit = 3,
): ModelRef[] {
  if (facts.isLegacy) {
    return facts.successor === null ? [] : [facts.successor];
  }
  const picks: ModelRef[] = [];
  for (const featured of featuredComparisons(facts, availability)) {
    if (!picks.some((pick) => pick.id === featured.id)) {
      picks.push(featured);
    }
  }
  const candidates = listModelFacts(availability)
    .filter(
      (other) =>
        other.id !== facts.id &&
        !other.isLegacy &&
        !picks.some((pick) => pick.id === other.id),
    )
    .map((other) => ({
      other,
      isVariant:
        isUncensoredVariantOf(other, facts) ||
        isUncensoredVariantOf(facts, other),
    }))
    .filter(
      ({ other, isVariant }) =>
        isVariant ||
        (other.content === facts.content &&
          other.outputs.join() === facts.outputs.join()),
    )
    .toSorted(
      (a, b) =>
        Number(b.isVariant) - Number(a.isVariant) ||
        Math.abs(a.other.creditsPerMessage - facts.creditsPerMessage) -
          Math.abs(b.other.creditsPerMessage - facts.creditsPerMessage),
    );
  for (const { other: candidate } of candidates) {
    if (picks.length >= limit) {
      break;
    }
    picks.push({
      id: candidate.id,
      slug: candidate.slug,
      name: candidate.name,
    });
  }
  return picks;
}

/** "1M", "200K", "32K" - compact token counts for tables and titles. */
export function formatTokenCount(tokens: number): string {
  if (tokens >= 1_000_000) {
    const millions = Math.round((tokens / 1_000_000) * 10) / 10;
    return `${millions}M`;
  }
  if (tokens >= 1000) {
    return `${Math.round(tokens / 1000)}K`;
  }
  return String(tokens);
}

/** One row in the compare-model picker. */
export interface PickerModel extends ModelRef {
  labName: string;
  content: typeof ContentLevelValue;
  /** True for the "relevant" group shown first. */
  suggested: boolean;
}

function pickerRow(facts: ModelFacts): PickerModel {
  return {
    id: facts.id,
    slug: facts.slug,
    name: facts.name,
    labName: facts.labName,
    content: facts.content,
    suggested: false,
  };
}

function pickerCandidates(
  availability: AgentEnvAvailability,
  excludedIds: readonly ChatModelId[],
): PickerModel[] {
  return listModelFacts(availability)
    .filter((other) => !excludedIds.includes(other.id))
    .map(pickerRow)
    .toSorted((a, b) => a.name.localeCompare(b.name));
}

export function orderPickerModels(
  models: readonly PickerModel[],
  suggestedIds: readonly ChatModelId[],
): PickerModel[] {
  const suggested = suggestedIds.flatMap((id) => {
    const model = models.find((candidate) => candidate.id === id);
    return model === undefined ? [] : [{ ...model, suggested: true }];
  });
  const rest = models.filter((model) => !suggestedIds.includes(model.id));
  return [...suggested, ...rest];
}

/** Both compare pickers offer the same candidates, with different suggestions. */
export function buildComparePickers(
  left: ModelFacts,
  right: ModelFacts,
  availability: AgentEnvAvailability,
): {
  models: PickerModel[];
  suggestedLeft: ChatModelId[];
  suggestedRight: ChatModelId[];
} {
  return {
    models: pickerCandidates(availability, [left.id, right.id]),
    suggestedLeft: suggestComparisons(right, availability, 5).map(
      (pick) => pick.id,
    ),
    suggestedRight: suggestComparisons(left, availability, 5).map(
      (pick) => pick.id,
    ),
  };
}

/**
 * Candidates for a "compare against" picker anchored on `anchor`: the
 * suggestComparisons picks first (same tier/outputs, closest price), then
 * every other public model alphabetically. `exclude` drops extra ids (the
 * model being replaced on the compare page).
 */
export function buildPickerModels(
  anchor: ModelFacts,
  availability: AgentEnvAvailability,
  exclude: ChatModelId[] = [],
): PickerModel[] {
  const suggestedIds = suggestComparisons(anchor, availability, 5).map(
    (pick) => pick.id,
  );
  const all = pickerCandidates(availability, [anchor.id, ...exclude]);
  return orderPickerModels(all, suggestedIds);
}
