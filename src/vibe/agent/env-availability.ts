import "server-only";

import { isDegradedPublicDocument } from "../platforms/web/middleware/public-document.server";
import { agentPublicFlags, getUncensoredAiApiKeyEnvName } from "./env";

export interface AgentEnvAvailability {
  openRouter: boolean;
  claudeCode: boolean;
  /**
   * Native agent CLIs (Claude Code with its own tools, admin only). Optional so
   * hand-built availability objects (tests, fixtures) default to "off".
   */
  nativeAgent?: boolean;
  voice: boolean;
  braveSearch: boolean;
  mojeekSearch: boolean;
  yepSearch: boolean;
  kagiSearch: boolean;
  anySearch: boolean;
  uncensoredAI: boolean;
  freedomGPT: boolean;
  gabAI: boolean;
  veniceAI: boolean;
  nanoGPT: boolean;
  /**
   * OpenUncensored (optional route provider). Optional so hand-built
   * availability objects (tests, fixtures) default to "not configured".
   */
  openUncensored?: boolean;
  /**
   * Refuseless (optional route provider). Optional so hand-built
   * availability objects (tests, fixtures) default to "not configured".
   */
  refuseless?: boolean;
  scrappey: boolean;
  openAiImages: boolean;
  openAiStt: boolean;
  replicate: boolean;
  falAi: boolean;
  modelsLab: boolean;
  /**
   * AI/ML API (optional media provider). Optional so hand-built availability
   * objects (tests, fixtures) default to "not configured".
   */
  aimlApi?: boolean;
  edenAiStt: boolean;
  deepgram: boolean;
  openAiTts: boolean;
  edenAiTts: boolean;
  elevenlabs: boolean;
  /** True when any active connection has isInferenceProvider or forceSystemProvider */
  unbottledSystem: boolean;
  /** True when any active connection has forceSystemProvider — overrides all user model choices */
  unbottledForce: boolean;
}

// Read directly from agentPublicFlags (derived from server API keys in env.ts)
// rather than agentClientEnv, which is frozen at module-init time and may be
// evaluated before env.ts has run its process.env side-effect — causing all
// provider flags to read as false regardless of which keys are configured.
const envAvailability: AgentEnvAvailability = (() => {
  const braveSearch = agentPublicFlags.NEXT_PUBLIC_AGENT_BRAVE_SEARCH;
  const mojeekSearch = agentPublicFlags.NEXT_PUBLIC_AGENT_MOJEEK_SEARCH;
  const yepSearch = agentPublicFlags.NEXT_PUBLIC_AGENT_YEP_SEARCH;
  const kagiSearch = agentPublicFlags.NEXT_PUBLIC_AGENT_KAGI_SEARCH;

  return {
    openRouter: agentPublicFlags.NEXT_PUBLIC_AGENT_OPEN_ROUTER,
    claudeCode: agentPublicFlags.NEXT_PUBLIC_AGENT_CLAUDE_CODE,
    nativeAgent: agentPublicFlags.NEXT_PUBLIC_AGENT_NATIVE_AGENT,
    voice: agentPublicFlags.NEXT_PUBLIC_AGENT_VOICE,
    braveSearch,
    mojeekSearch,
    yepSearch,
    kagiSearch,
    anySearch: braveSearch || mojeekSearch || yepSearch || kagiSearch,
    uncensoredAI: agentPublicFlags.NEXT_PUBLIC_AGENT_UNCENSORED_AI,
    freedomGPT: agentPublicFlags.NEXT_PUBLIC_AGENT_FREEDOM_GPT,
    gabAI: agentPublicFlags.NEXT_PUBLIC_AGENT_GAB_AI,
    veniceAI: agentPublicFlags.NEXT_PUBLIC_AGENT_VENICE_AI,
    nanoGPT: agentPublicFlags.NEXT_PUBLIC_AGENT_NANO_GPT,
    openUncensored: agentPublicFlags.NEXT_PUBLIC_AGENT_OPENUNCENSORED,
    refuseless: agentPublicFlags.NEXT_PUBLIC_AGENT_REFUSELESS,
    scrappey: agentPublicFlags.NEXT_PUBLIC_AGENT_SCRAPPEY,
    openAiImages: agentPublicFlags.NEXT_PUBLIC_AGENT_OPEN_AI_IMAGES,
    openAiStt: agentPublicFlags.NEXT_PUBLIC_AGENT_OPEN_AI_STT,
    replicate: agentPublicFlags.NEXT_PUBLIC_AGENT_REPLICATE,
    falAi: agentPublicFlags.NEXT_PUBLIC_AGENT_FAL_AI,
    modelsLab: agentPublicFlags.NEXT_PUBLIC_AGENT_MODELS_LAB,
    aimlApi: agentPublicFlags.NEXT_PUBLIC_AGENT_AIMLAPI,
    edenAiStt: agentPublicFlags.NEXT_PUBLIC_AGENT_EDEN_AI_STT,
    deepgram: agentPublicFlags.NEXT_PUBLIC_AGENT_DEEPGRAM,
    openAiTts: agentPublicFlags.NEXT_PUBLIC_AGENT_OPEN_AI_TTS,
    edenAiTts: agentPublicFlags.NEXT_PUBLIC_AGENT_EDEN_AI_TTS,
    elevenlabs: agentPublicFlags.NEXT_PUBLIC_AGENT_ELEVENLABS,
    // Env alone knows nothing about live connections; getEnvAvailability()
    // fills these from the connections DB.
    unbottledSystem: false,
    unbottledForce: false,
  };
})();

