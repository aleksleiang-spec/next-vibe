import {
  addWindowListener,
  getVisibilityState,
  querySelector,
} from "next-vibe/ui/lib/dom";

const DELIVERY_WINDOW_MS = 250;
const SAMPLED_SURFACES = [
  ["document", "html"],
  ["popper", "[data-radix-popper-content-wrapper]"],
  ["scrollArea", "[data-radix-scroll-area-viewport]"],
  ["chatMessages", "#chat-messages-container"],
] as const;

type Surface = (typeof SAMPLED_SURFACES)[number][0];
type SurfaceBox = { element: Element; width: number; height: number };
type SurfaceChange = "appeared" | "removed" | "replaced" | "resized" | "stable";
type ObservationEnd = "repeat" | "two-frames" | "deadline" | "pagehide";
export type ResizeObserverDeliveryEvidence = {
  observation: ObservationEnd | "hidden" | "untrusted";
  elapsedMs?: number;
  animationFrames?: number;
  surfaceChanges?: Partial<Record<Surface, SurfaceChange>>;
};

let finishPending: ((end: ObservationEnd) => void) | null = null;

export function isResizeObserverLoopMessage(message: string): boolean {
  return /^ResizeObserver loop (?:limit exceeded|completed with undelivered notifications)\.?$/.test(
    message,
  );
}

/**
 * True only when the native ResizeObserver warning was followed by two clean
 * animation frames within the delivery window with no repeat warning and zero
 * layout changes on every sampled surface.
 */
export function isSettledResizeObserverDelivery(
  evidence: ResizeObserverDeliveryEvidence,
): boolean {
  if (
    evidence.observation !== "two-frames" ||
    evidence.animationFrames !== 2 ||
    !evidence.surfaceChanges
  ) {
    return false;
  }
  const changes = Object.values(evidence.surfaceChanges);
  return changes.length > 0 && changes.every((change) => change === "stable");
}

function surfaceBox(selector: string): SurfaceBox | null {
  const element = querySelector(selector);
  if (!element) {
    return null;
  }
  const { width, height } = element.getBoundingClientRect();
  return { element, width, height };
}

function surfaceChange(
  previous: SurfaceBox | null,
  current: SurfaceBox | null,
): SurfaceChange | undefined {
  if (!previous) {
    return current ? "appeared" : undefined;
  }
  if (!current) {
    return "removed";
  }
  if (previous.element !== current.element) {
    return "replaced";
  }
  return previous.width === current.width && previous.height === current.height
    ? "stable"
    : "resized";
}

/** Sample only after the native warning. The next frame can deliver skipped
 * notifications. Observed layout changes alone do not identify their owner.
 */
export function observeResizeObserverDelivery(
  trusted: boolean,
  report: (evidence: ResizeObserverDeliveryEvidence) => void,
): void {
  if (!trusted) {
    report({ observation: "untrusted" });
    return;
  }
  finishPending?.("repeat");
  if (getVisibilityState() !== "visible") {
    report({ observation: "hidden" });
    return;
  }
  const start = performance.now();
  const before = SAMPLED_SURFACES.map(([key, selector]) => ({
    key,
    selector,
    box: surfaceBox(selector),
  }));
  let animationFrames = 0;
  let animation: number;
  const finish = (observation: ObservationEnd): void => {
    if (finishPending !== finish) {
      return;
    }
    finishPending = null;
    clearTimeout(deadline);
    cancelAnimationFrame(animation);
    removePagehide();
    const surfaceChanges: Partial<Record<Surface, SurfaceChange>> = {};
    for (const { key, selector, box } of before) {
      const change = surfaceChange(box, surfaceBox(selector));
      if (change) {
        surfaceChanges[key] = change;
      }
    }
    report({
      observation,
      elapsedMs: Math.round(performance.now() - start),
      animationFrames,
      surfaceChanges,
    });
  };
  const sampleFrame = (): void => {
    animationFrames++;
    if (animationFrames === 2) {
      finish("two-frames");
    } else {
      animation = requestAnimationFrame(sampleFrame);
    }
  };
  const deadline = setTimeout(() => finish("deadline"), DELIVERY_WINDOW_MS);
  const removePagehide = addWindowListener("pagehide", () =>
    finish("pagehide"),
  );
  finishPending = finish;
  animation = requestAnimationFrame(sampleFrame);
}
