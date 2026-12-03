/**
 * Native agent models are admin only, local only and never in incognito; auto (filter) picks never select
 * them. All guards answer before any credit check.
 */

import { describe, expect, it } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { DefaultFolderId } from "../../../../../core/execution-context";
import { ChatMessageRole } from "../../../../chat/enum";
import type { AgentEnvAvailability } from "../../../../env-availability";
import { ApiProvider } from "../../../../models/models";
import { ChatModelId, getChatModelForUser } from "../../../models";
import { runModelCreditPhase } from "../../../repository/setup/model-credit-phase";
import type { AiStreamPostRequestOutput } from "../../../stream/definition";
import { scopedTranslation } from "../../../stream/i18n";

const logger = createEndpointLogger(false, defaultLocale);
const { t: aiStreamT } = scopedTranslation.scopedT(defaultLocale);

const availability: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  nativeAgent: true,
  voice: false,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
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

const admin: JwtPayloadType = {
  isPublic: false,
  id: "00000000-0000-4000-8000-0000000000a1",
  leadId: "00000000-0000-4000-8000-0000000000a2",
  roles: [UserPermissionRole.CUSTOMER, UserPermissionRole.ADMIN],
};
const customer: JwtPayloadType = {
  ...admin,
  roles: [UserPermissionRole.CUSTOMER],
};

function data(rootFolderId: DefaultFolderId): AiStreamPostRequestOutput {
  return {
    operation: "send",
    rootFolderId,
    subFolderId: null,
    threadId: crypto.randomUUID(),
    userMessageId: crypto.randomUUID(),
    parentMessageId: null,
    content: "hi",
    role: ChatMessageRole.USER,
    model: ChatModelId.NATIVE_CLAUDE_SONNET,
    skill: "thea-mama",
    favoriteConfig: null,
    toolConfirmations: null,
    messageHistory: [],
    voiceMode: { enabled: false },
    audioInput: { file: null },
    resumeToken: null,
    timezone: "UTC",
    attachments: null,
    executionContext: { mode: "local" },
  };
}

function phase(
  user: JwtPayloadType,
  rootFolderId: DefaultFolderId,
  relayReceiver: boolean,
): ReturnType<typeof runModelCreditPhase> {
  return runModelCreditPhase({
    data: data(rootFolderId),
    user,
    userId: user.id,
    leadId: user.leadId,
    ipAddress: undefined,
    isIncognito: rootFolderId === DefaultFolderId.INCOGNITO,
    relayReceiver,
    locale: defaultLocale,
    logger,
    aiStreamT,
    availability,
    onCreditRefusal: () => undefined,
  });
}

describe("native agent setup guards", () => {
  it("routes an admin's pick to the native provider", () => {
    const option = getChatModelForUser(
      ChatModelId.NATIVE_CLAUDE_SONNET,
      admin,
      availability,
    );
    expect(option.apiProvider).toBe(ApiProvider.NATIVE_AGENT);
    expect(option.providerModel).toBe("claude:claude-sonnet-5-5");
  });

  it("refuses non-admins", async () => {
    const result = await phase(customer, DefaultFolderId.PRIVATE, false);
    expect(result.success).toBe(false);
    expect(!result.success && result.errorType).toBe(ErrorResponseTypes.FORBIDDEN);
  });

  it("refuses incognito and remote callers", async () => {
    for (const [folder, relay] of [
      [DefaultFolderId.INCOGNITO, false],
      [DefaultFolderId.PRIVATE, true],
    ] as const) {
      const result = await phase(admin, folder, relay);
      // An admin passes the role guard: FORBIDDEN here is the local-only guard.
      expect(result.success).toBe(false);
      expect(!result.success && result.errorType).toBe(
        ErrorResponseTypes.FORBIDDEN,
      );
    }
  });
});
