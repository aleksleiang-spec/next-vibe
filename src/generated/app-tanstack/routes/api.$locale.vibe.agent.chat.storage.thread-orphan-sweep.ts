// AUTO-GENERATED from src/vibe/agent/chat/storage/thread-orphan-sweep/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute(
  "/api/$locale/vibe/agent/chat/storage/thread-orphan-sweep",
)({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/vibe/agent/chat/storage/thread-orphan-sweep/route"),
    ),
  },
});
