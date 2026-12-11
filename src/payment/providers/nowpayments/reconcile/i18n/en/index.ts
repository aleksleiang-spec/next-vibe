export const translations = {
  post: {
    title: "Reconcile NOWPayments",
    titleShort: "Reconcile Crypto",
    description:
      "Re-read unsettled crypto checkouts from NOWPayments and complete them through the same path as a signed IPN.",
    tag: "Payments",
    container: {
      title: "Reconcile NOWPayments",
      description:
        "Checkouts with a stored payment id are checked against NOWPayments",
    },
    fields: {
      lookbackDays: {
        label: "Look back (days)",
        description: "Only checkouts opened within this many days",
      },
      limit: {
        label: "Max checkouts",
        description: "Upper bound of payments fetched per run",
      },
      dryRun: {
        label: "Dry run",
        description: "Only count, change nothing",
      },
    },
    response: {
      checkedCount: "Checked checkouts",
      updatedCount: "Updated checkouts",
      failedCount: "Failed lookups",
      dryRun: "Dry run",
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Sign in as an admin to run this",
      },
      forbidden: {
        title: "Forbidden",
        description: "Only admins can reconcile payments",
      },
      server: {
        title: "Server error",
        description: "NOWPayments payments could not be reconciled",
      },
      unknown: { title: "Unknown error", description: "Something went wrong" },
      validation: {
        title: "Invalid input",
        description: "Check the day and limit values",
      },
    },
    success: {
      title: "Payments reconciled",
      description:
        "Unsettled crypto checkouts were checked against NOWPayments",
    },
  },
  task: {
    name: "Reconcile NOWPayments",
    description:
      "Hourly: unsettled crypto checkouts with a stored payment id are re-read from NOWPayments",
  },
};
