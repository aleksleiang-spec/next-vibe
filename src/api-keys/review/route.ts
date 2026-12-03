import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { ApiKeysRepository } from "../repository";
import definition from "./definition";

export const { GET, tools } = endpointsHandler({
  endpoint: definition,
  [Methods.GET]: {
    handler: ({ data, user, logger, t }) =>
      ApiKeysRepository.evaluate(user, data.review, logger, t),
  },
});
