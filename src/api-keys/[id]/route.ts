import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { ApiKeysRepository } from "../repository";
import apiKeyRevokeEndpoints from "./definition";

export const { PATCH, DELETE, tools } = endpointsHandler({
  endpoint: apiKeyRevokeEndpoints,
  [Methods.PATCH]: {
    email: undefined,
    handler: ({ data, user, urlPathParams, logger, t }) =>
      ApiKeysRepository.setSpendLimit(
        user,
        urlPathParams.id,
        data.monthlySpendLimit,
        logger,
        t,
      ),
  },
  [Methods.DELETE]: {
    email: undefined,
    handler: ({ data, user, urlPathParams, logger, t }) =>
      ApiKeysRepository.revoke(user, urlPathParams.id, logger, t, data?.review),
  },
});
