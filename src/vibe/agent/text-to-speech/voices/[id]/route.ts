import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { VoicesRepository } from "../repository";
import voiceEndpoints from "./definition";

export const { PATCH, DELETE, tools } = endpointsHandler({
  endpoint: voiceEndpoints,
  [Methods.PATCH]: {
    email: undefined,
    handler: ({ data, urlPathParams, user, logger, t }) =>
      VoicesRepository.update(data, urlPathParams, user, logger, t),
  },
  [Methods.DELETE]: {
    email: undefined,
    handler: ({ urlPathParams, user, logger, t }) =>
      VoicesRepository.delete(urlPathParams, user, logger, t),
  },
});
