import { describe, expect, it } from "vitest";

import {
  TAPER_MIN_REQUEST_CREDITS,
  TAPER_START_SHARE,
  taperRequestCeiling,
} from "./taper";

describe("taperRequestCeiling", () => {
  it("leaves requests alone until the start share of the pool is spent", () => {
    expect(taperRequestCeiling(5000, 0)).toBeNull();
    expect(taperRequestCeiling(5000, 5000 * TAPER_START_SHARE - 0.01)).toBeNull();
  });

  it("caps one request at a share of what is left once the taper starts", () => {
    // 1,000 left: an UncensoredLM turn (~8.1) fits, an Opus turn (~13.5) does not.
    expect(taperRequestCeiling(5000, 4000)).toBeCloseTo(10, 5);
    // 200 left: GLM (~1.3) fits, UncensoredLM no longer does.
    expect(taperRequestCeiling(5000, 4800)).toBeCloseTo(2, 5);
  });

  it("never drops below the floor, so flash models run until the pool is gone", () => {
    expect(taperRequestCeiling(5000, 4990)).toBe(TAPER_MIN_REQUEST_CREDITS);
    expect(taperRequestCeiling(5000, 6000)).toBe(TAPER_MIN_REQUEST_CREDITS);
  });

  it("does nothing without a cap", () => {
    expect(taperRequestCeiling(0, 0)).toBeNull();
  });
});
