/// <reference path="../unified-ui/hooks/jsdom.d.ts" />

import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { JSDOM } from "jsdom";

import {
  isResizeObserverLoopMessage,
  isSettledResizeObserverDelivery,
  observeResizeObserverDelivery,
} from "./browser-resize-observer";
import {
  isClientOperationalOutcome,
  OperationalOutcome,
} from "./operational-outcomes";

const browserGlobals = [
  "window",
  "document",
  "requestAnimationFrame",
  "cancelAnimationFrame",
] as const;
const originalGlobals = browserGlobals.map((name) => ({
  name,
  descriptor: Object.getOwnPropertyDescriptor(globalThis, name),
}));

let dom: JSDOM;
let nextFrame: number;
const frames = new Map<number, FrameRequestCallback>();

function renderFrame(): void {
  const pending = [...frames.values()];
  frames.clear();
  for (const callback of pending) {
    callback(performance.now());
  }
}

beforeEach(() => {
  dom = new JSDOM("<!doctype html><div data-radix-scroll-area-viewport></div>");
  Object.defineProperty(dom.window.document, "visibilityState", {
    value: "visible",
  });
  nextFrame = 0;
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    requestAnimationFrame: (callback: FrameRequestCallback): number => {
      const id = ++nextFrame;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame: (id: number): void => {
      frames.delete(id);
    },
  });
});

afterEach(() => {
  dom.window.dispatchEvent(new dom.window.Event("pagehide"));
  dom.window.close();
  frames.clear();
  for (const { name, descriptor } of originalGlobals) {
    if (descriptor) {
      Object.defineProperty(globalThis, name, descriptor);
    } else {
      Reflect.deleteProperty(globalThis, name);
    }
  }
});

type Delivery = Parameters<Parameters<typeof observeResizeObserverDelivery>[1]>[0];

describe("ResizeObserver delivery diagnostics", () => {
  it("captures two frames and reports only changes in fixed layout surfaces", () => {
    const reports: Delivery[] = [];
    observeResizeObserverDelivery(true, (sample) => {
      reports.push(sample);
    });
    renderFrame();
    expect(reports).toHaveLength(0);
    const oldScrollArea = dom.window.document.querySelector("[data-radix-scroll-area-viewport]");
    const replacement = dom.window.document.createElement("div");
    replacement.id = "private-dom-id";
    replacement.setAttribute("data-radix-scroll-area-viewport", "");
    oldScrollArea?.replaceWith(replacement);
    renderFrame();
    expect(reports).toHaveLength(1);
    expect(reports[0]).toMatchObject({
      observation: "two-frames",
      animationFrames: 2,
      surfaceChanges: { document: "stable", scrollArea: "replaced" },
    });
    expect(JSON.stringify(reports)).not.toContain("private-dom-id");
  });

  it("reports every warning when a second native notice or pagehide ends observation", () => {
    const reports: Delivery[] = [];
    const report = (sample: Delivery): void => {
      reports.push(sample);
    };
    observeResizeObserverDelivery(true, report);
    observeResizeObserverDelivery(true, report);
    observeResizeObserverDelivery(false, report);
    dom.window.dispatchEvent(new dom.window.Event("pagehide"));
    renderFrame();
    expect(reports.map(({ observation }) => observation)).toEqual([
      "repeat",
      "untrusted",
      "pagehide",
    ]);
    expect(frames.size).toBe(0);
  });

  it("recognizes the native messages without treating arbitrary errors as observer delivery", () => {
    expect(isResizeObserverLoopMessage("ResizeObserver loop limit exceeded")).toBe(true);
    expect(
      isResizeObserverLoopMessage("ResizeObserver loop completed with undelivered notifications."),
    ).toBe(true);
    expect(
      isResizeObserverLoopMessage("Fixture Error: ResizeObserver loop limit exceeded"),
    ).toBe(false);
  });

  it("marks only two-frame all-stable deliveries as settled and keeps repeats or layout changes as errors", () => {
    expect(
      isSettledResizeObserverDelivery({
        observation: "two-frames",
        elapsedMs: 43,
        animationFrames: 2,
        surfaceChanges: {
          document: "stable",
          popper: "stable",
          chatMessages: "stable",
        },
      }),
    ).toBe(true);
    expect(
      isClientOperationalOutcome(OperationalOutcome.RESIZE_OBSERVER_SETTLED),
    ).toBe(true);
    expect(
      isSettledResizeObserverDelivery({
        observation: "repeat",
        elapsedMs: 12,
        animationFrames: 1,
        surfaceChanges: { document: "stable" },
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "deadline",
        elapsedMs: 250,
        animationFrames: 1,
        surfaceChanges: { document: "stable" },
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "hidden",
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "untrusted",
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "pagehide",
        elapsedMs: 20,
        animationFrames: 1,
        surfaceChanges: { document: "stable" },
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "two-frames",
        elapsedMs: 32,
        animationFrames: 2,
        surfaceChanges: { document: "stable", popper: "resized" },
      }),
    ).toBe(false);
    expect(
      isSettledResizeObserverDelivery({
        observation: "two-frames",
        elapsedMs: 32,
        animationFrames: 2,
        surfaceChanges: {},
      }),
    ).toBe(false);
  });
});
