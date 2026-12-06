/**
 * Cookieless server-side growth experiment assignment & exposure logging.
 *
 * Legal compatibility with r1203c (TDDDG Section 25(2)(2) + GDPR Art. 6(1)(f)
 * and Art. 21):
 * - Uses only the existing strictly-necessary visitor lead ID (no extra
 *   cookies, no localStorage, no sessionStorage, no client analytics beacon).
 * - Deterministic SHA-256 hash of `(experiment, leadId)` guarantees orthogonal
 *   50/50 splits across experiments with zero arm crossovers.
 * - Honors `leads.metadata.visitMeasurementOptOut` (Article 21 objection) and
 *   `leads.isBot`: objected visitors and bots always receive `control` and
 *   never write an exposure row.
 * - First exposure per `(leadId, experiment)` is logged atomically in
 *   `lead_engagements` (`LEAD_ATTRIBUTION`) serialized with `FOR NO KEY UPDATE`
 *   on the `leads` row; repeat loads do one read and zero writes.
 */

import "server-only";

import { createHash } from "node:crypto";

import { and, eq, sql } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { leadEngagements, leads } from "next-vibe/identity/lead/db";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  GROWTH_EXPERIMENTS,
  type GrowthExperimentId,
  type GrowthExperimentVariant,
  isGrowthExperimentActive,
} from "./experiment-config";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const VISIT_OPT_OUT_KEY = "visitMeasurementOptOut";
const UINT32_RANGE = 0x1_0000_0000;
const BASIS_POINTS_SCALE = 10_000;

export const SERVER_EXPERIMENT_ASSIGNMENT_SOURCE = "server_lead_hash" as const;

export type ExperimentResolutionReason =
  | "assigned"
  | "existing"
  | "inactive"
  | "no_lead"
  | "internal"
  | "lead_not_found"
  | "bot"
  | "opted_out"
  | "error";

export interface ResolveServerExperimentInput {
  experiment: GrowthExperimentId;
  leadId: string | null | undefined;
  isAdmin?: boolean;
  locale?: CountryLanguage;
  /** Short surface identifier (e.g. "billing_overview", "billing_buy", "chat_wall"). */
  surface: string;
  /** Non-PII scalar context attached as `custom_<key>` on first exposure. */
  context?: Record<string, string | number | boolean | undefined>;
}

export interface ServerExperimentAssignment {
  variant: GrowthExperimentVariant;
  enrolled: boolean;
  exposureRecorded: boolean;
  reason: ExperimentResolutionReason;
}

/**
 * Unbiased 32-bit hash prefix for `(experiment, leadId)`.
 * SQL-auditable via `digest(experiment || ':' || lower(lead_id::text), 'sha256')`.
 */
function experimentHashUint32(
  experiment: GrowthExperimentId,
  leadId: string,
): number {
  const digest = createHash("sha256")
    .update(`${experiment}:${leadId.trim().toLowerCase()}`)
    .digest();
  return digest.readUInt32BE(0);
}

/** Deterministic bucket in `[0, 9999]` for auditing and tests. */
export function experimentHashBucket(
  experiment: GrowthExperimentId,
  leadId: string,
): number {
  return Math.floor(
    (experimentHashUint32(experiment, leadId) / UINT32_RANGE) *
      BASIS_POINTS_SCALE,
  );
}

/**
 * Pure deterministic variant assignment from `(experiment, leadId)`.
 * For default `treatmentBasisPoints = 5000`, threshold is `0x80000000`
 * (exact top bit of SHA-256, zero modulo bias).
 */
export function assignExperimentVariant(
  experiment: GrowthExperimentId,
  leadId: string,
  treatmentBasisPoints = GROWTH_EXPERIMENTS[experiment].treatmentBasisPoints,
): GrowthExperimentVariant {
  if (treatmentBasisPoints <= 0) {
    return "control";
  }
  if (treatmentBasisPoints >= BASIS_POINTS_SCALE) {
    return "treatment";
  }
  const threshold = Math.floor(
    (treatmentBasisPoints / BASIS_POINTS_SCALE) * UINT32_RANGE,
  );
  return experimentHashUint32(experiment, leadId) < threshold
    ? "treatment"
    : "control";
}

function buildExposureMetadata(
  input: ResolveServerExperimentInput,
  variant: GrowthExperimentVariant,
): Record<string, string | number | boolean> {
  const metadata: Record<string, string | number | boolean> = {
    abTestVariant: variant,
    custom_experiment: input.experiment,
    custom_event: "exposure",
    custom_assignment: SERVER_EXPERIMENT_ASSIGNMENT_SOURCE,
    custom_surface: input.surface,
  };
  if (input.locale) {
    metadata["custom_locale"] = input.locale;
  }
  if (input.context) {
    for (const [key, value] of Object.entries(input.context)) {
      if (value === undefined || !/^[a-zA-Z0-9_]{1,40}$/.test(key)) {
        continue;
      }
      metadata[`custom_${key}`] = value;
    }
  }
  return metadata;
}

