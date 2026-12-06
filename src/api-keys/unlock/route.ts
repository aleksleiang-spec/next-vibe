import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import apiUnlockEndpoints from "./definition";
import { ApiUnlockRepository } from "./repository";

export const { GET, POST, tools } = endpointsHandler({
  endpoint: apiUnlockEndpoints,
  [Methods.GET]: {
    email: undefined,
    handler: ({ user, logger, t }) =>
      ApiUnlockRepository.status(user, logger, t),
  },
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, user, logger, t }) =>
      ApiUnlockRepository.submit(user, data, logger, t),
  },
});
