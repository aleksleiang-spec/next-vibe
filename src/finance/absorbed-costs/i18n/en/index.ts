export const translations = {
  title: "Absorbed provider cost",
  titleShort: "Absorbed cost",
  description:
    "What providers billed for generation attempts no user was charged for, per UTC day and provider.",
  tag: "Finance",
  fields: {
    days: {
      label: "Days",
      description: "UTC days to show, today included (1 to 90)",
    },
  },
  response: {
    windowFrom: "From (UTC)",
    windowTo: "To (UTC)",
    totalAbsorbedUsd: "Absorbed",
    totalAttempts: "Uncharged attempts",
    sharePct: "Share of attempt cost",
    unsettledAttempts: "Awaiting ledger check",
    days: "Per day and provider",
    models: "Models behind it",
  },
  widget: {
    range: "{{days}} days",
    loading: "Loading absorbed cost",
    window: "{{from}} to {{to}} (UTC)",
    shareHint: "Absorbed cost divided by the cost of every checked attempt",
    unsettledHint: "Checked by the settle task about 2 hours after they end",
    columns: {
      day: "Day (UTC)",
      provider: "Provider",
      model: "Model",
      absorbed: "Absorbed",
      attempts: "Attempts",
      share: "Share",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Attempts: {{attempts}} · share: {{share}}",
    empty: {
      title: "No absorbed cost in this range",
      message:
        "Every checked attempt reached a user's ledger, or none were recorded yet.",
    },
    scope:
      "Absorbed = the provider billed the attempt, no ledger row charged it: stops before the first chunk, guard resends, failed media jobs, uncharged embeddings. Amounts are provider USD before our markup. Finance alerts and the margin guard count them next to the ledger.",
  },
  success: {
    title: "Absorbed cost loaded",
    description: "Uncharged provider attempts per day and provider",
  },
  errors: {
    validation: {
      title: "Check the day range",
      description: "Pick between 1 and 90 days.",
    },
    forbidden: {
      title: "Admin access required",
      description: "Only admins can see provider costs.",
    },
    server: {
      title: "Could not load absorbed provider cost",
      description: "Try loading the report again.",
    },
  },
};