function hasExposurePredicate(
  leadId: string,
  experiment: GrowthExperimentId,
): ReturnType<typeof and> {
  return and(
    eq(leadEngagements.leadId, leadId),
    eq(leadEngagements.engagementType, EngagementTypes.LEAD_ATTRIBUTION),
    sql`${leadEngagements.metadata}->>'custom_experiment' = ${experiment}`,
    sql`coalesce(nullif(btrim(${leadEngagements.metadata}->>'custom_event'), ''), 'exposure') = 'exposure'`,
  );
}

/**
 * Resolve a server-side experiment arm for a visitor and log their first
 * exposure in `lead_engagements`. Never throws; falls back to `control` on any
 * error so caller pages keep rendering.
 */
export async function resolveServerExperiment(
  input: ResolveServerExperimentInput,
  logger: EndpointLogger,
): Promise<ServerExperimentAssignment> {
  if (!isGrowthExperimentActive(input.experiment)) {
    return {
      variant: "control",
      enrolled: false,
      exposureRecorded: false,
      reason: "inactive",
    };
  }

  if (input.isAdmin) {
    return {
      variant: "control",
      enrolled: false,
      exposureRecorded: false,
      reason: "internal",
    };
  }

  const leadId = input.leadId?.trim() ?? "";
  if (!UUID_REGEX.test(leadId)) {
    return {
      variant: "control",
      enrolled: false,
      exposureRecorded: false,
      reason: "no_lead",
    };
  }

  const variant = assignExperimentVariant(input.experiment, leadId);

  try {
    // Fast lock-free check for repeat visits: 1 indexed read, 0 locks/writes.
    const [lead] = await db
      .select({
        isBot: leads.isBot,
        metadata: leads.metadata,
        alreadyExposed: sql<boolean>`EXISTS (
          SELECT 1 FROM ${leadEngagements}
          WHERE ${hasExposurePredicate(leadId, input.experiment)}
        )`,
      })
      .from(leads)
      .where(eq(leads.id, leadId))
      .limit(1);

    if (!lead) {
      return {
        variant: "control",
        enrolled: false,
        exposureRecorded: false,
        reason: "lead_not_found",
      };
    }

    if (lead.isBot) {
      return {
        variant: "control",
        enrolled: false,
        exposureRecorded: false,
        reason: "bot",
      };
    }

    if (lead.metadata[VISIT_OPT_OUT_KEY] === true) {
      return {
        variant: "control",
        enrolled: false,
        exposureRecorded: false,
        reason: "opted_out",
      };
    }

    if (lead.alreadyExposed) {
      return {
        variant,
        enrolled: true,
        exposureRecorded: false,
        reason: "existing",
      };
    }

    // First exposure: serialize with Article 21 opt-out and concurrent tabs
    // via a row lock on `leads`, matching GrowthJourneyRepository.recordTouch.
    return await db.transaction(async (tx) => {
      const [lockedLead] = await tx
        .select({ isBot: leads.isBot, metadata: leads.metadata })
        .from(leads)
        .where(eq(leads.id, leadId))
        .for("no key update");

      if (!lockedLead) {
        return {
          variant: "control",
          enrolled: false,
          exposureRecorded: false,
          reason: "lead_not_found",
        };
      }

      if (lockedLead.isBot) {
        return {
          variant: "control",
          enrolled: false,
          exposureRecorded: false,
          reason: "bot",
        };
      }

      if (lockedLead.metadata[VISIT_OPT_OUT_KEY] === true) {
        return {
          variant: "control",
          enrolled: false,
          exposureRecorded: false,
          reason: "opted_out",
        };
      }

      const [existing] = await tx
        .select({ id: leadEngagements.id })
        .from(leadEngagements)
        .where(hasExposurePredicate(leadId, input.experiment))
        .limit(1);

      if (existing) {
        return {
          variant,
          enrolled: true,
          exposureRecorded: false,
          reason: "existing",
        };
      }

      await tx.insert(leadEngagements).values({
        leadId,
        engagementType: EngagementTypes.LEAD_ATTRIBUTION,
        metadata: buildExposureMetadata(input, variant),
      });

      return {
        variant,
        enrolled: true,
        exposureRecorded: true,
        reason: "assigned",
      };
    });
  } catch (error) {
    logger.error("Server experiment assignment failed", parseError(error), {
      experiment: input.experiment,
      surface: input.surface,
      leadId,
    });
    return {
      variant: "control",
      enrolled: false,
      exposureRecorded: false,
      reason: "error",
    };
  }
}
