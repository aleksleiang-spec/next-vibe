import { expect, it } from "bun:test";

import {
  browserTransportComparison,
  recordBrowserEdgeResponse,
  recordBrowserTransportFailure,
} from "./browser-transport-evidence";

it("relates a historical socket failure to the closest distinct HTTP observations", () => {
  const closeAt = 50_000;
  recordBrowserTransportFailure("http", "soon-before", closeAt - 14);
  recordBrowserTransportFailure("http", "later-failure", closeAt + 2_500);
  recordBrowserTransportFailure("http", "same-request", closeAt);
  recordBrowserEdgeResponse({
    at: closeAt + 23,
    requestId: "soon-after",
    edgeRequestId: "edge-after",
    node: "edge-a",
    status: 200,
  });
  recordBrowserEdgeResponse({
    at: closeAt + 3_000,
    requestId: "later-response",
    edgeRequestId: "edge-later",
    node: "edge-b",
    status: 200,
  });
  recordBrowserEdgeResponse({
    at: closeAt,
    requestId: "same-request",
    edgeRequestId: "edge-same",
    node: "edge-b",
    status: 200,
  });
  expect(
    browserTransportComparison("http", closeAt, "same-request"),
  ).toEqual({
    transport: "http",
    requestId: "soon-before",
    offsetMs: -14,
    edgeResponse: {
      requestId: "soon-after",
      edgeRequestId: "edge-after",
      node: "edge-a",
      status: 200,
      offsetMs: 23,
    },
  });
  expect(browserTransportComparison("http", closeAt + 13_001)).toBeUndefined();
});
