/**
 * Provider daily-cap alert route handler
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { ProviderCapAlertRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    email: undefined,
    handler: ({ locale, logger }) =>
      ProviderCapAlertRepository.check(logger, locale),
  },
});
