import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { VoicesRepository } from "../../repository";
import voiceBlockEndpoints from "./definition";

export const { POST, tools } = endpointsHandler({
  endpoint: voiceBlockEndpoints,
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, urlPathParams, user, logger, t }) =>
      VoicesRepository.block(data, urlPathParams, user, logger, t),
  },
});
