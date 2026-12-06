import { describe, expect, it } from "bun:test";

import { webhookRequestEvidence } from "./webhook-request-evidence";

describe("webhook rejection evidence", () => {
  it("reports delivery shape without copying request values", () => {
    const body = ' {"secret":"synthetic-body-marker"}';
    const headers = new Headers({
      "content-type": "application/json; charset=utf-8",
      origin: "https://synthetic-origin.invalid",
      "sec-fetch-site": "cross-site",
      "x-vibe-internal-caller-address": "ha-edge:192.0.2.1",
      "stripe-signature": "synthetic-signature",
    });

    expect(webhookRequestEvidence(headers, body)).toEqual({
      callerAddressSource: "ha-edge",
      contentType: "json",
      bodyShape: "json-object",
      bodyLength: body.length,
      hasOrigin: true,
      hasBrowserFetchMetadata: true,
    });
  });
});
