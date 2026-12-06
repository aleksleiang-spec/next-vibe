import "server-only";

import { coreEnv } from "next-vibe/core/env";

/** Describe app-owned links without retaining their attachment names or query strings. */
export function describeOwnMediaPath(url: URL | null): {
  ownPathKind: "files-uploads" | "cortex-upload" | "api" | "app-page" | null;
  ownPathDepth: number | null;
} {
  if (!url || URL.parse(coreEnv.NEXT_PUBLIC_APP_URL)?.origin !== url.origin) {
    return { ownPathKind: null, ownPathDepth: null };
  }
  const { pathname } = url;
  const path = `${pathname}/`;
  return {
    ownPathKind: path.startsWith("/files/uploads/")
      ? "files-uploads"
      : path.startsWith("/uploads/")
        ? "cortex-upload"
        : path.startsWith("/api/")
          ? "api"
          : "app-page",
    ownPathDepth: pathname.split("/").filter(Boolean).length,
  };
}
