import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { ApiUnlockRepository } from "../repository";
import apiUnlockAppealEndpoints from "./definition";

export const { POST, tools } = endpointsHandler({
  endpoint: apiUnlockAppealEndpoints,
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, user, logger, t, locale }) =>
      ApiUnlockRepository.appeal(user, data, logger, t, locale),
  },
});
