import { createRequire } from "node:module";
import { setImmediate as yieldToEventLoop } from "node:timers/promises";

import { startStartupPhase } from "./startup-phases";

/**
 * Prime the SDK and the dependency branches visible in cold-load profiles.
 * Resolve transitive imports from the SDK's own installation.
 */
export async function warmS3Sdk(
  beginPhase: (label: string) => () => void = startStartupPhase,
): Promise<void> {
  const requireApp = createRequire(import.meta.url);
  const requireSdk = createRequire(requireApp.resolve("@aws-sdk/client-s3"));
  for (const step of [
    "@smithy/core/retry",
    "@smithy/node-http-handler",
    "@smithy/core/protocols",
    "@aws-sdk/core/protocols",
    "@aws-sdk/core/client",
    // The cold client load can evaluate the checksum and S3 middleware
    // branches synchronously. Finish each before starting the client.
    "@aws-sdk/checksums/crc",
    "@aws-sdk/checksums/flexible-checksums",
    "@aws-sdk/middleware-sdk-s3/s3",
    "@aws-sdk/client-s3",
  ]) {
    const endPhase = beginPhase(`s3-sdk-import:${step}`);
    try {
      requireSdk(step);
    } finally {
      endPhase();
    }
    await yieldToEventLoop();
  }
}
