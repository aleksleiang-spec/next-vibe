import { expect, test } from "bun:test";
import { coreEnv } from "next-vibe/core/env";

import { describeOwnMediaPath } from "./remote-media-reference";

test("identifies a malformed app upload link without retaining private path segments", () => {
  const relativeUrl = "/files/uploads/fixture/private-image.png?signature=secret";
  expect(
    describeOwnMediaPath(new URL(relativeUrl, coreEnv.NEXT_PUBLIC_APP_URL)),
  ).toEqual({ ownPathKind: "files-uploads", ownPathDepth: 4 });
  const unrelatedOrigin = new URL(relativeUrl, coreEnv.NEXT_PUBLIC_APP_URL);
  unrelatedOrigin.hostname = "media.example.invalid";
  expect(describeOwnMediaPath(unrelatedOrigin)).toEqual({
    ownPathKind: null,
    ownPathDepth: null,
  });
});
