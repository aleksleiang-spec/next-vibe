import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { z } from "zod";

import { ChatModelId, chatModelOptionsIndex } from "../ai-stream/models";
import type { AgentEnvAvailability } from "../env-availability";
import {
  commercialUse,
  CommercialUseReason,
} from "../models/commercial-use/enum";
import { ModelUtility } from "../models/enum";
import {
  ApiProvider,
  buildModelOptionsIndex,
  calculateCreditCost,
  defaultFeatures,
  filterRoleModels,
  getProviderPrice,
  isProviderSellable,
  type ModelDefinition,
  type ModelOptionImageBased,
  type ModelOptionTokenBased,
  type ModelProviderConfigImageBased,
  type ModelProviderConfigTokenBased,
} from "../models/models";
import type { FiltersModelSelection } from "../models/selection";
import {
  filtersSelectionSchema,
  sharedFilterPropsSchema,
} from "../models/selection";
import {
  ContentLevel,
  IntelligenceLevel,
  ModelSelectionType,
} from "../skills/enum";
import { ImageSize } from "./enum";

export enum ImageGenModelId {
  FLUX_PRO = "flux-pro",
  FLUX_2_MAX = "flux-2-max",
  FLUX_2_KLEIN_4B = "flux-2-klein-4b",
  RIVERFLOW_V2_PRO = "riverflow-v2-pro",
  RIVERFLOW_V2_FAST = "riverflow-v2-fast",
  RIVERFLOW_V2_MAX_PREVIEW = "riverflow-v2-max-preview",
  RIVERFLOW_V2_STANDARD_PREVIEW = "riverflow-v2-standard-preview",
  RIVERFLOW_V2_FAST_PREVIEW = "riverflow-v2-fast-preview",
  FLUX_2_FLEX = "flux-2-flex",
  FLUX_2_PRO = "flux-2-pro",
  SEEDREAM_4_5 = "seedream-4.5",
  GEN4_T2I_TURBO = "gen4-t2i-turbo",
  GEN4_IMAGE = "gen4-image",
  WAN_2_7_T2I = "wan-2.7-t2i",
  GROK_T2I = "grok-t2i",
  Z_IMAGE_BASE = "z-image-base",
  Z_IMAGE_TURBO = "z-image-turbo",
  FLUX_PRO_1_1_ULTRA = "flux-pro-1.1-ultra",
  IMAGEN_4_ULTRA = "imagen-4-ultra",
  IMAGEN_4 = "imagen-4",
  IMAGEN_4_FAST = "imagen-4-fast",
  QWEN_T2I = "qwen-t2i",
  REALTIME_T2I = "realtime-t2i",
  GROK_IMAGINE_IMAGE_2 = "grok-imagine-image-2",
  QWEN_IMAGE_3 = "qwen-image-3",
  QWEN_IMAGE_3_PRO = "qwen-image-3-pro",
  // Media refresh 2026-11-13
  SEEDREAM_5_5 = "seedream-5.5",
  FLUX_3_IMAGE = "flux-3-image",
  FLUX_3_KLEIN = "flux-3-klein",
  GPT_IMAGE_2_6_FLARE = "gpt-image-2.6-flare",
  GPT_IMAGE_2_6_SUNBURST = "gpt-image-2.6-sunburst",
  // Media refresh 2026-11-21
  MAI_IMAGE_2_7 = "mai-image-2.7",
  MAI_IMAGE_2_7_FLASH = "mai-image-2.7-flash",
  // Media refresh 2026-11-16
  RECRAFT_V4_1 = "recraft-v4.1",
  RECRAFT_V4_1_PRO = "recraft-v4.1-pro",
  RECRAFT_V4_1_FLASH = "recraft-v4.1-flash",
  // Media refresh 2026-12-06
  FLUX_3_1_IMAGE = "flux-3.1-image",
  // Uncensored image models via Venice.ai (added 2026-11-07)
  LUSTIFY_V8 = "lustify-v8",
  CHROMA = "chroma",
  // Venice.ai image EDIT models (image-to-image, added 2026-11-11)
  QWEN_EDIT = "qwen-edit",
  FIRERED_IMAGE_EDIT = "firered-image-edit",
  // AI/ML API uncensored image model (added 2026-12-06)
  SEEDREAM_5_5_UNCENSORED = "seedream-5.5-uncensored",
  // BEGIN:llm-generated - do not edit manually, updated by price updater
  GEMINI_3_1_FLASH_IMAGE_PREVIEW = "gemini-3.1-flash-image-preview",
  GEMINI_3_PRO_IMAGE_PREVIEW = "gemini-3-pro-image-preview",
  GPT_5_IMAGE_MINI = "gpt-5-image-mini",
  GPT_5_IMAGE = "gpt-5-image",
  GPT_5_4_IMAGE_2 = "gpt-5.4-image-2",
  GEMINI_NANO_BANANA_2_1 = "gemini-nano-banana-2.1",
  // END:llm-generated
}

/** IDs of LLM-based chat models that also produce images - definitions are derived from the chat model, not duplicated here */
export const llmImageGenModelIds = [
  ImageGenModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
  ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
  ImageGenModelId.GPT_5_IMAGE_MINI,
  ImageGenModelId.GPT_5_IMAGE,
  ImageGenModelId.GPT_5_4_IMAGE_2,
  ImageGenModelId.GEMINI_NANO_BANANA_2_1,
] as const satisfies ImageGenModelId[];

type DedicatedImageGenModelId = Exclude<
  ImageGenModelId,
  (typeof llmImageGenModelIds)[number]
>;

export const imageGenModelDefinitions: Record<
  DedicatedImageGenModelId,
  ModelDefinition
