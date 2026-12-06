/**
 * Thread Export Client-Side Route Handler
 * Exports incognito threads from the browser's incognito store.
 */

import { Methods } from "next-vibe/core/definition/enums";
import { clientEndpointsHandler } from "next-vibe/core/route/client-multi";

import definitions from "./definition";
import { ThreadExportRepositoryClient } from "./repository-client";

export const { GET } = clientEndpointsHandler({
  endpoint: definitions,
  [Methods.GET]: {
    handler: ({ urlPathParams, logger, locale }) =>
      ThreadExportRepositoryClient.exportThread(
        urlPathParams.threadId,
        logger,
        locale,
      ),
  },
});
