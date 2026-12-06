/**
 * `--primary=false` rolls put Server 2 back into rotation like the full roll.
 */

import { describe, expect, it } from "bun:test";

import { planSecondaryRejoin } from "./secondary-rejoin";

const SHA = "e180488711aa55c0ffee00000000000000000000";

describe("planSecondaryRejoin", () => {
  it("undrains Server 2 on both boxes when Server 1 already runs this commit", () => {
    expect(planSecondaryRejoin({ kind: "serving", revision: SHA }, SHA)).toEqual(
      { action: "undrain", boxes: ["s2", "s1"] },
    );
  });

  it("undrains on Server 2's box only when Server 1 is unreachable", () => {
    expect(planSecondaryRejoin({ kind: "unreachable" }, SHA)).toEqual({
      action: "undrain",
      boxes: ["s2"],
    });
  });

  it("undrains on both boxes when Server 1 is reachable but not serving", () => {
    // Fenced or broken Server 1: Server 2 must carry the traffic.
    expect(planSecondaryRejoin({ kind: "unhealthy" }, SHA)).toEqual({
      action: "undrain",
      boxes: ["s2", "s1"],
    });
  });

  it("undrains when Server 1's image carries no revision label", () => {
    expect(planSecondaryRejoin({ kind: "serving", revision: "" }, SHA)).toEqual(
      { action: "undrain", boxes: ["s2", "s1"] },
    );
  });

  it("keeps Server 2 out of rotation while a healthy Server 1 serves another build", () => {
    expect(
      planSecondaryRejoin({ kind: "serving", revision: "0ld0ld" }, SHA),
    ).toEqual({ action: "keepDrained", primaryRevision: "0ld0ld" });
  });
});
