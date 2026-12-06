import { describe, expect, it } from "vitest";

import {
  NEWCOMER_FREE_CREDITS,
  NEWCOMER_ONLY_START_SHARE,
  newcomerCreditsLeft,
  newcomerOnlyActive,
} from "./newcomer";

describe("newcomer reserve", () => {
  it("starts once 80% of the daily pool is spent", () => {
    expect(NEWCOMER_ONLY_START_SHARE).toBe(0.8);
    expect(newcomerOnlyActive(6000, 4799.99)).toBe(false);
    expect(newcomerOnlyActive(6000, 4800)).toBe(true);
    expect(newcomerOnlyActive(0, 0)).toBe(false);
  });

  it("serves only the first 20 free credits of a pool", () => {
    expect(NEWCOMER_FREE_CREDITS).toBe(20);
    expect(newcomerCreditsLeft(0)).toBe(20);
    expect(newcomerCreditsLeft(16)).toBe(4);
    expect(newcomerCreditsLeft(20)).toBe(0);
    expect(newcomerCreditsLeft(90)).toBe(0);
    expect(newcomerCreditsLeft(-3)).toBe(20);
  });
});
