import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { manualPayoutEmailTemplate } from "./email";
import { ManualPayoutRepository } from "./repository";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    handler: ({ data, user, locale, logger }) =>
      ManualPayoutRepository.record(data, user.id, locale, logger),
    email: [{ template: manualPayoutEmailTemplate, ignoreErrors: true }],
  },
});
