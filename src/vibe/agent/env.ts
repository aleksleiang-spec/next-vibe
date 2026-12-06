/**
 * Agent Environment
 *
 * When NEXT_PUBLIC_VIBE_MODE is "agent" (self-hosted/local instance),
 * all AI provider API keys are optional. Missing keys disable the corresponding
 * feature with user-friendly setup instructions rather than crashing on startup.
 */

import "server-only";

import { coreEnv } from "next-vibe/core/env";
import { defineEnv } from "next-vibe/env/define-env";
import { Environment } from "next-vibe/env/env-util";
import { z } from "zod";

import { DEFAULT_CHAT_MODEL_ID } from "./ai-stream/constants";
import { ChatModelId } from "./ai-stream/models";

// Resolved once at module load - used by both CLAUDE_CODE_ENABLED and VIBE_TEST_AI_MODEL
function resolveClaudeCodeEnabled(): boolean {
  const raw = process.env["CLAUDE_CODE_ENABLED"];
  if (raw === "true") {
    return true;
  }
  if (raw === "false") {
    return false;
  }
  // The provider runs the Agent SDK with bypassPermissions, which the Claude
  // Code CLI refuses under root ("--dangerously-skip-permissions cannot be
  // used with root/sudo privileges"). Root is how the prod Docker image runs,
  // so auto-detection there would advertise a provider that fails every call.
  if (process.getuid?.() === 0) {
    return false;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { execSync } = require("node:child_process") as {
      execSync: (cmd: string, opts: { stdio: string; timeout: number }) => void;
    };
    execSync("claude --version", { stdio: "ignore", timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

const claudeCodeEnabled = resolveClaudeCodeEnabled();

// Base fields shared by both storage types
const baseFields = {
  CLAUDE_CODE_ENABLED: {
    schema: z
      .string()
      .optional()
      .transform(() => claudeCodeEnabled),
    example: "true",
    comment:
      "Claude Code provider enabled - set true/false to override, or leave unset for auto-detection (checks if `claude` CLI is installed)",
    commented: true,
    fieldType: "boolean" as const,
    onboardingStep: 4,
    onboardingGroup: "ai",
  },
  NATIVE_AGENT_ENABLED: {
    schema: z
      .string()
      .optional()
      .transform((v) => v === "true"),
    example: "false",
    comment:
      "Native agent models (native-claude-*): run the Claude Code CLI with its own tools on this machine, inside a vibe thread. Admins only, never over a remote connection. Needs a logged-in `claude` CLI. Default false.",
    commented: true,
    fieldType: "boolean" as const,
  },
  NATIVE_AGENT_WORKSPACE_ROOT: {
    schema: z.string().optional(),
    example: "~/.cache/vibe-native-agent",
    comment:
      "Folder for native agent working directories (one scratch folder per thread). Default ~/.cache/vibe-native-agent.",
    commented: true,
  },
  NATIVE_AGENT_REPO_SCOPES: {
    schema: z.string().optional(),
    example: "thread:<thread-id>,skill:<skill-id>",
    comment:
      "Admin opt-in to use this installation's repository as a native agent workspace. Comma-separated thread:<id> or skill:<id> entries. Empty uses private scratch directories.",
    commented: true,
  },
  VIBE_TEST_AI_MODEL: {
    schema: z
      .enum(ChatModelId)
      .optional()
      .default(
        claudeCodeEnabled
          ? ChatModelId.CLAUDE_HAIKU_5_5
          : DEFAULT_CHAT_MODEL_ID,
      ),
    example: "claude-haiku-5.5",
    comment:
      "AI model to use in integration tests. Defaults to claude-haiku-5.5 (served via Claude Code) when CLAUDE_CODE_ENABLED resolves true, otherwise the platform default chat model.",
    commented: true,
  },
  OPENROUTER_API_KEY: {
    schema: z.string().optional(),
    example: "sk-or-v1-...",
    comment:
      "OpenRouter API key - access hundreds of AI models. Get yours at https://openrouter.ai/keys",
    commented: true,
    sensitive: true,
    onboardingRequired: true,
    onboardingStep: 4,
    onboardingGroup: "ai",
    provider: {
      name: "OpenRouter",
      group: "chat",
      check: {
        url: "https://openrouter.ai/api/v1/key",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  UNCENSORED_AI_API_KEY: {
    schema: z.string().optional(),
    example: "your-uncensored-ai-key",
    comment:
      "Uncensored.ai production API key (used in production only; local/dev ignores this key and uses UNCENSORED_AI_DEV_API_KEY instead so local runs never spend on the production account).",
    commented: true,
    sensitive: true,
    provider: {
      name: "uncensored.ai",
      group: "uncensored",
      keyUrl: "https://uncensored.ai",
    },
  },
  UNCENSORED_AI_DEV_API_KEY: {
    schema: z.string().optional(),
    example: "your-uncensored-ai-dev-key",
    comment:
      "Uncensored.ai API key for local/dev instances (development, test, preview, localhost). Local/dev never uses UNCENSORED_AI_API_KEY; leave unset to keep uncensored.ai unavailable locally (tests replay recorded fixtures).",
    commented: true,
    sensitive: true,
  },
  FREEDOMGPT_API_KEY: {
    schema: z.string().optional(),
    example: "your-freedomgpt-key",
    comment: "FreedomGPT API key",
    commented: true,
    sensitive: true,
    provider: {
      name: "FreedomGPT",
      group: "uncensored",
      keyUrl: "https://chat.freedomgpt.com",
    },
  },
  GAB_AI_API_KEY: {
    schema: z.string().optional(),
    example: "your-gab-ai-key",
    comment: "Gab AI API key",
    commented: true,
    sensitive: true,
    provider: {
      name: "Gab AI",
      group: "uncensored",
      keyUrl: "https://gab.ai",
      check: {
        url: "https://gab.ai/v1/credits",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  VENICE_AI_API_KEY: {
    schema: z.string().optional(),
    example: "your-venice-ai-key",
    comment: "Venice AI API key - get yours at https://venice.ai",
    commented: true,
    sensitive: true,
    provider: {
      name: "Venice",
      group: "uncensored",
      keyUrl: "https://venice.ai/settings/api",
      check: {
        url: "https://api.venice.ai/api/v1/api_keys/rate_limits",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  NANO_GPT_API_KEY: {
    schema: z.string().optional(),
    example: "your-nano-gpt-key",
    comment:
      "NanoGPT API key - uncensored GLM 5.3, DeepSeek V4.1 and abliterated models, pay with crypto. Get yours at https://nano-gpt.com/api",
    commented: true,
    sensitive: true,
    provider: {
      name: "NanoGPT",
      group: "uncensored",
      check: {
        url: "https://nano-gpt.com/api/check-balance",
        method: "POST",
        auth: "x-api-key",
      },
    },
  },
  OPENUNCENSORED_API_KEY: {
    schema: z.string().optional(),
    example: "ou-your-openuncensored-key",
    comment:
      "OpenUncensored API key (optional) - extra route for abliterated models (GLM 5.3, DeepSeek V4.1 Flash, MiMo), used when it is the cheapest. Prepaid key from https://openuncensored.com/credits",
    commented: true,
    sensitive: true,
    provider: {
      name: "OpenUncensored",
      group: "uncensored",
    },
  },
  REFUSELESS_API_KEY: {
    schema: z.string().optional(),
    example: "rf-your-refuseless-key",
    comment:
      "Refuseless API key (optional) - direct route for abliterated models (GLM 5.3, GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro), used when it is the cheapest. Get yours at https://refuseless.com",
    commented: true,
    sensitive: true,
    provider: {
      name: "Refuseless",
      group: "uncensored",
      check: {
        url: "https://api.refuseless.com/v1/models",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  EDEN_AI_API_KEY: {
    schema: z.string().optional(),
    example: "your-eden-ai-key",
    comment:
      "Eden AI API key (voice/TTS) - get yours at https://app.edenai.run/user/settings#api",
    commented: true,
    provider: {
      name: "Eden AI",
      group: "media",
      check: {
        url: "https://api.edenai.run/v2/cost_management/credits/",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  BRAVE_SEARCH_API_KEY: {
    schema: z.string().optional(),
    example: "your-brave-search-key",
    comment:
      "Brave Search API key - get yours at https://api.search.brave.com/app/keys",
    commented: true,
    provider: {
      name: "Brave Search",
      group: "search",
    },
  },
  MOJEEK_API_KEY: {
    schema: z.string().optional(),
    example: "your-mojeek-api-key",
    comment:
      "Mojeek Search API key (independent index, safe search off) - get yours at https://www.mojeek.com/services/search/web-search-api/",
    commented: true,
    provider: {
      name: "Mojeek",
      group: "search",
    },
  },
  YEP_API_KEY: {
    schema: z.string().optional(),
    example: "your-yep-api-key",
    comment:
      "Yep (Ahrefs) Search API key (independent index) - get yours at https://platform.yep.com",
    commented: true,
    provider: {
      name: "Yep",
      group: "search",
    },
  },
  KAGI_API_KEY: {
    schema: z.string().optional(),
    example: "your-kagi-api-key",
    comment: "Kagi API key - get yours at https://kagi.com/settings?p=api",
    commented: true,
    provider: {
      name: "Kagi",
      group: "search",
    },
  },
  SCRAPPEY_API_KEY: {
    schema: z.string().optional(),
    example: "your-scrappey-key",
    comment: "Scrappey API key",
    commented: true,
    provider: {
      name: "Scrappey",
      group: "search",
      keyUrl: "https://scrappey.com",
    },
  },
  OPENAI_API_KEY: {
    schema: z.string().optional(),
    example: "sk-...",
    comment:
      "OpenAI API key for DALL-E and gpt-image models - get yours at https://platform.openai.com/api-keys",
    commented: true,
    sensitive: true,
    provider: {
      name: "OpenAI",
      group: "media",
      check: {
        url: "https://api.openai.com/v1/models",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  REPLICATE_API_TOKEN: {
    schema: z.string().optional(),
    example: "r8_...",
    comment:
      "Replicate API token for Flux Pro, SDXL, and video generation models - get yours at https://replicate.com/account/api-tokens",
    commented: true,
    sensitive: true,
    provider: {
      name: "Replicate",
      group: "media",
      check: {
        url: "https://api.replicate.com/v1/account",
        method: "GET",
        auth: "bearer",
      },
    },
  },
  FAL_AI_API_KEY: {
    schema: z.string().optional(),
    example: "your-fal-ai-key",
    comment:
      "Fal.ai API key for fast image and video generation - get yours at https://fal.ai/dashboard/keys",
    commented: true,
    sensitive: true,
    provider: {
      name: "fal",
      group: "media",
    },
  },
  ELEVENLABS_API_KEY: {
    schema: z.string().optional(),
    example: "your-elevenlabs-key",
    comment:
      "ElevenLabs API key for high-quality TTS voices - get yours at https://elevenlabs.io/app/settings/api-keys",
    commented: true,
    sensitive: true,
    provider: {
      name: "ElevenLabs",
      group: "media",
    },
  },
  DEEPGRAM_API_KEY: {
    schema: z.string().optional(),
    example: "your-deepgram-key",
    comment:
      "Deepgram API key for fast, accurate STT - get yours at https://console.deepgram.com",
    commented: true,
    sensitive: true,
    provider: {
      name: "Deepgram",
      group: "media",
      check: {
        url: "https://api.deepgram.com/v1/projects",
        method: "GET",
        auth: "token",
      },
    },
  },
  MODELSLAB_API_KEY: {
    schema: z.string().optional(),
    example: "your-modelslab-key",
    comment:
      "ModelsLab API key for music generation and text-to-video - get yours at https://modelslab.com/account/api",
    commented: true,
    sensitive: true,
    provider: {
      name: "ModelsLab",
      group: "media",
    },
  },
  AIMLAPI_API_KEY: {
    schema: z.string().optional(),
    example: "your-aimlapi-key",
    comment:
      "AI/ML API key (optional) - uncensored Seedance 2.5 video and Seedream 5.5 images. Get yours at https://aimlapi.com/app/keys",
    commented: true,
    sensitive: true,
    provider: {
      name: "AI/ML API",
      group: "media",
      check: {
        url: "https://api.aimlapi.com/v1/billing/balance",
        method: "GET",
        auth: "bearer",
      },
    },
  },
} as const;

// S3 storage specific fields
const s3Fields = {
  CHAT_STORAGE_TYPE: {
    schema: z.literal("s3"),
    example: "s3",
    comment: "Storage type - S3",
    fieldType: "select",
    options: ["filesystem", "s3"],
  },
  S3_ENDPOINT: {
    schema: z.string().min(1),
    example: "https://s3.amazonaws.com",
    comment: "S3 endpoint URL",
    commented: true,
    fieldType: "url",
  },
  S3_REGION: {
    schema: z.string().min(1),
    example: "us-east-1",
    comment: "S3 region",
    commented: true,
  },
  S3_BUCKET: {
    schema: z.string().min(1),
    example: "my-chat-bucket",
    comment: "S3 bucket name",
    commented: true,
  },
  S3_ACCESS_KEY_ID: {
    schema: z.string().min(1),
    example: "AKIAIOSFODNN7EXAMPLE",
    comment: "S3 access key ID",
    commented: true,
  },
  S3_SECRET_ACCESS_KEY: {
    schema: z.string().min(1),
    example: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
    comment: "S3 secret access key",
    commented: true,
  },
  S3_PUBLIC_URL_BASE: {
    schema: z.string().optional(),
    example: "https://cdn.example.com",
    comment: "Optional public URL base for S3 objects",
    commented: true,
  },
  CHAT_STORAGE_PATH: {
    schema: z.string().optional(),
    example: "chat-data/",
    comment: "Optional path prefix in S3",
  },
} as const;

// Filesystem storage specific fields
const filesystemFields = {
  CHAT_STORAGE_TYPE: {
    schema: z.literal("filesystem"),
    example: "filesystem",
    comment: "Storage type - Filesystem",
    fieldType: "select",
    options: ["filesystem", "s3"],
  },
  CHAT_STORAGE_PATH: {
    schema: z.string().min(1).default("./chat-data"),
    example: "./chat-data",
    comment: "Filesystem path for chat data",
  },
  S3_ENDPOINT: {
    schema: z.string().optional(),
    example: "https://s3.amazonaws.com",
    comment: "Not used with filesystem storage",
    commented: true,
  },
  S3_REGION: {
    schema: z.string().optional(),
    example: "us-east-1",
    comment: "Not used with filesystem storage",
    commented: true,
  },
  S3_BUCKET: {
    schema: z.string().optional(),
    example: "my-bucket",
    comment: "Not used with filesystem storage",
    commented: true,
  },
  S3_ACCESS_KEY_ID: {
    schema: z.string().optional(),
    example: "AKIAIOSFODNN7EXAMPLE",
    comment: "Not used with filesystem storage",
    commented: true,
  },
  S3_SECRET_ACCESS_KEY: {
    schema: z.string().optional(),
    example: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
    comment: "Not used with filesystem storage",
    commented: true,
  },
  S3_PUBLIC_URL_BASE: {
    schema: z.string().optional(),
    example: "https://cdn.example.com",
    comment: "Not used with filesystem storage",
    commented: true,
  },
} as const;

export const {
  env: agentEnv,
  schema: agentEnvSchema,
  examples: agentEnvExamples,
} = defineEnv({
  discriminator: "CHAT_STORAGE_TYPE",
  variants: {
    filesystem: { ...baseFields, ...filesystemFields },
    s3: { ...baseFields, ...s3Fields },
  },
});

/**
 * True when the URL points at a local host (localhost, loopback, .local).
 */
export function isLocalhostUrl(appUrl: string): boolean {
  try {
    const { hostname } = new URL(appUrl);
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "::1" ||
      hostname === "[::1]" ||
      hostname.endsWith(".local")
    );
  } catch {
    return false;
  }
}

export interface UncensoredAiEnvContext {
  nodeEnv: Environment;
  isPreviewMode: boolean;
  appUrl: string;
}

/**
 * True on any local/dev/test/preview runtime. Only a real non-preview
 * production deployment on a non-localhost URL may read the production
 * `UNCENSORED_AI_API_KEY`.
 */
export function isLocalUncensoredAiEnvironment(
  ctx: UncensoredAiEnvContext = {
    nodeEnv: coreEnv.NODE_ENV,
    isPreviewMode: coreEnv.IS_PREVIEW_MODE,
    appUrl: coreEnv.NEXT_PUBLIC_APP_URL,
  },
): boolean {
  return (
    ctx.nodeEnv !== Environment.PRODUCTION ||
    ctx.isPreviewMode ||
    isLocalhostUrl(ctx.appUrl)
  );
}

/**
 * Resolve the active uncensored.ai API key for the current runtime:
 * - Local/dev/test/preview: ONLY `UNCENSORED_AI_DEV_API_KEY` (never falls back
 *   to `UNCENSORED_AI_API_KEY` so local runs cannot spend on the prod account).
 * - Production: `UNCENSORED_AI_API_KEY`.
 */
export function resolveUncensoredAiApiKey(
  params: UncensoredAiEnvContext & {
    prodKey: string | undefined;
    devKey: string | undefined;
  } = {
    nodeEnv: coreEnv.NODE_ENV,
    isPreviewMode: coreEnv.IS_PREVIEW_MODE,
    appUrl: coreEnv.NEXT_PUBLIC_APP_URL,
    prodKey: agentEnv.UNCENSORED_AI_API_KEY,
    devKey: agentEnv.UNCENSORED_AI_DEV_API_KEY,
  },
): string | undefined {
  const raw = isLocalUncensoredAiEnvironment(params)
    ? params.devKey
    : params.prodKey;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * The env var name that configures uncensored.ai in the current runtime.
 */
export function getUncensoredAiApiKeyEnvName(
  ctx: UncensoredAiEnvContext = {
    nodeEnv: coreEnv.NODE_ENV,
    isPreviewMode: coreEnv.IS_PREVIEW_MODE,
    appUrl: coreEnv.NEXT_PUBLIC_APP_URL,
  },
): "UNCENSORED_AI_DEV_API_KEY" | "UNCENSORED_AI_API_KEY" {
  return isLocalUncensoredAiEnvironment(ctx)
    ? "UNCENSORED_AI_DEV_API_KEY"
    : "UNCENSORED_AI_API_KEY";
}

/**
 * Public agent availability flags — derived from validated API keys.
 * Written to process.env as a module side effect so Next.js bundler and child
 * processes see them without any extra wiring.
 */
export const agentPublicFlags = {
  NEXT_PUBLIC_AGENT_OPEN_ROUTER: Boolean(agentEnv.OPENROUTER_API_KEY),
  NEXT_PUBLIC_AGENT_CLAUDE_CODE: agentEnv.CLAUDE_CODE_ENABLED,
  NEXT_PUBLIC_AGENT_NATIVE_AGENT: agentEnv.NATIVE_AGENT_ENABLED,
  NEXT_PUBLIC_AGENT_VOICE: Boolean(agentEnv.EDEN_AI_API_KEY),
  NEXT_PUBLIC_AGENT_BRAVE_SEARCH: Boolean(agentEnv.BRAVE_SEARCH_API_KEY),
  NEXT_PUBLIC_AGENT_MOJEEK_SEARCH: Boolean(agentEnv.MOJEEK_API_KEY),
  NEXT_PUBLIC_AGENT_YEP_SEARCH: Boolean(agentEnv.YEP_API_KEY),
  NEXT_PUBLIC_AGENT_KAGI_SEARCH: Boolean(agentEnv.KAGI_API_KEY),
  NEXT_PUBLIC_AGENT_UNCENSORED_AI: Boolean(resolveUncensoredAiApiKey()),
  NEXT_PUBLIC_AGENT_FREEDOM_GPT: Boolean(agentEnv.FREEDOMGPT_API_KEY),
  NEXT_PUBLIC_AGENT_GAB_AI: Boolean(agentEnv.GAB_AI_API_KEY),
  NEXT_PUBLIC_AGENT_VENICE_AI: Boolean(agentEnv.VENICE_AI_API_KEY),
  NEXT_PUBLIC_AGENT_NANO_GPT: Boolean(agentEnv.NANO_GPT_API_KEY),
  NEXT_PUBLIC_AGENT_OPENUNCENSORED: Boolean(agentEnv.OPENUNCENSORED_API_KEY),
  NEXT_PUBLIC_AGENT_REFUSELESS: Boolean(agentEnv.REFUSELESS_API_KEY),
  NEXT_PUBLIC_AGENT_SCRAPPEY: Boolean(agentEnv.SCRAPPEY_API_KEY),
  NEXT_PUBLIC_AGENT_OPEN_AI_IMAGES: Boolean(agentEnv.OPENAI_API_KEY),
  NEXT_PUBLIC_AGENT_OPEN_AI_STT: Boolean(agentEnv.OPENAI_API_KEY),
  NEXT_PUBLIC_AGENT_REPLICATE: Boolean(agentEnv.REPLICATE_API_TOKEN),
  NEXT_PUBLIC_AGENT_FAL_AI: Boolean(agentEnv.FAL_AI_API_KEY),
  NEXT_PUBLIC_AGENT_MODELS_LAB: Boolean(agentEnv.MODELSLAB_API_KEY),
  NEXT_PUBLIC_AGENT_AIMLAPI: Boolean(agentEnv.AIMLAPI_API_KEY),
  NEXT_PUBLIC_AGENT_EDEN_AI_STT: Boolean(agentEnv.EDEN_AI_API_KEY),
  NEXT_PUBLIC_AGENT_DEEPGRAM: Boolean(agentEnv.DEEPGRAM_API_KEY),
  NEXT_PUBLIC_AGENT_OPEN_AI_TTS: Boolean(agentEnv.OPENAI_API_KEY),
  NEXT_PUBLIC_AGENT_EDEN_AI_TTS: Boolean(agentEnv.EDEN_AI_API_KEY),
  NEXT_PUBLIC_AGENT_ELEVENLABS: Boolean(agentEnv.ELEVENLABS_API_KEY),
} as const;

for (const [key, value] of Object.entries(agentPublicFlags)) {
  (process.env as Record<string, string>)[key] = String(value);
}
