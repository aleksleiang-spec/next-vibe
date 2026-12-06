// AUTO-GENERATED from src/finance/absorbed-costs/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute("/api/$locale/finance/absorbed-costs")({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/finance/absorbed-costs/route"),
    ),
  },
});
