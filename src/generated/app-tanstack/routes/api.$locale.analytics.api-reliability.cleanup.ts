// AUTO-GENERATED from src/analytics/api-reliability/cleanup/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute(
  "/api/$locale/analytics/api-reliability/cleanup",
)({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/analytics/api-reliability/cleanup/route"),
    ),
  },
});
