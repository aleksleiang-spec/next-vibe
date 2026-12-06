import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import voicesEndpoints from "./definition";
import { VoicesRepository } from "./repository";

export const { GET, POST, tools } = endpointsHandler({
  endpoint: voicesEndpoints,
  [Methods.GET]: {
    email: undefined,
    handler: ({ user, logger, t }) => VoicesRepository.list(user, logger, t),
  },
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, user, locale, request, logger, t }) =>
      VoicesRepository.upload(data, user, locale, request, logger, t),
  },
});
