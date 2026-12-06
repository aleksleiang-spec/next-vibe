/**
 * The model that writes a thread's compaction summary.
 *
 * Normally the thread's own model. A native agent never summarizes: it would start a whole CLI session
 * with host tools for a plain text task. Its threads use the platform default chat model, tool-free.
 */

import "server-only";

import type { streamText } from "ai";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { ToolExecutionContext } from "../../../../core/execution-context";
import type { AgentEnvAvailability } from "../../../env-availability";
import { ApiProvider } from "../../../models/models";
import { DEFAULT_CHAT_MODEL_ID } from "../../constants";
import { type ChatModelOption, getChatModelForUser } from "../../models";
import { ProviderFactory } from "../core/infra";

export interface CompactingModel {
  modelConfig: ChatModelOption;
  providerModel: Parameters<typeof streamText>[0]["model"];
}

export function resolveCompactingModel(params: {
  modelConfig: ChatModelOption;
  /** The thread model's provider model, used when it may summarize. */
  threadProviderModel: () => Parameters<typeof streamText>[0]["model"];
  user: JwtPayloadType;
  availability: AgentEnvAvailability;
  logger: EndpointLogger;
  toolExecutionContext: ToolExecutionContext;
}): CompactingModel {
  if (
    params.modelConfig.apiProvider !== ApiProvider.NATIVE_AGENT &&
    params.modelConfig.apiProvider !== ApiProvider.CLAUDE_CODE
  ) {
    return {
      modelConfig: params.modelConfig,
      providerModel: params.threadProviderModel(),
    };
  }
  const modelConfig = getChatModelForUser(
    DEFAULT_CHAT_MODEL_ID,
    params.user,
    params.availability,
  );
  const provider = ProviderFactory.getProviderForModel(
    modelConfig,
    params.logger,
    params.toolExecutionContext,
  );
  return {
    modelConfig,
    providerModel: provider.chat(modelConfig.providerModel),
  };
}
