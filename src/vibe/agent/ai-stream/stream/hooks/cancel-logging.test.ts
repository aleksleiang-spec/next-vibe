import { describe, expect, it } from "bun:test";

import {
  isStreamTransportAlreadyReported,
  shouldLogCancelFailureAsError,
} from "./use-ai-stream";

describe("shouldLogCancelFailureAsError", () => {
  it("suppresses duplicate hook-level error logs when callApi already logged a requestId", () => {
    expect(
      shouldLogCancelFailureAsError("35ec0047-b2c3-460a-a972-0afff6183293"),
    ).toBe(false);
  });

  it("keeps error logging when cancel failed before callApi issued a requestId", () => {
    expect(shouldLogCancelFailureAsError(null)).toBe(true);
  });
});

describe("isStreamTransportAlreadyReported", () => {
  it("returns true only when browser network loss matches the requestId already logged by callApi", () => {
    const id = "e66e1a64-9688-4e94-a317-8e0f6c2b98be";
    expect(isStreamTransportAlreadyReported(true, id, id)).toBe(true);
    expect(isStreamTransportAlreadyReported(false, id, id)).toBe(false);
    expect(isStreamTransportAlreadyReported(true, undefined, id)).toBe(false);
    expect(isStreamTransportAlreadyReported(true, id, undefined)).toBe(false);
    expect(
      isStreamTransportAlreadyReported(
        true,
        id,
        "c823ef33-d49d-4c34-87c9-0c83d9cb832b",
      ),
    ).toBe(false);
  });
});
