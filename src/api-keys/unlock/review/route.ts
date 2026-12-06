import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { ApiUnlockRepository } from "../repository";
import apiUnlockReviewEndpoints from "./definition";

export const { GET, POST, tools } = endpointsHandler({
  endpoint: apiUnlockReviewEndpoints,
  [Methods.GET]: {
    email: undefined,
    handler: ({ logger, t }) => ApiUnlockRepository.listPending(logger, t),
  },
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, user, logger, request, t }) =>
      ApiUnlockRepository.decide(user, data, logger, request, t),
  },
});
