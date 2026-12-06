// AUTO-GENERATED from src/credits/admin-revoke/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute("/api/$locale/credits/admin-revoke")({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/credits/admin-revoke/route"),
    ),
  },
});
