/**
 * Pure decision for `--primary=false` (Server 2 only) rolls: once Server 2
 * runs the new image and passed its edge canary, it goes back into rotation
 * on both boxes, exactly like the last step of the full rolling deploy. A
 * previous full roll whose Server 2 step failed leaves `drain.s2` on both
 * boxes; without this step Server 2 stayed out of rotation after the retry.
 * repository.ts runs the ha-node-drain.sh verbs.
 */

/** Server 1 as seen right after the Server 2 roll. */
export type PrimaryRejoinState =
  /** SSH or the drain helper sync failed: Server 1 is down or unreachable. */
  | { kind: "unreachable" }
  /** Reachable, but its app fails the DB-backed probe (fenced or broken). */
  | { kind: "unhealthy" }
  /** Its app answers the probe and runs this image revision ("" = no label). */
  | { kind: "serving"; revision: string };

export type SecondaryRejoinPlan =
  /** Run `edge-off s2 --wait` on these boxes, in this order. */
  | { action: "undrain"; boxes: ("s1" | "s2")[] }
  /**
   * Server 1 serves a different build: putting Server 2 back would serve
   * mixed builds side by side (chunk 404s), so it stays as it is.
   */
  | { action: "keepDrained"; primaryRevision: string };

export function planSecondaryRejoin(
  primary: PrimaryRejoinState,
  sha: string,
): SecondaryRejoinPlan {
  if (
    primary.kind === "serving" &&
    primary.revision !== "" &&
    primary.revision !== sha
  ) {
    return { action: "keepDrained", primaryRevision: primary.revision };
  }
  // Server 2's own box first: it warms the app up before Caddy routes to it.
  return {
    action: "undrain",
    boxes: primary.kind === "unreachable" ? ["s2"] : ["s2", "s1"],
  };
}
