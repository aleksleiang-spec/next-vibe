import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

export const {
  enum: ExperimentFilter,
  options: ExperimentFilterOptions,
  Value: ExperimentFilterValue,
} = createEnumOptions(scopedTranslation, {
  ALL: "enums.experiment.all",
  MODEL_STARTER_V1: "enums.experiment.modelStarterV1",
  PRICING_GUEST_SIGNUP_V1: "enums.experiment.pricingGuestSignupV1",
  LOW_CREDIT_PACK_NUDGE_V1: "enums.experiment.lowCreditPackNudgeV1",
  GUEST_CREDIT_WALL_V1: "enums.experiment.guestCreditWallV1",
});

export const {
  enum: ExperimentGateStatus,
  options: ExperimentGateStatusOptions,
  Value: ExperimentGateStatusValue,
} = createEnumOptions(scopedTranslation, {
  UNDERPOWERED: "enums.gateStatus.underpowered",
  INSTRUMENTATION_ALERT: "enums.gateStatus.instrumentationAlert",
  WINNER: "enums.gateStatus.winner",
  RETIRE: "enums.gateStatus.retire",
  KEEP_RUNNING: "enums.gateStatus.keepRunning",
});
