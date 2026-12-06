import { expect, it } from "bun:test";
import { createRequire } from "node:module";

import { warmS3Sdk } from "./s3-sdk-warmup";

it("loads the storage SDK in separately profiled slices", async () => {
  const phases: string[] = [];
  await warmS3Sdk((phase) => {
    phases.push(phase);
    return (): void => {
      phases.push(`end:${phase}`);
    };
  });
  expect(phases).toEqual([
    "s3-sdk-import:@smithy/core/retry",
    "end:s3-sdk-import:@smithy/core/retry",
    "s3-sdk-import:@smithy/node-http-handler",
    "end:s3-sdk-import:@smithy/node-http-handler",
    "s3-sdk-import:@smithy/core/protocols",
    "end:s3-sdk-import:@smithy/core/protocols",
    "s3-sdk-import:@aws-sdk/core/protocols",
    "end:s3-sdk-import:@aws-sdk/core/protocols",
    "s3-sdk-import:@aws-sdk/core/client",
    "end:s3-sdk-import:@aws-sdk/core/client",
    "s3-sdk-import:@aws-sdk/checksums/crc",
    "end:s3-sdk-import:@aws-sdk/checksums/crc",
    "s3-sdk-import:@aws-sdk/checksums/flexible-checksums",
    "end:s3-sdk-import:@aws-sdk/checksums/flexible-checksums",
    "s3-sdk-import:@aws-sdk/middleware-sdk-s3/s3",
    "end:s3-sdk-import:@aws-sdk/middleware-sdk-s3/s3",
    "s3-sdk-import:@aws-sdk/client-s3",
    "end:s3-sdk-import:@aws-sdk/client-s3",
  ]);
  const requireApp = createRequire(import.meta.url);
  expect(
    requireApp.cache[requireApp.resolve("@aws-sdk/client-s3")],
  ).toBeDefined();
});
