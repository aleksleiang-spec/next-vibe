export const translations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "All experiments",
      modelStarterV1: "Model starter prompts (v1)",
      pricingGuestSignupV1: "Pricing guest card (v1)",
      lowCreditPackNudgeV1: "Low-credit pack nudge (v1)",
      guestCreditWallV1: "Guest credit wall help (v1)",
    },
    gateStatus: {
      underpowered: "Underpowered",
      instrumentationAlert: "Instrumentation alert",
      winner: "Winner",
      retire: "Retire",
      keepRunning: "Keep running",
    },
  },
  get: {
    title: "Growth experiments",
    titleShort: "Experiments",
    description:
      "Daily and cumulative readout for active growth experiments: human exposures, CTA clicks, mature outcomes, sample-ratio checks, and 95% lift intervals.",
    fields: {
      experiment: {
        label: "Experiment",
        description: "Filter to one pilot or inspect both together.",
      },
      startedAt: {
        label: "Launch time (UTC)",
        description:
          "ISO-8601 UTC start timestamp. Defaults to the 2026-11-28 01:19 UTC deploy.",
      },
    },
    response: {
      startedAt: "Launch time (UTC)",
      queriedAt: "Queried at (UTC)",
      experiments: "Experiment summaries",
      daily: "Daily UTC rollup",
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Sign in as an admin to view experiment metrics.",
      },
      validation: {
        title: "Invalid parameters",
        description:
          "Provide a valid experiment filter and ISO-8601 start time.",
      },
      server: {
        title: "Report failed",
        description: "Could not compute the growth experiments report.",
      },
      unknown: {
        title: "Unknown error",
        description: "Unexpected error while loading experiment results.",
      },
      network: {
        title: "Network error",
        description: "Could not reach the server.",
      },
      forbidden: {
        title: "Forbidden",
        description: "Admin access is required.",
      },
      notFound: {
        title: "Not found",
        description: "No experiment data matched the query.",
      },
      unsavedChanges: {
        title: "Unsaved changes",
        description: "Apply or discard filter changes.",
      },
      conflict: {
        title: "Conflict",
        description: "Experiment data changed. Refresh the report.",
      },
    },
    success: {
      title: "Experiments loaded",
      description: "Growth experiment metrics computed.",
    },
  },
  widget: {
    loading: "Loading experiment metrics...",
    empty: "No exposures recorded since {{startedAt}}.",
    summaryTitle: "Arm summary",
    dailyTitle: "Daily UTC breakdown",
    colExperiment: "Experiment",
    colArm: "Arm",
    colDay: "UTC day",
    colRaw: "Raw",
    colHuman: "Human",
    colCrossovers: "Crossovers",
    colClicks: "CTA clicks",
    colMature24h: "24h mature",
    colModelUse24h: "Model use 24h",
    colChat24h: "First chat 24h",
    colMature7d: "7d mature",
    colSignups7d: "Signups (7d / obs)",
    colPaidObs: "Paid (obs)",
    colPackBuyers: "Pack buyers (7d / obs)",
    colPackNetUsd: "Net pack USD",
    colPackRefunds: "Pack refunds",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Lift {{lift}} (95% CI {{low}} to {{high}})",
    noLiftYet: "No mature lift yet",
  },
};
