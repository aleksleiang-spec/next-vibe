export const translations = {
  tags: {
    billing: "Billing",
  },
  post: {
    title: "Provider Cost Settle",
    titleShort: "Provider Costs",
    description:
      "Finds the real OpenRouter cost of requests that ended before their cost arrived (stopped, failed, resent) and marks which requests reached the credit ledger. Users are never charged from here.",
    container: {
      title: "Provider Cost Settle",
      description: "Look up open generation costs",
    },
    fields: {
      batchSize: {
        label: "Max requests",
        description: "Upper limit of requests handled per run",
      },
      dryRun: {
        label: "Dry run",
        description: "Count the due requests, look nothing up, change nothing",
      },
    },
    response: {
      claimed: "Requests due",
      settled: "Cost known",
      lookedUp: "Looked up at OpenRouter",
      retrying: "Retry later",
      notFound: "Never billed",
      failed: "Lookup gave up",
      ledgered: "In the ledger",
      absorbedCostUsd: "Cost outside the ledger ($)",
      executionTimeMs: "Execution time (ms)",
    },
    success: {
      title: "Costs settled",
      description: "Open generation costs looked up",
    },
  },
  errors: {
    failed: "Provider cost settle failed: {{error}}",
    server: {
      title: "Settle error",
      description: "The provider cost settle failed",
    },
  },
  task: {
    name: "Provider Cost Settle",
    description:
      "Every 10 minutes: looks up the real OpenRouter cost of requests that ended without one",
  },
};
