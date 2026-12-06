// AUTO-GENERATED from src/vibe/agent/text-to-speech/voices/[id]/route.ts. Add "use custom" to this file to preserve customizations.
import { createFileRoute } from "@tanstack/react-router";

import { wrapNextApiRoute } from "../nextjs-compat-wrapper";

export const Route = createFileRoute(
  "/api/$locale/vibe/agent/text-to-speech/voices/$id",
)({
  server: {
    handlers: wrapNextApiRoute(
      () => import("@/vibe/agent/text-to-speech/voices/[id]/route"),
    ),
  },
});
