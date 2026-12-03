/**
 * Admin Add Credits Route Handler
 * Adds credit packs to a user account (admin only)
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { AdminAddCreditsRepository } from "./repository";

export const { GET, POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.GET]: {
    handler: ({ data, user, logger, locale }) =>
      AdminAddCreditsRepository.evaluate(data, user.id, logger, locale),
  },
  [Methods.POST]: {
    email: undefined,
    handler: ({
      data,
      logger,
      locale,
      user,
      platform,
      request,
      toolExecutionContext,
    }) =>
      AdminAddCreditsRepository.grantFromCall(
        data,
        { user, platform, request, toolExecutionContext },
        logger,
        locale,
      ),
  },
});