> = {
  [ImageGenModelId.FLUX_PRO]: {
    name: "Flux Pro 1.1",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.fluxPro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_PRO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "flux-pro-1.1",
        creditCostPerImage: 6, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-pro",
        creditCostPerImage: 9.6212, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_2_MAX]: {
    name: "FLUX.2 Max",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux2Max",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_2_MAX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux.2-max",
        creditCostPerImage: 7, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_MAX,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "flux-2-max",
        creditCostPerImage: 24, // updated: 2026-07-02 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_MAX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-2-max",
        creditCostPerImage: 12.7288, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by FLUX.3 (newer, $0.048 vs $0.07 per 1K image).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_2_KLEIN_4B]: {
    enabled: false, // auto-disabled: price not verified
    name: "FLUX.2 Klein 4B",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux2Klein4b",
    parameterCount: 4,
    contextWindow: 0,
    icon: "image",
    // Klein 4B is the distilled open-weight base; OpenRouter lists only output
    // image pricing (no image-input modality), so left text-only pending
    // confirmation of an image-edit path.
    inputs: ["text"], // updated: 2026-04-03 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_2_KLEIN_4B,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux.2-klein-4b",
        creditCostPerImage: 1.4, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_KLEIN_4B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-2-klein-4b",
        creditCostPerImage: 2.5458, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by FLUX.3 Klein ($0.009 per 1K image).
    utilities: [ModelUtility.LEGACY, ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.RIVERFLOW_V2_PRO]: {
    enabled: false, // auto-disabled: price not verified
    name: "Riverflow V2 Pro",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.SEPARATE_LICENSE,
    ),
    by: "sourceful",
    description: "chat.models.descriptions.riverflowV2Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.RIVERFLOW_V2_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "sourceful/riverflow-v2-pro",
        creditCostPerImage: 15, // updated: 2026-03-31 from openrouter-api
        pricingByResolution: { "1024px": 15, "2048px": 15, "4096px": 33 }, // updated: 2026-04-07 from openrouter-api
        supportedResolutions: ["1024px", "2048px", "4096px"], // updated: 2026-04-04 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.RIVERFLOW_V2_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "riverflow-v2-pro",
        creditCostPerImage: 27.276, // updated: 2026-12-04 from unbottled.ai
        supportedResolutions: ["1024px", "2048px", "4096px"],
        supportedSizes: [],
        supportedQualities: [],
        pricingByResolution: {
          "1024px": 27.276,
          "2048px": 27.276,
          "4096px": 60.0071,
        }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.RIVERFLOW_V2_FAST]: {
    enabled: false, // auto-disabled: price not verified
    name: "Riverflow V2 Fast",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.SEPARATE_LICENSE,
    ),
    by: "sourceful",
    description: "chat.models.descriptions.riverflowV2Fast",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.RIVERFLOW_V2_FAST,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "sourceful/riverflow-v2-fast",
        creditCostPerImage: 2, // updated: 2026-03-31 from openrouter-api
        pricingByResolution: { "1024px": 2, "2048px": 4 }, // updated: 2026-04-07 from openrouter-api
        supportedResolutions: ["1024px", "2048px"], // updated: 2026-04-04 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.RIVERFLOW_V2_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "riverflow-v2-fast",
        creditCostPerImage: 3.6368, // updated: 2026-12-04 from unbottled.ai
        supportedResolutions: ["1024px", "2048px"],
        supportedSizes: [],
        supportedQualities: [],
        pricingByResolution: { "1024px": 3.6368, "2048px": 7.2736 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.RIVERFLOW_V2_MAX_PREVIEW]: {
    enabled: false, // auto-disabled: price not verified
    name: "Riverflow V2 Max Preview",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.SEPARATE_LICENSE,
    ),
    by: "sourceful",
    description: "chat.models.descriptions.riverflowV2MaxPreview",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.RIVERFLOW_V2_MAX_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "sourceful/riverflow-v2-max-preview",
        creditCostPerImage: 7.5, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.RIVERFLOW_V2_MAX_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "riverflow-v2-max-preview",
        creditCostPerImage: 13.638, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by Riverflow V2 Pro (preview id removed from OpenRouter).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.RIVERFLOW_V2_STANDARD_PREVIEW]: {
    enabled: false, // auto-disabled: price not verified
    name: "Riverflow V2 Standard Preview",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.SEPARATE_LICENSE,
    ),
    by: "sourceful",
    description: "chat.models.descriptions.riverflowV2StandardPreview",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.RIVERFLOW_V2_STANDARD_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "sourceful/riverflow-v2-standard-preview",
        creditCostPerImage: 3.5, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.RIVERFLOW_V2_STANDARD_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "riverflow-v2-standard-preview",
        creditCostPerImage: 6.3644, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by Riverflow V2 Pro (preview id removed from OpenRouter).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.RIVERFLOW_V2_FAST_PREVIEW]: {
    enabled: false, // auto-disabled: price not verified
    name: "Riverflow V2 Fast Preview",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.SEPARATE_LICENSE,
    ),
    by: "sourceful",
    description: "chat.models.descriptions.riverflowV2FastPreview",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.RIVERFLOW_V2_FAST_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "sourceful/riverflow-v2-fast-preview",
        creditCostPerImage: 3, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.RIVERFLOW_V2_FAST_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "riverflow-v2-fast-preview",
        creditCostPerImage: 5.4552, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by Riverflow V2 Fast (preview id removed from OpenRouter).
    utilities: [ModelUtility.LEGACY, ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_2_FLEX]: {
    enabled: false, // auto-disabled: price not verified
    name: "FLUX.2 Flex",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux2Flex",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_2_FLEX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux.2-flex",
        creditCostPerImage: 6, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_FLEX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-2-flex",
        creditCostPerImage: 10.9104, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_2_PRO]: {
    name: "FLUX.2 Pro",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux2Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_2_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux.2-pro",
        creditCostPerImage: 3, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_PRO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "flux-2-pro",
        creditCostPerImage: 5.4, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_2_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-2-pro",
        creditCostPerImage: 5.4552, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.SEEDREAM_4_5]: {
    name: "Seedream 4.5",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedream45",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.SEEDREAM_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance-seed/seedream-4.5",
        creditCostPerImage: 4, // updated: 2026-03-31 from openrouter-api
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.SEEDREAM_4_5,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "seedream-4.5",
        creditCostPerImage: 6, // updated: 2026-04-04 from modelslab.com
        supportedAspectRatios: [
          "1:1",
          "4:3",
          "3:4",
          "16:9",
          "9:16",
          "3:2",
          "2:3",
          "21:9",
        ], // updated: 2026-07-10 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.SEEDREAM_4_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "seedream-4.5",
        creditCostPerImage: 7.2736, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-13: superseded by Seedream 5.5 (newer, $0.02 vs $0.04 per image).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.GEN4_T2I_TURBO]: {
    name: "Gen4 T2I Turbo",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "runway",
    description: "chat.models.descriptions.modelsLabGen4T2ITurbo",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-03 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-03 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.GEN4_T2I_TURBO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "gen4_image_turbo",
        creditCostPerImage: 2.5, // updated: 2026-03-31 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.GEN4_T2I_TURBO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gen4-t2i-turbo",
        creditCostPerImage: 4.0089, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Gen4 Image. ModelsLab gen4_image_turbo fails text-only requests ("expected array": Runway Turbo needs reference images); no other provider serves it.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.GEN4_IMAGE]: {
    name: "Gen4 Image",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "runway",
    description: "chat.models.descriptions.modelsLabGen4Image",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.GEN4_IMAGE,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "gen4_image",
        creditCostPerImage: 8.8, // updated: 2026-04-04 from modelslab.com
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "85:48",
          "4:3",
          "3:4",
          "113:48",
          "88:38",
          "7:3",
        ], // updated: 2026-07-10 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.GEN4_IMAGE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gen4-image",
        creditCostPerImage: 14.1111, // updated: 2026-12-04 from unbottled.ai
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "85:48",
          "4:3",
          "3:4",
          "113:48",
          "88:38",
          "7:3",
        ],
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.WAN_2_7_T2I]: {
    name: "Wan 2.7 T2I",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.modelsLabWan27T2I",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.WAN_2_7_T2I,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "wan-2.7-t2i",
        creditCostPerImage: 3, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.WAN_2_7_T2I,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "wan-2.7-t2i",
        creditCostPerImage: 4.8106, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.GROK_T2I]: {
    name: "Grok Imagine T2I",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xAI",
    description: "chat.models.descriptions.modelsLabGrokT2I",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.GROK_T2I,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "grok-t2i",
        creditCostPerImage: 2.4, // updated: 2026-04-04 from modelslab.com
        supportedAspectRatios: ["1:1", "9:16", "3:4", "4:3", "16:9"], // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.GROK_T2I,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-t2i",
        creditCostPerImage: 3.8485, // updated: 2026-12-04 from unbottled.ai
        supportedAspectRatios: ["1:1", "9:16", "3:4", "4:3", "16:9"],
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Grok Imagine Image 2.0. ModelsLab v6 dropped grok-t2i ("Model not found"); 2.0 runs on OpenRouter.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.Z_IMAGE_BASE]: {
    name: "Z Image Base",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "modelsLab",
    description: "chat.models.descriptions.modelsLabZImageBase",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.Z_IMAGE_BASE,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "z-image-base",
        creditCostPerImage: 0.47, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.Z_IMAGE_BASE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "z-image-base",
        creditCostPerImage: 0.7537, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.Z_IMAGE_TURBO]: {
    name: "Z Image Turbo",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "modelsLab",
    description: "chat.models.descriptions.modelsLabZImageTurbo",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.Z_IMAGE_TURBO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "z-image-turbo",
        creditCostPerImage: 0.47, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.Z_IMAGE_TURBO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "z-image-turbo",
        creditCostPerImage: 0.7537, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_PRO_1_1_ULTRA]: {
    name: "Flux Pro 1.1 Ultra",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.modelsLabFluxPro11Ultra",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.FLUX_PRO_1_1_ULTRA,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "flux-pro-1.1-ultra",
        creditCostPerImage: 8, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.FLUX_PRO_1_1_ULTRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-pro-1.1-ultra",
        creditCostPerImage: 12.8282, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.IMAGEN_4_ULTRA]: {
    name: "Imagen 4 Ultra",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.modelsLabImagen4Ultra",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.IMAGEN_4_ULTRA,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "imagen-4.0-ultra",
        creditCostPerImage: 7.2, // updated: 2026-04-04 from modelslab.com
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"], // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.IMAGEN_4_ULTRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "imagen-4-ultra",
        creditCostPerImage: 11.5454, // updated: 2026-12-04 from unbottled.ai
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"],
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Nano Banana Pro. ModelsLab v6 dropped Imagen 4 ("Model not found"); no other provider of ours serves Imagen.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.IMAGEN_4]: {
    name: "Imagen 4",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.modelsLabImagen4",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.IMAGEN_4,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "imagen-4.0",
        creditCostPerImage: 4.4, // updated: 2026-04-04 from modelslab.com
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"], // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.IMAGEN_4,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "imagen-4",
        creditCostPerImage: 7.0556, // updated: 2026-12-04 from unbottled.ai
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"],
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Nano Banana 2.1. ModelsLab v6 dropped Imagen 4 ("Model not found"); no other provider of ours serves Imagen.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.IMAGEN_4_FAST]: {
    name: "Imagen 4 Fast",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.modelsLabImagen4Fast",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.IMAGEN_4_FAST,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "imagen-4.0-fast",
        creditCostPerImage: 2.5, // updated: 2026-11-15 from modelslab.com
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"], // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.IMAGEN_4_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "imagen-4-fast",
        creditCostPerImage: 4.0089, // updated: 2026-12-04 from unbottled.ai
        supportedAspectRatios: ["1:1", "3:4", "4:3", "9:16", "16:9"],
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Nano Banana 2.1. ModelsLab v6 dropped Imagen 4 Fast ("Model not found"); no other provider of ours serves Imagen.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [ModelUtility.LEGACY, ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.QWEN_T2I]: {
    name: "Qwen T2I",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "alibaba",
    description: "chat.models.descriptions.modelsLabQwenT2I",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.QWEN_T2I,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "qwen-t2i",
        creditCostPerImage: 0.47, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.QWEN_T2I,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-t2i",
        creditCostPerImage: 0.7537, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Qwen Image 3. ModelsLab v6 dropped qwen-t2i ("Model not found"); Qwen Image 3 runs on OpenRouter.
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [ModelUtility.LEGACY, ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.REALTIME_T2I]: {
    name: "Realtime T2I",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "modelsLab",
    description: "chat.models.descriptions.modelsLabRealtimeT2I",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-04-04 from image-gen-deterministic
    outputs: ["image"], // updated: 2026-04-04 from image-gen-deterministic
    providers: [
      {
        id: ImageGenModelId.REALTIME_T2I,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "realtime-t2i",
        creditCostPerImage: 0.47, // updated: 2026-04-04 from modelslab.com
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.REALTIME_T2I,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "realtime-t2i",
        creditCostPerImage: 0.7537, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-11-16: superseded by Z Image Turbo (same price tier). ModelsLab v6 dropped realtime-t2i ("Model not found").
    // Disabled (out of the picker); stored picks resolve via imageGenModelSuccessors.
    enabled: false,
    utilities: [ModelUtility.LEGACY, ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.GROK_IMAGINE_IMAGE_2]: {
    name: "Grok Imagine Image 2.0",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xAI",
    description: "chat.models.descriptions.grokImagineImage2",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.GROK_IMAGINE_IMAGE_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-imagine-image-2.0",
        creditCostPerImage: 4, // updated: 2026-08-16 from openrouter-api ($0.04/image → 4 credits)
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.GROK_IMAGINE_IMAGE_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-imagine-image-2.0",
        creditCostPerImage: 7.2736, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.QWEN_IMAGE_3]: {
    name: "Qwen Image 3",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "alibaba",
    description: "chat.models.descriptions.qwenImage3",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-qwen",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.QWEN_IMAGE_3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen-image-3",
        creditCostPerImage: 3, // updated: 2026-08-16 from openrouter-api ($0.03/image → 3 credits)
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.QWEN_IMAGE_3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-image-3",
        creditCostPerImage: 5.4552, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.QWEN_IMAGE_3_PRO]: {
    name: "Qwen Image 3 Pro",
    commercialUse: commercialUse.allowed(CommercialUseReason.OPEN_LICENSE),
    by: "alibaba",
    description: "chat.models.descriptions.qwenImage3Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-qwen",
    inputs: ["text", "image"], // updated: 2026-11-11 from capability-audit
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.QWEN_IMAGE_3_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen-image-3-pro",
        creditCostPerImage: 4, // updated: 2026-08-16 from openrouter-api ($0.04/image → 4 credits)
        supportedSizes: [],
        supportedQualities: [],
      },
      {
        id: ImageGenModelId.QWEN_IMAGE_3_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-image-3-pro",
        creditCostPerImage: 7.2736, // updated: 2026-12-04 from unbottled.ai
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  // ── Media refresh 2026-11-13 ──────────────────────────────────────────────

  [ImageGenModelId.SEEDREAM_5_5]: {
    name: "Seedream 5.5",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedream55",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-11-13 from openrouter-api (input_references 0-10)
    outputs: ["image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.SEEDREAM_5_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance-seed/seedream-5-5",
        creditCostPerImage: 2, // updated: 2026-11-13 from openrouter-api ($0.02/image, $0.035 high-res)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.FLUX_3_IMAGE]: {
    name: "FLUX.3",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux3Image",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // Black Forest Labs and OpenRouter support reference images.
    outputs: ["image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.FLUX_3_IMAGE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux-3-image",
        creditCostPerImage: 4.8, // updated: 2026-11-13 from openrouter-api ($0.048/image at 1K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    // LEGACY 2026-12-06: superseded by FLUX.3.1 (newer, $0.015 vs $0.048 per 1K image).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.FLUX_3_1_IMAGE]: {
    // Black Forest Labs' FLUX.3.1 (OpenRouter 2026-12-03). Text or up to 10
    // reference images in (edit role). OpenRouter bills by quality and
    // resolution; our requests send neither, which bills high quality at 1K
    // ($0.015). Smoke OK 2026-12-06 (1:1, $0.015 reported).
    name: "FLUX.3.1",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux31Image",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // updated: 2026-12-06 from openrouter-api (input_references 0-10)
    outputs: ["image"], // updated: 2026-12-06 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.FLUX_3_1_IMAGE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux-3-1-image",
        creditCostPerImage: 1.5, // updated: 2026-12-06 from openrouter-api ($0.015/image, high quality at 1K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FLUX_3_KLEIN]: {
    name: "FLUX.3 Klein",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux3Klein",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // Black Forest Labs and OpenRouter support reference images.
    outputs: ["image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.FLUX_3_KLEIN,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux-3-image-klein",
        creditCostPerImage: 0.9, // updated: 2026-11-13 from openrouter-api ($0.009/image at 1K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.GPT_IMAGE_2_6_FLARE]: {
    // Token-priced upstream: the per-image price updater cannot verify a flat
    // price, so keep it enabled with the probed estimate below.
    enabledWithoutPrice: true,
    name: "GPT Image 2.6 Flare",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "openAI",
    description: "chat.models.descriptions.gptImage26Flare",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-13 from openrouter-api
    outputs: ["image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.GPT_IMAGE_2_6_FLARE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-image-2.6-flare",
        // Token-priced upstream ($30/M image tokens). Probe 2026-11-13, default
        // quality 1K: 903 image tokens = $0.027. Flat price covers ~1.3k tokens.
        creditCostPerImage: 4, // updated: 2026-11-13 from openrouter-api (probe $0.027/image)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.GPT_IMAGE_2_6_SUNBURST]: {
    // Token-priced upstream: the per-image price updater cannot verify a flat
    // price, so keep it enabled with the probed estimate below.
    enabledWithoutPrice: true,
    name: "GPT Image 2.6 Sunburst",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "openAI",
    description: "chat.models.descriptions.gptImage26Sunburst",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-13 from openrouter-api
    outputs: ["image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.GPT_IMAGE_2_6_SUNBURST,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-image-2.6-sunburst",
        // Token-priced upstream ($30/M image tokens). Probe 2026-11-13, default
        // quality 1K text poster: 1558 image tokens = $0.047. Flat price covers ~2k tokens.
        creditCostPerImage: 6, // updated: 2026-11-13 from openrouter-api (probe $0.047/image)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  // ── Media refresh 2026-11-16 ──────────────────────────────────────────────

  [ImageGenModelId.RECRAFT_V4_1]: {
    name: "Recraft V4.1",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "recraft",
    description: "chat.models.descriptions.recraftV41",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "pen-tool",
    inputs: ["text", "image"], // updated: 2026-11-16 from openrouter-api (input_references 0-1)
    outputs: ["image"], // updated: 2026-11-16 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.RECRAFT_V4_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "recraft/recraft-v4.1",
        creditCostPerImage: 3.5, // updated: 2026-11-16 from openrouter-api ($0.035/image, ~1K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.RECRAFT_V4_1_PRO]: {
    name: "Recraft V4.1 Pro",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "recraft",
    description: "chat.models.descriptions.recraftV41Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "pen-tool",
    inputs: ["text", "image"], // updated: 2026-11-16 from openrouter-api (input_references 0-1)
    outputs: ["image"], // updated: 2026-11-16 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.RECRAFT_V4_1_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "recraft/recraft-v4.1-pro",
        creditCostPerImage: 21, // updated: 2026-11-16 from openrouter-api ($0.21/image, ~2K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [ImageGenModelId.RECRAFT_V4_1_FLASH]: {
    name: "Recraft V4.1 Flash",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "recraft",
    description: "chat.models.descriptions.recraftV41Flash",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "pen-tool",
    inputs: ["text"], // updated: 2026-11-16 from openrouter-api
    outputs: ["image"], // updated: 2026-11-16 from openrouter-api
    providers: [
      {
        id: ImageGenModelId.RECRAFT_V4_1_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        // Flash V2 (2026-11-13) replaces V4.1 Flash upstream at the same price.
        providerModel: "recraft/recraft-v4.1-flash-v2",
        creditCostPerImage: 0.7, // updated: 2026-11-16 from openrouter-api ($0.007/image, ~1K)
        supportedSizes: [],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.MAI_IMAGE_2_7]: {
    name: "MAI Image 2.7",
    commercialUse: commercialUse.unclear(CommercialUseReason.VENDOR_APPROVAL),
    by: "microsoft",
    description: "chat.models.descriptions.maiImage27",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"],
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.MAI_IMAGE_2_7,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "mai-image-2-7",
        creditCostPerImage: 5, // updated: 2026-11-21 from venice-api (default 1K)
        supportedSizes: [ImageSize.SQUARE_1024],
        supportedAspectRatios: ["1:1"],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, streaming: false },
  },
  [ImageGenModelId.MAI_IMAGE_2_7_FLASH]: {
    name: "MAI Image 2.7 Flash",
    commercialUse: commercialUse.unclear(CommercialUseReason.VENDOR_APPROVAL),
    by: "microsoft",
    description: "chat.models.descriptions.maiImage27Flash",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"],
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.MAI_IMAGE_2_7_FLASH,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "mai-image-2-7-flash",
        creditCostPerImage: 2, // updated: 2026-11-21 from venice-api (default 1K)
        supportedSizes: [ImageSize.SQUARE_1024],
        supportedAspectRatios: ["1:1"],
        supportedQualities: [],
      },
    ],
    utilities: [ModelUtility.IMAGE_GEN, ModelUtility.FAST],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, streaming: false },
  },
  [ImageGenModelId.LUSTIFY_V8]: {
    name: "Lustify v8",
    commercialUse: commercialUse.restricted(
      CommercialUseReason.COMMUNITY_LICENSE,
    ),
    by: "veniceAI",
    description: "chat.models.descriptions.veniceLustifyV8",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-11-07 from venice-api
    outputs: ["image"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ImageGenModelId.LUSTIFY_V8,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "lustify-v8",
        creditCostPerImage: 1, // updated: 2026-11-07 from venice-api ($0.01/image → 1 credit)
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.ADULT_EXPLICIT,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.CHROMA]: {
    name: "Chroma",
    commercialUse: commercialUse.unclear(CommercialUseReason.HOST_PERSONAL_USE),
    by: "veniceAI",
    description: "chat.models.descriptions.veniceChroma",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text"], // updated: 2026-11-07 from venice-api
    outputs: ["image"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ImageGenModelId.CHROMA,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "chroma",
        creditCostPerImage: 1, // updated: 2026-11-07 from venice-api ($0.01/image → 1 credit)
        // The tall preset returns HTTP 400 for Chroma. Its portrait size is 2:3.
        supportedAspectRatios: ["1:1", "3:2", "2:3", "16:9"],
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.ADULT_EXPLICIT,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.QWEN_EDIT]: {
    name: "Qwen Edit Uncensored",
    commercialUse: commercialUse.unclear(CommercialUseReason.HOST_PERSONAL_USE),
    by: "veniceAI",
    description: "chat.models.descriptions.veniceQwenEdit",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // Venice API lists this as an inpaint model.
    outputs: ["image"], // updated: 2026-11-11 from venice-api
    providers: [
      {
        id: ImageGenModelId.QWEN_EDIT,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "qwen-edit-uncensored",
        creditCostPerImage: 4, // updated: 2026-11-11 from venice-api ($0.04/edit → 4 credits)
        supportedQualities: [],
        // An explicit aspect_ratio returned an all-black 1:1 image (prod
        // 2026-12-05, "9:16"); without it Venice keeps the reference shape.
        editKeepsReferenceAspectRatio: true,
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.ADULT_EXPLICIT,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.FIRERED_IMAGE_EDIT]: {
    name: "FireRed Image Edit",
    commercialUse: commercialUse.unclear(CommercialUseReason.HOST_PERSONAL_USE),
    by: "veniceAI",
    description: "chat.models.descriptions.veniceFireredImageEdit",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    inputs: ["text", "image"], // Venice API lists this as an inpaint model.
    outputs: ["image"], // updated: 2026-11-11 from venice-api
    providers: [
      {
        id: ImageGenModelId.FIRERED_IMAGE_EDIT,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "firered-image-edit",
        creditCostPerImage: 4, // updated: 2026-11-11 from venice-api ($0.04/edit → 4 credits)
        supportedQualities: [],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
  [ImageGenModelId.SEEDREAM_5_5_UNCENSORED]: {
    // AI/ML API publishes no machine-readable price: the price below is
    // hand-kept, so the price updater must not auto-disable the model.
    enabledWithoutPrice: true,
    name: "Seedream 5.5 Uncensored",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedream55Uncensored",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "image",
    // Reference images cost extra upstream ($0.0096 each): text only for now.
    inputs: ["text"],
    outputs: ["image"],
    providers: [
      {
        id: ImageGenModelId.SEEDREAM_5_5_UNCENSORED,
        apiProvider: ApiProvider.AIMLAPI,
        providerModel: "aimlapi/seedream-5.5-uncensored",
        // Hand-kept: AI/ML API's /v1/models lists no price. Source: real
        // meta.usage.usd_spent of 8 paid trial images, equal to the balance
        // delta, 2026-12-06 (scratchpad/providers/trials-1206): $0.024 per
        // image up to 2,601,123 px (docs.aimlapi.com; 2K and above $0.042).
        // The provider always sends an explicit size below that limit.
        creditCostPerImage: 2.4,
        supportedSizes: [],
        supportedQualities: [],
        supportedAspectRatios: [
          "1:1",
          "16:9",
          "9:16",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
          "21:9",
        ],
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.ADULT_EXPLICIT,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },
};

export type ImageGenModelOption =
  | (ModelOptionImageBased & { id: ImageGenModelId })
  | (ModelOptionTokenBased & { id: ImageGenModelId });

/**
 * Wrap a chat model (already resolved from chatModelOptionsIndex) as an ImageGenModelOption.
 * Uses the chat model's base metadata; providers are image-gen-specific.
 */
function chatModelToImageGenOption(
  id: ImageGenModelId,
  chatModelId: ChatModelId,
  providers: (ModelProviderConfigTokenBased | ModelProviderConfigImageBased)[],
): ImageGenModelOption | null {
  const chat = chatModelOptionsIndex[chatModelId];
  const sortedProviders = [...providers].toSorted(
    (a, b) => getProviderPrice(a) - getProviderPrice(b),
  );
  for (const provider of sortedProviders) {
    if (provider.creditCostPerImage !== undefined) {
      return {
        id,
        name: chat.name,
        provider: chat.provider,
        apiProvider: provider.apiProvider,
        description: chat.description,
        parameterCount: chat.parameterCount,
        contextWindow: chat.contextWindow,
        icon: chat.icon,
        providerModel: provider.providerModel,
        utilities: chat.utilities,
        supportsTools: chat.supportsTools,
        intelligence: chat.intelligence,
        content: chat.content,
        features: chat.features,
        weaknesses: chat.weaknesses,
        adminOnly: provider.adminOnly,
        inputs: chat.inputs,
        outputs: chat.outputs,
        voiceMeta: chat.voiceMeta,
        // GPT-5 Image / Gemini image: OpenAI and Google API terms assign output.
        commercialUse: commercialUse.allowed(
          CommercialUseReason.PROVIDER_TERMS,
        ),
        creditCostPerImage: provider.creditCostPerImage,
        supportedSizes: provider.supportedSizes,
        supportedQualities: provider.supportedQualities,
        pricingBySize: provider.pricingBySize,
        pricingByQuality: provider.pricingByQuality,
        supportedAspectRatios: provider.supportedAspectRatios,
      } satisfies ModelOptionImageBased & { id: ImageGenModelId };
    } else if (typeof provider.creditCost === "function") {
      return {
        id,
        name: chat.name,
        provider: chat.provider,
        apiProvider: provider.apiProvider,
        description: chat.description,
        parameterCount: chat.parameterCount,
        contextWindow: chat.contextWindow,
        icon: chat.icon,
        providerModel: provider.providerModel,
        utilities: chat.utilities,
        supportsTools: chat.supportsTools,
        intelligence: chat.intelligence,
        content: chat.content,
        features: chat.features,
        weaknesses: chat.weaknesses,
        adminOnly: provider.adminOnly,
        inputs: chat.inputs,
        outputs: chat.outputs,
        voiceMeta: chat.voiceMeta,
        // GPT-5 Image / Gemini image: OpenAI and Google API terms assign output.
        commercialUse: commercialUse.allowed(
          CommercialUseReason.PROVIDER_TERMS,
        ),
        creditCost: provider.creditCost,
        inputTokenCost: provider.inputTokenCost,
        outputTokenCost: provider.outputTokenCost,
        cacheReadTokenCost: provider.cacheReadTokenCost,
        cacheWriteTokenCost: provider.cacheWriteTokenCost,
        imageOutputTokenCost: provider.imageOutputTokenCost,
      } satisfies ModelOptionTokenBased & { id: ImageGenModelId };
    }
  }
  return null;
}

// BEGIN:llm-image-defs - LLM multimodal models that output images; definitions derived from chat models
const llmImageGenModelOptions: ImageGenModelOption[] = (
  [
    chatModelToImageGenOption(
      ImageGenModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
      ChatModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
      [
        {
          id: ImageGenModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "google/gemini-3.1-flash-image-preview",
          creditCost: calculateCreditCost,
          inputTokenCost: 0.5, // updated: 2026-03-31 from openrouter-api
          outputTokenCost: 3, // updated: 2026-03-31 from openrouter-api
          imageOutputTokenCost: 60, // updated: 2026-11-15 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
        {
          id: ImageGenModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
          apiProvider: ApiProvider.MODELSLAB,
          providerModel: "gemini-3.1-t2i",
          creditCostPerImage: 10, // updated: 2026-11-25 from modelslab.com
          supportedSizes: [],
          supportedQualities: [],
        } satisfies ModelProviderConfigImageBased,
      ],
    ),
    chatModelToImageGenOption(
      ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
      ChatModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
      [
        {
          id: ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "google/gemini-3-pro-image-preview",
          creditCost: calculateCreditCost,
          inputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
          outputTokenCost: 12, // updated: 2026-03-31 from openrouter-api
          imageOutputTokenCost: 120, // updated: 2026-11-15 from openrouter-api
          cacheReadTokenCost: 0.2, // updated: 2026-03-31 from openrouter-api
          cacheWriteTokenCost: 0.38, // updated: 2026-03-31 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
        {
          id: ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
          apiProvider: ApiProvider.MODELSLAB,
          providerModel: "nano-banana-pro",
          creditCostPerImage: 18, // updated: 2026-04-04 from modelslab.com
          supportedAspectRatios: [
            "1:1",
            "9:16",
            "2:3",
            "3:4",
            "4:5",
            "5:4",
            "4:3",
            "3:2",
            "16:9",
            "21:9",
          ], // updated: 2026-04-04 from modelslab.com
          supportedSizes: [],
          supportedQualities: [],
        } satisfies ModelProviderConfigImageBased,
      ],
    ),
    chatModelToImageGenOption(
      ImageGenModelId.GPT_5_IMAGE_MINI,
      ChatModelId.GPT_5_IMAGE_MINI,
      [
        {
          id: ImageGenModelId.GPT_5_IMAGE_MINI,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "openai/gpt-5-image-mini",
          creditCost: calculateCreditCost,
          inputTokenCost: 2.5, // updated: 2026-03-31 from openrouter-api
          outputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
          imageOutputTokenCost: 8, // updated: 2026-11-15 from openrouter-api
          cacheReadTokenCost: 0.25, // updated: 2026-03-31 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
      ],
    ),
    chatModelToImageGenOption(
      ImageGenModelId.GPT_5_IMAGE,
      ChatModelId.GPT_5_IMAGE,
      [
        {
          id: ImageGenModelId.GPT_5_IMAGE,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "openai/gpt-5-image",
          creditCost: calculateCreditCost,
          inputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
          outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
          imageOutputTokenCost: 40, // updated: 2026-11-15 from openrouter-api
          cacheReadTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
      ],
    ),
    chatModelToImageGenOption(
      ImageGenModelId.GPT_5_4_IMAGE_2,
      ChatModelId.GPT_5_4_IMAGE_2,
      [
        {
          id: ImageGenModelId.GPT_5_4_IMAGE_2,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "openai/gpt-5.4-image-2",
          creditCost: calculateCreditCost,
          inputTokenCost: 8, // released: 2026-04-21 from openrouter
          outputTokenCost: 15, // released: 2026-04-21 from openrouter
          imageOutputTokenCost: 30, // updated: 2026-11-15 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
      ],
    ),
    chatModelToImageGenOption(
      ImageGenModelId.GEMINI_NANO_BANANA_2_1,
      ChatModelId.GEMINI_NANO_BANANA_2_1,
      [
        {
          id: ImageGenModelId.GEMINI_NANO_BANANA_2_1,
          apiProvider: ApiProvider.OPENROUTER,
          providerModel: "google/gemini-nano-banana-2.1",
          creditCost: calculateCreditCost,
          inputTokenCost: 1.5, // updated: 2026-11-13 from openrouter-api
          outputTokenCost: 7.5, // updated: 2026-11-13 from openrouter-api (image tokens $30/M, probe 1K image = $0.035)
          imageOutputTokenCost: 30, // updated: 2026-11-15 from openrouter-api
        } satisfies ModelProviderConfigTokenBased,
      ],
    ),
  ] as const
).filter((m): m is ImageGenModelOption => m !== null);
// END:llm-image-defs

function buildImageGenOption(
  modelId: DedicatedImageGenModelId,
  def: ModelDefinition,
  provider: ModelProviderConfigImageBased | ModelProviderConfigTokenBased,
): (ModelOptionImageBased | ModelOptionTokenBased) & { id: ImageGenModelId } {
  const base = {
    id: modelId,
    name: def.name,
    provider: def.by,
    apiProvider: provider.apiProvider,
    description: def.description,
    parameterCount: def.parameterCount,
    contextWindow: def.contextWindow,
    icon: def.icon,
    providerModel: provider.providerModel,
    utilities: def.utilities,
    supportsTools: def.supportsTools,
    intelligence: def.intelligence,
    content: def.content,
    features: def.features,
    weaknesses: def.weaknesses,
    adminOnly: provider.adminOnly,
    inputs: def.inputs,
    outputs: def.outputs,
    voiceMeta: def.voiceMeta,
    commercialUse: def.commercialUse,
  } as const;
  if (provider.creditCostPerImage !== undefined) {
    const p = provider satisfies ModelProviderConfigImageBased;
    return {
      ...base,
      creditCostPerImage: p.creditCostPerImage,
      supportedSizes: p.supportedSizes,
      supportedQualities: p.supportedQualities,
      pricingBySize: p.pricingBySize,
      pricingByQuality: p.pricingByQuality,
      supportedAspectRatios: p.supportedAspectRatios,
      editKeepsReferenceAspectRatio: p.editKeepsReferenceAspectRatio,
    } satisfies ModelOptionImageBased & { id: ImageGenModelId };
  }
  const p = provider satisfies ModelProviderConfigTokenBased;
  return {
    ...base,
    creditCost: p.creditCost,
    inputTokenCost: p.inputTokenCost,
    outputTokenCost: p.outputTokenCost,
    cacheReadTokenCost: p.cacheReadTokenCost,
    cacheWriteTokenCost: p.cacheWriteTokenCost,
    imageOutputTokenCost: p.imageOutputTokenCost,
  } satisfies ModelOptionTokenBased & { id: ImageGenModelId };
}

// ============================================================
// IMAGE GEN MODEL RESOLUTION
// ============================================================

/**
 * All (model, provider) combinations sorted cheapest-first for dedicated image models.
 * Used by filterImageGenModels for env-aware provider selection.
 */
function buildImageGenModelOptionsPool(): ImageGenModelOption[] {
  const pool: ImageGenModelOption[] = [];
  for (const modelId of Object.values(ImageGenModelId).filter(
    (id): id is DedicatedImageGenModelId =>
      !(llmImageGenModelIds as readonly string[]).includes(id),
  )) {
    const def = imageGenModelDefinitions[modelId];
    // Disabled definitions stay resolvable by id through their successor.
    if (def.enabled === false && def.enabledWithoutPrice !== true) {
      continue;
    }
    const sortedProviders = [...def.providers].toSorted(
      (a, b) => getProviderPrice(a) - getProviderPrice(b),
    );
    for (const provider of sortedProviders) {
      if (
        (provider.creditCostPerImage !== undefined ||
          typeof provider.creditCost === "function") &&
        isProviderSellable(def, provider)
      ) {
        pool.push(buildImageGenOption(modelId, def, provider));
      }
    }
  }
  // LLM-based image gen models have a single provider each - include as-is
  pool.push(...llmImageGenModelOptions);
  return pool;
}

const imageGenModelOptionsPool: ImageGenModelOption[] =
  buildImageGenModelOptionsPool();

const imageGenModelOptionsIndex: Partial<
  Record<ImageGenModelId, ImageGenModelOption>
> = buildModelOptionsIndex(imageGenModelOptionsPool) as Partial<
  Record<ImageGenModelId, ImageGenModelOption>
>;

export const imageGenModelOptions: ImageGenModelOption[] = Object.values(
  imageGenModelOptionsIndex,
).filter((m): m is ImageGenModelOption => m !== undefined);

export const ImageGenModelIdOptions = (
  Object.entries(ImageGenModelId) as [
    keyof typeof ImageGenModelId,
    ImageGenModelId,
  ][]
)
  .filter(([, id]) => imageGenModelOptionsIndex[id] !== undefined)
  .map(([key, id]) => ({
    value: id,
    label:
      `models.names.${key}` as `models.names.${keyof typeof ImageGenModelId}`,
  }));

export function getImageGenModelById(
  modelId: ImageGenModelId,
): ImageGenModelOption | undefined {
  return (
    imageGenModelOptionsIndex[modelId] ??
    imageGenModelOptionsIndex[resolveImageGenModelSuccessor(modelId)]
  );
}

// ============================================================
// LEGACY → SUCCESSOR
// ============================================================

/**
 * Retired image models → closest working successor. Stored picks (skills,
 * favorites, old threads, tool calls) that name a retired id generate with the
 * successor instead of failing.
 */
export const imageGenModelSuccessors: Partial<
  Record<ImageGenModelId, ImageGenModelId>
> = {
  // 2026-11-16: ModelsLab v6 dropped these ids ("Model not found" / "expected array")
  [ImageGenModelId.IMAGEN_4_ULTRA]: ImageGenModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
  [ImageGenModelId.IMAGEN_4]: ImageGenModelId.GEMINI_NANO_BANANA_2_1,
  [ImageGenModelId.IMAGEN_4_FAST]: ImageGenModelId.GEMINI_NANO_BANANA_2_1,
  [ImageGenModelId.GROK_T2I]: ImageGenModelId.GROK_IMAGINE_IMAGE_2,
  [ImageGenModelId.QWEN_T2I]: ImageGenModelId.QWEN_IMAGE_3,
  [ImageGenModelId.REALTIME_T2I]: ImageGenModelId.Z_IMAGE_TURBO,
  [ImageGenModelId.GEN4_T2I_TURBO]: ImageGenModelId.GEN4_IMAGE,
};

/** Follow the legacy → successor chain; current ids are returned unchanged. */
export function resolveImageGenModelSuccessor(
  modelId: ImageGenModelId,
): ImageGenModelId {
  let current = modelId;
  const seen = new Set<ImageGenModelId>([current]);
  let next = imageGenModelSuccessors[current];
  while (next !== undefined && !seen.has(next)) {
    seen.add(next);
    current = next;
    next = imageGenModelSuccessors[current];
  }
  return current;
}

/**
 * A MANUAL pick of a retired model becomes a pick of its successor; every other
 * selection passes through unchanged.
 */
export function resolveImageGenSelection(
  selection: ImageGenModelSelection | null | undefined,
): ImageGenModelSelection | null | undefined {
  if (
    !selection ||
    selection.selectionType !== ModelSelectionType.MANUAL ||
    !selection.manualModelId
  ) {
    return selection;
  }
  const successorId = resolveImageGenModelSuccessor(selection.manualModelId);
  return successorId === selection.manualModelId
    ? selection
    : { ...selection, manualModelId: successorId };
}

// ============================================================
// IMAGE GEN MODEL SELECTION SCHEMA
// ============================================================

const imageGenManualModelSelectionSchema = z
  .object({
    selectionType: z.literal(ModelSelectionType.MANUAL),
    manualModelId: z.enum(ImageGenModelId),
  })
  .merge(sharedFilterPropsSchema);
export type ImageGenManualModelSelection = z.infer<
  typeof imageGenManualModelSelectionSchema
>;

/**
 * Image-gen selection — a manual pick or a filter-based selection.
 *
 * Explicit union + `z.ZodType<...>` annotation pins `z.output` to the named type
 * so consumers resolve it shallowly instead of re-deriving the discriminated union
 * (which exceeds TS's instantiation-depth limit and collapses to `{}`).
 */
export type ImageGenModelSelection =
  | ImageGenManualModelSelection
  | FiltersModelSelection;

export const imageGenModelSelectionSchema: z.ZodType<ImageGenModelSelection> =
  z.discriminatedUnion("selectionType", [
    imageGenManualModelSelectionSchema,
    filtersSelectionSchema,
  ]);

export function filterImageGenModels(
  selection: ImageGenModelSelection | null | undefined,
  user: JwtPayloadType,
  availability: AgentEnvAvailability,
): ImageGenModelOption[] {
  const pool = availability.unbottledForce
    ? imageGenModelOptionsPool.filter(
        (m) => m.apiProvider === ApiProvider.UNBOTTLED,
      )
    : imageGenModelOptionsPool;
  return filterRoleModels(
    pool,
    resolveImageGenSelection(selection),
    user,
    availability,
  );
}

export function getBestImageGenModel(
  selection: ImageGenModelSelection,
  user: JwtPayloadType,
  availability: AgentEnvAvailability,
): ImageGenModelOption | null {
  return filterImageGenModels(selection, user, availability)[0] ?? null;
}
