/**
 * Leads Silent Engagement Types - pure detection.
 * Client+server safe. No DB access.
 *
 * A tracked engagement type is "silent" in a bucket when it recorded zero
 * events there although it averaged at least `minBaselineAverage` events per
 * bucket over the `baselineBuckets` buckets before it. That is a writer that
 * stopped (removed beacon, gated endpoint, broken hook), not a quiet day.
 */

import type { DataPoint } from "next-vibe/dataflow/shared/fields";

/** Buckets before the scored bucket that form the baseline. */
export const SILENT_BASELINE_BUCKETS = 7;
/** Average events per baseline bucket a type needs before silence counts. */
export const SILENT_MIN_BASELINE_AVERAGE = 10;

/**
 * @param grid - Bucket starts (ms) of the extended range in order: the first
 *   `baselineBuckets` entries are warm-up only and are not scored.
 * @param counts - Event counts per engagement type per bucket start (ms).
 * @returns One point per scored bucket: value = number of silent types,
 *   meta.types = the silent types (comma-joined enum keys) when any.
 */
export function detectSilentEngagementTypes(
  grid: readonly number[],
  counts: ReadonlyMap<string, ReadonlyMap<number, number>>,
  baselineBuckets: number = SILENT_BASELINE_BUCKETS,
  minBaselineAverage: number = SILENT_MIN_BASELINE_AVERAGE,
): DataPoint[] {
  const points: DataPoint[] = [];
  for (let index = baselineBuckets; index < grid.length; index++) {
    const bucket = grid[index];
    if (bucket === undefined) {
      continue;
    }
    const silent: string[] = [];
    for (const [type, perBucket] of counts) {
      if ((perBucket.get(bucket) ?? 0) > 0) {
        continue;
      }
      let baseline = 0;
      for (let back = 1; back <= baselineBuckets; back++) {
        const previous = grid[index - back];
        baseline += previous === undefined ? 0 : (perBucket.get(previous) ?? 0);
      }
      if (baseline / baselineBuckets >= minBaselineAverage) {
        silent.push(type);
      }
    }
    silent.sort();
    points.push(
      silent.length > 0
        ? {
            timestamp: new Date(bucket),
            value: silent.length,
            meta: { types: silent.join(",") },
          }
        : { timestamp: new Date(bucket), value: 0 },
    );
  }
  return points;
}
