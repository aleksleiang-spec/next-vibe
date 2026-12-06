// AUTO-GENERATED from src/contact/thread-attachment/cleanup/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute(
  "/api/$locale/contact/thread-attachment/cleanup",
)({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/contact/thread-attachment/cleanup/route"),
    ),
  },
});
