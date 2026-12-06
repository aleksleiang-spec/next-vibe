import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { z } from "zod";

import type { AgentEnvAvailability } from "../env-availability";
import {
  commercialUse,
  CommercialUseReason,
} from "../models/commercial-use/enum";
import { type Modality, ModelUtility } from "../models/enum";
import {
  ApiProvider,
  buildModelOptionsIndex,
  chargeForProviderCredits,
  defaultFeatures,
  filterRoleModels,
  getProviderPrice,
  isProviderSellable,
  type ModelDefinition,
  type ModelOptionVideoBased,
  type ModelProviderConfig,
  type ModelProviderConfigVideoBased,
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

export enum VideoGenModelId {
  WAN_2_7_T2V = "wan-2-7-t2v",
  WAN_2_6_I2V = "wan-2-6-i2v",
  WAN_2_6_I2V_FLASH = "wan-2-6-i2v-flash",
  SEEDANCE_1_5_PRO = "seedance-1-5-pro",
  OMNIHUMAN_1_5 = "omnihuman-1-5",
  VEO_3_1 = "veo-3-1",
  VEO_3_1_FAST = "veo-3-1-fast",
  KLING_V2_5_TURBO_I2V = "kling-v2-5-turbo-i2v",
  KLING_V2_5_TURBO_T2V = "kling-v2-5-turbo-t2v",
  KLING_V2_1_MASTER_T2V = "kling-v2-1-master-t2v",
  KLING_V2_1_MASTER_I2V = "kling-v2-1-master-i2v",
  KLING_3_0_T2V = "kling-3-0-t2v",
  LTX_2_PRO_T2V = "ltx-2-pro-t2v",
  LTX_2_3_PRO_I2V = "ltx-2-3-pro-i2v",
  HAILUO_2_3_T2V = "hailuo-2-3-t2v",
  HAILUO_2_3_I2V = "hailuo-2-3-i2v",
  HAILUO_2_3_FAST_I2V = "hailuo-2-3-fast-i2v",
  SORA_2 = "sora-2",
  SORA_2_PRO = "sora-2-pro",
  GEN4_ALEPH = "gen4-aleph",
  LIPSYNC_2 = "lipsync-2",
  GROK_T2V = "grok-t2v",
  GROK_I2V = "grok-i2v",
  KLING_V3_STD_T2V = "kling-v3-std-t2v",
  KLING_VIDEO_O1 = "kling-video-o1",
  VEO_3_1_LITE = "veo-3-1-lite",
  SEEDANCE_2 = "seedance-2",
  SEEDANCE_2_FAST = "seedance-2-fast",
  HAPPYHORSE_1_1 = "happyhorse-1-1",
  HAPPYHORSE_1_0 = "happyhorse-1-0",
  HAILUO_3 = "hailuo-3",
  SEEDANCE_2_5 = "seedance-2-5",
  FLUX_3_VIDEO = "flux-3-video",
  GROK_IMAGINE_VIDEO_1_5 = "grok-imagine-video-1.5",
  // Media refresh 2026-11-13
  GEMINI_OMNI_1_2_FLASH = "gemini-omni-1.2-flash",
  GROK_IMAGINE_VIDEO_1_5_LITE = "grok-imagine-video-1.5-lite",
  WAN_3_0 = "wan-3-0",
  SEEDANCE_2_MINI = "seedance-2-mini",
  HAILUO_3_MAX = "hailuo-3-max",
  RUNWAY_GEN_4_5 = "runway-gen-4-5",
  // Venice video 2026-11-17
  SEEDANCE_2_5_FLASH = "seedance-2-5-flash",
  // AI/ML API uncensored video 2026-12-06
  SEEDANCE_2_5_UNCENSORED = "seedance-2-5-uncensored",
  SEEDANCE_2_5_FLASH_UNCENSORED = "seedance-2-5-flash-uncensored",
  // BEGIN:llm-generated - do not edit manually, updated by price updater
  // END:llm-generated
}

export const videoGenModelDefinitions: Record<
  VideoGenModelId,
  ModelDefinition
> = {
  [VideoGenModelId.WAN_2_7_T2V]: {
    name: "Wan 2.7 T2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.modelsLabWan27T2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"],
    outputs: ["video"], // updated: 2026-04-04 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.WAN_2_7_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "wan2.7-t2v",
        creditCostPerSecond: 10, // updated: 2026-04-04 from modelslab.com
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-15 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 15, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["5", "10", "15"], // updated: 2026-04-04 from modelslab.com
        pricingByResolution: { "720p": 10, "1080p": 15 }, // updated: 2026-11-09 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.WAN_2_7_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "wan-2-7-t2v",
        creditCostPerSecond: 16.0353, // updated: 2026-12-04 from unbottled.ai
        pricingByResolution: { "720p": 16.0353, "1080p": 24.0529 }, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 2,
        maxDurationSeconds: 10,
        supportedDurations: ["2", "3", "4", "5", "6", "7", "8", "9", "10"],
        supportedResolutions: ["720p", "1080p"],
        supportedAspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
        supportedSizes: [
          "1280x720",
          "720x1280",
          "1920x1080",
          "1080x1920",
          "720x720",
          "1080x1080",
          "960x720",
          "720x960",
          "1440x1080",
          "1080x1440",
        ],
      },
    ],
    // LEGACY 2026-11-13: superseded by Wan 3.0 (same 720p price, clips up to 30s, half-price 480p).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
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

  [VideoGenModelId.WAN_2_6_I2V]: {
    name: "Wan 2.6 I2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.modelsLabWan26I2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.WAN_2_6_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "wan2.6-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 10, // updated: 2026-04-04 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-15 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 15, // updated: 2026-07-10 from modelslab.com
        supportedDurations: ["5", "10", "15"], // updated: 2026-07-10 from modelslab.com
        pricingByResolution: { "720p": 10, "1080p": 15 }, // updated: 2026-11-09 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.WAN_2_6_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "wan-2-6-i2v",
        creditCostPerSecond: 16.0353, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
        supportedResolutions: ["720p", "1080p"],
        supportedAspectRatios: ["16:9", "9:16"],
        supportedSizes: ["1280x720", "1080x1920", "720x1280", "1920x1080"],
        pricingByResolution: { "720p": 16.0353, "1080p": 24.0529 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.WAN_2_6_I2V_FLASH]: {
    name: "Wan 2.6 I2V Flash",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.modelsLabWan26I2VFlash",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.WAN_2_6_I2V_FLASH,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "wan2.6-i2v-flash",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 10, // updated: 2026-07-02 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-15 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["5", "10"], // updated: 2026-07-10 from openrouter.ai
        pricingByResolution: { "720p": 10, "1080p": 15 }, // updated: 2026-11-09 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.WAN_2_6_I2V_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "wan-2-6-i2v-flash",
        creditCostPerSecond: 16.0353, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
        supportedResolutions: ["720p", "1080p"],
        pricingByResolution: { "720p": 16.0353, "1080p": 24.0529 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.SEEDANCE_1_5_PRO]: {
    name: "Seedance 1.5 Pro",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteplus",
    description: "chat.models.descriptions.modelsLabSeedance15Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    // OpenRouter dropped bytedance/seedance-1-5-pro (2026-11-13); the ModelsLab
    // t2v route is text-only.
    inputs: ["text"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_1_5_PRO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "seedance-1-5-pro",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 6.24, // updated: 2026-11-13 from modelslab.com (720p base; 480p via pricingByResolution)
        pricingByResolution: { "480p": 3, "720p": 6.24, "1080p": 13.92 }, // updated: 2026-11-15 from modelslab.com
        supportedResolutions: ["480p", "720p", "1080p"], // updated: 2026-11-15 from modelslab.com
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-07-10 from modelslab.com
        generateAudio: true, // updated: 2026-11-15 from modelslab.com (native audio-visual sync)
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.SEEDANCE_1_5_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "seedance-1-5-pro",
        creditCostPerSecond: 10.006, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        supportedResolutions: ["480p", "720p", "1080p"],
        supportedAspectRatios: ["16:9", "9:16"],
        pricingByResolution: {
          "480p": 4.8106,
          "720p": 10.006,
          "1080p": 22.3211,
        }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.OMNIHUMAN_1_5]: {
    name: "Omnihuman 1.5",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteplus",
    description: "chat.models.descriptions.modelsLabOmnihuman15",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.OMNIHUMAN_1_5,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "omni-human-1.5",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 14, // updated: 2026-03-31 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.OMNIHUMAN_1_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "omnihuman-1-5",
        creditCostPerSecond: 22.4494, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.VEO_3_1]: {
    name: "Veo 3.1",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.modelsLabVeo31",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    // image: ModelsLab img2video accepts init_image for veo-3.1 (verified);
    // the -fast variant rejects it ("init_image is invalid").
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.VEO_3_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/veo-3.1",
        creditCostPerSecond: 40, // updated: 2026-07-10 from openrouter.ai
        allowedPassthroughParameters: [
          "personGeneration",
          "aspectRatio",
          "negativePrompt",
          "conditioningScale",
          "enhancePrompt",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [
          "1280x720",
          "1080x1920",
          "1920x1080",
          "720x1280",
          "3840x2160",
          "2160x3840",
        ], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 8, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["4", "6", "8"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p", "4K"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "720p": 40, "1080p": 40, "4K": 60 }, // updated: 2026-11-15 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.VEO_3_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "veo-3-1",
        creditCostPerSecond: 72.7359, // updated: 2026-12-04 from unbottled.ai
        pricingByResolution: {
          "720p": 72.7359,
          "1080p": 72.7359,
          "4K": 109.1038,
        }, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 8,
        supportedDurations: ["4", "6", "8"],
        supportedResolutions: ["720p", "1080p", "4K"],
        supportedAspectRatios: ["16:9", "9:16"],
        supportedSizes: [
          "1280x720",
          "1080x1920",
          "1920x1080",
          "720x1280",
          "3840x2160",
          "2160x3840",
        ],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.VEO_3_1_FAST]: {
    name: "Veo 3.1 Fast",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.modelsLabVeo31Fast",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.VEO_3_1_FAST,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/veo-3.1-fast",
        creditCostPerSecond: 12, // updated: 2026-07-10 from openrouter.ai
        allowedPassthroughParameters: [
          "personGeneration",
          "aspectRatio",
          "negativePrompt",
          "conditioningScale",
          "enhancePrompt",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [
          "1280x720",
          "1080x1920",
          "1920x1080",
          "720x1280",
          "3840x2160",
          "2160x3840",
        ], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 8, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["4", "6", "8"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p", "4K"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "720p": 10, "1080p": 12, "4K": 30 }, // updated: 2026-11-15 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.VEO_3_1_FAST,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "veo-3.1-fast",
        creditCostPerSecond: 24, // updated: 2026-03-31 from modelslab.com
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-07-10 from modelslab.com
        minDurationSeconds: 3, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 8, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["3", "4", "6", "8"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.VEO_3_1_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "veo-3-1-fast",
        creditCostPerSecond: 21.8208, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 8,
        supportedDurations: ["4", "6", "8"],
        supportedResolutions: ["720p", "1080p", "4K"],
        supportedAspectRatios: ["16:9", "9:16"],
        supportedSizes: [
          "1280x720",
          "1080x1920",
          "1920x1080",
          "720x1280",
          "3840x2160",
          "2160x3840",
        ],
        pricingByResolution: {
          "720p": 18.184,
          "1080p": 21.8208,
          "4K": 54.5519,
        }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.KLING_V2_5_TURBO_I2V]: {
    name: "Kling V2.5 Turbo I2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.modelsLabKlingV25TurboI2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_V2_5_TURBO_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "kling-v2-5-turbo-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 4.2, // updated: 2026-11-09 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-11-26 from modelslab.com
        supportedDurations: ["5", "10"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.KLING_V2_5_TURBO_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-v2-5-turbo-i2v",
        creditCostPerSecond: 6.7348, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.KLING_V2_5_TURBO_T2V]: {
    name: "Kling V2.5 Turbo T2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.modelsLabKlingV25TurboT2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"], // updated: 2026-04-03 from video-gen-deterministic
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_V2_5_TURBO_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "kling-v2-5-turbo-t2v",
        creditCostPerSecond: 4.2, // updated: 2026-11-13 from modelslab.com
        supportedAspectRatios: ["16:9", "9:16", "1:1"], // updated: 2026-07-10 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["5", "10"], // updated: 2026-04-04 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.KLING_V2_5_TURBO_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-v2-5-turbo-t2v",
        creditCostPerSecond: 6.7348, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
        supportedAspectRatios: ["16:9", "9:16", "1:1"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.KLING_V2_1_MASTER_T2V]: {
    name: "Kling V2.1 Master T2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.modelsLabKlingV21MasterT2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"], // updated: 2026-04-03 from video-gen-deterministic
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_V2_1_MASTER_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "kling-v2-1-master-t2v",
        creditCostPerSecond: 33.6, // updated: 2026-03-31 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["5", "10"], // updated: 2026-04-04 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.KLING_V2_1_MASTER_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-v2-1-master-t2v",
        creditCostPerSecond: 53.8784, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
      },
    ],
    // LEGACY 2026-11-27: ModelsLab discontinued kling-v2-1-master (404 "has
    // been discontinued and is no longer available"); Kling 3.0 replaces it.
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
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

  [VideoGenModelId.KLING_V2_1_MASTER_I2V]: {
    name: "Kling V2.1 Master I2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.modelsLabKlingV21MasterI2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_V2_1_MASTER_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "kling-v2-1-master-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 33.6, // updated: 2026-03-31 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        minDurationSeconds: 5, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["5", "10"], // updated: 2026-04-04 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.KLING_V2_1_MASTER_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-v2-1-master-i2v",
        creditCostPerSecond: 53.8784, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
      },
    ],
    // LEGACY 2026-11-27: ModelsLab discontinued kling-v2-1-master (404 "has
    // been discontinued and is no longer available"); Kling 3.0 replaces it.
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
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

  [VideoGenModelId.KLING_3_0_T2V]: {
    name: "Kling 3.0 T2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.modelsLabKling30T2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"],
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_3_0_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "kling-v3-t2v",
        creditCostPerSecond: 8.4, // updated: 2026-11-13 from modelslab.com
        supportedAspectRatios: ["16:9", "9:16", "1:1"], // updated: 2026-04-04 from modelslab.com
        minDurationSeconds: 3, // updated: 2026-07-02 from modelslab.com
        maxDurationSeconds: 15, // updated: 2026-07-02 from modelslab.com
        supportedDurations: ["3", "5", "10", "15"], // updated: 2026-07-02 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.KLING_3_0_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-3-0-t2v",
        creditCostPerSecond: 13.4696, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3,
        maxDurationSeconds: 15,
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["720p"],
        supportedAspectRatios: ["16:9", "9:16", "1:1"],
        supportedSizes: ["1280x720", "720x1280", "720x720"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.LTX_2_PRO_T2V]: {
    name: "LTX 2 PRO T2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "ltx",
    description: "chat.models.descriptions.modelsLabLtx2ProT2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"], // updated: 2026-04-03 from video-gen-deterministic
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.LTX_2_PRO_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "ltx-2-pro-t2v",
        creditCostPerSecond: 7, // updated: 2026-11-09 from modelslab.com
        supportedResolutions: ["2K", "4K"], // updated: 2026-07-10 from modelslab.com
        pricingByResolution: { "2K": 14, "4K": 28 }, // updated: 2026-12-03 from modelslab.com
        minDurationSeconds: 3, // updated: 2026-07-10 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["6", "8", "10"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.LTX_2_PRO_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "ltx-2-pro-t2v",
        creditCostPerSecond: 11.2247, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3,
        maxDurationSeconds: 15,
        supportedDurations: ["6", "8", "10"],
        supportedResolutions: ["2K", "4K"],
        pricingByResolution: { "2K": 22.4494, "4K": 44.8987 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.LTX_2_3_PRO_I2V]: {
    name: "LTX 2.3 Pro I2V",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "ltx",
    description: "chat.models.descriptions.modelsLabLtx23ProI2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.LTX_2_3_PRO_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "ltx-2-3-pro-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 9.6, // updated: 2026-11-09 from modelslab.com (FHD base; sent as 1920x1080 when no resolution is picked)
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        supportedResolutions: ["2K", "4K"], // updated: 2026-04-04 from modelslab.com
        pricingByResolution: { "2K": 19.2, "4K": 38.4 }, // 2026-11-25 from modelslab.com ($0.096 FHD / $0.192 2K / $0.384 4K per s)
        minDurationSeconds: 6, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["6", "8", "10"], // updated: 2026-04-04 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.LTX_2_3_PRO_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "ltx-2-3-pro-i2v",
        creditCostPerSecond: 15.3939, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 6,
        maxDurationSeconds: 10,
        supportedDurations: ["6", "8", "10"],
        supportedResolutions: ["2K", "4K"],
        pricingByResolution: { "2K": 30.7877, "4K": 61.5753 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.HAILUO_2_3_T2V]: {
    name: "Hailuo 2.3 T2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "minimax",
    description: "chat.models.descriptions.modelsLabHailuo23T2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAILUO_2_3_T2V,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/hailuo-2.3",
        creditCostPerSecond: 8.17, // updated: 2026-07-10 from openrouter.ai
        allowedPassthroughParameters: ["prompt_optimizer", "fast_pretreatment"], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: ["1920x1080"], // updated: 2026-07-10 from openrouter.ai
        generateAudio: false, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-07-10 from openrouter.ai
        maxDurationSeconds: 10, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 6, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["6", "10"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["1080p"], // updated: 2026-07-10 from openrouter.ai
        supportedAspectRatios: ["16:9"], // updated: 2026-07-10 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAILUO_2_3_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "Hailuo-2.3-t2v",
        creditCostPerSecond: 6.7, // updated: 2026-07-02 from modelslab.com
        minDurationSeconds: 6, // updated: 2026-11-15 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-11-15 from modelslab.com
        supportedDurations: ["6", "10"], // updated: 2026-11-15 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAILUO_2_3_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hailuo-2-3-t2v",
        creditCostPerSecond: 10.7437, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 6,
        maxDurationSeconds: 10,
        supportedDurations: ["6", "10"],
        supportedResolutions: ["1080p"],
        supportedAspectRatios: ["16:9"],
        supportedSizes: ["1920x1080"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.HAILUO_2_3_I2V]: {
    name: "Hailuo 2.3 I2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "minimax",
    description: "chat.models.descriptions.modelsLabHailuo23I2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAILUO_2_3_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "Hailuo-2.3-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 6.7, // updated: 2026-07-02 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        minDurationSeconds: 6, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["6", "10"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAILUO_2_3_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hailuo-2-3-i2v",
        creditCostPerSecond: 10.7437, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 6,
        maxDurationSeconds: 10,
        supportedDurations: ["6", "10"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.HAILUO_2_3_FAST_I2V]: {
    name: "Hailuo 2.3 Fast I2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "minimax",
    description: "chat.models.descriptions.modelsLabHailuo23FastI2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAILUO_2_3_FAST_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "Hailuo-2.3-Fast-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 3.8, // updated: 2026-12-03 from modelslab.com
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        minDurationSeconds: 6, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 10, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["6", "10"], // updated: 2026-04-04 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAILUO_2_3_FAST_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hailuo-2-3-fast-i2v",
        creditCostPerSecond: 6.0934, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 6,
        maxDurationSeconds: 10,
        supportedDurations: ["6", "10"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.SORA_2]: {
    enabled: false, // OpenAI shut down the Sora API on 2026-09-24.
    name: "Sora 2",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "openAI",
    description: "chat.models.descriptions.modelsLabSora2",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"], // updated: 2026-04-03 from video-gen-deterministic
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SORA_2,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "sora-2",
        creditCostPerSecond: 12.5, // updated: 2026-03-31 from modelslab.com
        supportedAspectRatios: ["16:9"], // updated: 2026-07-10 from openrouter.ai
        supportedResolutions: ["720p"], // updated: 2026-11-15 from modelslab.com
        generateAudio: true, // updated: 2026-11-15 from modelslab.com (synced audio)
        minDurationSeconds: 4, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 12, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["4", "8", "12"], // updated: 2026-11-15 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.SORA_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "sora-2",
        creditCostPerSecond: 20.0441, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 12,
        supportedDurations: ["4", "8", "12"],
        supportedResolutions: ["720p"],
        supportedAspectRatios: ["16:9"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.SORA_2_PRO]: {
    enabled: false, // OpenAI shut down the Sora API on 2026-09-24.
    name: "Sora 2 Pro",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "openAI",
    description: "chat.models.descriptions.modelsLabSora2Pro",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"], // updated: 2026-04-03 from video-gen-deterministic
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SORA_2_PRO,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "sora-2-pro-t2v",
        // 1280x720 base rate; the 1080p sizes (x2.4) are not requested by this route.
        creditCostPerSecond: 36, // updated: 2026-03-31 from modelslab.com
        supportedAspectRatios: ["16:9"], // updated: 2026-07-02 from modelslab.com
        supportedResolutions: ["720p"], // updated: 2026-11-15 from modelslab.com
        generateAudio: true, // updated: 2026-11-15 from modelslab.com (synced audio)
        minDurationSeconds: 4, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 12, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["4", "8", "12"], // updated: 2026-11-15 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.SORA_2_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "sora-2-pro",
        creditCostPerSecond: 57.7269, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 12,
        supportedDurations: ["4", "8", "12"],
        supportedResolutions: ["720p"],
        supportedAspectRatios: ["16:9"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.GEN4_ALEPH]: {
    name: "Gen4 Aleph",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "runway",
    description: "chat.models.descriptions.modelsLabGen4Aleph",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "video"], // updated: 2026-11-15 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.GEN4_ALEPH,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "gen4_aleph",
        creditCostPerSecond: 18, // updated: 2026-03-31 from modelslab.com
        sourceMedia: ["video"], // ModelsLab init_video (required): edits existing footage
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "69:52",
          "1:1",
          "52:69",
          "33:14",
          "53:30",
          "4:3",
        ], // updated: 2026-11-09 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.GEN4_ALEPH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gen4-aleph",
        creditCostPerSecond: 28.8635, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "69:52",
          "1:1",
          "52:69",
          "33:14",
          "53:30",
          "4:3",
        ],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.LIPSYNC_2]: {
    name: "Lipsync 2",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "sync",
    description: "chat.models.descriptions.modelsLabLipsync2",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "video", "audio"], // updated: 2026-11-15 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.LIPSYNC_2,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "lipsync-2",
        creditCostPerSecond: 7, // updated: 2026-03-31 from modelslab.com
        sourceMedia: ["video", "audio"], // ModelsLab init_video + init_audio (both required)
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.LIPSYNC_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "lipsync-2",
        creditCostPerSecond: 11.2247, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      streaming: false,
    },
  },

  [VideoGenModelId.GROK_T2V]: {
    name: "Grok T2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xai",
    description: "chat.models.descriptions.modelsLabGrokT2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.GROK_T2V,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-imagine-video",
        creditCostPerSecond: 7, // updated: 2026-07-10 from openrouter.ai
        supportedSizes: [
          "854x480",
          "1280x720",
          "480x854",
          "720x1280",
          "480x480",
          "720x720",
          "640x480",
          "960x720",
          "480x640",
          "720x960",
          "720x480",
          "1080x720",
          "480x720",
          "720x1080",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-07-10 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 1, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["480p", "720p"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
        ], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "480p": 5, "720p": 7 }, // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.GROK_T2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "grok-t2v",
        creditCostPerSecond: 8.4, // updated: 2026-12-01 from modelslab.com (720p tariff; 480p is 6)
        supportedResolutions: ["720p"], // updated: 2026-07-10 from modelslab.com
        minDurationSeconds: 1, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 15, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["1", "15"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.GROK_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-t2v",
        creditCostPerSecond: 12.7288, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 1,
        maxDurationSeconds: 15,
        supportedDurations: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["480p", "720p"],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
        ],
        supportedSizes: [
          "854x480",
          "1280x720",
          "480x854",
          "720x1280",
          "480x480",
          "720x720",
          "640x480",
          "960x720",
          "480x640",
          "720x960",
          "720x480",
          "1080x720",
          "480x720",
          "720x1080",
        ],
        pricingByResolution: { "480p": 9.092, "720p": 12.7288 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    // LEGACY 2026-11-13: superseded by Grok Imagine Video 1.5 Lite (newer, cheaper per second).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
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

  [VideoGenModelId.GROK_I2V]: {
    name: "Grok I2V",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xai",
    description: "chat.models.descriptions.modelsLabGrokI2V",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-04-03 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.GROK_I2V,
        apiProvider: ApiProvider.MODELSLAB,
        providerModel: "grok-i2v",
        requiresFrameImage: true, // ModelsLab image-to-video route
        creditCostPerSecond: 8.4, // updated: 2026-12-01 from modelslab.com (720p tariff; 480p is 6)
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from modelslab.com
        minDurationSeconds: 1, // updated: 2026-04-04 from modelslab.com
        maxDurationSeconds: 15, // updated: 2026-04-04 from modelslab.com
        supportedDurations: ["1", "15"], // updated: 2026-07-10 from modelslab.com
        supportedResolutions: ["HD"], // updated: 2026-07-10 from modelslab.com
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.GROK_I2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-i2v",
        creditCostPerSecond: 13.4696, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 1,
        maxDurationSeconds: 15,
        supportedDurations: ["1", "15"],
        supportedResolutions: ["HD"],
      },
    ],
    // LEGACY 2026-11-13: superseded by Grok Imagine Video 1.5 Lite (newer, cheaper per second).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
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

  // ── OpenRouter-only models ─────────────────────────────────────────────────

  [VideoGenModelId.KLING_V3_STD_T2V]: {
    name: "Kling 3.0 Std",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.klingV30Std",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"],
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_V3_STD_T2V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-v3-std-t2v",
        creditCostPerSecond: 16.38, // updated: 2026-11-15 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3,
        maxDurationSeconds: 15,
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["720p"],
        supportedAspectRatios: ["16:9", "9:16", "1:1"],
        supportedSizes: ["1280x720", "720x1280", "720x720"],
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.KLING_VIDEO_O1]: {
    name: "Kling Video O1",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "klingai",
    description: "chat.models.descriptions.klingVideoO1",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"],
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.KLING_VIDEO_O1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kling-video-o1",
        creditCostPerSecond: 14.56, // updated: 2026-11-09 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 10,
        supportedDurations: ["5", "10"],
        supportedResolutions: ["720p"],
        supportedAspectRatios: ["16:9", "9:16", "1:1"],
        supportedSizes: ["1280x720", "720x1280", "720x720"],
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.VEO_3_1_LITE]: {
    name: "Veo 3.1 Lite",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.veo31Lite",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.VEO_3_1_LITE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/veo-3.1-lite",
        creditCostPerSecond: 8, // updated: 2026-07-10 from openrouter.ai
        allowedPassthroughParameters: [
          "personGeneration",
          "aspectRatio",
          "negativePrompt",
          "conditioningScale",
          "enhancePrompt",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: ["1280x720", "720x1280", "1920x1080", "1080x1920"], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 8, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: ["4", "6", "8"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "720p": 5, "1080p": 8 }, // updated: 2026-11-15 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.VEO_3_1_LITE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "veo-3-1-lite",
        creditCostPerSecond: 14.5472, // updated: 2026-12-04 from unbottled.ai
        pricingByResolution: { "720p": 9.092, "1080p": 14.5472 }, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 8,
        supportedDurations: ["4", "6", "8"],
        supportedResolutions: ["720p", "1080p"],
        supportedAspectRatios: ["16:9", "9:16"],
        supportedSizes: ["1280x720", "720x1280", "1920x1080", "1080x1920"],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2]: {
    name: "Seedance 2.0",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance2",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance/seedance-2.0",
        creditCostPerSecond: 15.12, // updated: 2026-11-08 from openrouter.ai video_tokens (24fps, 720p)
        pricingByResolution: {
          "480p": 6.7252,
          "720p": 15.12,
          "1080p": 37.422,
          "4K": 77.76,
        }, // updated: 2026-11-09 from openrouter.ai
        allowedPassthroughParameters: ["watermark", "req_key"], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [
          "480x480",
          "480x640",
          "480x854",
          "640x480",
          "854x480",
          "1120x480",
          "720x720",
          "720x960",
          "720x1280",
          "720x1680",
          "960x720",
          "1280x720",
          "1680x720",
          "1080x1080",
          "1080x1440",
          "1080x1920",
          "1440x1080",
          "1920x1080",
          "2520x1080",
          "3840x2160",
          "2160x3840",
          "2160x2160",
          "2880x2160",
          "2160x2880",
          "5040x2160",
        ], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["480p", "720p", "1080p", "4K"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: [
          "1:1",
          "3:4",
          "9:16",
          "4:3",
          "16:9",
          "21:9",
          "9:21",
        ], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.SEEDANCE_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "seedance-2",
        creditCostPerSecond: 27.4942, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 15,
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["480p", "720p", "1080p", "4K"],
        supportedAspectRatios: [
          "1:1",
          "3:4",
          "9:16",
          "4:3",
          "16:9",
          "21:9",
          "9:21",
        ],
        supportedSizes: [
          "480x480",
          "480x640",
          "480x854",
          "640x480",
          "854x480",
          "1120x480",
          "720x720",
          "720x960",
          "720x1280",
          "720x1680",
          "960x720",
          "1280x720",
          "1680x720",
          "1080x1080",
          "1080x1440",
          "1080x1920",
          "1440x1080",
          "1920x1080",
          "2520x1080",
          "3840x2160",
          "2160x3840",
          "2160x2160",
          "2880x2160",
          "2160x2880",
          "5040x2160",
        ],
        pricingByResolution: {
          "480p": 12.2291,
          "720p": 27.4942,
          "1080p": 68.048,
          "4K": 141.3985,
        }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_FAST]: {
    name: "Seedance 2.0 Fast",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance2Fast",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_FAST,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance/seedance-2.0-fast",
        creditCostPerSecond: 12.096, // updated: 2026-11-26 from openrouter.ai video_tokens $0.0000056 (24fps, 720p)
        pricingByResolution: { "480p": 5.3803, "720p": 12.096 }, // updated: 2026-11-26 from openrouter.ai
        allowedPassthroughParameters: ["watermark", "req_key"], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [
          "480x480",
          "480x640",
          "480x854",
          "640x480",
          "854x480",
          "1120x480",
          "720x720",
          "720x960",
          "720x1280",
          "720x1680",
          "960x720",
          "1280x720",
          "1680x720",
        ], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-07-10 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["480p", "720p"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: [
          "1:1",
          "3:4",
          "9:16",
          "4:3",
          "16:9",
          "21:9",
          "9:21",
        ], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.SEEDANCE_2_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "seedance-2-fast",
        creditCostPerSecond: 21.9954, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 15,
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["480p", "720p"],
        supportedAspectRatios: [
          "1:1",
          "3:4",
          "9:16",
          "4:3",
          "16:9",
          "21:9",
          "9:21",
        ],
        supportedSizes: [
          "480x480",
          "480x640",
          "480x854",
          "640x480",
          "854x480",
          "1120x480",
          "720x720",
          "720x960",
          "720x1280",
          "720x1680",
          "960x720",
          "1280x720",
          "1680x720",
        ],
        pricingByResolution: { "480p": 9.7836, "720p": 21.9954 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.HAPPYHORSE_1_1]: {
    name: "HappyHorse 1.1",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.happyhorse11",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAPPYHORSE_1_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "alibaba/happyhorse-1.1",
        creditCostPerSecond: 9.88, // updated: 2026-07-10 from openrouter.ai
        supportedSizes: [
          "1280x720",
          "720x1280",
          "720x720",
          "960x720",
          "720x960",
          "1680x720",
          "720x1680",
          "1920x1080",
          "1080x1920",
          "1080x1080",
          "1440x1080",
          "1080x1440",
          "2520x1080",
          "1080x2520",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-07-10 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 3, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "21:9",
          "9:21",
        ], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "720p": 9.88, "1080p": 12.78 }, // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAPPYHORSE_1_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "happyhorse-1-1",
        creditCostPerSecond: 17.9658, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3,
        maxDurationSeconds: 15,
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["720p", "1080p"],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "21:9",
          "9:21",
        ],
        supportedSizes: [
          "1280x720",
          "720x1280",
          "720x720",
          "960x720",
          "720x960",
          "1680x720",
          "720x1680",
          "1920x1080",
          "1080x1920",
          "1080x1080",
          "1440x1080",
          "1080x1440",
          "2520x1080",
          "1080x2520",
        ],
        pricingByResolution: { "720p": 17.9658, "1080p": 23.2391 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.HAPPYHORSE_1_0]: {
    name: "HappyHorse 1.0",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.happyhorse10",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-07-10 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAPPYHORSE_1_0,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "alibaba/happyhorse-1.0",
        creditCostPerSecond: 9.88, // updated: 2026-07-10 from openrouter.ai
        supportedSizes: [
          "1280x720",
          "720x1280",
          "720x720",
          "960x720",
          "720x960",
          "1680x720",
          "720x1680",
          "1920x1080",
          "1080x1920",
          "1080x1080",
          "1440x1080",
          "1080x1440",
          "2520x1080",
          "1080x2520",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-07-10 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-07-10 from openrouter.ai
        minDurationSeconds: 3, // updated: 2026-07-10 from openrouter.ai
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p"], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "21:9",
          "9:21",
        ], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "720p": 9.88, "1080p": 16.94 }, // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
      },
      {
        id: VideoGenModelId.HAPPYHORSE_1_0,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "happyhorse-1-0",
        creditCostPerSecond: 17.9658, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3,
        maxDurationSeconds: 15,
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["720p", "1080p"],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "21:9",
          "9:21",
        ],
        supportedSizes: [
          "1280x720",
          "720x1280",
          "720x720",
          "960x720",
          "720x960",
          "1680x720",
          "720x1680",
          "1920x1080",
          "1080x1920",
          "1080x1080",
          "1440x1080",
          "1080x1440",
          "2520x1080",
          "1080x2520",
        ],
        pricingByResolution: { "720p": 17.9658, "1080p": 30.8037 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.HAILUO_3]: {
    enabled: false, // 2026-11-27: only route is OpenRouter, which needs MiniMax BYOK (never BYOK); re-enable with a direct MiniMax/fal route
    name: "Hailuo 3",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "miniMax",
    description: "chat.models.descriptions.hailuo3",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-09 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.HAILUO_3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/hailuo-3",
        creditCostPerSecond: 13, // updated: 2026-08-16 from openrouter-api ($0.13/sec → 13 credits)
        allowedPassthroughParameters: ["aigc_watermark"], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["2K"], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 6,
        minDurationSeconds: 5, // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-09 from openrouter.ai
        supportedDurations: [
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
      },
      {
        id: VideoGenModelId.HAILUO_3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hailuo-3",
        creditCostPerSecond: 23.6392, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 6,
        minDurationSeconds: 5,
        maxDurationSeconds: 15,
        supportedDurations: [
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["2K"],
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
        supportedSizes: [],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_5]: {
    name: "Seedance 2.5",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance25",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-09 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance/seedance-2.5",
        creditCostPerSecond: 23.112, // updated: 2026-11-09 from openrouter.ai
        allowedPassthroughParameters: ["watermark", "req_key", "output_format"], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["480p", "720p"], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "480p": 10.28, "720p": 23.112 }, // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [
          "854x480",
          "752x560",
          "640x640",
          "560x752",
          "480x854",
          "992x432",
          "1280x720",
          "1112x834",
          "960x960",
          "834x1112",
          "720x1280",
          "1470x630",
        ], // updated: 2026-11-09 from openrouter.ai
        supportedAspectRatios: ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9"], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4, // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 30, // updated: 2026-11-09 from openrouter.ai
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ], // updated: 2026-11-09 from openrouter.ai
      },
      {
        id: VideoGenModelId.SEEDANCE_2_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "seedance-2.5",
        creditCostPerSecond: 42.0268, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 30,
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ],
        supportedResolutions: ["480p", "720p"],
        supportedAspectRatios: ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9"],
        supportedSizes: [
          "854x480",
          "752x560",
          "640x640",
          "560x752",
          "480x854",
          "992x432",
          "1280x720",
          "1112x834",
          "960x960",
          "834x1112",
          "720x1280",
          "1470x630",
        ],
        pricingByResolution: { "480p": 18.6932, "720p": 42.0268 }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.FLUX_3_VIDEO]: {
    enabled: false, // auto-disabled: price not verified
    name: "Flux 3 Video",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "blackForestLabs",
    description: "chat.models.descriptions.flux3Video",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-09 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.FLUX_3_VIDEO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "black-forest-labs/flux-3-video",
        creditCostPerSecond: 17, // updated: 2026-08-16 from openrouter-api ($0.17/sec → 17 credits)
        pricingByResolution: { "720p": 17, "1080p": 29, "2K": 28, "4K": 41 }, // updated: 2026-11-15 from openrouter.ai
        allowedPassthroughParameters: ["safety_tolerance", "version", "draft"], // updated: 2026-11-09 from openrouter.ai
        generateAudio: true, // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["720p", "1080p", "2K", "4K"], // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5, // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 20, // updated: 2026-11-09 from openrouter.ai
        supportedDurations: [
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
        ], // updated: 2026-11-09 from openrouter.ai
      },
      {
        id: VideoGenModelId.FLUX_3_VIDEO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "flux-3-video",
        creditCostPerSecond: 30.9128, // updated: 2026-12-04 from unbottled.ai
        pricingByResolution: {
          "720p": 30.9128,
          "1080p": 52.7335,
          "2K": 50.9151,
          "4K": 74.5543,
        }, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 5,
        maxDurationSeconds: 20,
        supportedDurations: [
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
        ],
        supportedResolutions: ["720p", "1080p", "2K", "4K"],
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
        supportedSizes: [],
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.GROK_IMAGINE_VIDEO_1_5]: {
    name: "Grok Imagine Video 1.5",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xAI",
    description: "chat.models.descriptions.grokImagineVideo15",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-09 from video-gen-deterministic
    providers: [
      {
        id: VideoGenModelId.GROK_IMAGINE_VIDEO_1_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-imagine-video-1.5",
        creditCostPerSecond: 14, // updated: 2026-11-09 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-11-09 from openrouter.ai
        supportedResolutions: ["480p", "720p", "1080p"], // updated: 2026-11-09 from openrouter.ai
        pricingByResolution: { "480p": 8, "720p": 14, "1080p": 25 }, // updated: 2026-11-09 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
        ], // updated: 2026-11-09 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 1, // updated: 2026-11-09 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-09 from openrouter.ai
        supportedDurations: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-09 from openrouter.ai
      },
      {
        id: VideoGenModelId.GROK_IMAGINE_VIDEO_1_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-imagine-video-1.5",
        creditCostPerSecond: 25.4576, // updated: 2026-12-04 from unbottled.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 1,
        maxDurationSeconds: 15,
        supportedDurations: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ],
        supportedResolutions: ["480p", "720p", "1080p"],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
        ],
        supportedSizes: [],
        pricingByResolution: {
          "480p": 14.5472,
          "720p": 25.4576,
          "1080p": 45.4599,
        }, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  // ── Media refresh 2026-11-13 ──────────────────────────────────────────────

  [VideoGenModelId.GEMINI_OMNI_1_2_FLASH]: {
    name: "Gemini Omni 1.2 Flash",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "google",
    description: "chat.models.descriptions.geminiOmni12Flash",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.GEMINI_OMNI_1_2_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-omni-1.2-flash",
        creditCostPerSecond: 10.4256, // updated: 2026-11-13 from openrouter.ai ($0.104256/s 1080p with audio)
        pricingByResolution: {
          "360p": 2.3172,
          "720p": 6.9504,
          "1080p": 10.4256,
          "4K": 20.8512,
        }, // updated: 2026-11-15 from openrouter.ai
        allowedPassthroughParameters: ["task"], // updated: 2026-11-13 from openrouter.ai
        generateAudio: true, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["720p", "1080p", "4K", "360p"], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: [
          "1280x720",
          "720x1280",
          "1920x1080",
          "1080x1920",
          "3840x2160",
          "2160x3840",
          "640x360",
          "360x640",
        ], // updated: 2026-11-13 from openrouter.ai
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 3, // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: [
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-13 from openrouter.ai
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.GROK_IMAGINE_VIDEO_1_5_LITE]: {
    name: "Grok Imagine Video 1.5 Lite",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "xAI",
    description: "chat.models.descriptions.grokImagineVideo15Lite",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.GROK_IMAGINE_VIDEO_1_5_LITE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-imagine-video-1.5-lite",
        creditCostPerSecond: 3, // updated: 2026-11-13 from openrouter.ai ($0.03/s 720p)
        pricingByResolution: { "480p": 2, "720p": 3, "1080p": 14 }, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["480p", "720p", "1080p"], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: [
          "16:9",
          "9:16",
          "1:1",
          "4:3",
          "3:4",
          "3:2",
          "2:3",
        ], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 1, // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-13 from openrouter.ai
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.WAN_3_0]: {
    name: "Wan 3.0",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "alibaba",
    description: "chat.models.descriptions.wan30",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.WAN_3_0,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "alibaba/wan-3.0",
        creditCostPerSecond: 10, // updated: 2026-11-13 from openrouter.ai ($0.10/s 720p)
        pricingByResolution: { "480p": 5, "720p": 10, "1080p": 20 }, // updated: 2026-11-13 from openrouter.ai
        generateAudio: true, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["480p", "720p", "1080p"], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: ["16:9", "4:3", "1:1", "3:4", "9:16"], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 2, // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 30, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: [
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ], // updated: 2026-11-13 from openrouter.ai
      },
    ],
    utilities: [ModelUtility.VIDEO_GEN, ModelUtility.CREATIVE],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_MINI]: {
    name: "Seedance 2.0 Mini",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance2Mini",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_MINI,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "bytedance/seedance-2.0-mini",
        creditCostPerSecond: 7.56, // updated: 2026-11-13 from openrouter.ai video_tokens (24fps, 720p)
        pricingByResolution: { "480p": 3.3626, "720p": 7.56 }, // updated: 2026-11-13 from openrouter.ai
        allowedPassthroughParameters: [
          "watermark",
          "req_key",
          "return_last_frame",
        ], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: [
          "480x480",
          "480x640",
          "480x854",
          "640x480",
          "854x480",
          "1120x480",
          "720x720",
          "720x960",
          "720x1280",
          "720x1680",
          "960x720",
          "1280x720",
          "1680x720",
        ], // updated: 2026-11-13 from openrouter.ai
        generateAudio: true, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-13 from openrouter.ai
        minDurationSeconds: 4, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["480p", "720p"], // updated: 2026-11-13 from openrouter.ai
        supportedAspectRatios: [
          "1:1",
          "3:4",
          "9:16",
          "4:3",
          "16:9",
          "21:9",
          "9:21",
        ], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 5,
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_5_FLASH]: {
    name: "Seedance 2.5 Flash",
    commercialUse: commercialUse.unclear(CommercialUseReason.HOST_PERSONAL_USE),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance25Flash",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-17 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-17 from venice.ai
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_5_FLASH,
        apiProvider: ApiProvider.VENICE_AI,
        // Text-to-video id; the provider swaps in
        // seedance-2-5-flash-image-to-video-basic when a seed image is sent
        // (same price, https://api.venice.ai/api/v1/video/quote 2026-12-03).
        providerModel: "seedance-2-5-flash-text-to-video-basic",
        // Venice bills linearly per second, audio on or off: 480p $0.055/s
        // (10s quote $0.55), 720p $0.123/s (10s quote $1.23; 720p is Venice's
        // default when no resolution is sent).
        // Source: POST https://api.venice.ai/api/v1/video/quote (2026-12-06).
        creditCostPerSecond: 12.3, // updated: 2026-12-06 from https://api.venice.ai/api/v1/video/quote
        pricingByResolution: { "480p": 5.5, "720p": 12.3 }, // updated: 2026-12-06 from https://api.venice.ai/api/v1/video/quote
        generateAudio: true, // updated: 2026-11-17 from venice.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-11-17 from venice.ai
        supportedResolutions: ["480p", "720p"], // updated: 2026-11-17 from venice.ai
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], // updated: 2026-11-17 from venice.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 4, // updated: 2026-11-17 from venice.ai
        maxDurationSeconds: 30, // updated: 2026-11-17 from venice.ai
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ], // updated: 2026-11-17 from venice.ai
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_5_UNCENSORED]: {
    // AI/ML API publishes no machine-readable price: the rates below are
    // hand-kept, so the price updater must not auto-disable the model.
    enabledWithoutPrice: true,
    name: "Seedance 2.5 Uncensored",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance25Uncensored",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    // Text only until a data-URI first frame is verified on AI/ML API (the
    // trial animated public image URLs only).
    inputs: ["text"],
    outputs: ["video"],
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_5_UNCENSORED,
        apiProvider: ApiProvider.AIMLAPI,
        providerModel: "aimlapi/seedance-2.5-uncensored",
        // Hand-kept: AI/ML API's /v1/models lists no price. Source: real
        // meta.usage.usd_spent of the paid trial, equal to the balance delta,
        // 2026-12-06 (scratchpad/providers/trials-1206): 5 s 480p $0.5695
        // ($0.1139/s), 5 s 720p $1.225 ($0.245/s), audio off.
        creditCostPerSecond: 11.39, // 480p, the default this route sends
        pricingByResolution: { "480p": 11.39, "720p": 24.5 },
        generateAudio: false,
        supportedResolutions: ["480p", "720p"],
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 30,
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ],
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.ADULT_IMPLIED,
      ModelUtility.CREATIVE,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.SEEDANCE_2_5_FLASH_UNCENSORED]: {
    // Hand-kept price (see SEEDANCE_2_5_UNCENSORED).
    enabledWithoutPrice: true,
    name: "Seedance 2.5 Flash Uncensored",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "byteDanceSeed",
    description: "chat.models.descriptions.seedance25FlashUncensored",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text"],
    outputs: ["video"],
    providers: [
      {
        id: VideoGenModelId.SEEDANCE_2_5_FLASH_UNCENSORED,
        apiProvider: ApiProvider.AIMLAPI,
        providerModel: "aimlapi/seedance-2.5-flash-uncensored",
        // Hand-kept: AI/ML API's /v1/models lists no price. Source: real
        // meta.usage.usd_spent of the paid trial, 2026-12-06: 5 s 480p
        // $0.42 ($0.084/s), audio off. 720p is not priced yet, so not offered.
        creditCostPerSecond: 8.4,
        pricingByResolution: { "480p": 8.4 },
        generateAudio: false,
        supportedResolutions: ["480p"],
        defaultDurationSeconds: 5,
        minDurationSeconds: 4,
        maxDurationSeconds: 30,
        supportedDurations: [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
          "24",
          "25",
          "26",
          "27",
          "28",
          "29",
          "30",
        ],
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.UNCENSORED,
      ModelUtility.ADULT_IMPLIED,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.HAILUO_3_MAX]: {
    enabled: false, // 2026-11-27: only route is OpenRouter, which needs MiniMax BYOK (never BYOK); re-enable with a direct MiniMax/fal route
    name: "Hailuo 3 Max",
    commercialUse: commercialUse.unclear(CommercialUseReason.TERMS_UNCONFIRMED),
    by: "miniMax",
    description: "chat.models.descriptions.hailuo3Max",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.HAILUO_3_MAX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/hailuo-3-max",
        creditCostPerSecond: 8, // updated: 2026-11-13 from openrouter.ai ($0.08/s 768p, $0.05/s 480p)
        allowedPassthroughParameters: ["aigc_watermark"], // updated: 2026-11-13 from openrouter.ai
        generateAudio: false, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame", "last_frame"], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["768p", "480p"], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: [],
        supportedAspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 6,
        minDurationSeconds: 5, // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 15, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: [
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
        ], // updated: 2026-11-13 from openrouter.ai
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },

  [VideoGenModelId.RUNWAY_GEN_4_5]: {
    name: "Runway Gen-4.5",
    commercialUse: commercialUse.allowed(CommercialUseReason.PROVIDER_TERMS),
    by: "runway",
    description: "chat.models.descriptions.runwayGen45",
    parameterCount: undefined,
    contextWindow: 0,
    icon: "video",
    inputs: ["text", "image"], // updated: 2026-11-13 from video-gen-provider-routes
    outputs: ["video"], // updated: 2026-11-13 from openrouter.ai
    providers: [
      {
        id: VideoGenModelId.RUNWAY_GEN_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "runway/gen-4.5",
        creditCostPerSecond: 12, // updated: 2026-11-13 from openrouter.ai ($0.12/s)
        allowedPassthroughParameters: ["contentModeration"], // updated: 2026-11-13 from openrouter.ai
        generateAudio: false, // updated: 2026-11-13 from openrouter.ai
        supportedFrameImages: ["first_frame"], // updated: 2026-11-13 from openrouter.ai
        supportedResolutions: ["720p"], // updated: 2026-11-13 from openrouter.ai
        supportedSizes: ["1280x720", "720x1280"], // updated: 2026-11-13 from openrouter.ai
        supportedAspectRatios: ["16:9", "9:16"], // updated: 2026-11-13 from openrouter.ai
        defaultDurationSeconds: 5,
        minDurationSeconds: 2, // updated: 2026-11-13 from openrouter.ai
        maxDurationSeconds: 10, // updated: 2026-11-13 from openrouter.ai
        supportedDurations: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], // updated: 2026-11-13 from openrouter.ai
      },
    ],
    utilities: [
      ModelUtility.VIDEO_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, streaming: false },
  },
};

export type VideoGenModelOption = ModelOptionVideoBased & {
  id: VideoGenModelId;
};

function buildVideoGenOption(
  modelId: VideoGenModelId,
  def: ModelDefinition,
  provider: ModelProviderConfigVideoBased,
): VideoGenModelOption {
  const p = provider satisfies ModelProviderConfigVideoBased;
  return {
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
    inputs: videoRouteInputs(def, provider),
    outputs: def.outputs,
    voiceMeta: def.voiceMeta,
    commercialUse: def.commercialUse,
    creditCostPerSecond: p.creditCostPerSecond,
    defaultDurationSeconds: p.defaultDurationSeconds,
    supportedDurations: p.supportedDurations,
    maxDurationSeconds: p.maxDurationSeconds,
    minDurationSeconds: p.minDurationSeconds,
    supportedResolutions: p.supportedResolutions,
    supportedAspectRatios: p.supportedAspectRatios,
    pricingByResolution: p.pricingByResolution,
    supportedFrameImages: p.supportedFrameImages,
    generateAudio: p.generateAudio,
  };
}

// ============================================================
// VIDEO GEN INPUT MODALITIES
// ============================================================

/**
 * Whether a provider route reports reference-image input. The price updater
 * writes provider data into `supportedFrameImages` (OpenRouter
 * `supported_frame_images`, ModelsLab `init_image`). UNBOTTLED routes forward
 * the request to another instance and report nothing of their own.
 */
export function videoRouteReportsImage(provider: ModelProviderConfig): boolean {
  return (
    provider.apiProvider !== ApiProvider.UNBOTTLED &&
    "supportedFrameImages" in provider &&
    (provider.supportedFrameImages?.length ?? 0) > 0
  );
}

/**
 * True when the model cannot generate without a first frame: every direct
 * route is image-to-video only. Relay rows inherit it (the cloud's route needs
 * the image too).
 */
export function videoModelRequiresImage(def: ModelDefinition): boolean {
  const direct = def.providers.filter(
    (provider) => provider.apiProvider !== ApiProvider.UNBOTTLED,
  );
  return (
    direct.length > 0 &&
    direct.every(
      (provider) =>
        "requiresFrameImage" in provider &&
        provider.requiresFrameImage === true,
    )
  );
}

/** videoModelRequiresImage by model id (false for unknown ids). */
export function videoGenModelRequiresImage(modelId: string): boolean {
  const id = Object.values(VideoGenModelId).find((value) => value === modelId);
  return (
    id !== undefined && videoModelRequiresImage(videoGenModelDefinitions[id])
  );
}

/**
 * A video model's `inputs`: text, plus image when any of its routes takes a
 * reference image, plus the existing media (video, audio) a route edits.
 * `frameOverrides` (providerModel → accepts image) carries fresh provider data
 * that is not in the definitions yet (price updater run).
 */
export function deriveVideoModelInputs(
  def: ModelDefinition,
  frameOverrides: ReadonlyMap<string, boolean> = new Map(),
): Modality[] {
  const acceptsImage = def.providers.some((provider) => {
    if (provider.apiProvider === ApiProvider.UNBOTTLED) {
      return false;
    }
    return (
      frameOverrides.get(provider.providerModel) ??
      videoRouteReportsImage(provider)
    );
  });
  const inputs: Modality[] = acceptsImage ? ["text", "image"] : ["text"];
  for (const media of ["video", "audio"] as const) {
    const edited = def.providers.some(
      (provider) =>
        provider.apiProvider !== ApiProvider.UNBOTTLED &&
        "sourceMedia" in provider &&
        provider.sourceMedia?.includes(media) === true,
    );
    if (edited) {
      inputs.push(media);
    }
  }
  return inputs;
}

/**
 * Inputs of one (model, provider) route. A model can take images on one route
 * and be text-only on another (e.g. Wan 2.7: OpenRouter takes frames, the
 * ModelsLab t2v endpoint does not), so the resolver must not hand an image to
 * a text-only route. UNBOTTLED inherits the model's inputs: the remote
 * instance resolves its own image-capable route.
 */
function videoRouteInputs(
  def: ModelDefinition,
  provider: ModelProviderConfigVideoBased,
): Modality[] {
  if (
    provider.apiProvider === ApiProvider.UNBOTTLED ||
    videoRouteReportsImage(provider)
  ) {
    return def.inputs;
  }
  return def.inputs.filter((m) => m !== "image");
}

// ============================================================
// VIDEO GEN MODEL RESOLUTION
// ============================================================

export function isRetiredVideoModel(modelId: VideoGenModelId): boolean {
  return (
    modelId === VideoGenModelId.SORA_2 || modelId === VideoGenModelId.SORA_2_PRO
  );
}

/**
 * All (model, provider) combinations sorted cheapest-first.
 * Used by filterVideoGenModels for env-aware provider selection.
 */
function buildVideoGenModelOptionsPool(): VideoGenModelOption[] {
  const pool: VideoGenModelOption[] = [];
  for (const modelId of Object.values(VideoGenModelId)) {
    if (isRetiredVideoModel(modelId)) {
      continue;
    }
    const def = videoGenModelDefinitions[modelId];
    const sortedProviders = [...def.providers].toSorted(
      (a, b) => getProviderPrice(a) - getProviderPrice(b),
    );
    for (const provider of sortedProviders) {
      if (
        provider.creditCostPerSecond !== undefined &&
        provider.defaultDurationSeconds !== undefined &&
        isProviderSellable(def, provider)
      ) {
        pool.push(
          buildVideoGenOption(
            modelId,
            def,
            provider satisfies ModelProviderConfigVideoBased,
          ),
        );
      }
    }
  }
  return pool;
}

const videoGenModelOptionsPool: VideoGenModelOption[] =
  buildVideoGenModelOptionsPool();

const videoGenModelOptionsIndex: Partial<
  Record<VideoGenModelId, VideoGenModelOption>
> = buildModelOptionsIndex(videoGenModelOptionsPool) as Partial<
  Record<VideoGenModelId, VideoGenModelOption>
>;

export const videoGenModelOptions: VideoGenModelOption[] = Object.values(
  videoGenModelOptionsIndex,
).filter((m): m is VideoGenModelOption => m !== undefined);

export function getVideoGenModelById(
  modelId: VideoGenModelId,
): VideoGenModelOption | undefined {
  return videoGenModelOptionsIndex[modelId];
}

// ============================================================
// VIDEO GEN MODEL SELECTION SCHEMA
// ============================================================

const videoGenManualModelSelectionSchema = z
  .object({
    selectionType: z.literal(ModelSelectionType.MANUAL),
    manualModelId: z.enum(VideoGenModelId),
  })
  .merge(sharedFilterPropsSchema);
export type VideoGenManualModelSelection = z.infer<
  typeof videoGenManualModelSelectionSchema
>;

/**
 * Video-gen selection — explicit union + `z.ZodType<...>` annotation pins
 * `z.output` to the named type so consumers resolve it shallowly instead of
 * re-deriving the discriminated union (exceeds TS's instantiation-depth limit).
 */
export type VideoGenModelSelection =
  | VideoGenManualModelSelection
  | FiltersModelSelection;

export const videoGenModelSelectionSchema: z.ZodType<VideoGenModelSelection> =
  z.discriminatedUnion("selectionType", [
    videoGenManualModelSelectionSchema,
    filtersSelectionSchema,
  ]);

export function filterVideoGenModels(
  selection: VideoGenModelSelection | null | undefined,
  user: JwtPayloadType,
  availability: AgentEnvAvailability,
): VideoGenModelOption[] {
  const pool = availability.unbottledForce
    ? videoGenModelOptionsPool.filter(
        (m) => m.apiProvider === ApiProvider.UNBOTTLED,
      )
    : videoGenModelOptionsPool;
  return filterRoleModels(pool, selection, user, availability);
}

export function getBestVideoGenModel(
  selection: VideoGenModelSelection,
  user: JwtPayloadType,
  availability: AgentEnvAvailability,
): VideoGenModelOption | null {
  return filterVideoGenModels(selection, user, availability)[0] ?? null;
}

/**
 * Capability guard for a request with reference images: returns the route to
 * run it on, or null when no route can take an image (caller rejects).
 * - requested route takes images → it is used as-is
 * - same model, other route takes images → that route (cheapest first)
 * - otherwise the cheapest image-capable model (the model field is hidden
 *   from the AI, so a t2v default cannot be corrected upstream)
 */
export function resolveVideoGenRouteForImageInput(
  requested: VideoGenModelOption,
): VideoGenModelOption | null {
  if (requested.inputs.includes("image")) {
    return requested;
  }
  // Admin-only routes are never a silent substitute for a user's request.
  const imageRoutes = videoGenModelOptionsPool.filter(
    (m) => m.inputs.includes("image") && !m.adminOnly,
  );
  const sameModel = imageRoutes.find((m) => m.id === requested.id);
  if (sameModel) {
    return sameModel;
  }
  return (
    imageRoutes.toSorted(
      (a, b) => a.creditCostPerSecond - b.creditCostPerSecond,
    )[0] ?? null
  );
}

/**
 * Clip length a request actually runs at: clamped to the route's min/max,
 * then snapped to the nearest listed duration when the route lists them.
 * Shared by the generator (billing) and the public price tables.
 */
export function resolveVideoClipSeconds(
  route: Pick<
    VideoGenModelOption,
    "minDurationSeconds" | "maxDurationSeconds" | "supportedDurations"
  >,
  requestedSeconds: number,
): number {
  const clamped = Math.min(
    Math.max(requestedSeconds, route.minDurationSeconds ?? 0),
    route.maxDurationSeconds ?? Infinity,
  );
  const supported = route.supportedDurations?.map(Number) ?? [];
  if (supported.length === 0 || supported.includes(clamped)) {
    return clamped;
  }
  return supported.reduce((prev, curr) =>
    Math.abs(curr - clamped) < Math.abs(prev - clamped) ? curr : prev,
  );
}

/**
 * OpenRouter bills a video job that the upstream rejects after generating it,
 * and users are never charged for a failed job, so the delivered clips of the
 * same route carry that cost. Keyed by providerModel prefix.
 * - xAI Grok Imagine Video: OpenRouter /generation reports content_filter jobs
 *   at full price (12 jobs $3.43 on 1.5 Lite, 2 jobs $0.82 on 1.5, 2026-12-01
 *   ..12-04) against $7.94 billed for 31 delivered 1.5 Lite clips
 *   (2026-11-29..12-06): 1.43x, plus 4 later rejections whose model the merged
 *   error log no longer names. Veo, Wan 3.0, Flux 3 and Seedance rejections
 *   return 404 on /generation: OpenRouter bills them nothing.
 * Checked 2026-12-06; the finance-margin-guard cron re-measures daily.
 */
export const OPENROUTER_VIDEO_FAILED_JOB_FACTORS: Readonly<
  Record<string, number>
> = {
  "x-ai/grok-imagine-video": 1.5,
};

/** Failed-job cost factor of one video route (1 when its failures are free). */
export function videoFailedJobCostFactor(
  route: Partial<Pick<VideoGenModelOption, "apiProvider" | "providerModel">>,
): number {
  if (route.apiProvider !== ApiProvider.OPENROUTER || !route.providerModel) {
    return 1;
  }
  const providerModel = route.providerModel;
  const key = Object.keys(OPENROUTER_VIDEO_FAILED_JOB_FACTORS).find((prefix) =>
    providerModel.startsWith(prefix),
  );
  return key ? (OPENROUTER_VIDEO_FAILED_JOB_FACTORS[key] ?? 1) : 1;
}

/**
 * Listed credits of one clip on a route: its per-second rate (a resolution
 * override first) x clip seconds x the route's failed-job cost factor x
 * standard markup, rounded up to 0.1. Single source for the generator's
 * pre-flight and the /v1/videos estimate.
 */
export function videoClipCredits(
  route: Pick<
    VideoGenModelOption,
    "creditCostPerSecond" | "pricingByResolution"
  > &
    Partial<Pick<VideoGenModelOption, "apiProvider" | "providerModel">>,
  durationSeconds: number,
  resolution: string | undefined,
): number {
  const perSecond =
    (resolution ? route.pricingByResolution?.[resolution] : undefined) ??
    route.creditCostPerSecond;
  return chargeForProviderCredits(
    perSecond * durationSeconds * videoFailedJobCostFactor(route),
    route.apiProvider,
  );
}
