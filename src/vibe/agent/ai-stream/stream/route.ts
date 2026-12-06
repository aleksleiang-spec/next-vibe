/**
 * AI Stream API Route
 * Handles streaming AI chat responses with multi-step tool calling support
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { AiStreamRepository } from "../repository";
import { checkStreamRootAccess } from "../repository/request-access";
import definitions from "./definition";

/**
 * POST handler for AI streaming
 */
export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    handler: async ({
      data,
      t,
      locale,
      logger,
      user,
      request,
      toolExecutionContext,
    }) =>
      checkStreamRootAccess(
        user.isPublic,
        data.rootFolderId,
        data.operation,
        logger,
        t,
      ) ??
      AiStreamRepository.createAiStream({
        data,
        t,
        locale,
        logger,
        user,
        request,
        subAgentDepth: toolExecutionContext.subAgentDepth,
        // Dev/test browser E2E scope (next-handler) — the stream builds its own
        // thread context, so the scope must be handed over explicitly.
        fixtureScopeId: toolExecutionContext.fixtureScopeId,
        httpReceivedAt: toolExecutionContext.httpReceivedAt,
      }),
  },
});
