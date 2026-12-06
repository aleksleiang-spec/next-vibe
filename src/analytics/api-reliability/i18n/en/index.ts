export const translations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Reliability",
  },

  get: {
    title: "API reliability",
    titleShort: "API reliability",
    description:
      "Success rate, latency and failure classes of /v1 requests, per model and per API key.",
    hours: "Window (hours)",
    since: "Since",
    empty: "No /v1 requests in this window.",
    successRateHint:
      "Success rate leaves out client errors (bad request, missing key, no credits).",
    totals: {
      requests: "Requests",
      ok: "Succeeded",
      successRate: "Success rate",
      p50Ms: "p50 total",
      p95Ms: "p95 total",
      ttftP50Ms: "p50 first token",
      ttftP95Ms: "p95 first token",
      latency: "p50 / p95 total",
      firstToken: "p50 / p95 first token",
      credits: "Credits billed",
    },
    sections: {
      models: "Per model",
      keys: "Per API key",
      errors: "Failures by class",
    },
    columns: {
      model: "Model",
      provider: "Provider",
      key: "API key",
      user: "Account",
      requests: "Requests",
      successRate: "Success",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 first token",
      ttftP95Ms: "p95 first token",
      retries: "Retries",
      topErrorClass: "Top failure",
      status: "Status",
      errorClass: "Class",
      errorCode: "Code",
      count: "Count",
      credits: "Credits",
    },
    success: {
      title: "Report loaded",
      description: "/v1 outcomes for the selected window.",
    },
  },

  cleanup: {
    title: "Delete old /v1 outcome rows",
    titleShort: "Outcome cleanup",
    description:
      "Deletes /v1 request outcome rows older than the retention period.",
    taskName: "/v1 outcome cleanup",
    taskDescription:
      "Daily: deletes /v1 request outcome rows past the retention period.",
    deleted: "Rows deleted",
    retentionDays: "Retention (days)",
    success: {
      title: "Cleanup done",
      description: "Old outcome rows were deleted.",
    },
  },

  capAlert: {
    title: "Provider daily cap alert",
    titleShort: "Cap alert",
    description:
      "Mails ops when a provider key reaches 80% or 100% of its daily spend cap. One mail per provider, threshold and UTC day.",
    taskName: "Provider daily cap alert",
    taskDescription:
      "Every 15 minutes: compares today's ledger spend per provider with its daily key cap.",
    alertsSent: "Alerts sent",
    providersChecked: "Providers checked",
    success: {
      title: "Caps checked",
      description: "Provider spend was compared with the daily caps.",
    },
  },

  errors: {
    validation: {
      title: "Invalid input",
      description: "Check the values and try again.",
    },
    network: {
      title: "Network error",
      description: "The request did not reach the server.",
    },
    unauthorized: {
      title: "Sign in required",
      description: "Sign in as an admin to continue.",
    },
    forbidden: {
      title: "No access",
      description: "Admins only.",
    },
    notFound: {
      title: "Not found",
      description: "Nothing found.",
    },
    server: {
      title: "Server error",
      description: "The outcome data could not be loaded or changed.",
    },
    unknown: {
      title: "Unknown error",
      description: "Something unexpected happened.",
    },
    unsavedChanges: {
      title: "Unsaved changes",
      description: "Save or discard your changes first.",
    },
    conflict: {
      title: "Conflict",
      description: "The data changed in the meantime.",
    },
  },
};
