/**
 * Support thread cleanup route (cron task + manual admin trigger)
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import { ContactThreadAttachmentRepository } from "../repository";
import definitions from "./definition";

export const { POST, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.POST]: {
    email: undefined,
    handler: ({ data, logger, t }) =>
      ContactThreadAttachmentRepository.purge(data, logger, t),
  },
});
