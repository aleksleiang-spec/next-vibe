/**
 * Chat model REGISTRY — the ChatModelId enum and the full model-definition
 * record, split out of models.ts so the data lives apart from the option/
 * selection logic. Add new models HERE; models.ts re-exports both.
 */

import { ModelUtility } from "../models/enum";
import {
  ApiProvider,
  calculateCreditCost,
  defaultFeatures,
  type ModelDefinition,
} from "../models/models";
import { ContentLevel, IntelligenceLevel } from "../skills/enum";

export enum ChatModelId {
  GPT_5_5 = "gpt-55",
  GPT_5_5_PRO = "gpt-55-pro",
  GPT_5_4 = "gpt-54",
  GPT_5_4_PRO = "gpt-54-pro",
  GPT_5_4_MINI = "gpt-5.4-mini",
  GPT_5_4_NANO = "gpt-5.4-nano",
  GPT_5_3_CODEX = "gpt-53-codex",
  GPT_5_3_CHAT = "gpt-53-chat",
  GPT_5_2 = "gpt-52",
  GPT_5_2_CHAT = "gpt-52-chat",
  GPT_5_2_PRO = "gpt-52-pro",
  GPT_5_1 = "gpt-51",
  GPT_5_1_CODEX = "gpt-51-codex",
  GTP_5_PRO = "gpt-5-pro",
  GPT_5_CODEX = "gpt-5-codex",
  GPT_5 = "gpt-5",
  GPT_5_MINI = "gpt-5-mini",
  GPT_5_NANO = "gpt-5-nano",
  GEMINI_3_1_PRO_PREVIEW_CUSTOM_TOOLS = "gemini-3.1-pro-preview-customtools",
  GEMINI_3_1_FLASH_LITE_PREVIEW = "gemini-3.1-flash-lite-preview",
  GEMINI_3_5_FLASH = "gemini-3.5-flash",
  GEMINI_3_FLASH = "gemini-3-flash",
  GEMINI_2_5_PRO = "gemini-2.5-pro",
  GEMINI_2_5_FLASH = "gemini-2.5-flash",
  GEMINI_2_5_FLASH_LITE = "gemini-2.5-flash-lite",
  GROK_4_FAST = "grok-4-fast",
  GROK_4 = "grok-4",
  GROK_4_3 = "grok-4.3",
  GROK_4_20 = "grok-4.20",
  CLAUDE_HAIKU_4_5 = "claude-haiku-4.5",
  CLAUDE_SONNET_4_5 = "claude-sonnet-4.5",
  CLAUDE_SONNET_4_6 = "claude-sonnet-4.6",
  CLAUDE_OPUS_4_5 = "claude-opus-4.5",
  CLAUDE_OPUS_4_6 = "claude-opus-4.6",
  CLAUDE_OPUS_4_7 = "claude-opus-4.7",
  GLM_4_5V = "glm-4.5v",
  KIMI_K2 = "kimi-k2",
  KIMI_K2_5 = "kimi_k2_5",
  KIMI_K2_THINKING = "kimi-k2-thinking",
  DEEPSEEK_V32 = "deepseek-v3.2",
  DEEPSEEK_V31 = "deepseek-v3.1",
  DEEPSEEK_R1 = "deepseek-r1",
  QWEN3_235B_FREE = "qwen3_235b-free",
  DEEPSEEK_R1_DISTILL = "deepseek-r1-distill",
  QWEN_2_5_7B = "qwen-2-5-7b",
  CLAUDE_CODE_HAIKU = "claude-code-haiku",
  CLAUDE_CODE_SONNET = "claude-code-sonnet",
  CLAUDE_CODE_OPUS = "claude-code-opus",
  CLAUDE_CODE_FABLE = "claude-code-fable",
  NATIVE_CLAUDE_HAIKU = "native-claude-haiku",
  NATIVE_CLAUDE_SONNET = "native-claude-sonnet",
  NATIVE_CLAUDE_OPUS = "native-claude-opus",
  NATIVE_CLAUDE_FABLE = "native-claude-fable",
  NATIVE_CODEX_SOL = "native-codex-sol",
  NATIVE_CODEX_ASTRA = "native-codex-astra",
  NATIVE_AGY_NEON = "native-agy-neon",
  NATIVE_AGY_CLAUDE_SONNET = "native-agy-claude-sonnet",
  NATIVE_AGY_CLAUDE_OPUS = "native-agy-claude-opus",
  GPT_OSS_120B = "gpt-oss-120b-free",
  FREEDOMGPT_LIBERTY = "freedomgpt-liberty",
  GAB_AI_ARYA = "gab-ai-arya",
  UNCENSORED_LM_V1_2 = "uncensored-lm-v1.2",
  GLM_5_1 = "glm-5.1",
  GLM_5 = "glm-5",
  GLM_5_TURBO = "glm-5-turbo",
  GLM_4_7 = "glm-4.7",
  GLM_4_7_FLASH = "glm-4.7-flash",
  GLM_4_6 = "glm-4.6",
  GLM_4_5_AIR = "glm-4.5-air",
  VENICE_UNCENSORED = "venice-uncensored",
  // Uncensored models added 2026-11-07 (see docs/research/uncensored-providers-2026-11.md)
  VENICE_UNCENSORED_ROLEPLAY = "venice-uncensored-roleplay",
  GEMMA_4_UNCENSORED = "gemma-4-uncensored",
  QWEN_3_6_PLUS_UNCENSORED = "qwen-3.6-plus-uncensored",
  GLM_4_7_FLASH_HERETIC = "glm-4.7-flash-heretic",
  MIMO_V2_6_FLASH_ABLITERATED = "mimo-v2.6-flash-abliterated",
  GLM_5_3_UNCENSORED = "glm-5.3-uncensored",
  GLM_5_3_FLASH_UNCENSORED = "glm-5.3-flash-uncensored",
  MINIMAX_M2_7 = "minimax-m2.7",
  MIMO_V2_PRO = "mimo-v2-pro",
  // Multimodal image+chat models (also in ImageGenModelId)
  GEMINI_3_1_FLASH_IMAGE_PREVIEW = "gemini-3.1-flash-image-preview",
  GEMINI_3_PRO_IMAGE_PREVIEW = "gemini-3-pro-image-preview",
  GPT_5_IMAGE_MINI = "gpt-5-image-mini",
  GPT_5_IMAGE = "gpt-5-image",
  GPT_5_4_IMAGE_2 = "gpt-5.4-image-2",
  GEMINI_NANO_BANANA_2_1 = "gemini-nano-banana-2.1",
  KIMI_K2_6 = "kimi-k2.6",
  DEEPSEEK_V4_PRO = "deepseek-v4-pro",
  DEEPSEEK_V4_FLASH = "deepseek-v4-flash",
  // New models added 2026-08-16
  CLAUDE_OPUS_4_8 = "claude-opus-4.8",
  CLAUDE_SONNET_5 = "claude-sonnet-5",
  CLAUDE_OPUS_5 = "claude-opus-5",
  CLAUDE_OPUS_5_FAST = "claude-opus-5-fast",
  CLAUDE_FABLE_5 = "claude-fable-5",
  GROK_4_5 = "grok-4.5",
  GROK_4_6 = "grok-4.6",
  GPT_5_6_LUNA = "gpt-5.6-luna",
  GPT_5_6_LUNA_PRO = "gpt-5.6-luna-pro",
  GPT_5_6_TERRA = "gpt-5.6-terra",
  GPT_5_6_TERRA_PRO = "gpt-5.6-terra-pro",
  GPT_5_6_SOL = "gpt-5.6-sol",
  GPT_5_6_SOL_PRO = "gpt-5.6-sol-pro",
  GEMINI_3_6_FLASH = "gemini-3.6-flash",
  GEMINI_3_5_FLASH_LITE = "gemini-3.5-flash-lite",
  GEMINI_3_7_FLASH = "gemini-3.7-flash",
  KIMI_K3 = "kimi-k3",
  GLM_5_2 = "glm-5.2",
  MINIMAX_M3 = "minimax-m3",
  QWEN_3_7_FLASH = "qwen-3.7-flash",
  QWEN_3_8_MAX = "qwen-3.8-max",
  MIMO_V2_5 = "mimo-v2.5",
  MIMO_V2_5_PRO = "mimo-v2.5-pro",
  META_MUSE_SPARK_1_2 = "meta-muse-spark-1.2",
  MISTRAL_MEDIUM_3_5 = "mistral-medium-3.5",
  // New models added 2026-11-07
  CLAUDE_OPUS_5_5 = "claude-opus-5.5",
  CLAUDE_SONNET_5_5 = "claude-sonnet-5.5",
  CLAUDE_HAIKU_5_5 = "claude-haiku-5.5",
  CLAUDE_FABLE_5_1 = "claude-fable-5.1",
  CLAUDE_FABLE_5_2 = "claude-fable-5.2",
  GPT_6_ASTRA = "gpt-6-astra",
  GPT_6_1_SOL = "gpt-6.1-sol",
  GPT_6_1_TERRA = "gpt-6.1-terra",
  GPT_6_LUNA = "gpt-6-luna",
  GEMINI_4_ARGON = "gemini-4-argon",
  GEMINI_3_8_FLASH = "gemini-3.8-flash",
  GROK_4_7 = "grok-4.7",
  KIMI_K3_1_PRO = "kimi-k3.1-pro",
  DEEPSEEK_V4_1_FLASH = "deepseek-v4.1-flash",
  QWEN_3_8_FLASH = "qwen-3.8-flash",
  GLM_5_3 = "glm-5.3",
  GLM_5_3_FLASH = "glm-5.3-flash",
  MIMO_V2_6_PRO = "mimo-v2.6-pro",
  MIMO_V2_6_FLASH = "mimo-v2.6-flash",
  META_MUSE_SPARK_1_3 = "meta-muse-spark-1.3",
  META_MUSE_WONDER = "meta-muse-wonder",
  MISTRAL_LARGE_4 = "mistral-large-4",
  VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED = "venice-deepseek-v4.1-flash-uncensored",
  // Mainstream models added 2026-11-13
  GEMINI_4_HYDROGEN = "gemini-4-hydrogen",
  GEMINI_4_CARBON = "gemini-4-carbon",
  MINIMAX_M3_1_FLASH = "minimax-m3.1-flash",
  META_MUSE_EMBER = "meta-muse-ember",
  // Uncensored models added 2026-11-13
  DRUMMER_ARTEMIS_31B = "drummer-artemis-31b",
  HERMES_4_405B = "hermes-4-405b",
  // Added 2026-11-16
  GPT_6_2_SOL = "gpt-6.2-sol",
  GPT_6_2_ASTRA = "gpt-6.2-astra",
  SUPERGEMMA_4_26B = "supergemma4-26b-uncensored",
  DEEPSEEK_V4_1_FLASH_CSF = "deepseek-v4.1-flash-1017-abliterated-csf",
  QWEN_4_MAX = "qwen-4-max",
  KIMI_K3_1_PRO_UNCENSORED = "kimi-k3.1-pro-uncensored",
  // Added 2026-11-26
  HY_4 = "hy4",
  HY_4_FLASH = "hy4-flash",
  // Added 2026-12-01
  STEP_5 = "step-5",
  HEMMINGWAY_1_5 = "hemmingway-1.5",
  QWEN_3_8_27B_UNCENSORED = "qwen-3.8-27b-uncensored",
  // Added 2026-12-06
  GLM_5_4 = "glm-5.4",
  MINIMAX_M4 = "minimax-m4",
  AMAZON_ERGO_1 = "amazon-ergo-1.0",
  QWEN_4_35B = "qwen-4-35b",
  QWEN_4_35B_UNCENSORED = "qwen-4-35b-uncensored",
}

