/**
 * Thread Orphan Sweep Route Handler
 * Thin wrapper - all logic lives in repository.ts
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { ThreadOrphanSweepRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, toolExecutionContext, logger, locale }) =>
      ThreadOrphanSweepRepository.run(
        data,
        toolExecutionContext.abortSignal,
        logger,
        locale,
      ),
  },
});
