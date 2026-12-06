/**
 * Admin Revoke Credits Route Handler
 * Takes credits back from a user account (admin only)
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { AdminRevokeCreditsRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    handler: ({
      data,
      logger,
      locale,
      t,
      user,
      platform,
      request,
      toolExecutionContext,
    }) =>
      AdminRevokeCreditsRepository.revokeFromCall(
        data,
        { user, platform, request, toolExecutionContext },
        logger,
        t,
        locale,
      ),
  },
});