export const PROVIDER_SETUP_INSTRUCTIONS = {
  openRouter: {
    envKey: "OPENROUTER_API_KEY",
    url: "https://openrouter.ai/keys",
    label: "OpenRouter",
  },
  claudeCode: {
    envKey: "CLAUDE_CODE_ENABLED",
    url: "https://claude.ai/code",
    label: "Claude Code",
  },
  nativeAgent: {
    envKey: "NATIVE_AGENT_ENABLED",
    url: "https://claude.ai/code",
    label: "Native agent (Claude Code CLI)",
  },
  voice: {
    envKey: "EDEN_AI_API_KEY",
    url: "https://app.edenai.run/user/settings#api",
    label: "Eden AI (Voice/TTS)",
  },
  braveSearch: {
    envKey: "BRAVE_SEARCH_API_KEY",
    url: "https://api.search.brave.com/app/keys",
    label: "Brave Search",
  },
  mojeekSearch: {
    envKey: "MOJEEK_API_KEY",
    url: "https://www.mojeek.com/services/search/web-search-api/",
    label: "Mojeek",
  },
  yepSearch: {
    envKey: "YEP_API_KEY",
    url: "https://platform.yep.com",
    label: "Yep",
  },
  kagiSearch: {
    envKey: "KAGI_API_KEY",
    url: "https://kagi.com/settings?p=api",
    label: "Kagi",
  },
  uncensoredAI: {
    envKey: "UNCENSORED_AI_API_KEY",
    url: "https://uncensored.ai",
    label: "Uncensored.ai",
  },
  freedomGPT: {
    envKey: "FREEDOMGPT_API_KEY",
    url: "https://freedomgpt.com",
    label: "FreedomGPT",
  },
  gabAI: {
    envKey: "GAB_AI_API_KEY",
    url: "https://gab.ai",
    label: "Gab AI",
  },
  veniceAI: {
    envKey: "VENICE_AI_API_KEY",
    url: "https://venice.ai",
    label: "Venice AI",
  },
  nanoGPT: {
    envKey: "NANO_GPT_API_KEY",
    url: "https://nano-gpt.com/api",
    label: "NanoGPT",
  },
  openUncensored: {
    envKey: "OPENUNCENSORED_API_KEY",
    url: "https://openuncensored.com/credits",
    label: "OpenUncensored",
  },
  refuseless: {
    envKey: "REFUSELESS_API_KEY",
    url: "https://refuseless.com",
    label: "Refuseless",
  },
  scrappey: {
    envKey: "SCRAPPEY_API_KEY",
    url: "https://scrappey.com",
    label: "Scrappey",
  },
  openAiImages: {
    envKey: "OPENAI_API_KEY",
    url: "https://platform.openai.com/api-keys",
    label: "OpenAI Images (DALL-E)",
  },
  replicate: {
    envKey: "REPLICATE_API_TOKEN",
    url: "https://replicate.com/account/api-tokens",
    label: "Replicate",
  },
  falAi: {
    envKey: "FAL_AI_API_KEY",
    url: "https://fal.ai/dashboard/keys",
    label: "Fal.ai",
  },
  modelsLab: {
    envKey: "MODELSLAB_API_KEY",
    url: "https://modelslab.com/account/api",
    label: "ModelsLab",
  },
  aimlApi: {
    envKey: "AIMLAPI_API_KEY",
    url: "https://aimlapi.com/app/keys",
    label: "AI/ML API",
  },
  openAiStt: {
    envKey: "OPENAI_API_KEY",
    url: "https://platform.openai.com/api-keys",
    label: "OpenAI Whisper (STT)",
  },
  edenAiStt: {
    envKey: "EDEN_AI_API_KEY",
    url: "https://app.edenai.run/user/settings#api",
    label: "Eden AI (STT)",
  },
  deepgram: {
    envKey: "DEEPGRAM_API_KEY",
    url: "https://console.deepgram.com",
    label: "Deepgram",
  },
  openAiTts: {
    envKey: "OPENAI_API_KEY",
    url: "https://platform.openai.com/api-keys",
    label: "OpenAI TTS",
  },
  edenAiTts: {
    envKey: "EDEN_AI_API_KEY",
    url: "https://app.edenai.run/user/settings#api",
    label: "Eden AI TTS",
  },
  elevenlabs: {
    envKey: "ELEVENLABS_API_KEY",
    url: "https://elevenlabs.io/app/settings/api-keys",
    label: "ElevenLabs",
  },
} as const;