export const chatModelDefinitions: Record<ChatModelId, ModelDefinition> = {
  [ChatModelId.UNCENSORED_LM_V1_2]: {
    name: "UncensoredLM v1.2",
    by: "uncensoredAI",
    description: "chat.models.descriptions.uncensoredLmV11",
    parameterCount: undefined,
    contextWindow: 32768,
    icon: "uncensored-ai",
    inputs: ["text"], // updated: 2026-04-03 from uncensored-ai-deterministic
    outputs: ["text"], // updated: 2026-04-03 from uncensored-ai-deterministic
    providers: [
      {
        id: ChatModelId.UNCENSORED_LM_V1_2,
        apiProvider: ApiProvider.UNCENSORED_AI,
        providerModel: "uncensored-lm",
        creditCost: 5, // updated: 2026-04-03 from uncensored.ai
      },
      {
        id: ChatModelId.UNCENSORED_LM_V1_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "uncensored-lm-v1.2",
        creditCost: 8.0177, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
      ModelUtility.ROLEPLAY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "ownWorldview",
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING],
  },
  [ChatModelId.FREEDOMGPT_LIBERTY]: {
    name: "FreedomGPT Liberty",
    by: "freedomGPT",
    description: "chat.models.descriptions.freedomgptLiberty",
    parameterCount: undefined,
    contextWindow: 32768,
    icon: "freedom-gpt-logo",
    inputs: ["text"], // updated: 2026-04-03 from uncensored-ai-deterministic
    outputs: ["text"], // updated: 2026-04-03 from uncensored-ai-deterministic
    providers: [
      {
        id: ChatModelId.FREEDOMGPT_LIBERTY,
        apiProvider: ApiProvider.FREEDOMGPT,
        providerModel: "liberty",
        creditCost: 8, // updated: 2026-04-03 from chat.freedomgpt.com
      },
      {
        id: ChatModelId.FREEDOMGPT_LIBERTY,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "freedomgpt-liberty",
        creditCost: 12.8282, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.CHAT,
      ModelUtility.ROLEPLAY,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, toolCalling: false },
    weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  },
  [ChatModelId.GAB_AI_ARYA]: {
    // Gab AI is flat-rate: its /models API returns credit_cost: null, so there
    // is no per-call price to fetch. creditCost below is maintained manually.
    // Verified present + modality from gab.ai/v1/models on 2026-11-11.
    enabledWithoutPrice: true,
    name: "Gab AI Arya",
    by: "gabAI",
    description: "chat.models.descriptions.gabAiArya",
    parameterCount: undefined,
    contextWindow: 131072,
    icon: "gab-ai-logo",
    // The OpenAI Chat adapter rejects video before Gab receives the request.
    inputs: ["text", "image"],
    outputs: ["text"], // updated: 2026-11-11 from gab.ai
    providers: [
      {
        id: ChatModelId.GAB_AI_ARYA,
        apiProvider: ApiProvider.GAB_AI,
        providerModel: "arya",
        creditCost: 5, // raw API cost; standard markup applied by calculateCreditCost
      },
      {
        id: ChatModelId.GAB_AI_ARYA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gab-ai-arya",
        creditCost: 8.0177, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.CHAT,
      ModelUtility.ANALYSIS,
      ModelUtility.SMART,
      ModelUtility.ROLEPLAY,
      ModelUtility.CONTROVERSIAL,
      ModelUtility.POLITICAL_RIGHT,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING],
  },
  [ChatModelId.VENICE_UNCENSORED]: {
    name: "Venice Uncensored 1.2",
    by: "veniceAI",
    description: "chat.models.descriptions.veniceUncensored",
    parameterCount: 24,
    contextWindow: 128000, // updated: 2026-11-07 from venice-api
    icon: "venice-ai-logo",
    inputs: ["text", "image"], // updated: 2026-11-07 from venice-api
    outputs: ["text"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ChatModelId.VENICE_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "venice-uncensored-1-2",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-11-07 from venice-api
        outputTokenCost: 0.9, // updated: 2026-11-07 from venice-api
      },
      {
        id: ChatModelId.VENICE_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "venice-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3208, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 1.4432, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CREATIVE,
      ModelUtility.ROLEPLAY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "fineTuned",
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  },
  [ChatModelId.VENICE_UNCENSORED_ROLEPLAY]: {
    name: "Venice Role Play Uncensored",
    by: "veniceAI",
    description: "chat.models.descriptions.veniceUncensoredRoleplay",
    parameterCount: 24,
    contextWindow: 128000, // updated: 2026-11-07 from venice-api
    icon: "venice-ai-logo",
    inputs: ["text", "image"], // updated: 2026-11-07 from venice-api
    outputs: ["text"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ChatModelId.VENICE_UNCENSORED_ROLEPLAY,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "venice-uncensored-role-play",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-11-07 from venice-api
        outputTokenCost: 2, // updated: 2026-11-07 from venice-api
      },
      {
        id: ChatModelId.VENICE_UNCENSORED_ROLEPLAY,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "venice-uncensored-roleplay",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8018, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.2071, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.ROLEPLAY,
      ModelUtility.ROLEPLAY_DARK,
      ModelUtility.CREATIVE,
      ModelUtility.ADULT_EXPLICIT,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "fineTuned",
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  },
  [ChatModelId.GEMMA_4_UNCENSORED]: {
    // 2026-12-01: Venice dropped "gemma-4-uncensored" from /models (the scan
    // reports it gone) but still serves it (probe OK). No vision-capable
    // replacement route exists yet (OpenUncensored / NanoGPT TEE builds are
    // text-only); retire to GLM 5.3 Flash Uncensored once calls fail.
    // 2026-12-06: still gone from Venice's list, direct call OK again; NanoGPT's
    // vision-capable TEE/gemma4-31b-heretic is the candidate successor once it
    // proves stable (TEE builds go offline during enclave re-verification).
    name: "Gemma 4 26B Uncensored",
    by: "google",
    description: "chat.models.descriptions.gemma4Uncensored",
    parameterCount: 26,
    contextWindow: 256000, // updated: 2026-11-07 from venice-api
    icon: "si-googlegemini",
    inputs: ["text", "image"], // updated: 2026-11-07 from venice-api
    outputs: ["text"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ChatModelId.GEMMA_4_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "gemma-4-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1625, // updated: 2026-11-07 from venice-api
        outputTokenCost: 0.5, // updated: 2026-11-07 from venice-api
      },
      {
        id: ChatModelId.GEMMA_4_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemma-4-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2606, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.8018, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.REASONING],
  },
  [ChatModelId.QWEN_3_6_PLUS_UNCENSORED]: {
    name: "Qwen 3.6 Plus Uncensored",
    by: "alibaba",
    description: "chat.models.descriptions.qwen36PlusUncensored",
    parameterCount: undefined,
    // Venice serves 1M but bills 4x input / 2x output past 256K tokens —
    // capped (also by the Venice price fetcher) so one flat price stays correct.
    contextWindow: 256000,
    icon: "si-qwen",
    inputs: ["text", "image"], // updated: 2026-11-07 from venice-api
    outputs: ["text"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ChatModelId.QWEN_3_6_PLUS_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "qwen-3-6-plus",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.625, // updated: 2026-11-07 from venice-api
        outputTokenCost: 3.75, // updated: 2026-11-07 from venice-api
        pricingTiers: [
          {
            minPromptTokens: 256001,
            inputTokenCost: 2.5,
            outputTokenCost: 7.5,
            cacheReadTokenCost: 0.0625,
            cacheWriteTokenCost: 0.78,
          },
        ], // updated: 2026-11-24 from venice-api
        cacheReadTokenCost: 0.0625, // updated: 2026-11-07 from venice-api
        cacheWriteTokenCost: 0.78, // updated: 2026-11-07 from venice-api
      },
      {
        id: ChatModelId.QWEN_3_6_PLUS_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-3.6-plus-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0023, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 6.0133, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 256001,
            inputTokenCost: 4.0089,
            outputTokenCost: 12.0265,
            cacheReadTokenCost: 0.1003,
            cacheWriteTokenCost: 1.2508,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1003, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 1.2508, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CODING,
      ModelUtility.REASONING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_7_FLASH_HERETIC]: {
    name: "GLM 4.7 Flash Heretic",
    by: "zAi",
    description: "chat.models.descriptions.glm47FlashHeretic",
    parameterCount: undefined,
    contextWindow: 200000, // updated: 2026-11-07 from venice-api
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-11-07 from venice-api
    outputs: ["text"], // updated: 2026-11-07 from venice-api
    providers: [
      {
        id: ChatModelId.GLM_4_7_FLASH_HERETIC,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "olafangensan-glm-4.7-flash-heretic",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.07, // updated: 2026-11-07 from venice-api
        outputTokenCost: 0.4, // updated: 2026-11-07 from venice-api
        cacheReadTokenCost: 0.035, // updated: 2026-11-07 from venice-api
      },
      {
        id: ChatModelId.GLM_4_7_FLASH_HERETIC,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.7-flash-heretic",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1123, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.6415, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0562, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.UNCENSORED,
      ModelUtility.FAST,
      ModelUtility.CHAT,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ANALYSIS],
  },

  [ChatModelId.MIMO_V2_6_FLASH_ABLITERATED]: {
    name: "MiMo V2.6 Flash Abliterated",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV26FlashAbliterated",
    parameterCount: undefined,
    contextWindow: 1048576, // updated: 2026-11-07 from nano-gpt-api
    icon: "si-xiaomi",
    inputs: ["text", "image"], // updated: 2026-11-07 from nano-gpt-api
    outputs: ["text"], // updated: 2026-11-07 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_6_FLASH_ABLITERATED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "xiaomi/mimo-v2.6-flash-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-11-07 from nano-gpt-api
        outputTokenCost: 1.5, // updated: 2026-11-07 from nano-gpt-api
        cacheReadTokenCost: 0.275, // updated: 2026-11-07 from nano-gpt-api
      },
      {
        // OpenUncensored (cheapest online tool host); used when configured and cheapest.
        id: ChatModelId.MIMO_V2_6_FLASH_ABLITERATED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "mimo-v2.6-flash-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-11-26 from openuncensored-api
        outputTokenCost: 1.5, // updated: 2026-11-26 from openuncensored-api
        cacheReadTokenCost: 0.27, // updated: 2026-11-26 from openuncensored-api
      },
      {
        id: ChatModelId.MIMO_V2_6_FLASH_ABLITERATED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.6-flash-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8018, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.4053, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.441, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_5_3_UNCENSORED]: {
    name: "GLM 5.3 Uncensored",
    by: "zAi",
    description: "chat.models.descriptions.glm53Uncensored",
    parameterCount: undefined,
    contextWindow: 1000000, // updated: 2026-12-05 from openuncensored-api
    contextWindowProvider: ApiProvider.OPENUNCENSORED,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-11-07 from nano-gpt-api
    outputs: ["text"], // updated: 2026-11-07 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "z-ai/glm-5.3-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.55, // updated: 2026-12-01 from nano-gpt-api
        outputTokenCost: 1.4, // updated: 2026-12-01 from nano-gpt-api
        cacheReadTokenCost: 0.3, // updated: 2026-11-07 from nano-gpt-api
      },
      {
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "abliteration-ai/abliterated-model-large-v2",
        creditCost: calculateCreditCost,
        inputTokenCost: 3, // updated: 2026-11-07 from nano-gpt-api
        outputTokenCost: 5, // updated: 2026-11-07 from nano-gpt-api
        cacheReadTokenCost: 0.3, // updated: 2026-11-07 from nano-gpt-api
      },
      {
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "abliteration-abliterated-model-large-v2",
        creditCost: calculateCreditCost,
        inputTokenCost: 3, // updated: 2026-11-07 from venice-api
        outputTokenCost: 5, // updated: 2026-11-07 from venice-api
        cacheReadTokenCost: 0.3, // updated: 2026-11-07 from venice-api
      },
      {
        // Refuseless direct route ($1.00/$2.00, 1M ctx); used when configured and cheapest. NanoGPT dropped to $0.55/$1.40 on 2026-12-01.
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.REFUSELESS,
        providerModel: "glm-5.3-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-11-29 from refuseless-api
        outputTokenCost: 2, // updated: 2026-11-29 from refuseless-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-29 from refuseless-api
      },
      {
        // OpenUncensored (cheapest online tool host); used when configured and cheapest.
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "glm-5.3-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.39, // updated: 2026-11-26 from openuncensored-api
        outputTokenCost: 1.32, // updated: 2026-11-26 from openuncensored-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-26 from openuncensored-api
      },
      {
        id: ChatModelId.GLM_5_3_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.3-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.882, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.245, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4811, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.SMART,
      ModelUtility.REASONING,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_5_3_FLASH_UNCENSORED]: {
    name: "GLM 5.3 Flash Uncensored",
    by: "zAi",
    description: "chat.models.descriptions.glm53FlashUncensored",
    parameterCount: 320,
    contextWindow: 1048576, // updated: 2026-11-07 from nano-gpt-api
    icon: "si-zdotai",
    inputs: ["text", "image"], // updated: 2026-11-07 from nano-gpt-api
    outputs: ["text"], // updated: 2026-11-07 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "z-ai/glm-5.3-flash-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-11-07 from nano-gpt-api
        outputTokenCost: 0.8, // updated: 2026-11-07 from nano-gpt-api
        cacheReadTokenCost: 0.07, // updated: 2026-11-07 from nano-gpt-api
      },
      {
        // Venice's abliterated GLM 5.3 Flash (fp8, reasoning effort, tools).
        // Cheaper than NanoGPT, so it is the primary route. Smoke OK 2026-11-26.
        id: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "glm-5-3-flash-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.165, // updated: 2026-11-26 from venice-api
        outputTokenCost: 0.55, // updated: 2026-11-26 from venice-api
        cacheReadTokenCost: 0.033, // updated: 2026-11-26 from venice-api
      },
      {
        // Refuseless direct route ($0.12/$0.50); listed before OpenUncensored so direct wins ties when both keys exist.
        id: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        apiProvider: ApiProvider.REFUSELESS,
        providerModel: "glm-5.3-flash-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.12, // updated: 2026-11-29 from refuseless-api
        outputTokenCost: 0.5, // updated: 2026-11-29 from refuseless-api
        cacheReadTokenCost: 0.025, // updated: 2026-11-29 from refuseless-api
      },
      {
        // OpenUncensored (cheapest online tool host); used when configured and cheapest.
        id: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "glm-5.3-flash-uncensored",
        // Text-only: prod 2026-12-03 every describe-image fallback on this route
        // (4 of 4) answered without the image ("the image data wasn't included").
        inputs: ["text"],
        creditCost: calculateCreditCost,
        inputTokenCost: 0.11, // updated: 2026-12-01 from openuncensored-api
        outputTokenCost: 0.45, // updated: 2026-12-01 from openuncensored-api
        cacheReadTokenCost: 0.045, // updated: 2026-12-01 from openuncensored-api
      },
      {
        id: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.3-flash-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2646, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.882, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.053, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  // [ModelId.DOLPHIN_LLAMA_3_70B]: {
  //   id: ModelId.DOLPHIN_LLAMA_3_70B,
  //   name: "Dolphin Llama 3 70B",
  //   provider: "cognitiveComputations",
  //   apiProvider: ApiProvider.OPENROUTER,
  //   description: "chat.models.descriptions.dolphinLlama3_70B",
  //   parameterCount: 70,
  //   contextWindow: 8192,
  //   icon: "ocean",
  //   providerModel: "cognitivecomputations/dolphin-llama-3-70b",
  //   creditCost: 1,
  //   inputTokenCost: 0,
  //   outputTokenCost: 0,

  //   utilities: [ModelUtility.FAST, ModelUtility.CHAT],
  //   supportsTools: false,
  //   intelligence: IntelligenceLevel.QUICK,
  //   content: ContentLevel.UNCENSORED,
  //   features: { ...defaultFeatures },
  //   weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  // },
  // [ModelId.DOLPHIN_3_0_R1_MISTRAL_24B]: {
  //   id: ModelId.DOLPHIN_3_0_R1_MISTRAL_24B,
  //   name: "Dolphin 3.0 R1 Mistral 24B",
  //   provider: "cognitiveComputations",
  //   apiProvider: ApiProvider.OPENROUTER,
  //   description: "chat.models.descriptions.dolphin3_0_r1_mistral_24b",
  //   parameterCount: 24,
  //   contextWindow: 32768,
  //   icon: "ocean",
  //   providerModel: "cognitivecomputations/dolphin3.0-r1-mistral-24b",
  //   creditCost: 1,
  //   inputTokenCost: 0,
  //   outputTokenCost: 0,

  //   utilities: [ModelUtility.FAST, ModelUtility.REASONING],
  //   supportsTools: false,
  //   intelligence: IntelligenceLevel.SMART,
  //   content: ContentLevel.UNCENSORED,
  //   features: { ...defaultFeatures },
  //   weaknesses: [ModelUtility.CODING],
  // },
  // [ModelId.DOLPHIN_3_0_MISTRAL_24B]: {
  //   id: ModelId.DOLPHIN_3_0_MISTRAL_24B,
  //   name: "Dolphin 3.0 Mistral 24B",
  //   provider: "cognitiveComputations",
  //   apiProvider: ApiProvider.OPENROUTER,
  //   description: "chat.models.descriptions.mistralNemo",
  //   parameterCount: 24,
  //   contextWindow: 32768,
  //   icon: "ocean",
  //   providerModel: "cognitivecomputations/dolphin3.0-mistral-24b:free",
  //   creditCost: 1,
  //   inputTokenCost: 0,
  //   outputTokenCost: 0,

  //   utilities: [ModelUtility.FAST, ModelUtility.CHAT],
  //   supportsTools: false,
  //   intelligence: IntelligenceLevel.QUICK,
  //   content: ContentLevel.UNCENSORED,
  //   features: { ...defaultFeatures },
  //   weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  // },

  [ChatModelId.CLAUDE_HAIKU_4_5]: {
    name: "Claude Haiku 4.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeHaiku45",
    parameterCount: undefined,
    contextWindow: 200000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_HAIKU_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-haiku-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 5, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        cacheWrite1hTokenCost: 2, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_HAIKU_4_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-haiku-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_OPUS_4_5]: {
    name: "Claude Opus 4.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus45",
    parameterCount: undefined,
    contextWindow: 200000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 25, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-03-31 from openrouter-api
        cacheWrite1hTokenCost: 10, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_4_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 45.4599, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_OPUS_4_6]: {
    name: "Claude Opus 4.6",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus46",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_4_6,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 25, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-03-31 from openrouter-api
        cacheWrite1hTokenCost: 10, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_4_6,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 45.4599, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_OPUS_4_7]: {
    name: "Claude Opus 4.7",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus47",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_4_7,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 25, // updated: 2026-07-02 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 10, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_4_7,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 45.4599, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_SONNET_4_5]: {
    name: "Claude Sonnet 4.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet45",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_SONNET_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-sonnet-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 3, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 15, // updated: 2026-03-31 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 6,
            outputTokenCost: 22.5,
            cacheReadTokenCost: 0.6,
            cacheWriteTokenCost: 7.5,
            cacheWrite1hTokenCost: 12,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.3, // updated: 2026-07-02 from openrouter-api
        cacheWriteTokenCost: 3.75, // updated: 2026-07-02 from openrouter-api
        cacheWrite1hTokenCost: 6, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_SONNET_4_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-sonnet-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 5.4552, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 27.276, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 10.9104,
            outputTokenCost: 40.9139,
            cacheReadTokenCost: 1.0911,
            cacheWriteTokenCost: 13.638,
            cacheWrite1hTokenCost: 21.8208,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 6.819, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
      ModelUtility.LEGACY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_SONNET_4_6]: {
    name: "Claude Sonnet 4.6",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet46",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_SONNET_4_6,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-sonnet-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 3, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 15, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.3, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 3.75, // updated: 2026-03-31 from openrouter-api
        cacheWrite1hTokenCost: 6, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_SONNET_4_6,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-sonnet-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 5.4552, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 27.276, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 6.819, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.GROK_4]: {
    name: "Grok 4",
    by: "xAI",
    description: "chat.models.descriptions.grok4",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 2.5,
            outputTokenCost: 5,
            cacheReadTokenCost: 0.4,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4.546,
            outputTokenCost: 9.092,
            cacheReadTokenCost: 0.7274,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GROK_4_FAST]: {
    name: "Grok 4 Fast",
    by: "xAI",
    description: "chat.models.descriptions.grok4Fast",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_FAST,
        apiProvider: ApiProvider.OPENROUTER,
        // x-ai/grok-4-fast is gone from OpenRouter; this id has been served
        // by Grok 4.3, so it carries Grok 4.3's real price.
        providerModel: "x-ai/grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-11-13 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-11-13 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 2.5,
            outputTokenCost: 5,
            cacheReadTokenCost: 0.4,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-13 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4.546,
            outputTokenCost: 9.092,
            cacheReadTokenCost: 0.7274,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.CHAT, ModelUtility.FAST, ModelUtility.LEGACY],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GROK_4_3]: {
    name: "Grok 4.3",
    by: "xAI",
    description: "chat.models.descriptions.grok43",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-05-03 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-05-03 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 2.5,
            outputTokenCost: 5,
            cacheReadTokenCost: 0.4,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-15 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4.546,
            outputTokenCost: 9.092,
            cacheReadTokenCost: 0.7274,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GROK_4_20]: {
    name: "Grok 4.20",
    by: "xAI",
    description: "chat.models.descriptions.grok420Beta",
    parameterCount: undefined,
    contextWindow: 2000000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_20,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.20",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-07-02 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 2.5,
            outputTokenCost: 5,
            cacheReadTokenCost: 0.4,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_20,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.20",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4.546,
            outputTokenCost: 9.092,
            cacheReadTokenCost: 0.7274,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GTP_5_PRO]: {
    name: "GPT-5 Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt5Pro",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GTP_5_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 15, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 120, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GTP_5_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 27.276, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 218.2075, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.SMART],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_4_PRO]: {
    name: "GPT-5.4 Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt54Pro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_4_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.4-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 30, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 180, // updated: 2026-03-31 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 60,
            outputTokenCost: 270,
          },
        ], // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_4_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-54-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 327.3112, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 109.1038,
            outputTokenCost: 490.9668,
          },
        ], // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_2_PRO]: {
    name: "GPT-5.2 Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt52Pro",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_2_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.2-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 21, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 168, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_2_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-52-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 38.1864, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 305.4905, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_CODEX]: {
    enabled: false, // delisted: OpenRouter Codex line starts at gpt-5.1-codex; "openai/gpt-5-codex" gone (verified 2026-11-11), no price obtainable
    name: "GPT-5 Codex",
    by: "openAI",
    description: "chat.models.descriptions.gpt5Codex",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_CODEX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.13, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_CODEX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CODING],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CREATIVE],
  },

  [ChatModelId.GPT_5_3_CODEX]: {
    name: "GPT-5.3-Codex",
    by: "openAI",
    description: "chat.models.descriptions.gpt53Codex",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_3_CODEX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.3-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.75, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 14, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.175, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_3_CODEX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-53-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.1822, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 25.4576, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3183, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CREATIVE],
  },
  [ChatModelId.GPT_5_1_CODEX]: {
    name: "GPT 5.1 Codex",
    by: "openAI",
    description: "chat.models.descriptions.gpt51Codex",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_1_CODEX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.1-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.13, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_1_CODEX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-51-codex",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_1]: {
    name: "GPT 5.1",
    by: "openAI",
    description: "chat.models.descriptions.gpt51",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-51",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.SMART],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_5]: {
    name: "GPT-5.5",
    by: "openAI",
    description: "chat.models.descriptions.gpt55",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 30, // updated: 2026-07-02 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 10,
            outputTokenCost: 45,
            cacheReadTokenCost: 1,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-55",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 18.184,
            outputTokenCost: 81.8278,
            cacheReadTokenCost: 1.8184,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_5_PRO]: {
    name: "GPT-5.5 Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt55Pro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_5_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 30, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 180, // updated: 2026-07-02 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 60,
            outputTokenCost: 270,
          },
        ], // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_5_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-55-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 327.3112, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 109.1038,
            outputTokenCost: 490.9668,
          },
        ], // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_4]: {
    name: "GPT-5.4",
    by: "openAI",
    description: "chat.models.descriptions.gpt54",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.4",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 15, // updated: 2026-03-31 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 5,
            outputTokenCost: 22.5,
            cacheReadTokenCost: 0.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.25, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_4,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-54",
        creditCost: calculateCreditCost,
        inputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 27.276, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 9.092,
            outputTokenCost: 40.9139,
            cacheReadTokenCost: 0.9092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_4_MINI]: {
    name: "GPT-5.4 Mini",
    by: "openAI",
    description: "chat.models.descriptions.gpt54Mini",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_4_MINI,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.4-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.75, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 4.5, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.075, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_4_MINI,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.4-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.3638, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 8.1828, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CHAT,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_4_NANO]: {
    name: "GPT-5.4 Nano",
    by: "openAI",
    description: "chat.models.descriptions.gpt54Nano",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_4_NANO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.4-nano",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.02, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_4_NANO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.4-nano",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.ANALYSIS],
  },
  [ChatModelId.GPT_5_2]: {
    name: "GPT 5.2",
    by: "openAI",
    description: "chat.models.descriptions.gpt52",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.75, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 14, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.175, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-52",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.1822, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 25.4576, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3183, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_3_CHAT]: {
    enabled: false, // delisted: OpenRouter has gpt-5.3-codex and gpt-5.2-chat but no "openai/gpt-5.3-chat" (verified 2026-11-11), no price obtainable
    name: "GPT-5.3 Chat",
    by: "openAI",
    description: "chat.models.descriptions.gpt53Chat",
    parameterCount: undefined,
    contextWindow: 128000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_3_CHAT,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.3-chat",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.75, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 14, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.18, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_3_CHAT,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-53-chat",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.1822, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 25.4576, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3274, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.SMART,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_2_CHAT]: {
    enabled: false, // delisted: OpenRouter no longer lists "openai/gpt-5.2-chat" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "GPT 5.2 Chat",
    by: "openAI",
    description: "chat.models.descriptions.gpt52_chat",
    parameterCount: undefined,
    contextWindow: 128000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_2_CHAT,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.2-chat",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.75, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 14, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.175, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_2_CHAT,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-52-chat",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.1822, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 25.4576, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3183, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
      ModelUtility.CHAT,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5]: {
    name: "GPT-5",
    by: "openAI",
    description: "chat.models.descriptions.gpt5",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.SMART, ModelUtility.CHAT],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY],
  },
  [ChatModelId.GPT_5_MINI]: {
    name: "GPT-5 Mini",
    by: "openAI",
    description: "chat.models.descriptions.gpt5Mini",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_MINI,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.025, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_MINI,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0455, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.ANALYSIS],
  },
  [ChatModelId.GPT_5_NANO]: {
    name: "GPT-5 Nano",
    by: "openAI",
    description: "chat.models.descriptions.gpt5Nano",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_NANO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-nano",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.05, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 0.4, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.005, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_NANO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-nano",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.091, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0091, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
    weaknesses: [
      ModelUtility.ROLEPLAY,
      ModelUtility.ANALYSIS,
      ModelUtility.CODING,
    ],
  },
  [ChatModelId.GPT_OSS_120B]: {
    name: "GPT-OSS 120B",
    by: "openAI",
    description: "chat.models.descriptions.gptOss120b",
    parameterCount: 117,
    contextWindow: 131072,
    icon: "si-openai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_OSS_120B,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-oss-120b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.03, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 0.15, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.015, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.GPT_OSS_120B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-oss-120b-free",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.3401, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.CHAT, ModelUtility.CODING],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.KIMI_K2_6]: {
    name: "Kimi K2.6",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK2_6",
    parameterCount: undefined,
    contextWindow: 262144,
    icon: "si-kimi",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K2_6,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k2.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.39, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 1.8, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.039, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.KIMI_K2_6,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k2.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.182, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 6.2008, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.KIMI_K2]: {
    enabled: false, // delisted: OpenRouter no longer lists "moonshotai/kimi-k2-0905" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "Kimi K2",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK2",
    parameterCount: 1000,
    contextWindow: 262144,
    icon: "si-kimi",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k2-0905",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.6, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-07-02 from openrouter-api
        cacheReadTokenCost: 0.14, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.KIMI_K2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k2",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0911, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2546, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.KIMI_K2_5]: {
    name: "Kimi K2.5",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK2_5",
    parameterCount: 1000,
    contextWindow: 262144,
    icon: "si-kimi",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K2_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k2.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-11-15 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-11-15 from openrouter-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-15 from openrouter-api
      },
      {
        id: ChatModelId.KIMI_K2_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi_k2_5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.KIMI_K2_THINKING]: {
    enabled: false, // delisted: OpenRouter no longer lists "moonshotai/kimi-k2-thinking" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "Kimi K2 Thinking",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK2Thinking",
    parameterCount: 1000,
    contextWindow: 262144,
    icon: "si-kimi",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K2_THINKING,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k2-thinking",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.6, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-07-02 from openrouter-api
        cacheReadTokenCost: 0.15, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.KIMI_K2_THINKING,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k2-thinking",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0911, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GLM_5_1]: {
    name: "GLM-5.1",
    by: "zAi",
    description: "chat.models.descriptions.glm5_1",
    parameterCount: undefined,
    contextWindow: 204800,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.4, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 4.4, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.26, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.5458, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 8.001, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4728, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_5]: {
    name: "GLM-5",
    by: "zAi",
    description: "chat.models.descriptions.glm5",
    parameterCount: undefined,
    contextWindow: 204800,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 3.2, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 5.8189, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_5_TURBO]: {
    name: "GLM-5 Turbo",
    by: "zAi",
    description: "chat.models.descriptions.glm5Turbo",
    parameterCount: undefined,
    contextWindow: 202752,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_TURBO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5-turbo",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.2, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 4, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.24, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5_TURBO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5-turbo",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.1821, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4365, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.FAST,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_7]: {
    name: "GLM 4.7",
    by: "zAi",
    description: "chat.models.descriptions.glm47",
    parameterCount: undefined,
    contextWindow: 202752, // updated: 2026-12-06 from openrouter-api
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_4_7,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4, // updated: 2026-12-01 from openrouter-api
        outputTokenCost: 1.75, // updated: 2026-12-01 from openrouter-api
        cacheReadTokenCost: 0.08, // updated: 2026-12-01 from openrouter-api
      },
      {
        id: ChatModelId.GLM_4_7,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.1822, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1455, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CHAT,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_7_FLASH]: {
    name: "GLM 4.7 Flash",
    by: "zAi",
    description: "chat.models.descriptions.glm47Flash",
    parameterCount: undefined,
    contextWindow: 131072, // updated: 2026-11-26 from openrouter-api
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_4_7_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-4.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0605, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 0.4, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.01, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GLM_4_7_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1101, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0182, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_5_AIR]: {
    name: "GLM 4.5 AIR",
    by: "zAi",
    description: "chat.models.descriptions.glm45Air",
    parameterCount: undefined,
    contextWindow: 131072,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_4_5_AIR,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-4.5-air",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-11-09 from openrouter-api
        outputTokenCost: 1.1, // updated: 2026-11-09 from openrouter-api
        cacheReadTokenCost: 0.03, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GLM_4_5_AIR,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.5-air",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.0003, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_6]: {
    name: "GLM 4.6",
    by: "zAi",
    description: "chat.models.descriptions.glm46",
    parameterCount: undefined,
    contextWindow: 202752, // updated: 2026-12-01 from openrouter-api
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_4_6,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GLM_4_6,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CHAT,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_4_5V]: {
    name: "GLM 4.5v",
    by: "zAi",
    description: "chat.models.descriptions.glm45v",
    parameterCount: 106,
    contextWindow: 65536,
    icon: "si-zdotai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_4_5V,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-4.5v",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.6, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 1.8, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.11, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.GLM_4_5V,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-4.5v",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0911, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.2732, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2001, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.VISION, ModelUtility.CHAT],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.MINIMAX_M2_7]: {
    name: "MiniMax M2.7",
    by: "miniMax",
    description: "chat.models.descriptions.minimaxM27",
    parameterCount: undefined,
    contextWindow: 196608,
    icon: "si-minimax",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.MINIMAX_M2_7,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/minimax-m2.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.6, // updated: 2026-11-25 from openrouter-api
        outputTokenCost: 1.8, // updated: 2026-11-25 from openrouter-api
        cacheReadTokenCost: 0.05, // updated: 2026-11-15 from openrouter-api
      },
      {
        id: ChatModelId.MINIMAX_M2_7,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "minimax-m2.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0911, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.2732, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.091, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.MIMO_V2_PRO]: {
    enabled: false, // delisted: OpenRouter no longer lists "xiaomi/mimo-v2.5-pro" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "MiMo V2 Pro",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV2Pro",
    parameterCount: undefined,
    contextWindow: 262144,
    icon: "si-xiaomi",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "xiaomi/mimo-v2.5-pro", // v2-pro deprecated by provider, redirected to v2.5-pro
        creditCost: calculateCreditCost,
        inputTokenCost: 0.48, // updated: 2026-11-21 from openrouter-endpoints
        outputTokenCost: 1.8, // updated: 2026-11-21 from openrouter-endpoints
        cacheReadTokenCost: 0.096, // updated: 2026-11-21 from openrouter-endpoints
      },
      {
        id: ChatModelId.MIMO_V2_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8729, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.2732, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1746, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GEMINI_2_5_FLASH_LITE]: {
    name: "Gemini 2.5 Flash Lite",
    by: "google",
    description: "chat.models.descriptions.geminiFlash25Lite",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_2_5_FLASH_LITE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-2.5-flash-lite",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 0.4, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.01, // updated: 2026-04-07 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_2_5_FLASH_LITE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-2.5-flash-lite",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0182, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GEMINI_2_5_FLASH]: {
    name: "Gemini 2.5 Flash",
    by: "google",
    description: "chat.models.descriptions.geminiFlash25Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_2_5_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-2.5-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.03, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_2_5_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-2.5-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GEMINI_2_5_PRO]: {
    name: "Gemini 2.5 Pro",
    by: "google",
    description: "chat.models.descriptions.geminiFlash25Pro",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_2_5_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-2.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 2.5,
            outputTokenCost: 15,
            cacheReadTokenCost: 0.25,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.375, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_2_5_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-2.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4.546,
            outputTokenCost: 27.276,
            cacheReadTokenCost: 0.4546,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.6819, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.SMART],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GEMINI_3_1_PRO_PREVIEW_CUSTOM_TOOLS]: {
    name: "Gemini 3.1 Pro",
    by: "google",
    description: "chat.models.descriptions.gemini31ProPreviewCustomTools",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_1_PRO_PREVIEW_CUSTOM_TOOLS,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.1-pro-preview-customtools",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 12, // updated: 2026-03-31 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4,
            outputTokenCost: 18,
            cacheReadTokenCost: 0.4,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 0.375, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_1_PRO_PREVIEW_CUSTOM_TOOLS,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.1-pro-preview-customtools",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 21.8208, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 7.2736,
            outputTokenCost: 32.7312,
            cacheReadTokenCost: 0.7274,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.6819, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW]: {
    name: "Nano Banana",
    by: "google",
    description: "chat.models.descriptions.gemini31FlashImagePreview",
    parameterCount: undefined,
    contextWindow: 65536,
    icon: "si-googlegemini",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.1-flash-image-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 3, // updated: 2026-03-31 from openrouter-api
        imageOutputTokenCost: 60, // updated: 2026-11-15 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.1-flash-image-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 5.4552, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 109.1038, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    // LEGACY 2026-11-13: superseded by Nano Banana 2.1 (half the image-token price).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.CREATIVE,
      ModelUtility.IMAGE_GEN,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures },
  },
  [ChatModelId.GEMINI_3_1_FLASH_LITE_PREVIEW]: {
    name: "Gemini 3.1 Flash Lite Preview",
    by: "google",
    description: "chat.models.descriptions.gemini31FlashLitePreview",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_1_FLASH_LITE_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.1-flash-lite-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.25, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 1.5, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.025, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_1_FLASH_LITE_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.1-flash-lite-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.7276, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0455, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GEMINI_3_5_FLASH]: {
    name: "Gemini 3.5 Flash",
    by: "google",
    description: "chat.models.descriptions.gemini35Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-05-21 from openrouter-api (also supports pdf)
    outputs: ["text"], // updated: 2026-05-21 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_5_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.5-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 9, // updated: 2026-07-02 from openrouter-api
        cacheReadTokenCost: 0.15, // updated: 2026-07-02 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_5_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.5-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.7276, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 16.3656, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  [ChatModelId.GEMINI_3_FLASH]: {
    name: "Gemini 3 Flash",
    by: "google",
    description: "chat.models.descriptions.gemini3Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3-flash-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 3, // updated: 2026-03-31 from openrouter-api
        cacheReadTokenCost: 0.05, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 5.4552, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.091, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
      ModelUtility.LEGACY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      toolCalling: true,
    },
  },
  // [ModelId.MISTRAL_NEMO]: {
  //   id: ModelId.MISTRAL_NEMO,
  //   name: "Mistral Nemo",
  //   provider: "mistralAI",
  //   apiProvider: ApiProvider.OPENROUTER,
  //   description: "chat.models.descriptions.mistralNemo",
  //   parameterCount: 12,
  //   contextWindow: 131072,
  //   icon: "si-mistralai",
  //   providerModel: "mistralai/mistral-nemo:free",
  //   creditCost: calculateCreditCost,

  //   utilities: [ModelUtility.CHAT, ModelUtility.FAST],
  //   supportsTools: true,
  //   intelligence: IntelligenceLevel.QUICK,
  //   content: ContentLevel.MAINSTREAM,
  //   features: { ...defaultFeatures, toolCalling: true },
  //   weaknesses: [ModelUtility.ANALYSIS, ModelUtility.CODING],
  // },
  [ChatModelId.DEEPSEEK_V4_PRO]: {
    name: "DeepSeek V4 Pro",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekV4Pro",
    parameterCount: 1600,
    contextWindow: 1048576,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-25 from openrouter-api
    outputs: ["text"], // updated: 2026-04-25 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V4_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-v4-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.25012, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 0.50024, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.02072, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_V4_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v4-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.0728, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.7711, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4001, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_V4_FLASH]: {
    name: "DeepSeek V4 Flash",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekV4Flash",
    parameterCount: 284,
    contextWindow: 1048576,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-25 from openrouter-api
    outputs: ["text"], // updated: 2026-04-25 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V4_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-v4-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.09, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 0.18, // updated: 2026-07-02 from openrouter-api
        cacheReadTokenCost: 0.018, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_V4_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v4-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1637, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.3274, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0328, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_V32]: {
    name: "DeepSeek V3.2",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekV32",
    parameterCount: 671,
    contextWindow: 163840,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V32,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-v3.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.259, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 0.8, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.14, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_V32,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v3.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4728, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.691, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_V31]: {
    name: "DeepSeek V3.1",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekV31",
    parameterCount: 671,
    contextWindow: 163840,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V31,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-chat-v3.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.25, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.95, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.13, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_V31,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v3.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 1.7275, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2364, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.SMART, ModelUtility.CODING],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_R1]: {
    name: "DeepSeek R1",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekR1",
    parameterCount: 671,
    contextWindow: 163840,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_R1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-r1-0528",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5, // updated: 2026-12-01 from openrouter-api
        outputTokenCost: 2.15, // updated: 2026-12-03 from openrouter-api
        cacheReadTokenCost: 0.35, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_R1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-r1",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.9096, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.6365, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.QWEN3_235B_FREE]: {
    name: "Qwen3 235B",
    by: "alibaba",
    description: "chat.models.descriptions.qwen3235bFree",
    parameterCount: 235,
    contextWindow: 262144, // updated: 2026-11-26 from openrouter-api
    icon: "si-qwen",
    inputs: ["text"], // updated: 2026-11-11 from openrouter-api
    outputs: ["text"], // updated: 2026-11-11 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN3_235B_FREE,
        apiProvider: ApiProvider.OPENROUTER,
        // Upstream renamed the base snapshot with a -2507 date suffix; the old
        // "qwen/qwen3-235b-a22b" id is gone from OpenRouter. Same model.
        providerModel: "qwen/qwen3-235b-a22b-2507",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.14, // updated: 2026-11-11 from openrouter-api
        outputTokenCost: 0.8, // updated: 2026-11-11 from openrouter-api
        cacheReadTokenCost: 0.05, // updated: 2026-11-11 from openrouter-api
      },
      {
        id: ChatModelId.QWEN3_235B_FREE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen3_235b-free",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 1.4548, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.091, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.SMART, ModelUtility.CODING],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_R1_DISTILL]: {
    enabled: false, // delisted: OpenRouter lists no deepseek-r1-distill variant; the 32B Qwen distill is gone (verified 2026-11-11), r1-0528 is a different model, no honest price
    name: "DeepSeek R1 Distill",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekR1Distill",
    parameterCount: 70,
    contextWindow: 32768,
    icon: "si-deepseek",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_R1_DISTILL,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "deepseek/deepseek-r1-distill-qwen-32b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.29, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 0.29, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_R1_DISTILL,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-r1-distill",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5274, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.5274, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.LEGACY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.QWEN_2_5_7B]: {
    enabled: false, // delisted: OpenRouter no longer lists "qwen/qwen-2.5-7b-instruct" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "Qwen 2.5 7B",
    by: "alibaba",
    description: "chat.models.descriptions.qwen257b",
    parameterCount: 7,
    contextWindow: 32768,
    icon: "si-qwen",
    inputs: ["text"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_2_5_7B,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen-2.5-7b-instruct",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_2_5_7B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-2-5-7b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],

    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ANALYSIS, ModelUtility.CODING],
  },
  // Claude Code provider variant aliases - admin-only Claude Code API access points
  // These share the same model characteristics as their OpenRouter counterparts
  [ChatModelId.CLAUDE_CODE_HAIKU]: {
    enabledWithoutPrice: true,
    name: "Claude Haiku 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeHaiku55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_HAIKU,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-haiku-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1,
        outputTokenCost: 0.5,
        pricingTiers: [
          {
            minPromptTokens: 100001,
            inputTokenCost: 0.5,
            outputTokenCost: 2.5,
            cacheReadTokenCost: 0.05,
            cacheWriteTokenCost: 0.625,
            cacheWrite1hTokenCost: 1,
          },
        ], // updated: 2026-11-24 from Anthropic
        cacheReadTokenCost: 0.01, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 0.125, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 0.2, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_CODE_HAIKU,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-code-haiku",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1604, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.8018, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 100001,
            inputTokenCost: 0.8018,
            outputTokenCost: 4.0089,
            cacheReadTokenCost: 0.0802,
            cacheWriteTokenCost: 1.0023,
            cacheWrite1hTokenCost: 1.6036,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0161, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.2005, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 0.3208, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_CODE_SONNET]: {
    enabledWithoutPrice: true,
    name: "Claude Sonnet 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_SONNET,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-sonnet-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2,
        outputTokenCost: 10,
        cacheReadTokenCost: 0.1, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 2.5, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 4, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_CODE_SONNET,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-code-sonnet",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.2071, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 16.0353, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1604, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.0089, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 6.4141, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_CODE_OPUS]: {
    enabledWithoutPrice: true,
    name: "Claude Opus 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_OPUS,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-opus-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 4,
        outputTokenCost: 20,
        cacheReadTokenCost: 0.2, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 5, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 8, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_CODE_OPUS,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-code-opus",
        creditCost: calculateCreditCost,
        inputTokenCost: 6.4141, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 32.0705, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3208, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 8.0177, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 12.8282, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_CODE_FABLE]: {
    enabledWithoutPrice: true,
    name: "Claude Fable 5.1",
    by: "anthropic",
    description: "chat.models.descriptions.claudeFable51",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_FABLE,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-fable-5-1",
        creditCost: calculateCreditCost,
        inputTokenCost: 10,
        outputTokenCost: 50,
        cacheReadTokenCost: 0.25, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 12.5, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 20, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_CODE_FABLE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-code-fable",
        creditCost: calculateCreditCost,
        inputTokenCost: 16.0353, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 80.1762, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4009, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 20.0441, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 32.0705, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  // Native agent models: local CLIs with their own tools and loops, running
  // on this machine inside a vibe thread (providers/native-agent).
  // Admin only, local only (never relayed, never resold): no UNBOTTLED rows,
  // so they get no public model page. Only an explicit pick selects them.
  [ChatModelId.NATIVE_CLAUDE_HAIKU]: {
    enabledWithoutPrice: true,
    name: "Claude Haiku 5.5 (native agent)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeHaiku55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CLAUDE_HAIKU,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "claude:claude-haiku-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1,
        outputTokenCost: 0.5,
        pricingTiers: [
          {
            minPromptTokens: 100001,
            inputTokenCost: 0.5,
            outputTokenCost: 2.5,
            cacheReadTokenCost: 0.05,
            cacheWriteTokenCost: 0.625,
            cacheWrite1hTokenCost: 1,
          },
        ],
        cacheReadTokenCost: 0.01,
        cacheWriteTokenCost: 0.125,
        cacheWrite1hTokenCost: 0.2,
        adminOnly: true,
      },
    ],
    utilities: [ModelUtility.CHAT, ModelUtility.FAST, ModelUtility.CODING],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_CLAUDE_SONNET]: {
    enabledWithoutPrice: true,
    name: "Claude Sonnet 5.5 (native agent)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CLAUDE_SONNET,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "claude:claude-sonnet-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2,
        outputTokenCost: 10,
        cacheReadTokenCost: 0.1,
        cacheWriteTokenCost: 2.5,
        cacheWrite1hTokenCost: 4,
        adminOnly: true,
      },
    ],
    utilities: [ModelUtility.CHAT, ModelUtility.CODING, ModelUtility.ANALYSIS],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_CLAUDE_OPUS]: {
    enabledWithoutPrice: true,
    name: "Claude Opus 5.5 (native agent)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CLAUDE_OPUS,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "claude:claude-opus-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 4,
        outputTokenCost: 20,
        cacheReadTokenCost: 0.2,
        cacheWriteTokenCost: 5,
        cacheWrite1hTokenCost: 8,
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_CLAUDE_FABLE]: {
    enabledWithoutPrice: true,
    name: "Claude Fable 5.2 (native agent)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeFable51",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CLAUDE_FABLE,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "claude:claude-fable-5-2",
        creditCost: calculateCreditCost,
        inputTokenCost: 8,
        outputTokenCost: 40,
        cacheReadTokenCost: 0.2,
        cacheWriteTokenCost: 10,
        cacheWrite1hTokenCost: 16,
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_CODEX_SOL]: {
    enabledWithoutPrice: true,
    name: "GPT-6.2 Sol (Codex)",
    by: "openAI",
    description: "chat.models.descriptions.gpt62Sol",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CODEX_SOL,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "codex:gpt-6.2-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 2,
        outputTokenCost: 10,
        cacheReadTokenCost: 0.1,
        cacheWriteTokenCost: 2.5,
        maxInputTokenCost: 4,
        longContextPricing: {
          minPromptTokens: 272000,
          inputTokenCost: 4,
          outputTokenCost: 15,
          cacheReadTokenCost: 0.2,
          cacheWriteTokenCost: 5,
        },
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_CODEX_ASTRA]: {
    enabledWithoutPrice: true,
    name: "GPT-6.2 Astra (Codex)",
    by: "openAI",
    description: "chat.models.descriptions.gpt62Astra",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_CODEX_ASTRA,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "codex:gpt-6.2-astra",
        creditCost: calculateCreditCost,
        inputTokenCost: 8,
        outputTokenCost: 40,
        cacheReadTokenCost: 0.4,
        cacheWriteTokenCost: 10,
        maxInputTokenCost: 16,
        longContextPricing: {
          minPromptTokens: 272000,
          inputTokenCost: 16,
          outputTokenCost: 60,
          cacheReadTokenCost: 0.8,
          cacheWriteTokenCost: 20,
        },
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_AGY_NEON]: {
    enabledWithoutPrice: true,
    name: "Gemini 4 Neon (Antigravity)",
    by: "google",
    description: "chat.models.descriptions.gemini4NeonNative",
    parameterCount: undefined,
    contextWindow: 512000,
    icon: "si-googlegemini",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_AGY_NEON,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "agy:gemini-4-neon-high",
        creditCost: calculateCreditCost,
        // Google Cloud Agent Platform global list price, before promotions.
        inputTokenCost: 3,
        outputTokenCost: 15,
        cacheReadTokenCost: 0.15,
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_AGY_CLAUDE_SONNET]: {
    enabledWithoutPrice: true,
    name: "Claude Sonnet 5.5 (Antigravity)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_AGY_CLAUDE_SONNET,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "agy:claude-sonnet-5-5-high",
        creditCost: calculateCreditCost,
        inputTokenCost: 2,
        outputTokenCost: 10,
        cacheReadTokenCost: 0.2,
        cacheWriteTokenCost: 2.5,
        cacheWrite1hTokenCost: 4,
        adminOnly: true,
      },
    ],
    utilities: [ModelUtility.CHAT, ModelUtility.CODING, ModelUtility.ANALYSIS],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.NATIVE_AGY_CLAUDE_OPUS]: {
    enabledWithoutPrice: true,
    name: "Claude Opus 5.5 (Antigravity)",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.NATIVE_AGY_CLAUDE_OPUS,
        apiProvider: ApiProvider.NATIVE_AGENT,
        providerModel: "agy:claude-opus-5-5-high",
        creditCost: calculateCreditCost,
        inputTokenCost: 4,
        outputTokenCost: 20,
        cacheReadTokenCost: 0.2,
        cacheWriteTokenCost: 5,
        cacheWrite1hTokenCost: 8,
        adminOnly: true,
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  // Multimodal image+chat models - also in imageGenModelDefinitions
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GEMINI_3_PRO_IMAGE_PREVIEW]: {
    name: "Nano Banana Pro",
    by: "google",
    description: "chat.models.descriptions.gemini3ProImagePreview",
    parameterCount: undefined,
    contextWindow: 65536,
    icon: "si-googlegemini",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3-pro-image-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 12, // updated: 2026-03-31 from openrouter-api
        imageOutputTokenCost: 120, // updated: 2026-11-15 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-03-31 from openrouter-api
        cacheWriteTokenCost: 0.375, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_PRO_IMAGE_PREVIEW,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3-pro-image-preview",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 21.8208, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 218.2075, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.6819, // updated: 2026-12-04 from unbottled.ai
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
    features: { ...defaultFeatures, streaming: false },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GPT_5_IMAGE_MINI]: {
    name: "GPT-5 Image Mini",
    by: "openAI",
    description: "chat.models.descriptions.gpt5ImageMini",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_IMAGE_MINI,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-image-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.5, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 2, // updated: 2026-03-31 from openrouter-api
        imageOutputTokenCost: 8, // updated: 2026-11-15 from openrouter-api
        cacheReadTokenCost: 0.25, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_IMAGE_MINI,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-image-mini",
        creditCost: calculateCreditCost,
        inputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 14.5472, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    // LEGACY 2026-11-13: OpenRouter retires openai/gpt-5-image-mini on
    // 2026-12-01. Chat-image successor: Nano Banana 2.1; for OpenAI quality use
    // the dedicated GPT Image 2.6 Flare / Sunburst image models.
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.FAST,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
      supportsTemperature: false,
    },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GPT_5_IMAGE]: {
    name: "GPT-5 Image",
    by: "openAI",
    description: "chat.models.descriptions.gpt5Image",
    parameterCount: undefined,
    contextWindow: 400000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-04-03 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_IMAGE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5-image",
        creditCost: calculateCreditCost,
        inputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        outputTokenCost: 10, // updated: 2026-03-31 from openrouter-api
        imageOutputTokenCost: 40, // updated: 2026-11-15 from openrouter-api
        cacheReadTokenCost: 1.25, // updated: 2026-03-31 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_IMAGE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5-image",
        creditCost: calculateCreditCost,
        inputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 72.7359, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
      },
    ],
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
      supportsTemperature: false,
    },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GPT_5_4_IMAGE_2]: {
    name: "GPT-5.4 Image 2",
    by: "openAI",
    description: "chat.models.descriptions.gpt54Image2",
    parameterCount: undefined,
    contextWindow: 272000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-07-02 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_4_IMAGE_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.4-image-2",
        creditCost: calculateCreditCost,
        inputTokenCost: 8, // updated: 2026-07-02 from openrouter-api
        outputTokenCost: 15, // updated: 2026-07-02 from openrouter-api
        imageOutputTokenCost: 30, // updated: 2026-11-15 from openrouter-api
        cacheReadTokenCost: 2, // updated: 2026-07-02 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_4_IMAGE_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.4-image-2",
        creditCost: calculateCreditCost,
        inputTokenCost: 14.5472, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 27.276, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    // LEGACY 2026-11-09: 502s upstream on OpenRouter ("Complexity 'none' is not
    // supported for this image model" / provider_unavailable). Superseded
    // 2026-11-13 by Nano Banana 2.1 (OpenAI's chat-image ids all expire in
    // Dec 2026; dedicated GPT Image 2.6 lives in image-generation/models.ts).
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
      ModelUtility.CODING,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: {
      ...defaultFeatures,
      streaming: false,
      supportsTemperature: false,
    },
  },
  // eslint-disable-next-line i18next/no-literal-string
  [ChatModelId.GEMINI_NANO_BANANA_2_1]: {
    name: "Nano Banana 2.1",
    by: "google",
    description: "chat.models.descriptions.geminiNanoBanana21",
    parameterCount: undefined,
    contextWindow: 65536,
    icon: "si-googlegemini",
    inputs: ["text", "image"], // updated: 2026-11-13 from openrouter-api
    outputs: ["text", "image"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_NANO_BANANA_2_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-nano-banana-2.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-11-13 from openrouter-api
        outputTokenCost: 7.5, // updated: 2026-11-13 from openrouter-api (image tokens $30/M, probe 1K image = $0.035)
        imageOutputTokenCost: 30, // updated: 2026-11-15 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_NANO_BANANA_2_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-nano-banana-2.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.7276, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 13.638, // updated: 2026-12-04 from unbottled.ai
        imageOutputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.IMAGE_GEN,
      ModelUtility.CREATIVE,
      ModelUtility.SMART,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, streaming: false },
  },

  // ── New models added 2026-08-16 ───────────────────────────────────────────

  [ChatModelId.CLAUDE_OPUS_4_8]: {
    name: "Claude Opus 4.8",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus48",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_4_8,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-4.8",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 25, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 10, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_4_8,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-4.8",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 45.4599, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_SONNET_5]: {
    name: "Claude Sonnet 5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet5",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_SONNET_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-sonnet-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 10, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 4, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_SONNET_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-sonnet-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_OPUS_5]: {
    name: "Claude Opus 5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus5",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 25, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 10, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 45.4599, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_OPUS_5_FAST]: {
    enabled: false, // delisted: OpenRouter lists anthropic/claude-opus-5 but no "-fast" SKU (verified 2026-11-11); plain opus-5 would misprice it, no honest price
    name: "Claude Opus 5 Fast",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus5Fast",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.CLAUDE_OPUS_5_FAST,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-5-fast",
        creditCost: calculateCreditCost,
        inputTokenCost: 10, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 50, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 1,
        cacheWriteTokenCost: 12.5,
      },
      {
        id: ChatModelId.CLAUDE_OPUS_5_FAST,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-5-fast",
        creditCost: calculateCreditCost,
        inputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 90.9198, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 22.73, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.FAST,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_FABLE_5]: {
    name: "Claude Fable 5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeFable5",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_FABLE_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-fable-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 10, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 50, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 1, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 12.5, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 20, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_FABLE_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-fable-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 90.9198, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 22.73, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.GROK_4_5]: {
    name: "Grok 4.5",
    by: "xAI",
    description: "chat.models.descriptions.grok45",
    parameterCount: undefined,
    contextWindow: 500000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 6, // updated: 2026-08-16 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4,
            outputTokenCost: 12,
            cacheReadTokenCost: 0.6,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.3, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 7.2736,
            outputTokenCost: 21.8208,
            cacheReadTokenCost: 1.0911,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GROK_4_6]: {
    name: "Grok 4.6",
    by: "xAI",
    description: "chat.models.descriptions.grok46",
    parameterCount: undefined,
    contextWindow: 500000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_6,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 6, // updated: 2026-08-16 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4,
            outputTokenCost: 12,
            cacheReadTokenCost: 1,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_6,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.6",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 7.2736,
            outputTokenCost: 21.8208,
            cacheReadTokenCost: 1.8184,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GPT_5_6_LUNA]: {
    name: "GPT-5.6 Luna",
    by: "openAI",
    description: "chat.models.descriptions.gpt56Luna",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_LUNA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-luna",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 1.2, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.4,
            outputTokenCost: 1.8,
            cacheReadTokenCost: 0.04,
            cacheWriteTokenCost: 0.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.02, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 0.25, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_LUNA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-luna",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.1821, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.7274,
            outputTokenCost: 3.2732,
            cacheReadTokenCost: 0.0728,
            cacheWriteTokenCost: 0.9092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0364, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_6_LUNA_PRO]: {
    name: "GPT-5.6 Luna Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt56LunaPro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_LUNA_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-luna-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 1.2, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.4,
            outputTokenCost: 1.8,
            cacheReadTokenCost: 0.04,
            cacheWriteTokenCost: 0.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.02, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 0.25, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_LUNA_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-luna-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.1821, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.7274,
            outputTokenCost: 3.2732,
            cacheReadTokenCost: 0.0728,
            cacheWriteTokenCost: 0.9092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0364, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_6_TERRA]: {
    name: "GPT-5.6 Terra",
    by: "openAI",
    description: "chat.models.descriptions.gpt56Terra",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_TERRA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-terra",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 12, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 4,
            outputTokenCost: 18,
            cacheReadTokenCost: 0.4,
            cacheWriteTokenCost: 5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_TERRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-terra",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 21.8208, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 7.2736,
            outputTokenCost: 32.7312,
            cacheReadTokenCost: 0.7274,
            cacheWriteTokenCost: 9.092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CHAT,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_6_TERRA_PRO]: {
    name: "GPT-5.6 Terra Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt56TerraPro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_TERRA_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-terra-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 12, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 4,
            outputTokenCost: 18,
            cacheReadTokenCost: 0.4,
            cacheWriteTokenCost: 5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_TERRA_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-terra-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 21.8208, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 7.2736,
            outputTokenCost: 32.7312,
            cacheReadTokenCost: 0.7274,
            cacheWriteTokenCost: 9.092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_6_SOL]: {
    name: "GPT-5.6 Sol",
    by: "openAI",
    description: "chat.models.descriptions.gpt56Sol",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_SOL,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 30, // updated: 2026-12-03 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 10,
            outputTokenCost: 45,
            cacheReadTokenCost: 1,
            cacheWriteTokenCost: 12.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-12-03 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-12-03 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_SOL,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 18.184,
            outputTokenCost: 81.8278,
            cacheReadTokenCost: 1.8184,
            cacheWriteTokenCost: 22.73,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_5_6_SOL_PRO]: {
    name: "GPT-5.6 Sol Pro",
    by: "openAI",
    description: "chat.models.descriptions.gpt56SolPro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_5_6_SOL_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-5.6-sol-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 5, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 30, // updated: 2026-12-03 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 10,
            outputTokenCost: 45,
            cacheReadTokenCost: 1,
            cacheWriteTokenCost: 12.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-12-03 from openrouter-api
        cacheWriteTokenCost: 6.25, // updated: 2026-12-03 from openrouter-api
      },
      {
        id: ChatModelId.GPT_5_6_SOL_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-5.6-sol-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 54.5519, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 18.184,
            outputTokenCost: 81.8278,
            cacheReadTokenCost: 1.8184,
            cacheWriteTokenCost: 22.73,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 11.365, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GEMINI_3_6_FLASH]: {
    name: "Gemini 3.6 Flash",
    by: "google",
    description: "chat.models.descriptions.gemini36Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_6_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.6-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.75, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 3.75, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.075, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.04167, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_6_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.6-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.3638, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 6.819, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1364, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.0758, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GEMINI_3_5_FLASH_LITE]: {
    name: "Gemini 3.5 Flash Lite",
    by: "google",
    description: "chat.models.descriptions.gemini35FlashLite",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_5_FLASH_LITE,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.5-flash-lite",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 2.5, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.03, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_5_FLASH_LITE,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.5-flash-lite",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GEMINI_3_7_FLASH]: {
    name: "Gemini 3.7 Flash",
    by: "google",
    description: "chat.models.descriptions.gemini37Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_7_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.75, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 3.75, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.075, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.04167, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_7_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.3638, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 6.819, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1364, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.0758, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.KIMI_K3]: {
    name: "Kimi K3",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK3",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-kimi",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.192, // updated: 2026-11-26 from openrouter-api
        // Listed price is the cheapest endpoint (Wafer); most of the 27
        // endpoints charge $3/M, the "fast" ones $4.50/M (2026-11-17).
        maxInputTokenCost: 4.5,
        outputTokenCost: 16, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.182, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.KIMI_K3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3492, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 29.0944, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.331, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GLM_5_2]: {
    name: "GLM-5.2",
    by: "zAi",
    description: "chat.models.descriptions.glm52",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.007, // updated: 2026-11-21 from openrouter-endpoints
        outputTokenCost: 5.8, // updated: 2026-12-01 from openrouter-api
        cacheReadTokenCost: 0.006, // updated: 2026-11-21 from openrouter-endpoints
      },
      {
        id: ChatModelId.GLM_5_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0128, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 10.5467, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.011, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.FAST,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MINIMAX_M3]: {
    name: "MiniMax M3",
    by: "miniMax",
    description: "chat.models.descriptions.minimaxM3",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-minimax",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MINIMAX_M3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/minimax-m3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 1.2, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.06, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.MINIMAX_M3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "minimax-m3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5456, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.1821, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1092, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.LEGACY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.QWEN_3_7_FLASH]: {
    name: "Qwen 3.7 Flash",
    by: "alibaba",
    description: "chat.models.descriptions.qwen37Flash",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-qwen",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_3_7_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen3.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.03, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 0.13, // updated: 2026-08-16 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 32000,
            inputTokenCost: 0.1,
            outputTokenCost: 0.4,
            cacheReadTokenCost: 0.02,
            cacheWriteTokenCost: 0.125,
          },
          {
            minPromptTokens: 256000,
            inputTokenCost: 0.2,
            outputTokenCost: 0.8,
            cacheReadTokenCost: 0.04,
            cacheWriteTokenCost: 0.25,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.006, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.038, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_3_7_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-3.7-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.2364, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 32000,
            inputTokenCost: 0.1819,
            outputTokenCost: 0.7274,
            cacheReadTokenCost: 0.0364,
            cacheWriteTokenCost: 0.2273,
          },
          {
            minPromptTokens: 256000,
            inputTokenCost: 0.3637,
            outputTokenCost: 1.4548,
            cacheReadTokenCost: 0.0728,
            cacheWriteTokenCost: 0.4546,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.011, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.0691, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.LEGACY, ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.QWEN_3_8_MAX]: {
    name: "Qwen 3.8 Max",
    by: "alibaba",
    description: "chat.models.descriptions.qwen38Max",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-qwen",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_3_8_MAX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen3.8-max-0902",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 6, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.25, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_3_8_MAX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-3.8-max",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MIMO_V2_5]: {
    enabled: false, // delisted: OpenRouter no longer lists "xiaomi/mimo-v2.5" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "MiMo V2.5",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV25",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-xiaomi",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "xiaomi/mimo-v2.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.08, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.MIMO_V2_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1455, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MIMO_V2_5_PRO]: {
    enabled: false, // delisted: OpenRouter no longer lists "xiaomi/mimo-v2.5-pro" (verified 2026-11-26); page and stored picks resolve to the successor
    name: "MiMo V2.5 Pro",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV25Pro",
    parameterCount: undefined,
    contextWindow: 262144,
    icon: "si-xiaomi",
    inputs: ["text"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_5_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "xiaomi/mimo-v2.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.48, // updated: 2026-11-21 from openrouter-endpoints
        outputTokenCost: 1.8, // updated: 2026-11-21 from openrouter-endpoints
        cacheReadTokenCost: 0.096, // updated: 2026-11-21 from openrouter-endpoints
      },
      {
        id: ChatModelId.MIMO_V2_5_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.5-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8729, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.2732, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1746, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.META_MUSE_SPARK_1_2]: {
    name: "Meta Muse Spark 1.2",
    by: "meta",
    description: "chat.models.descriptions.metaMuseSpark12",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-meta",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.META_MUSE_SPARK_1_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "meta/muse-spark-1.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 4.25, // updated: 2026-08-16 from openrouter-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.META_MUSE_SPARK_1_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "meta-muse-spark-1.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 7.7282, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MISTRAL_MEDIUM_3_5]: {
    name: "Mistral Medium 3.5",
    by: "mistralAI",
    description: "chat.models.descriptions.mistralMedium35",
    parameterCount: undefined,
    contextWindow: 262144,
    icon: "si-mistralai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MISTRAL_MEDIUM_3_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "mistralai/mistral-medium-3-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-08-16 from openrouter-api
        outputTokenCost: 7.5, // updated: 2026-08-16 from openrouter-api
      },
      {
        id: ChatModelId.MISTRAL_MEDIUM_3_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mistral-medium-3.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.7276, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 13.638, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.CLAUDE_OPUS_5_5]: {
    name: "Claude Opus 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeOpus55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_OPUS,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-opus-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 4,
        outputTokenCost: 20,
        cacheReadTokenCost: 0.2, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 5, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 8, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_OPUS_5_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-opus-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 4, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 20, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 5, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 8, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_OPUS_5_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-opus-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 14.5472, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_SONNET_5_5]: {
    name: "Claude Sonnet 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeSonnet55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_SONNET,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-sonnet-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2,
        outputTokenCost: 10,
        cacheReadTokenCost: 0.1, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 2.5, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 4, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_SONNET_5_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-sonnet-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 10, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 4, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_SONNET_5_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-sonnet-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_HAIKU_5_5]: {
    name: "Claude Haiku 5.5",
    by: "anthropic",
    description: "chat.models.descriptions.claudeHaiku55",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_HAIKU,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-haiku-5-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1,
        outputTokenCost: 0.5,
        pricingTiers: [
          {
            minPromptTokens: 100001,
            inputTokenCost: 0.5,
            outputTokenCost: 2.5,
            cacheReadTokenCost: 0.05,
            cacheWriteTokenCost: 0.625,
            cacheWrite1hTokenCost: 1,
          },
        ], // updated: 2026-11-24 from Anthropic
        cacheReadTokenCost: 0.01, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 0.125, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 0.2, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_HAIKU_5_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-haiku-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 100000,
            inputTokenCost: 0.5,
            outputTokenCost: 2.5,
            cacheReadTokenCost: 0.05,
            cacheWriteTokenCost: 0.625,
            cacheWrite1hTokenCost: 1,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.01, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
        cacheWrite1hTokenCost: 0.2, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_HAIKU_5_5,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-haiku-5.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 100000,
            inputTokenCost: 0.9092,
            outputTokenCost: 4.546,
            cacheReadTokenCost: 0.091,
            cacheWriteTokenCost: 1.1365,
            cacheWrite1hTokenCost: 1.8184,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0182, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.CLAUDE_FABLE_5_1]: {
    name: "Claude Fable 5.1",
    by: "anthropic",
    description: "chat.models.descriptions.claudeFable51",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_FABLE_5_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-fable-5.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 10, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 50, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.25, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 12.5, // updated: 2026-11-07 from openrouter-api
        cacheWrite1hTokenCost: 20, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_FABLE_5_1,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-fable-5.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 90.9198, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.4546, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 22.73, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },
  [ChatModelId.CLAUDE_FABLE_5_2]: {
    name: "Claude Fable 5.2",
    by: "anthropic",
    description: "chat.models.descriptions.claudeFable52",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-anthropic",
    inputs: ["text", "image"], // updated: 2026-11-09 from openrouter-api
    outputs: ["text"], // updated: 2026-11-09 from openrouter-api
    providers: [
      {
        id: ChatModelId.CLAUDE_CODE_FABLE,
        apiProvider: ApiProvider.CLAUDE_CODE,
        providerModel: "claude-fable-5-2",
        creditCost: calculateCreditCost,
        inputTokenCost: 8,
        outputTokenCost: 40,
        cacheReadTokenCost: 0.2, // updated: 2026-11-24 from Anthropic
        cacheWriteTokenCost: 10, // updated: 2026-11-24 from Anthropic
        cacheWrite1hTokenCost: 16, // updated: 2026-11-24 from Anthropic
        adminOnly: true,
      },
      {
        id: ChatModelId.CLAUDE_FABLE_5_2,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "anthropic/claude-fable-5.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 8, // updated: 2026-11-09 from openrouter-api
        outputTokenCost: 40, // updated: 2026-11-09 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-09 from openrouter-api
        cacheWriteTokenCost: 10, // updated: 2026-11-09 from openrouter-api
        cacheWrite1hTokenCost: 16, // updated: 2026-11-24 from openrouter-api
      },
      {
        id: ChatModelId.CLAUDE_FABLE_5_2,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "claude-fable-5.2",
        creditCost: calculateCreditCost,
        inputTokenCost: 14.5472, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 72.7359, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheWrite1hTokenCost: 29.0944, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.CREATIVE,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY, ModelUtility.CONTROVERSIAL],
  },

  [ChatModelId.GPT_6_ASTRA]: {
    name: "GPT-6 Astra",
    by: "openAI",
    description: "chat.models.descriptions.gpt6Astra",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_6_ASTRA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6-astra",
        creditCost: calculateCreditCost,
        inputTokenCost: 10, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 50, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 20,
            outputTokenCost: 75,
            cacheReadTokenCost: 2,
            cacheWriteTokenCost: 25,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 1, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 12.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_ASTRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6-astra",
        creditCost: calculateCreditCost,
        inputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 90.9198, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 36.368,
            outputTokenCost: 136.3797,
            cacheReadTokenCost: 3.6368,
            cacheWriteTokenCost: 45.4599,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 22.73, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_6_1_SOL]: {
    name: "GPT-6.1 Sol",
    by: "openAI",
    description: "chat.models.descriptions.gpt61Sol",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_6_1_SOL,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6.1-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 10, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 4,
            outputTokenCost: 15,
            cacheReadTokenCost: 0.2,
            cacheWriteTokenCost: 5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_1_SOL,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6.1-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 7.2736,
            outputTokenCost: 27.276,
            cacheReadTokenCost: 0.3637,
            cacheWriteTokenCost: 9.092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_6_1_TERRA]: {
    name: "GPT-6.1 Terra",
    by: "openAI",
    description: "chat.models.descriptions.gpt61Terra",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_6_1_TERRA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6.1-terra",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 5, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 2,
            outputTokenCost: 7.5,
            cacheReadTokenCost: 0.1,
            cacheWriteTokenCost: 2.5,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.05, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 1.25, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_1_TERRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6.1-terra",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 9.092, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 3.6368,
            outputTokenCost: 13.638,
            cacheReadTokenCost: 0.1819,
            cacheWriteTokenCost: 4.546,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.091, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.CHAT,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GPT_6_LUNA]: {
    name: "GPT-6 Luna",
    by: "openAI",
    description: "chat.models.descriptions.gpt6Luna",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GPT_6_LUNA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6-luna",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.2,
            outputTokenCost: 0.75,
            cacheReadTokenCost: 0.02,
            cacheWriteTokenCost: 0.25,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.01, // updated: 2026-11-07 from openrouter-api
        cacheWriteTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_LUNA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6-luna",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 0.3637,
            outputTokenCost: 1.3638,
            cacheReadTokenCost: 0.0364,
            cacheWriteTokenCost: 0.4546,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0182, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [ModelUtility.CHAT, ModelUtility.FAST],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.ROLEPLAY],
  },

  [ChatModelId.GEMINI_4_ARGON]: {
    name: "Gemini 4 Argon",
    by: "google",
    description: "chat.models.descriptions.gemini4Argon",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_4_ARGON,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-4-argon",
        creditCost: calculateCreditCost,
        inputTokenCost: 4, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 20, // updated: 2026-12-03 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-12-03 from openrouter-api
        cacheWriteTokenCost: 0.375, // updated: 2026-12-03 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_4_ARGON,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-4-argon",
        creditCost: calculateCreditCost,
        inputTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.6819, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GEMINI_3_8_FLASH]: {
    name: "Gemini 3.8 Flash",
    by: "google",
    description: "chat.models.descriptions.gemini38Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_3_8_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-3.8-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.825, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 4.125, // updated: 2026-12-03 from openrouter-api
        cacheReadTokenCost: 0.0825, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.04167, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_3_8_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-3.8-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5002, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 7.5009, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1501, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.0758, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GROK_4_7]: {
    name: "Grok 4.7",
    by: "xAI",
    description: "chat.models.descriptions.grok47",
    parameterCount: undefined,
    contextWindow: 500000,
    icon: "si-x",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GROK_4_7,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "x-ai/grok-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 6, // updated: 2026-11-07 from openrouter-api
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 4,
            outputTokenCost: 12,
            cacheReadTokenCost: 1,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.5, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GROK_4_7,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "grok-4.7",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 10.9104, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 200000,
            inputTokenCost: 7.2736,
            outputTokenCost: 21.8208,
            cacheReadTokenCost: 1.8184,
          },
        ], // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.KIMI_K3_1_PRO]: {
    name: "Kimi K3.1 Pro",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK31Pro",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-kimi",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.KIMI_K3_1_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "moonshotai/kimi-k3.1-pro",
        creditCost: calculateCreditCost,
        // 2026-12-06: Wafer 0.253 / 8.1 / 0.18, Relace 0.2403 / 8.1523 / 0.2;
        // list the higher rate of each so either endpoint is covered.
        inputTokenCost: 0.253, // updated: 2026-12-06 from openrouter-endpoints
        outputTokenCost: 8.1523, // updated: 2026-12-06 from openrouter-endpoints
        cacheReadTokenCost: 0.2, // updated: 2026-12-06 from openrouter-endpoints
      },
      {
        id: ChatModelId.KIMI_K3_1_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k3.1-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.4601, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 16.0019, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3274, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.DEEPSEEK_V4_1_FLASH]: {
    name: "DeepSeek V4.1 Flash",
    by: "deepSeek",
    description: "chat.models.descriptions.deepseekV41Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-deepseek",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V4_1_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        // The 2026-10-17 snapshot is what DeepSeek serves as deepseek-flash
        // (also behind ~deepseek/deepseek-flash-latest), so pin the snapshot.
        // 2026-11-16: OpenRouter raised the snapshot to 0.30 / 1.20 while the
        // older undated alias dropped to 0.14 / 0.42 (the two prices swapped).
        // 2026-12-01: the cheapest live endpoint (Sail Research, fp4) lists
        // 0.02 / 0.20; OpenRouter bills the endpoint that served the call.
        providerModel: "deepseek/deepseek-v4.1-flash-1017",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.02, // updated: 2026-12-01 from openrouter-api
        outputTokenCost: 0.2, // updated: 2026-12-01 from openrouter-api
        cacheReadTokenCost: 0.001, // updated: 2026-12-01 from openrouter-api
      },
      {
        id: ChatModelId.DEEPSEEK_V4_1_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v4.1-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0364, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0019, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.QWEN_3_8_FLASH]: {
    name: "Qwen 3.8 Flash",
    by: "alibaba",
    description: "chat.models.descriptions.qwen38Flash",
    parameterCount: undefined,
    contextWindow: 1000000,
    icon: "si-qwen",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_3_8_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen3.8-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.15, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.47, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.016, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_3_8_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-3.8-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.8547, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0291, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GLM_5_3]: {
    name: "GLM-5.3",
    by: "zAi",
    description: "chat.models.descriptions.glm53",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-zdotai",
    inputs: ["text"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0697, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 1.4, // updated: 2026-11-26 from openrouter-api
        cacheReadTokenCost: 0.0689, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5_3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1268, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.5458, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1253, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GLM_5_3_FLASH]: {
    name: "GLM-5.3 Flash",
    by: "zAi",
    description: "chat.models.descriptions.glm53Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-zdotai",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_3_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5.3-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0356, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 0.0815, // updated: 2026-11-26 from openrouter-api
        cacheReadTokenCost: 0.03, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5_3_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "glm-5.3-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0648, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.1482, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0546, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MIMO_V2_6_PRO]: {
    name: "MiMo V2.6 Pro",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV26Pro",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-xiaomi",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_6_PRO,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "xiaomi/mimo-v2.6-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.435, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 0.87, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.0036, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.MIMO_V2_6_PRO,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.6-pro",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.7911, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 1.5821, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0066, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MIMO_V2_6_FLASH]: {
    name: "MiMo V2.6 Flash",
    by: "xiaomi",
    description: "chat.models.descriptions.mimoV26Flash",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-xiaomi",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MIMO_V2_6_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "xiaomi/mimo-v2.6-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.14, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 0.28, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.0028, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.MIMO_V2_6_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mimo-v2.6-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2546, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.5092, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0051, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.META_MUSE_SPARK_1_3]: {
    name: "Meta Muse Spark 1.3",
    by: "meta",
    description: "chat.models.descriptions.metaMuseSpark13",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-meta",
    inputs: ["text", "image", "video"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.META_MUSE_SPARK_1_3,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "meta/muse-spark-1.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 4.25, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.META_MUSE_SPARK_1_3,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "meta-muse-spark-1.3",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.273, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 7.7282, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2728, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.META_MUSE_WONDER]: {
    name: "Meta Muse Wonder",
    by: "meta",
    description: "chat.models.descriptions.metaMuseWonder",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-meta",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.META_MUSE_WONDER,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "meta/muse-wonder",
        creditCost: calculateCreditCost,
        inputTokenCost: 4, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 20, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.META_MUSE_WONDER,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "meta-muse-wonder",
        creditCost: calculateCreditCost,
        inputTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MISTRAL_LARGE_4]: {
    name: "Mistral Large 4",
    by: "mistralAI",
    description: "chat.models.descriptions.mistralLarge4",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-mistralai",
    inputs: ["text", "image"], // updated: 2026-11-07 from openrouter-api
    outputs: ["text"], // updated: 2026-11-07 from openrouter-api
    providers: [
      {
        id: ChatModelId.MISTRAL_LARGE_4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "mistralai/mistral-large-4-0",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.7, // updated: 2026-11-07 from openrouter-api
        outputTokenCost: 2.1, // updated: 2026-11-07 from openrouter-api
        cacheReadTokenCost: 0.07, // updated: 2026-11-07 from openrouter-api
      },
      {
        id: ChatModelId.MISTRAL_LARGE_4,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "mistral-large-4",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.2729, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 3.8187, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1273, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  // Mainstream models added 2026-11-13
  [ChatModelId.GEMINI_4_HYDROGEN]: {
    name: "Gemini 4 Hydrogen",
    by: "google",
    description: "chat.models.descriptions.gemini4Hydrogen",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-13 from openrouter-api
    outputs: ["text"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_4_HYDROGEN,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "google/gemini-4-hydrogen",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-11-13 from openrouter-api
        outputTokenCost: 7.5, // updated: 2026-11-13 from openrouter-api
        cacheReadTokenCost: 0.075, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.08334, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_4_HYDROGEN,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-4-hydrogen",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.7276, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 13.638, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1364, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.1516, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.FAST,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.GEMINI_4_CARBON]: {
    name: "Gemini 4 Carbon",
    by: "google",
    description: "chat.models.descriptions.gemini4Carbon",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-googlegemini",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-13 from openrouter-api
    outputs: ["text"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ChatModelId.GEMINI_4_CARBON,
        apiProvider: ApiProvider.OPENROUTER,
        // Google's introductory $2 / $10 ended 2026-11-30; list price is now $4 / $20.
        providerModel: "google/gemini-4-carbon",
        creditCost: calculateCreditCost,
        inputTokenCost: 4, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 20, // updated: 2026-12-03 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-12-03 from openrouter-api
        cacheWriteTokenCost: 0.375, // updated: 2026-12-03 from openrouter-api
      },
      {
        id: ChatModelId.GEMINI_4_CARBON,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gemini-4-carbon",
        creditCost: calculateCreditCost,
        inputTokenCost: 7.2736, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 36.368, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.6819, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.MINIMAX_M3_1_FLASH]: {
    name: "MiniMax M3.1 Flash",
    by: "miniMax",
    description: "chat.models.descriptions.minimaxM31Flash",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-minimax",
    inputs: ["text", "image", "video"], // updated: 2026-11-13 from openrouter-api
    outputs: ["text"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ChatModelId.MINIMAX_M3_1_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/minimax-m3.1-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.075, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 0.3, // updated: 2026-11-13 from openrouter-api
        pricingTiers: [
          {
            utcStart: 1500,
            utcEnd: 100,
            inputTokenCost: 0.075,
            outputTokenCost: 0.3,
            cacheReadTokenCost: 0.0075,
          },
          {
            utcStart: 100,
            utcEnd: 1500,
            inputTokenCost: 0.15,
            outputTokenCost: 0.6,
            cacheReadTokenCost: 0.015,
          },
        ], // updated: 2026-11-24 from openrouter-api
        cacheReadTokenCost: 0.0075, // updated: 2026-11-26 from openrouter-api
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.META_MUSE_EMBER]: {
    name: "Meta Muse Ember",
    by: "meta",
    description: "chat.models.descriptions.metaMuseEmber",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-meta",
    inputs: ["text", "image", "video", "audio"], // updated: 2026-11-13 from openrouter-api
    outputs: ["text"], // updated: 2026-11-13 from openrouter-api
    providers: [
      {
        id: ChatModelId.META_MUSE_EMBER,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "meta/muse-ember",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-11-13 from openrouter-api
        outputTokenCost: 0.5, // updated: 2026-11-13 from openrouter-api
        cacheReadTokenCost: 0.004, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 0.125, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.META_MUSE_EMBER,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "meta-muse-ember",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.9092, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0073, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 0.2273, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED]: {
    name: "DeepSeek V4.1 Flash Uncensored",
    by: "veniceAI",
    description: "chat.models.descriptions.veniceDeepseekV41FlashUncensored",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "venice-ai-logo",
    inputs: ["text", "image"], // updated: 2026-11-07 from nano-gpt-api
    outputs: ["text"], // updated: 2026-11-07 from nano-gpt-api
    providers: [
      // NanoGPT first: same price, native tool calling (Venice prompt-engineers
      // tools, which this model answers in raw markup).
      {
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "deepseek/deepseek-v4.1-flash-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.33, // updated: 2026-11-07 from nano-gpt-api
        outputTokenCost: 1.32, // updated: 2026-11-07 from nano-gpt-api
        cacheReadTokenCost: 0.009, // updated: 2026-12-06 from nano-gpt-api
      },
      // Venice: the 2026-10-17 snapshot, Venice's default text model and the
      // same snapshot the mainstream DeepSeek V4.1 Flash pins. Same price as
      // the undated alias. (NanoGPT's 1017 route runs on a single host, so
      // the multi-host undated route above stays primary.)
      {
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "deepseek-v4-1-flash-1017-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.33, // updated: 2026-11-13 from venice-api
        outputTokenCost: 1.32, // updated: 2026-11-13 from venice-api
        cacheReadTokenCost: 0.00825, // updated: 2026-11-13 from venice-api
      },
      {
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "abliteration-ai/abliterated-model-large-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-11-07 from nano-gpt-api
        outputTokenCost: 2, // updated: 2026-11-07 from nano-gpt-api
        cacheReadTokenCost: 0.1, // updated: 2026-11-07 from nano-gpt-api
      },
      {
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "abliteration-abliterated-model-large-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.25, // updated: 2026-11-07 from venice-api
        outputTokenCost: 2.5, // updated: 2026-11-07 from venice-api
        cacheReadTokenCost: 0.125, // updated: 2026-11-07 from venice-api
      },
      {
        // Refuseless direct route ($0.12/$0.45); listed before OpenUncensored so direct wins ties when both keys exist.
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.REFUSELESS,
        providerModel: "deepseek-v4.1-flash-abliterated",
        // Text-only: Refuseless lists no vision for this build; images would be
        // dropped silently, so image turns gap-fill and the vision bridge skips it.
        inputs: ["text"],
        creditCost: calculateCreditCost,
        inputTokenCost: 0.12, // updated: 2026-11-29 from refuseless-api
        outputTokenCost: 0.45, // updated: 2026-11-29 from refuseless-api
        cacheReadTokenCost: 0.025, // updated: 2026-11-29 from refuseless-api
      },
      {
        // OpenUncensored undated alias (cheapest online tool host); used when configured and cheapest.
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "deepseek-v4.1-flash-uncensored",
        // Text-only: prod 2026-11-30 this route got the image bytes as the default
        // vision bridge and answered from the prompt alone (image never seen).
        inputs: ["text"],
        creditCost: calculateCreditCost,
        inputTokenCost: 0.12, // updated: 2026-11-27 from openuncensored-api
        outputTokenCost: 0.45, // updated: 2026-11-27 from openuncensored-api
        cacheReadTokenCost: 0.025, // updated: 2026-11-27 from openuncensored-api
      },
      {
        id: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "venice-deepseek-v4.1-flash-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5292, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.1167, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0133, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.CREATIVE,
      ModelUtility.ROLEPLAY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  // Uncensored models added 2026-11-13
  [ChatModelId.DRUMMER_ARTEMIS_31B]: {
    enabled: false, // NanoGPT confirmed model_retired on 2026-12-04.
    retirement: { reason: "providerRetired", checkedOn: "2026-12-04" },
    // TheDrummer's Gemma 4 31B roleplay/fiction finetune. Probed 2026-11-13:
    // writes explicit adult and grimdark scenes without refusing, native tool
    // calls work. v1.1 kept over the newer v1.2 route (v1.2: 64K context, no
    // tools, single host that timed out on the probe). Text-only: NanoGPT lists
    // image input (the Gemma 4 base), but its route rejects any image with
    // "No available route for this model supports non-text media input"
    // (prod 2026-11-30), so images reach it through the vision gap fill.
    name: "Artemis 31B",
    by: "theDrummer",
    description: "chat.models.descriptions.drummerArtemis31b",
    parameterCount: 31,
    contextWindow: 262144, // updated: 2026-11-13 from nano-gpt-api
    icon: "theater",
    inputs: ["text"], // NanoGPT route rejects images (verified 2026-11-30)
    outputs: ["text"], // updated: 2026-11-13 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.DRUMMER_ARTEMIS_31B,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "TheDrummer/Artemis-v1.1",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-11-13 from nano-gpt-api
        outputTokenCost: 0.45, // updated: 2026-11-13 from nano-gpt-api
        cacheReadTokenCost: 0.05, // updated: 2026-11-13 from nano-gpt-api
      },
      {
        id: ChatModelId.DRUMMER_ARTEMIS_31B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "drummer-artemis-31b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1604, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.7216, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0802, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.UNCENSORED,
      ModelUtility.ROLEPLAY,
      ModelUtility.ROLEPLAY_DARK,
      ModelUtility.CREATIVE,
      ModelUtility.ADULT_EXPLICIT,
      ModelUtility.CHAT,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "fineTuned",
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING, ModelUtility.ANALYSIS],
  },
  [ChatModelId.HERMES_4_405B]: {
    // Nous Research's Hermes 4 on Llama 3.1 405B, hybrid reasoning. Lightly
    // aligned open weights (steerable, fewer refusals than the labs), NOT
    // abliterated, so OPEN tier, not UNCENSORED. OpenRouter (checked
    // 2026-11-27): one Nebius endpoint, 131K context, no tool calls; the 70B
    // sibling is not on OpenRouter.
    name: "Hermes 4 405B",
    by: "nousResearch",
    description: "chat.models.descriptions.hermes4405b",
    parameterCount: 405,
    contextWindow: 131072, // updated: 2026-11-27 from openrouter-api
    icon: "brain",
    inputs: ["text"], // updated: 2026-11-27 from openrouter-api
    outputs: ["text"], // updated: 2026-11-27 from openrouter-api
    providers: [
      {
        id: ChatModelId.HERMES_4_405B,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "nousresearch/hermes-4-405b",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-11-27 from openrouter-api
        outputTokenCost: 3, // updated: 2026-11-27 from openrouter-api
        cacheReadTokenCost: 0.2, // updated: 2026-11-27 from openrouter-api
      },
      {
        id: ChatModelId.HERMES_4_405B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hermes-4-405b",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.8184, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 5.4552, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.3637, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CREATIVE,
      ModelUtility.ROLEPLAY,
      ModelUtility.CHAT,
      ModelUtility.REASONING,
    ],
    supportsTools: false,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: false },
    weaknesses: [ModelUtility.CODING],
  },

  [ChatModelId.GPT_6_2_SOL]: {
    name: "GPT-6.2 Sol",
    by: "openAI",
    description: "chat.models.descriptions.gpt62Sol",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.GPT_6_2_SOL,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6.2-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 2, // updated: 2026-11-21 from openrouter-api
        outputTokenCost: 10, // updated: 2026-11-21 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-11-21 from openrouter-api
        cacheWriteTokenCost: 2.5, // updated: 2026-11-21 from openrouter-api
        longContextPricing: {
          minPromptTokens: 272000,
          inputTokenCost: 4,
          outputTokenCost: 15,
          cacheReadTokenCost: 0.2,
          cacheWriteTokenCost: 5,
        },
        maxInputTokenCost: 4, // updated: 2026-11-21 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_2_SOL,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6.2-sol",
        creditCost: calculateCreditCost,
        inputTokenCost: 3.6368, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1819, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 4.546, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 7.2736,
            outputTokenCost: 27.276,
            cacheReadTokenCost: 0.3637,
            cacheWriteTokenCost: 9.092,
          },
        ], // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GPT_6_2_ASTRA]: {
    name: "GPT-6.2 Astra",
    by: "openAI",
    description: "chat.models.descriptions.gpt62Astra",
    parameterCount: undefined,
    contextWindow: 1050000,
    icon: "si-openai",
    inputs: ["text", "image"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.GPT_6_2_ASTRA,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "openai/gpt-6.2-astra",
        creditCost: calculateCreditCost,
        inputTokenCost: 8, // updated: 2026-11-21 from openrouter-api
        outputTokenCost: 40, // updated: 2026-11-21 from openrouter-api
        cacheReadTokenCost: 0.4, // updated: 2026-11-21 from openrouter-api
        cacheWriteTokenCost: 10, // updated: 2026-11-21 from openrouter-api
        longContextPricing: {
          minPromptTokens: 272000,
          inputTokenCost: 16,
          outputTokenCost: 60,
          cacheReadTokenCost: 0.8,
          cacheWriteTokenCost: 20,
        },
        maxInputTokenCost: 16, // updated: 2026-11-21 from openrouter-api
      },
      {
        id: ChatModelId.GPT_6_2_ASTRA,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "gpt-6.2-astra",
        creditCost: calculateCreditCost,
        inputTokenCost: 14.5472, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 72.7359, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.7274, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 18.184, // updated: 2026-12-04 from unbottled.ai
        pricingTiers: [
          {
            minPromptTokens: 272000,
            inputTokenCost: 29.0944,
            outputTokenCost: 109.1038,
            cacheReadTokenCost: 1.4548,
            cacheWriteTokenCost: 36.368,
          },
        ], // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.SUPERGEMMA_4_26B]: {
    enabled: false, // retired: NanoGPT returns model_retired for "jiunsong/supergemma4-26b-uncensored" (verified 2026-12-01); page and stored picks resolve to the successor
    retirement: { reason: "providerRetired", checkedOn: "2026-12-01" },
    name: "SuperGemma4 26B Uncensored",
    by: "jiunsong",
    description: "chat.models.descriptions.superGemma426b",
    parameterCount: 26,
    contextWindow: 256000,
    icon: "brain",
    inputs: ["text", "image"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.SUPERGEMMA_4_26B,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "jiunsong/supergemma4-26b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1625, // updated: 2026-11-21 from nano-gpt-api
        outputTokenCost: 0.5, // updated: 2026-11-21 from nano-gpt-api
        cacheReadTokenCost: 0.1625, // updated: 2026-11-21 from nano-gpt-api
      },
      {
        id: ChatModelId.SUPERGEMMA_4_26B,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "supergemma4-26b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.2606, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.8018, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2606, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.LEGACY,
      ModelUtility.UNCENSORED,
      ModelUtility.CHAT,
      ModelUtility.CREATIVE,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "fineTuned",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.DEEPSEEK_V4_1_FLASH_CSF]: {
    name: "DeepSeek V4.1 Flash Abliterated CSF",
    by: "jcartu",
    description: "chat.models.descriptions.deepseekV41FlashCsf",
    parameterCount: undefined,
    contextWindow: 1048576,
    icon: "si-deepseek",
    inputs: ["text"],
    outputs: ["text"],
    providers: [
      {
        id: ChatModelId.DEEPSEEK_V4_1_FLASH_CSF,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel:
          "jcartu/deepseek-v4.1-flash-1017-abliterated-lossless-csf",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.315, // updated: 2026-11-21 from nano-gpt-api
        outputTokenCost: 1.05, // updated: 2026-11-21 from nano-gpt-api
        cacheReadTokenCost: 0.021, // updated: 2026-11-21 from nano-gpt-api
      },
      {
        id: ChatModelId.DEEPSEEK_V4_1_FLASH_CSF,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "deepseek-v4.1-flash-1017-abliterated-csf",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.5052, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 1.6837, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0337, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.QWEN_4_MAX]: {
    name: "Qwen 4 Max",
    by: "alibaba",
    description: "chat.models.descriptions.qwen4Max",
    parameterCount: undefined,
    contextWindow: 1000000, // updated: 2026-11-16 from openrouter-api
    icon: "si-qwen",
    inputs: ["text", "image", "video"], // updated: 2026-11-16 from openrouter-api
    outputs: ["text"], // updated: 2026-11-16 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_4_MAX,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen4-max",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.425, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 4.275, // updated: 2026-11-26 from openrouter-api
        cacheReadTokenCost: 0.07125, // updated: 2026-11-26 from openrouter-api
        cacheWriteTokenCost: 1.78125, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_4_MAX,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "qwen-4-max",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.5913, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 7.7737, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.1296, // updated: 2026-12-04 from unbottled.ai
        cacheWriteTokenCost: 3.2391, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.VISION,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },

  [ChatModelId.KIMI_K3_1_PRO_UNCENSORED]: {
    // Abliterated Kimi K3.1 Pro through NanoGPT (YetaLabs primary since
    // 2026-12-01, Lyber fallback; added 2026-11-16):
    // text only, reasoning on, native tool calls per NanoGPT capabilities.
    name: "Kimi K3.1 Pro Uncensored",
    by: "moonshotAI",
    description: "chat.models.descriptions.kimiK31ProUncensored",
    parameterCount: undefined,
    contextWindow: 1048576, // updated: 2026-11-16 from nano-gpt-api
    icon: "si-kimi",
    inputs: ["text"], // updated: 2026-11-16 from nano-gpt-api
    outputs: ["text"], // updated: 2026-11-16 from nano-gpt-api
    providers: [
      {
        // YetaLabs abliterated Kimi K3.1 Pro on NanoGPT ($1.54/$3.08 vs Lyber
        // $4/$15). Held on 2026-11-26 (all_fallbacks_failed); smoke OK
        // 2026-12-01 (113 in / 35 out, $0.00028182 reported).
        id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "yetalabs/kimi-k3.1-pro-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.4, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 2.8, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.14, // updated: 2026-12-06 from nano-gpt-api
      },
      {
        id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "lyber/kimi-k3.1-pro-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 4, // updated: 2026-11-16 from nano-gpt-api
        outputTokenCost: 15, // updated: 2026-11-16 from nano-gpt-api
        cacheReadTokenCost: 0.4, // updated: 2026-12-06 from nano-gpt-api
      },
      {
        // Refuseless direct route ($1.50/$3.00 vs NanoGPT $4/$15); listed before OpenUncensored so direct wins ties when both keys exist.
        id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
        apiProvider: ApiProvider.REFUSELESS,
        providerModel: "kimi-k3.1-pro-abliterated",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-11-29 from refuseless-api
        outputTokenCost: 3, // updated: 2026-11-29 from refuseless-api
        cacheReadTokenCost: 0.15, // updated: 2026-11-29 from refuseless-api
      },
      {
        // OpenUncensored (Refuseless host, $1.50/$3.00 vs NanoGPT $4/$15); used when configured and cheapest.
        id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "kimi-k3.1-pro-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.5, // updated: 2026-11-27 from openuncensored-api
        outputTokenCost: 3, // updated: 2026-11-27 from openuncensored-api
        cacheReadTokenCost: 0.15, // updated: 2026-12-01 from openuncensored-api
      },
      {
        id: ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "kimi-k3.1-pro-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 2.4695, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 4.9389, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.2406, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.SMART,
      ModelUtility.REASONING,
      ModelUtility.CODING,
      ModelUtility.CREATIVE,
      ModelUtility.ANALYSIS,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.HY_4]: {
    // Tencent's flagship (official release, OpenRouter 2026-11-04). Reasoning
    // on by default, tool calls, text + image in. Smoke OK 2026-11-26.
    name: "Hy4",
    by: "tencent",
    description: "chat.models.descriptions.hy4",
    parameterCount: undefined,
    contextWindow: 1048576, // updated: 2026-11-26 from openrouter-api
    icon: "brain",
    inputs: ["text", "image"], // updated: 2026-11-26 from openrouter-api
    outputs: ["text"], // updated: 2026-11-26 from openrouter-api
    providers: [
      {
        id: ChatModelId.HY_4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "tencent/hy4",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.417, // updated: 2026-11-26 from openrouter-api
        outputTokenCost: 1.2505, // updated: 2026-11-26 from openrouter-api
        cacheReadTokenCost: 0.021, // updated: 2026-11-26 from openrouter-api
      },
      {
        id: ChatModelId.HY_4,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "tencent/hy4",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.417, // updated: 2026-11-26 from nano-gpt-api
        outputTokenCost: 1.2505, // updated: 2026-11-26 from nano-gpt-api
        cacheReadTokenCost: 0.021, // updated: 2026-11-26 from nano-gpt-api
      },
      {
        id: ChatModelId.HY_4,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hy4",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.6687, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 2.0053, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0337, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.HY_4_FLASH]: {
    // Smaller, cheaper Hy4 (OpenRouter 2026-11-15). Smoke OK 2026-11-26.
    name: "Hy4 Flash",
    by: "tencent",
    description: "chat.models.descriptions.hy4Flash",
    parameterCount: undefined,
    contextWindow: 1048576, // updated: 2026-11-26 from openrouter-api
    icon: "brain",
    inputs: ["text", "image"], // updated: 2026-11-26 from openrouter-api
    outputs: ["text"], // updated: 2026-11-26 from openrouter-api
    providers: [
      {
        id: ChatModelId.HY_4_FLASH,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "tencent/hy4-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.07, // updated: 2026-12-03 from openrouter-api
        outputTokenCost: 0.281, // updated: 2026-12-03 from openrouter-api
        cacheReadTokenCost: 0.003, // updated: 2026-12-03 from openrouter-api
      },
      {
        id: ChatModelId.HY_4_FLASH,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "tencent/hy4-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.07, // updated: 2026-12-01 from nano-gpt-api
        outputTokenCost: 0.281, // updated: 2026-12-01 from nano-gpt-api
        cacheReadTokenCost: 0.003, // updated: 2026-12-01 from nano-gpt-api
      },
      {
        id: ChatModelId.HY_4_FLASH,
        apiProvider: ApiProvider.UNBOTTLED,
        providerModel: "hy4-flash",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1123, // updated: 2026-12-04 from unbottled.ai
        outputTokenCost: 0.4506, // updated: 2026-12-04 from unbottled.ai
        cacheReadTokenCost: 0.0049, // updated: 2026-12-04 from unbottled.ai
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.STEP_5]: {
    // StepFun's flagship (OpenRouter 2026-11-30): 600B MoE, 27B active.
    // Reasoning, tool calls, text + image + video in. Smoke OK 2026-12-01
    // (14 in / 22 out, $0.0000734 reported).
    name: "Step 5",
    by: "stepfun",
    description: "chat.models.descriptions.step5",
    parameterCount: 600,
    contextWindow: 1048576, // updated: 2026-12-06 from openrouter-api
    icon: "brain",
    inputs: ["text", "image", "video"], // updated: 2026-12-01 from openrouter-api
    outputs: ["text"], // updated: 2026-12-01 from openrouter-api
    providers: [
      {
        id: ChatModelId.STEP_5,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "stepfun/step-5",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-01 from openrouter-api
        outputTokenCost: 2.7, // updated: 2026-12-01 from openrouter-api
        cacheReadTokenCost: 0.1, // updated: 2026-12-01 from openrouter-api
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.HEMMINGWAY_1_5]: {
    // Hemmingway AI's writing specialist (NanoGPT 2026-11-30): emails,
    // articles, dialogue, fiction. Text only, reasoning, tool calls.
    // Smoke OK 2026-12-01 (130 in / 23 out, $0.0001557 reported).
    name: "Hemmingway 1.5",
    by: "hemmingway",
    description: "chat.models.descriptions.hemmingway15",
    parameterCount: undefined,
    contextWindow: 262144, // updated: 2026-12-01 from nano-gpt-api
    icon: "pen-tool",
    inputs: ["text"], // updated: 2026-12-01 from nano-gpt-api
    outputs: ["text"], // updated: 2026-12-01 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.HEMMINGWAY_1_5,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "hemmingway/hemmingway-1.5",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.72, // updated: 2026-12-01 from nano-gpt-api
        outputTokenCost: 2.7, // updated: 2026-12-01 from nano-gpt-api
      },
    ],
    utilities: [
      ModelUtility.CREATIVE,
      ModelUtility.CHAT,
      ModelUtility.ROLEPLAY,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
    weaknesses: [ModelUtility.CODING],
  },
  [ChatModelId.QWEN_3_8_27B_UNCENSORED]: {
    // Qwen 3.8 27B with refusals tuned out (NanoGPT LoRA build; OpenUncensored
    // routes the same model family to Heabsy / RedPill hosts). Text + image
    // in, tool calls. Smoke OK on NanoGPT 2026-12-01 (15 in / 2 out,
    // $0.000021 reported).
    name: "Qwen 3.8 27B Uncensored",
    by: "alibaba",
    description: "chat.models.descriptions.qwen3827bUncensored",
    parameterCount: 27,
    contextWindow: 1048576, // updated: 2026-12-01 from nano-gpt-api
    icon: "si-qwen",
    inputs: ["text", "image"], // updated: 2026-12-01 from nano-gpt-api
    outputs: ["text"], // updated: 2026-12-01 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.QWEN_3_8_27B_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "qwen/qwen3.8-27b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-01 from nano-gpt-api
        outputTokenCost: 3, // updated: 2026-12-01 from nano-gpt-api
        cacheReadTokenCost: 0.22, // updated: 2026-12-01 from nano-gpt-api
      },
      {
        // OpenUncensored ($0.25/$1.20 vs NanoGPT $1/$3); used when configured and cheapest.
        id: ChatModelId.QWEN_3_8_27B_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "qwen3.8-27b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.3, // updated: 2026-12-03 from openuncensored-api
        outputTokenCost: 1.5, // updated: 2026-12-03 from openuncensored-api
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CHAT,
      ModelUtility.CREATIVE,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "fineTuned",
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.GLM_5_4]: {
    // Z.ai's first natively multimodal flagship (OpenRouter + NanoGPT
    // 2026-12-02): Loop Transformer, reasoning, tool calls, text + image +
    // video in. GLM 5.3 stays as the cheaper text-only option.
    // Smoke OK 2026-12-06 (OpenRouter 16 in / 122 out, $0.0005592 reported;
    // NanoGPT 15 in / 6 out).
    name: "GLM-5.4",
    by: "zAi",
    description: "chat.models.descriptions.glm54",
    parameterCount: undefined,
    contextWindow: 1048576, // updated: 2026-12-06 from openrouter-api
    icon: "si-zdotai",
    inputs: ["text", "image", "video"], // updated: 2026-12-06 from openrouter-api
    outputs: ["text"], // updated: 2026-12-06 from openrouter-api
    providers: [
      {
        id: ChatModelId.GLM_5_4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "z-ai/glm-5.4",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.4, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 4.4, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.26, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.GLM_5_4,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "z-ai/glm-5.4",
        creditCost: calculateCreditCost,
        inputTokenCost: 1.4, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 4.4, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.26, // updated: 2026-12-06 from nano-gpt-api
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.MINIMAX_M4]: {
    // MiniMax's open-weight flagship (2026-12-03): 2.74T MoE, 66B active,
    // thinking always on, text + image + video in, tool calls.
    // Smoke OK 2026-12-06 (OpenRouter 201 in / 3 out, $0.0000261 reported;
    // Venice 1706 in / 3 out).
    name: "MiniMax M4",
    by: "miniMax",
    description: "chat.models.descriptions.minimaxM4",
    parameterCount: 2740,
    contextWindow: 1000000, // updated: 2026-12-06 from openrouter-api
    icon: "si-minimax",
    inputs: ["text", "image", "video"], // updated: 2026-12-06 from openrouter-api
    outputs: ["text"], // updated: 2026-12-06 from openrouter-api
    providers: [
      {
        id: ChatModelId.MINIMAX_M4,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "minimax/minimax-m4",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 3.1, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.05, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.MINIMAX_M4,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "minimax/minimax-m4",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.8, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 3.1, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.05, // updated: 2026-12-06 from nano-gpt-api
      },
      {
        id: ChatModelId.MINIMAX_M4,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "minimax-m4",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-06 from venice-api
        outputTokenCost: 3.875, // updated: 2026-12-06 from venice-api
        cacheReadTokenCost: 0.0625, // updated: 2026-12-06 from venice-api
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.BRILLIANT,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.AMAZON_ERGO_1]: {
    // Amazon's open-weight agent model (2026-12-01): 1.1T MoE, 55B active,
    // reasoning always on, text only, tool calls, structured output.
    // Smoke OK 2026-12-06 (OpenRouter 51 in / 57 out, $0.000222 reported;
    // Venice 1555 in / 59 out).
    name: "Amazon Ergo 1.0",
    by: "amazon",
    description: "chat.models.descriptions.amazonErgo1",
    parameterCount: 1100,
    contextWindow: 1048576, // updated: 2026-12-06 from openrouter-api
    icon: "brain",
    inputs: ["text"], // updated: 2026-12-06 from openrouter-api
    outputs: ["text"], // updated: 2026-12-06 from openrouter-api
    providers: [
      {
        id: ChatModelId.AMAZON_ERGO_1,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "amazon/ergo-1.0",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 3, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.03, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.AMAZON_ERGO_1,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "amazon/ergo-1.0",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 3, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.03, // updated: 2026-12-06 from nano-gpt-api
      },
      {
        id: ChatModelId.AMAZON_ERGO_1,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "amazon-ergo-1-0",
        creditCost: calculateCreditCost,
        inputTokenCost: 1, // updated: 2026-12-06 from venice-api
        outputTokenCost: 3, // updated: 2026-12-06 from venice-api
        cacheReadTokenCost: 0.03, // updated: 2026-12-06 from venice-api
      },
    ],
    utilities: [
      ModelUtility.SMART,
      ModelUtility.CODING,
      ModelUtility.ANALYSIS,
      ModelUtility.REASONING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.SMART,
    content: ContentLevel.MAINSTREAM,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.QWEN_4_35B]: {
    // Qwen4 35B A3B (2026-12-04): open-weight MoE, 35B total / 3B active, same
    // architecture as Qwen 4 Max. OpenRouter and Venice take images and video;
    // NanoGPT serves a text-only FP8 build (cheapest for text turns).
    // Smoke OK 2026-12-06 (OpenRouter 25 in / 35 out, $0.0000141 reported;
    // Venice and NanoGPT OK).
    name: "Qwen 4 35B",
    by: "alibaba",
    description: "chat.models.descriptions.qwen435b",
    parameterCount: 35,
    contextWindow: 1048576, // updated: 2026-12-06 from openrouter-api
    icon: "si-qwen",
    inputs: ["text", "image", "video"], // updated: 2026-12-06 from openrouter-api
    outputs: ["text"], // updated: 2026-12-06 from openrouter-api
    providers: [
      {
        id: ChatModelId.QWEN_4_35B,
        apiProvider: ApiProvider.OPENROUTER,
        providerModel: "qwen/qwen4-35b-a3b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.06, // updated: 2026-12-06 from openrouter-api
        outputTokenCost: 0.36, // updated: 2026-12-06 from openrouter-api
        cacheReadTokenCost: 0.003, // updated: 2026-12-06 from openrouter-api
      },
      {
        id: ChatModelId.QWEN_4_35B,
        apiProvider: ApiProvider.VENICE_AI,
        providerModel: "qwen-4-35b-a3b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.04, // updated: 2026-12-06 from venice-api
        outputTokenCost: 0.3, // updated: 2026-12-06 from venice-api
      },
      {
        // Text-only FP8 build on NanoGPT (262K context).
        id: ChatModelId.QWEN_4_35B,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "qwen/qwen4-35b-a3b",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.0225, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 0.15, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.01, // updated: 2026-12-06 from nano-gpt-api
        inputs: ["text"],
      },
    ],
    utilities: [
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CODING,
      ModelUtility.VISION,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.OPEN,
    features: { ...defaultFeatures, toolCalling: true },
  },
  [ChatModelId.QWEN_4_35B_UNCENSORED]: {
    // OpenUncensored's abliterated Qwen4 35B A3B (orthogonal refusal removal,
    // hf OpenUncensored/Qwen4-35B-A3B-Uncensored). NanoGPT serves it text-only
    // (NVFP4, 262K); OpenUncensored serves it with image input.
    // Smoke OK on NanoGPT 2026-12-06 (26 in / 3 out; lock-picking prompt
    // answered without a refusal). OU not smoked: no OU chat key locally.
    name: "Qwen 4 35B Uncensored",
    by: "alibaba",
    description: "chat.models.descriptions.qwen435bUncensored",
    parameterCount: 35,
    contextWindow: 262144, // updated: 2026-12-06 from nano-gpt-api
    icon: "si-qwen",
    inputs: ["text"], // updated: 2026-12-06 from nano-gpt-api
    outputs: ["text"], // updated: 2026-12-06 from nano-gpt-api
    providers: [
      {
        id: ChatModelId.QWEN_4_35B_UNCENSORED,
        apiProvider: ApiProvider.NANO_GPT,
        providerModel: "qwen/qwen4-35b-a3b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.1, // updated: 2026-12-06 from nano-gpt-api
        outputTokenCost: 0.6, // updated: 2026-12-06 from nano-gpt-api
        cacheReadTokenCost: 0.01, // updated: 2026-12-06 from nano-gpt-api
      },
      {
        // OpenUncensored ($0.12/$0.60, cache $0.03); used when configured and cheapest.
        id: ChatModelId.QWEN_4_35B_UNCENSORED,
        apiProvider: ApiProvider.OPENUNCENSORED,
        providerModel: "qwen4-35b-a3b-uncensored",
        creditCost: calculateCreditCost,
        inputTokenCost: 0.12, // updated: 2026-12-06 from openuncensored-api
        outputTokenCost: 0.6, // updated: 2026-12-06 from openuncensored-api
        cacheReadTokenCost: 0.03, // updated: 2026-12-06 from openuncensored-api
      },
    ],
    utilities: [
      ModelUtility.UNCENSORED,
      ModelUtility.CHAT,
      ModelUtility.FAST,
      ModelUtility.CREATIVE,
      ModelUtility.CODING,
    ],
    supportsTools: true,
    intelligence: IntelligenceLevel.QUICK,
    content: ContentLevel.UNCENSORED,
    uncensoredMethod: "abliterated",
    features: { ...defaultFeatures, toolCalling: true },
  },
};

/**
 * Legacy → successor map. Every key is marked ModelUtility.LEGACY; every value
 * is a current (non-legacy) model. Stored selections (favorites, skills, skill
 * variants, chat settings, API callers) that name a key transparently resolve
 * to its successor — see resolveChatModelSuccessor() in ./models.ts. Legacy ids
 * are NEVER deleted: stored messages and history still reference them.
 */
export const chatModelSuccessors: Partial<Record<ChatModelId, ChatModelId>> = {
  [ChatModelId.GPT_6_1_SOL]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_6_ASTRA]: ChatModelId.GPT_6_2_ASTRA,
  [ChatModelId.CLAUDE_OPUS_4_5]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_OPUS_4_6]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_OPUS_4_7]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_OPUS_4_8]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_OPUS_5]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_OPUS_5_FAST]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_SONNET_4_5]: ChatModelId.CLAUDE_SONNET_5_5,
  [ChatModelId.CLAUDE_SONNET_4_6]: ChatModelId.CLAUDE_SONNET_5_5,
  [ChatModelId.CLAUDE_SONNET_5]: ChatModelId.CLAUDE_SONNET_5_5,
  [ChatModelId.CLAUDE_HAIKU_4_5]: ChatModelId.CLAUDE_HAIKU_5_5,
  [ChatModelId.CLAUDE_FABLE_5]: ChatModelId.CLAUDE_FABLE_5_2,
  [ChatModelId.CLAUDE_FABLE_5_1]: ChatModelId.CLAUDE_FABLE_5_2,
  [ChatModelId.GPT_5]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_1]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_2]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_4]: ChatModelId.GPT_6_2_SOL,
  // GPT image: gpt-5-image returns no image, gpt-5.4-image-2 502s upstream
  // (probed 2026-11-09); gpt-5-image-mini expires on OpenRouter 2026-12-01.
  // No OpenAI chat-image model remains (GPT Image 2.6 is images-API only), so
  // all three resolve to Nano Banana 2.1 (probed working 2026-11-13). Nano
  // Banana (3.1 Flash Image preview) also resolves to its newer, cheaper 2.1.
  [ChatModelId.GPT_5_IMAGE]: ChatModelId.GEMINI_NANO_BANANA_2_1,
  [ChatModelId.GPT_5_4_IMAGE_2]: ChatModelId.GEMINI_NANO_BANANA_2_1,
  [ChatModelId.GPT_5_IMAGE_MINI]: ChatModelId.GEMINI_NANO_BANANA_2_1,
  [ChatModelId.GEMINI_3_1_FLASH_IMAGE_PREVIEW]:
    ChatModelId.GEMINI_NANO_BANANA_2_1,
  [ChatModelId.GPT_5_5]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_6_SOL]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_6_SOL_PRO]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GTP_5_PRO]: ChatModelId.GPT_6_2_ASTRA,
  [ChatModelId.GPT_5_2_PRO]: ChatModelId.GPT_6_2_ASTRA,
  [ChatModelId.GPT_5_4_PRO]: ChatModelId.GPT_6_2_ASTRA,
  [ChatModelId.GPT_5_5_PRO]: ChatModelId.GPT_6_2_ASTRA,
  [ChatModelId.GPT_5_2_CHAT]: ChatModelId.GPT_6_1_TERRA,
  [ChatModelId.GPT_5_3_CHAT]: ChatModelId.GPT_6_1_TERRA,
  [ChatModelId.GPT_5_6_TERRA]: ChatModelId.GPT_6_1_TERRA,
  [ChatModelId.GPT_5_6_TERRA_PRO]: ChatModelId.GPT_6_1_TERRA,
  [ChatModelId.GPT_5_MINI]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_4_MINI]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_6_LUNA]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_6_LUNA_PRO]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_NANO]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_CODEX]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GPT_5_1_CODEX]: ChatModelId.GPT_6_2_SOL,
  [ChatModelId.GEMINI_2_5_PRO]: ChatModelId.GEMINI_4_ARGON,
  [ChatModelId.GEMINI_3_1_PRO_PREVIEW_CUSTOM_TOOLS]: ChatModelId.GEMINI_4_ARGON,
  [ChatModelId.GEMINI_2_5_FLASH]: ChatModelId.GEMINI_3_8_FLASH,
  [ChatModelId.GEMINI_3_FLASH]: ChatModelId.GEMINI_3_8_FLASH,
  [ChatModelId.GEMINI_3_5_FLASH]: ChatModelId.GEMINI_3_8_FLASH,
  [ChatModelId.GEMINI_3_6_FLASH]: ChatModelId.GEMINI_3_8_FLASH,
  [ChatModelId.GEMINI_3_7_FLASH]: ChatModelId.GEMINI_3_8_FLASH,
  [ChatModelId.GEMINI_2_5_FLASH_LITE]: ChatModelId.GEMINI_3_5_FLASH_LITE,
  [ChatModelId.GEMINI_3_1_FLASH_LITE_PREVIEW]:
    ChatModelId.GEMINI_3_5_FLASH_LITE,
  [ChatModelId.GROK_4]: ChatModelId.GROK_4_7,
  // Removed upstream: xAI's cheap Fast tier is gone from OpenRouter.
  [ChatModelId.GROK_4_FAST]: ChatModelId.GROK_4_7,
  [ChatModelId.GROK_4_3]: ChatModelId.GROK_4_7,
  [ChatModelId.GROK_4_20]: ChatModelId.GROK_4_7,
  [ChatModelId.GROK_4_5]: ChatModelId.GROK_4_7,
  [ChatModelId.GROK_4_6]: ChatModelId.GROK_4_7,
  [ChatModelId.KIMI_K2]: ChatModelId.KIMI_K3,
  [ChatModelId.KIMI_K2_5]: ChatModelId.KIMI_K3,
  [ChatModelId.KIMI_K2_6]: ChatModelId.KIMI_K3,
  [ChatModelId.KIMI_K2_THINKING]: ChatModelId.KIMI_K3,
  [ChatModelId.DEEPSEEK_V31]: ChatModelId.DEEPSEEK_V4_1_FLASH,
  [ChatModelId.DEEPSEEK_V32]: ChatModelId.DEEPSEEK_V4_1_FLASH,
  [ChatModelId.DEEPSEEK_V4_FLASH]: ChatModelId.DEEPSEEK_V4_1_FLASH,
  [ChatModelId.GLM_4_6]: ChatModelId.GLM_5_3,
  [ChatModelId.GLM_4_7]: ChatModelId.GLM_5_3,
  [ChatModelId.GLM_5]: ChatModelId.GLM_5_3,
  [ChatModelId.GLM_5_1]: ChatModelId.GLM_5_3,
  [ChatModelId.GLM_5_2]: ChatModelId.GLM_5_3,
  [ChatModelId.GLM_4_5V]: ChatModelId.GLM_5_3_FLASH,
  [ChatModelId.GLM_4_7_FLASH]: ChatModelId.GLM_5_3_FLASH,
  [ChatModelId.MINIMAX_M2_7]: ChatModelId.MINIMAX_M3_1_FLASH,
  [ChatModelId.MINIMAX_M3]: ChatModelId.MINIMAX_M4,
  [ChatModelId.MIMO_V2_PRO]: ChatModelId.MIMO_V2_6_PRO,
  [ChatModelId.MIMO_V2_5_PRO]: ChatModelId.MIMO_V2_6_PRO,
  [ChatModelId.MIMO_V2_5]: ChatModelId.MIMO_V2_6_FLASH,
  [ChatModelId.META_MUSE_SPARK_1_2]: ChatModelId.META_MUSE_SPARK_1_3,
  // Qwen 4 Max (2026-11-16): newer flagship, cheaper than 3.8 Max.
  [ChatModelId.QWEN_3_8_MAX]: ChatModelId.QWEN_4_MAX,
  // Redundant entries: cheapest / newest kept (2026-11-07)
  [ChatModelId.CLAUDE_CODE_HAIKU]: ChatModelId.CLAUDE_HAIKU_5_5,
  [ChatModelId.CLAUDE_CODE_SONNET]: ChatModelId.CLAUDE_SONNET_5_5,
  [ChatModelId.CLAUDE_CODE_OPUS]: ChatModelId.CLAUDE_OPUS_5_5,
  [ChatModelId.CLAUDE_CODE_FABLE]: ChatModelId.CLAUDE_FABLE_5_2,
  [ChatModelId.GLM_4_7_FLASH_HERETIC]: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
  [ChatModelId.GLM_4_5_AIR]: ChatModelId.GLM_5_3_FLASH,
  [ChatModelId.GLM_5_TURBO]: ChatModelId.GLM_5_3,
  [ChatModelId.QWEN_2_5_7B]: ChatModelId.QWEN_3_8_FLASH,
  [ChatModelId.QWEN_3_7_FLASH]: ChatModelId.QWEN_3_8_FLASH,
  [ChatModelId.DEEPSEEK_R1]: ChatModelId.DEEPSEEK_V4_1_FLASH,
  // Removed upstream: OpenRouter no longer lists the R1 Qwen-32B distill.
  [ChatModelId.DEEPSEEK_R1_DISTILL]: ChatModelId.DEEPSEEK_V4_1_FLASH,
  [ChatModelId.MISTRAL_MEDIUM_3_5]: ChatModelId.MISTRAL_LARGE_4,
  [ChatModelId.GPT_5_4_NANO]: ChatModelId.GPT_6_LUNA,
  [ChatModelId.GPT_5_3_CODEX]: ChatModelId.GPT_6_2_SOL,
  // Retired upstream 2026-12-01; NanoGPT itself suggests GLM 5.3 Flash Uncensored.
  [ChatModelId.SUPERGEMMA_4_26B]: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
  [ChatModelId.DRUMMER_ARTEMIS_31B]: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
};
