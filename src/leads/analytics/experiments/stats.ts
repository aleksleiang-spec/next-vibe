import {
  GROWTH_EXPERIMENTS,
  type GrowthExperimentId,
  type GrowthExperimentPrimaryMetric,
} from "./constants";
import { ExperimentGateStatus } from "./enum";

export const SRM_ALPHA = 0.01;
export const CROSSOVER_MAX_RATE = 0.02;
const Z_95 = 1.959963984540054;

export interface ExperimentArmMetrics {
  rawExposed: number;
  humanExposed: number;
  humanCrossovers: number;
  preExistingAccounts: number;
  clickedCta24h: number;
  clickedCtaObs: number;
  humanMature24h: number;
  usedModel24h: number;
  usedAnyModel24h: number;
  stampedChat24h: number;
  usedModelObs: number;
  signedUp24hObs: number;
  signedUpObs: number;
  humanMature7d: number;
  signedUp7d: number;
  humanMature30d: number;
  firstPaid30d: number;
  paidObs: number;
  packBuyers7d: number;
  packBuyersObs: number;
  packRefundedObs: number;
  packGrossRevenueUsd: number;
  packRefundedUsd: number;
  packNetRevenueUsd: number;
  packNetRevenue7dUsd: number;
}

/** Internal sufficient statistics for Welch 95% CI on continuous revenue. */
export interface ArmRevenueMoments {
  net7dSumSq: number;
}

export interface ExperimentComparison {
  rawSrmPValue: number;
  humanSrmPValue: number;
  srmAlert: boolean;
  crossoverRate: number;
  crossoverAlert: boolean;
  guardrailAlert: boolean;
  guardrailDelta: number | null;
  primaryMetric: GrowthExperimentPrimaryMetric;
  controlDenominator: number;
  treatmentDenominator: number;
  controlEvents: number;
  treatmentEvents: number;
  controlRate: number | null;
  treatmentRate: number | null;
  absoluteLift: number | null;
  relativeLift: number | null;
  ci95Low: number | null;
  ci95High: number | null;
  gateStatus: (typeof ExperimentGateStatus)[keyof typeof ExperimentGateStatus];
}

export function emptyArmMetrics(): ExperimentArmMetrics {
  return {
    rawExposed: 0,
    humanExposed: 0,
    humanCrossovers: 0,
    preExistingAccounts: 0,
    clickedCta24h: 0,
    clickedCtaObs: 0,
    humanMature24h: 0,
    usedModel24h: 0,
    usedAnyModel24h: 0,
    stampedChat24h: 0,
    usedModelObs: 0,
    signedUp24hObs: 0,
    signedUpObs: 0,
    humanMature7d: 0,
    signedUp7d: 0,
    humanMature30d: 0,
    firstPaid30d: 0,
    paidObs: 0,
    packBuyers7d: 0,
    packBuyersObs: 0,
    packRefundedObs: 0,
    packGrossRevenueUsd: 0,
    packRefundedUsd: 0,
    packNetRevenueUsd: 0,
    packNetRevenue7dUsd: 0,
  };
}

