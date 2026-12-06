/**
 * Shared growth experiment registry (client-safe).
 *
 * Assignment runs server-side from a deterministic SHA-256 hash of
 * `(experiment, leadId)` with zero browser storage and zero extra cookies
 * (TDDDG Section 25(2)(2) compatible). Historical v1 pilots stay registered
 * so the admin experiments report keeps their full history.
 */

export const LOW_CREDIT_PACK_NUDGE_EXPERIMENT =
  "low-credit-pack-nudge-v1" as const;

export const GUEST_CREDIT_WALL_EXPERIMENT = "guest-credit-wall-v1" as const;

export const GROWTH_EXPERIMENT_IDS = [
  "model-starter-v1",
  "pricing-guest-signup-v1",
  LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
  GUEST_CREDIT_WALL_EXPERIMENT,
] as const;

export type GrowthExperimentId = (typeof GROWTH_EXPERIMENT_IDS)[number];

export type GrowthExperimentVariant = "control" | "treatment";

export type GrowthExperimentStatus = "active" | "pending_approval" | "ended";

export type GrowthExperimentPrimaryMetric =
  | "usedModel24h"
  | "signedUp7d"
  | "netPackRevenue7dUsd";

export interface GrowthExperimentConfig {
  readonly id: GrowthExperimentId;
  readonly status: GrowthExperimentStatus;
  /** Treatment allocation in basis points (5000 = exact 50/50 split). */
  readonly treatmentBasisPoints: number;
  readonly primaryMetric: GrowthExperimentPrimaryMetric;
  readonly minMaturePerArm: number;
  readonly minTotalEvents: number;
  /** Minimum relative lift (e.g. 0.1 = +10% relative) when set. */
  readonly targetRelativeLift: number | null;
  /** Minimum absolute lift (e.g. 0.03 = +3 pp) when set. */
  readonly targetAbsoluteLift: number | null;
  /** Guardrail rule checked alongside primary metric. */
  readonly guardrail:
    | { readonly kind: "none" }
    | {
        readonly kind: "resumedChat24hDrop";
        /** Maximum allowed drop in percentage points (e.g. 0.05 = 5 pp). */
        readonly maxDrop: number;
      }
    | {
        readonly kind: "packRefundRateRise";
        /** Maximum allowed rise in percentage points (e.g. 0.02 = 2 pp). */
        readonly maxRise: number;
      };
  readonly launchedAt: string | null;
  readonly endedAt: string | null;
}

export const GROWTH_EXPERIMENTS: Record<
  GrowthExperimentId,
  GrowthExperimentConfig
> = {
  "model-starter-v1": {
    id: "model-starter-v1",
    status: "ended",
    treatmentBasisPoints: 5_000,
    primaryMetric: "usedModel24h",
    minMaturePerArm: 300,
    minTotalEvents: 0,
    targetRelativeLift: 0.1,
    targetAbsoluteLift: null,
    guardrail: { kind: "none" },
    launchedAt: "2026-11-28T01:19:00Z",
    endedAt: "2026-12-03T03:27:00Z",
  },
  "pricing-guest-signup-v1": {
    id: "pricing-guest-signup-v1",
    status: "ended",
    treatmentBasisPoints: 5_000,
    primaryMetric: "signedUp7d",
    minMaturePerArm: 100,
    minTotalEvents: 15,
    targetRelativeLift: 0.15,
    targetAbsoluteLift: null,
    guardrail: { kind: "none" },
    launchedAt: "2026-11-28T01:19:00Z",
    endedAt: "2026-12-01T16:16:00Z",
  },
  [LOW_CREDIT_PACK_NUDGE_EXPERIMENT]: {
    id: LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
    status: "active",
    treatmentBasisPoints: 5_000,
    primaryMetric: "netPackRevenue7dUsd",
    minMaturePerArm: 100,
    minTotalEvents: 0,
    targetRelativeLift: null,
    targetAbsoluteLift: 0,
    guardrail: { kind: "packRefundRateRise", maxRise: 0.02 },
    launchedAt: "2026-12-04T00:00:00Z",
    endedAt: null,
  },
  [GUEST_CREDIT_WALL_EXPERIMENT]: {
    id: GUEST_CREDIT_WALL_EXPERIMENT,
    status: "pending_approval",
    treatmentBasisPoints: 5_000,
    primaryMetric: "signedUp7d",
    minMaturePerArm: 200,
    minTotalEvents: 0,
    targetRelativeLift: null,
    targetAbsoluteLift: 0.03,
    guardrail: { kind: "resumedChat24hDrop", maxDrop: 0.05 },
    launchedAt: null,
    endedAt: null,
  },
};

export function isGrowthExperimentId(
  value: string,
): value is GrowthExperimentId {
  return GROWTH_EXPERIMENT_IDS.some((id) => id === value);
}

export function isGrowthExperimentActive(
  experiment: GrowthExperimentId,
): boolean {
  return GROWTH_EXPERIMENTS[experiment].status === "active";
}
