import { describe, expect, it } from "bun:test";

import { ChatModelId, getChatModelById } from "../../models";
import {
  NATIVE_GRANT_CHUNK_CREDITS,
  type NativeChunkResult,
  type NativeGrantStop,
  NativeRunGrant,
  nativeRequestMinimumCredits,
} from "./credit-holds";

/** A meter whose spend the test sets by hand. */
class FakeMeter {
  spent = 0;
  stopped = false;
  private listener: (() => void) | null = null;
  liveCredits(): number {
    return this.spent;
  }
  onUpdate(listener: () => void): void {
    this.listener = listener;
  }
  stop(): void {
    this.stopped = true;
  }
  report(spent: number): void {
    this.spent = spent;
    this.listener?.();
  }
}

/** A pool with `available` free credits; records every reservation. */
function fakePool(available: number): {
  calls: Array<{ desired: number; minimum: number }>;
  reserve: (desired: number, minimum: number) => Promise<NativeChunkResult>;
} {
  let free = available;
  const calls: Array<{ desired: number; minimum: number }> = [];
  return {
    calls,
    reserve: async (desired, minimum) => {
      calls.push({ desired, minimum });
      const granted = Math.min(desired, free);
      if (granted + 1e-9 < minimum) {
        return {
          kind: "refused",
          outcome: {
            kind: "refused",
            reservationDecision: "no-hold",
            requiredCredits: minimum,
            availableCredits: free,
            spendable: free,
            reserved: 0,
            holders: [],
          },
        };
      }
      free -= granted;
      return { kind: "granted", granted };
    },
  };
}

const settle = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

function grantFor(params: {
  available: number;
  ceiling: number;
  minimum: number;
}): {
  grant: NativeRunGrant;
  meter: FakeMeter;
  pool: ReturnType<typeof fakePool>;
  stops: NativeGrantStop[];
} {
  const meter = new FakeMeter();
  const pool = fakePool(params.available);
  const stops: NativeGrantStop[] = [];
  const grant = new NativeRunGrant({
    meter,
    ceiling: params.ceiling,
    minimum: params.minimum,
    reserve: pool.reserve,
    onStop: (stop) => stops.push(stop),
  });
  return { grant, meter, pool, stops };
}

describe("NativeRunGrant", () => {
  it("refuses before the CLI starts when the turn cannot pay one request", async () => {
    const { grant, pool } = grantFor({
      available: 100,
      ceiling: 1,
      minimum: 2,
    });
    expect((await grant.start()).kind).toBe("refused");
    expect(pool.calls).toEqual([]);
  });

  it("reserves a first chunk, renews as spend climbs, and stays under the ceiling", async () => {
    const { grant, meter, pool, stops } = grantFor({
      available: 1_000,
      ceiling: 50,
      minimum: 2,
    });
    expect((await grant.start()).kind).toBe("granted");
    expect(grant.heldCredits()).toBe(NATIVE_GRANT_CHUNK_CREDITS);
    meter.report(5); // headroom 15 >= 2 + 10: no renewal
    await settle();
    expect(pool.calls).toHaveLength(1);
    meter.report(9); // headroom 11 < 12: renew
    await settle();
    expect(grant.heldCredits()).toBe(40);
    meter.report(30); // headroom 10 < 12: renew up to the ceiling only
    await settle();
    expect(grant.heldCredits()).toBe(50);
    expect(pool.calls.at(-1)?.desired).toBe(10);
    expect(stops).toEqual([]);
    expect(meter.stopped).toBe(false);
  });

  it("stops the run when the pool refuses the credits its next request needs", async () => {
    const { grant, meter, stops } = grantFor({
      available: 20,
      ceiling: 100,
      minimum: 2,
    });
    await grant.start();
    meter.report(10); // optional renewal refused (pool empty): keep running
    await settle();
    expect(stops).toEqual([]);
    meter.report(19); // headroom 1 < one request: stop
    await settle();
    expect(stops).toEqual([
      { kind: "refused", requiredCredits: 1, availableCredits: 0 },
    ]);
    expect(meter.stopped).toBe(true);
  });

  it("stops at the turn ceiling and on an overrun past it", async () => {
    const { grant, meter, stops } = grantFor({
      available: 1_000,
      ceiling: 10,
      minimum: 2,
    });
    await grant.start();
    expect(grant.heldCredits()).toBe(10);
    meter.report(8.5);
    await settle();
    expect(stops).toEqual([
      { kind: "ceiling", requiredCredits: 2, remainingCredits: 1.5 },
    ]);

    const overrun = grantFor({ available: 1_000, ceiling: 10, minimum: 2 });
    await overrun.grant.start();
    overrun.meter.report(12);
    expect(overrun.stops).toEqual([
      { kind: "overrun", spentCredits: 12, ceilingCredits: 10 },
    ]);
  });

  it("starts no renewal after close", async () => {
    const { grant, meter, pool } = grantFor({
      available: 1_000,
      ceiling: 100,
      minimum: 2,
    });
    await grant.start();
    await grant.close();
    meter.report(19);
    await settle();
    expect(pool.calls).toHaveLength(1);
  });

  it("sizes the minimum as one hidden request with the CLI's own overhead", () => {
    const opus = getChatModelById(ChatModelId.NATIVE_CLAUDE_OPUS);
    expect(nativeRequestMinimumCredits(opus, 0, 1_000)).toBe(0);
    const minimum = nativeRequestMinimumCredits(opus, 1, 1_000);
    expect(minimum).toBeGreaterThan(
      nativeRequestMinimumCredits(opus, 1, 0) - 1e-9,
    );
    // 61k uncached input tokens at $4/M is already ~$0.24 = 24 credits before markup.
    expect(minimum).toBeGreaterThan(24);
  });
});
