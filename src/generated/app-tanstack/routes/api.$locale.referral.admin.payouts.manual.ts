// AUTO-GENERATED from src/referral/admin/payouts/manual/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute(
  "/api/$locale/referral/admin/payouts/manual",
)({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/referral/admin/payouts/manual/route"),
    ),
  },
});
