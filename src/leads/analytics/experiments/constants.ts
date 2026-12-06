export {
  GROWTH_EXPERIMENT_IDS,
  GROWTH_EXPERIMENTS,
  GUEST_CREDIT_WALL_EXPERIMENT,
  LOW_CREDIT_PACK_NUDGE_EXPERIMENT,
  type GrowthExperimentConfig,
  type GrowthExperimentId,
  type GrowthExperimentPrimaryMetric,
  type GrowthExperimentStatus,
  type GrowthExperimentVariant,
} from "@/leads/growth/experiment-config";

export const EXPERIMENTS_REPORT_ALIAS = "experiments-report" as const;

/** UTC deployment timestamp of commit 886b9c2213 via r1128m (4582e87588). */
export const DEFAULT_EXPERIMENTS_STARTED_AT = "2026-11-28T01:19:00Z" as const;
