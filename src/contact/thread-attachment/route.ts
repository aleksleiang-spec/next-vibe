/**
 * Support Thread Route Handler (admin)
 */

import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import { endpointsHandler } from "next-vibe/core/route/multi";

import definitions from "./definition";
import { ContactThreadAttachmentRepository } from "./repository";

export const { GET, tools } = endpointsHandler({
  endpoint: definitions,
  [Methods.GET]: {
    email: undefined,
    handler: ({ data, locale, logger, t }) =>
      ContactThreadAttachmentRepository.getForContact(data, locale, logger, t),
  },
});
