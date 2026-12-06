/**
 * Vibe Sense - evaluator alerts.
 *
 * Signals are an audit trail nobody reads in time: an evaluator that fires on
 * "tracking is dead" sat in pipeline_signals for days (2026-12-03 website
 * visits). Nodes marked `alert: true` also log an error when their newest
 * closed bucket fires, so the error monitor (error_logs, worked to zero) sees
 * it. Each scheduled run while the condition holds logs again.
 */

import type { DataPoint, Resolution, SignalEvent } from "../shared/fields";
import { bucketEnd } from "../shared/range";

/** How many bucket lengths a fired bucket may be old and still alert. */
const ALERT_FRESH_BUCKETS = 2;

/**
 * The newest closed-bucket signal when it fired and is recent. Older fired
 * buckets (a wide backfill run) never alert: they describe the past.
 */
export function freshFiredAlertSignal(
  signals: readonly SignalEvent[],
  resolution: Resolution,
  now: Date,
): SignalEvent | null {
  let latest: SignalEvent | null = null;
  for (const signal of signals) {
    if (!latest || signal.timestamp.getTime() > latest.timestamp.getTime()) {
      latest = signal;
    }
  }
  if (!latest?.fired) {
    return null;
  }
  const end = bucketEnd(latest.timestamp, resolution).getTime();
  const length = end - latest.timestamp.getTime();
  if (now.getTime() - end > ALERT_FRESH_BUCKETS * length) {
    return null;
  }
  return latest;
}

/** Log context for a fired alert: signal meta plus the scored point's meta. */
export function alertContext(
  graphId: string,
  signal: SignalEvent,
  upstream: readonly DataPoint[] | undefined,
): Record<string, string | number | boolean | null> {
  const bucket = signal.timestamp.getTime();
  const point = upstream?.find((p) => p.timestamp.getTime() === bucket);
  const context: Record<string, string | number | boolean | null> = {
    graphId,
    bucket: signal.timestamp.toISOString(),
  };
  for (const [key, value] of Object.entries(signal.meta ?? {})) {
    context[key] = value;
  }
  for (const [key, value] of Object.entries(point?.meta ?? {})) {
    context[`source_${key}`] = value;
  }
  return context;
}