/** Complementary error function (Abramowitz & Stegun 7.1.26, max err 1.5e-7). */
function erfc(x: number): number {
  const absX = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * absX);
  const poly =
    t *
    (0.254829592 +
      t *
        (-0.284496736 +
          t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const result = poly * Math.exp(-absX * absX);
  return x >= 0 ? result : 2 - result;
}

/** Two-sided p-value for a 50/50 split chi-square (df = 1) SRM test. */
export function chiSquareSrmPValue(
  controlN: number,
  treatmentN: number,
): number {
  const total = controlN + treatmentN;
  if (total <= 0) {
    return 1;
  }
  const z = Math.abs(controlN - treatmentN) / Math.sqrt(total);
  return erfc(z / Math.SQRT2);
}

/** Wilson 95% confidence interval for a single binomial proportion. */
export function wilsonInterval95(
  events: number,
  n: number,
): { low: number; high: number } {
  if (n <= 0) {
    return { low: 0, high: 0 };
  }
  const p = events / n;
  const z2 = Z_95 * Z_95;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const margin =
    (Z_95 * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return {
    low: Math.max(0, center - margin),
    high: Math.min(1, center + margin),
  };
}

/** Newcombe-Wilson 95% confidence interval for (p_treatment - p_control). */
export function newcombeDiffCi95(
  controlEvents: number,
  controlN: number,
  treatmentEvents: number,
  treatmentN: number,
): {
  controlRate: number | null;
  treatmentRate: number | null;
  absoluteLift: number | null;
  relativeLift: number | null;
  ci95Low: number | null;
  ci95High: number | null;
} {
  if (controlN <= 0 || treatmentN <= 0) {
    return {
      controlRate: controlN > 0 ? controlEvents / controlN : null,
      treatmentRate: treatmentN > 0 ? treatmentEvents / treatmentN : null,
      absoluteLift: null,
      relativeLift: null,
      ci95Low: null,
      ci95High: null,
    };
  }
  const pC = controlEvents / controlN;
  const pT = treatmentEvents / treatmentN;
  const wC = wilsonInterval95(controlEvents, controlN);
  const wT = wilsonInterval95(treatmentEvents, treatmentN);
  const diff = pT - pC;
  const low = diff - Math.sqrt((pT - wT.low) ** 2 + (wC.high - pC) ** 2);
  const high = diff + Math.sqrt((wT.high - pT) ** 2 + (pC - wC.low) ** 2);
  return {
    controlRate: pC,
    treatmentRate: pT,
    absoluteLift: diff,
    relativeLift: pC > 0 ? diff / pC : null,
    ci95Low: Math.max(-1, low),
    ci95High: Math.min(1, high),
  };
}

/**
 * Large-sample Welch 95% confidence interval for difference in per-user means
 * `(mean_treatment - mean_control)` from `(n, sum, sumSq)` sufficient stats.
 */
export function welchDiffCi95(
  controlN: number,
  controlSum: number,
  controlSumSq: number,
  treatmentN: number,
  treatmentSum: number,
  treatmentSumSq: number,
): {
  controlRate: number | null;
  treatmentRate: number | null;
  absoluteLift: number | null;
  relativeLift: number | null;
  ci95Low: number | null;
  ci95High: number | null;
} {
  const meanC = controlN > 0 ? controlSum / controlN : null;
  const meanT = treatmentN > 0 ? treatmentSum / treatmentN : null;
  if (controlN <= 1 || treatmentN <= 1 || meanC === null || meanT === null) {
    return {
      controlRate: meanC,
      treatmentRate: meanT,
      absoluteLift:
        meanC !== null && meanT !== null ? meanT - meanC : null,
      relativeLift:
        meanC !== null && meanT !== null && meanC > 0
          ? (meanT - meanC) / meanC
          : null,
      ci95Low: null,
      ci95High: null,
    };
  }
  const varC = Math.max(
    0,
    (controlSumSq - (controlSum * controlSum) / controlN) / (controlN - 1),
  );
  const varT = Math.max(
    0,
    (treatmentSumSq - (treatmentSum * treatmentSum) / treatmentN) /
      (treatmentN - 1),
  );
  const se = Math.sqrt(varC / controlN + varT / treatmentN);
  const diff = meanT - meanC;
  return {
    controlRate: meanC,
    treatmentRate: meanT,
    absoluteLift: diff,
    relativeLift: meanC > 0 ? diff / meanC : null,
    ci95Low: diff - Z_95 * se,
    ci95High: diff + Z_95 * se,
  };
}

export function evaluateExperimentComparison(
  experiment: GrowthExperimentId,
  control: ExperimentArmMetrics,
  treatment: ExperimentArmMetrics,
  moments?: {
    control: ArmRevenueMoments;
    treatment: ArmRevenueMoments;
  },
): ExperimentComparison {
  const config = GROWTH_EXPERIMENTS[experiment];

  const rawSrmPValue = chiSquareSrmPValue(
    control.rawExposed,
    treatment.rawExposed,
  );
  const humanSrmPValue = chiSquareSrmPValue(
    control.humanExposed,
    treatment.humanExposed,
  );
  const srmAlert = rawSrmPValue < SRM_ALPHA || humanSrmPValue < SRM_ALPHA;

  const totalHuman = control.humanExposed + treatment.humanExposed;
  const totalCrossovers = control.humanCrossovers + treatment.humanCrossovers;
  const crossoverRate = totalHuman > 0 ? totalCrossovers / totalHuman : 0;
  const crossoverAlert = crossoverRate > CROSSOVER_MAX_RATE;

  const primaryMetric = config.primaryMetric;
  let controlDenominator: number;
  let treatmentDenominator: number;
  let controlEvents: number;
  let treatmentEvents: number;
  let lift: {
    controlRate: number | null;
    treatmentRate: number | null;
    absoluteLift: number | null;
    relativeLift: number | null;
    ci95Low: number | null;
    ci95High: number | null;
  };

  if (primaryMetric === "usedModel24h") {
    controlDenominator = control.humanMature24h;
    treatmentDenominator = treatment.humanMature24h;
    controlEvents = control.usedModel24h;
    treatmentEvents = treatment.usedModel24h;
    lift = newcombeDiffCi95(
      controlEvents,
      controlDenominator,
      treatmentEvents,
      treatmentDenominator,
    );
  } else if (primaryMetric === "signedUp7d") {
    controlDenominator = control.humanMature7d;
    treatmentDenominator = treatment.humanMature7d;
    controlEvents = control.signedUp7d;
    treatmentEvents = treatment.signedUp7d;
    lift = newcombeDiffCi95(
      controlEvents,
      controlDenominator,
      treatmentEvents,
      treatmentDenominator,
    );
  } else {
    // netPackRevenue7dUsd: continuous net USD per 7d-mature subscriber
    controlDenominator = control.humanMature7d;
    treatmentDenominator = treatment.humanMature7d;
    controlEvents = control.packBuyers7d;
    treatmentEvents = treatment.packBuyers7d;
    const cSumSq =
      moments?.control.net7dSumSq ??
      control.packNetRevenue7dUsd * control.packNetRevenue7dUsd;
    const tSumSq =
      moments?.treatment.net7dSumSq ??
      treatment.packNetRevenue7dUsd * treatment.packNetRevenue7dUsd;
    lift = welchDiffCi95(
      controlDenominator,
      control.packNetRevenue7dUsd,
      cSumSq,
      treatmentDenominator,
      treatment.packNetRevenue7dUsd,
      tSumSq,
    );
  }

  let guardrailDelta: number | null = null;
  let guardrailAlert = false;
  if (config.guardrail.kind === "resumedChat24hDrop") {
    if (control.humanMature24h > 0 && treatment.humanMature24h > 0) {
      const cResumed = control.usedAnyModel24h / control.humanMature24h;
      const tResumed = treatment.usedAnyModel24h / treatment.humanMature24h;
      guardrailDelta = tResumed - cResumed;
      guardrailAlert = guardrailDelta < -config.guardrail.maxDrop;
    }
  } else if (config.guardrail.kind === "packRefundRateRise") {
    if (control.humanExposed > 0 && treatment.humanExposed > 0) {
      const cRefund = control.packRefundedObs / control.humanExposed;
      const tRefund = treatment.packRefundedObs / treatment.humanExposed;
      guardrailDelta = tRefund - cRefund;
      guardrailAlert = guardrailDelta > config.guardrail.maxRise;
    }
  }

  let gateStatus: (typeof ExperimentGateStatus)[keyof typeof ExperimentGateStatus];
  if (srmAlert || crossoverAlert) {
    gateStatus = ExperimentGateStatus.INSTRUMENTATION_ALERT;
  } else if (
    controlDenominator < config.minMaturePerArm ||
    treatmentDenominator < config.minMaturePerArm ||
    controlEvents + treatmentEvents < config.minTotalEvents
  ) {
    gateStatus = ExperimentGateStatus.UNDERPOWERED;
  } else if (guardrailAlert) {
    gateStatus = ExperimentGateStatus.RETIRE;
  } else if (primaryMetric === "netPackRevenue7dUsd") {
    if (lift.ci95Low !== null && lift.ci95Low > 0) {
      gateStatus = ExperimentGateStatus.WINNER;
    } else if (lift.absoluteLift !== null && lift.absoluteLift <= 0) {
      gateStatus = ExperimentGateStatus.RETIRE;
    } else {
      gateStatus = ExperimentGateStatus.KEEP_RUNNING;
    }
  } else if (config.targetAbsoluteLift !== null) {
    if (
      lift.ci95Low !== null &&
      lift.ci95Low > 0 &&
      lift.absoluteLift !== null &&
      lift.absoluteLift >= config.targetAbsoluteLift
    ) {
      gateStatus = ExperimentGateStatus.WINNER;
    } else if (
      (lift.ci95High !== null && lift.ci95High < 0) ||
      (lift.absoluteLift !== null &&
        lift.absoluteLift < config.targetAbsoluteLift)
    ) {
      gateStatus = ExperimentGateStatus.RETIRE;
    } else {
      gateStatus = ExperimentGateStatus.KEEP_RUNNING;
    }
  } else {
    const targetRelativeLift = config.targetRelativeLift ?? 0;
    if (
      lift.ci95Low !== null &&
      lift.ci95Low > 0 &&
      lift.relativeLift !== null &&
      lift.relativeLift >= targetRelativeLift
    ) {
      gateStatus = ExperimentGateStatus.WINNER;
    } else if (
      (lift.ci95High !== null && lift.ci95High < 0) ||
      (lift.relativeLift !== null && lift.relativeLift < targetRelativeLift)
    ) {
      gateStatus = ExperimentGateStatus.RETIRE;
    } else {
      gateStatus = ExperimentGateStatus.KEEP_RUNNING;
    }
  }

  return {
    rawSrmPValue,
    humanSrmPValue,
    srmAlert,
    crossoverRate,
    crossoverAlert,
    guardrailAlert,
    guardrailDelta,
    primaryMetric,
    controlDenominator,
    treatmentDenominator,
    controlEvents,
    treatmentEvents,
    ...lift,
    gateStatus,
  };
}
