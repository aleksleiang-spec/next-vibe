import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definition from "./definition";
import { FilingsRepository } from "./repository";

export const { GET, POST, PATCH, tools } = endpointsHandler({
  endpoint: definition,
  [Methods.GET]: {
    handler: ({ data, user, logger, locale }) =>
      FilingsRepository.list(data, user, logger, locale),
  },
  [Methods.POST]: {
    handler: ({ data, user, platform, logger, locale }) =>
      FilingsRepository.draft(data, user, platform, logger, locale),
  },
  [Methods.PATCH]: {
    handler: ({ data, user, platform, logger, locale }) =>
      FilingsRepository.act(data, user, platform, logger, locale),
  },
});