export function buildMissingKeyMessage(
  provider: keyof typeof PROVIDER_SETUP_INSTRUCTIONS,
): string {
  const info = PROVIDER_SETUP_INSTRUCTIONS[provider];
  const envKey =
    provider === "uncensoredAI" ? getUncensoredAiApiKeyEnvName() : info.envKey;
  // eslint-disable-next-line i18next/no-literal-string
  return `${info.label} API key not configured. Add ${envKey}=<your-key> to your .env file. Get your key at ${info.url}`;
}

/**
 * Full instance availability — env flags plus live connections-DB inference
 * state. Server-only: reads the connections table. Client surfaces get
 * this value passed down from the page into AgentAvailabilityProvider.
 */
export async function getEnvAvailability(): Promise<AgentEnvAvailability> {
  if (await isDegradedPublicDocument()) {
    return envAvailability;
  }
  try {
    // Lean module on purpose — see inference-state.ts. Never route this
    // through remote-connection/routing: the root layout calls it on every
    // page, and that graph bundles every endpoint widget into the client.
    const { getInstanceInferenceState } =
      await import("next-vibe/remote-connection/inference-state");
    const { hasSystem, forceSystem } = await getInstanceInferenceState();
    return {
      ...envAvailability,
      unbottledSystem: hasSystem,
      unbottledForce: forceSystem,
    };
  } catch {
    // No reachable database (CLI without one, cold boot, outage). Env flags are
    // still the truth for every non-relayed provider, so degrade to those
    // instead of failing the caller.
    return envAvailability;
  }
}
