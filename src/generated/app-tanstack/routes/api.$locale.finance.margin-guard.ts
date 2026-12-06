// AUTO-GENERATED from src/finance/margin-guard/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute("/api/$locale/finance/margin-guard")({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/finance/margin-guard/route"),
    ),
  },
});
