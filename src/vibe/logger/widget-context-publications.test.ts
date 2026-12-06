import { expect, it, jest } from "bun:test";

import {
  recordRenderLoopWidgetContext,
  renderLoopMetadata,
} from "./render-loop-monitor";

it("includes repeated widget context publications only on update-depth errors", () => {
  recordRenderLoopWidgetContext("test/GET", "endpointMutations,navigation");
  recordRenderLoopWidgetContext("test/GET", "endpointMutations,navigation");

  expect(renderLoopMetadata("Minified React error #185")).toMatchObject({
    renderLoopWidgetContext: {
      endpoint: "test/GET",
      changed: "endpointMutations,navigation",
      repeated: 2,
    },
  });
  expect(renderLoopMetadata("Unrelated render failure")).toEqual({});
});

it("keeps interleaved context publications within the burst window", () => {
  jest.useFakeTimers();
  try {
    jest.setSystemTime(new Date(10_000));
    recordRenderLoopWidgetContext("loop/GET", "response");
    jest.advanceTimersByTime(900);
    recordRenderLoopWidgetContext("loop/GET", "navigation");
    recordRenderLoopWidgetContext("unrelated/GET", "user");
    recordRenderLoopWidgetContext("loop/GET", "endpointMutations");
    jest.advanceTimersByTime(200);
    recordRenderLoopWidgetContext("latest/GET", "form");

    expect(renderLoopMetadata("Minified React error #185")).toMatchObject({
      renderLoopWidgetContext: {
        endpoint: "loop/GET",
        changed: "endpointMutations,navigation",
        repeated: 2,
        ageMs: 200,
      },
    });
    jest.advanceTimersByTime(1_001);
    expect(renderLoopMetadata("Minified React error #185")).not.toHaveProperty(
      "renderLoopWidgetContext",
    );
  } finally {
    jest.useRealTimers();
  }
});
