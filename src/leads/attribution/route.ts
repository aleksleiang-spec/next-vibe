/**
 * IP Match Linking Route Handler
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { IpMatchLinkingRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, logger, locale, t, toolExecutionContext }) =>
      IpMatchLinkingRepository.run(
        data,
        logger,
        t,
        locale,
        toolExecutionContext.abortSignal,
      ),
  },
});
