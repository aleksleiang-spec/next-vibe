/**
 * /v1 outcome cleanup route handler
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { ApiReliabilityCleanupRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    email: undefined,
    handler: ({ locale, logger }) =>
      ApiReliabilityCleanupRepository.cleanup(locale, logger),
  },
});
