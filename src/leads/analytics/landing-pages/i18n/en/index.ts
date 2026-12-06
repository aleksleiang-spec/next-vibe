export const translations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
  },
  enums: {
    groupBy: {
      landingPage: "Landing page",
      signupPage: "Signup page",
      firstModel: "First model",
    },
  },
  get: {
    title: "Landing pages",
    titleShort: "Landing pages",
    description:
      "Signups and first purchases per first landing page, signup page or first model in a date range. Locale prefix and query are removed, so /de-DE/story and /en-US/story count as /story.",
    fields: {
      groupBy: {
        label: "Group by",
        description:
          "First landing page, the page the signup happened on, or the model of the first chat message.",
      },
      limit: {
        label: "Rows",
        description: "How many rows to return, ranked by signups (default 30).",
      },
    },
    response: {
      window: "Period",
      groupByUsed: "Grouped by",
      limitUsed: "Rows",
      kpis: "Totals",
      rows: "Rows",
    },
    errors: {
      unauthorized: { title: "Unauthorized", description: "Log in as admin." },
      validation: {
        title: "Invalid filters",
        description: "Check the period, grouping and row count.",
      },
      server: {
        title: "Report failed",
        description: "The landing pages report could not be computed.",
      },
      unknown: { title: "Unknown error", description: "Something went wrong." },
      network: { title: "Network error", description: "Server not reachable." },
      forbidden: { title: "Forbidden", description: "Admins only." },
      notFound: { title: "Not found", description: "No report data." },
      unsavedChanges: {
        title: "Unsaved changes",
        description: "Apply or discard your filter changes.",
      },
      conflict: { title: "Conflict", description: "Data changed. Reload." },
    },
    success: {
      title: "Report ready",
      description: "Landing pages report loaded.",
    },
  },
  widget: {
    loading: "Counting signups per page...",
    subtitle:
      "Which page brought the accounts that sign up and pay. One row per page across all languages.",
    dimension: {
      landingPage: "Landing page",
      signupPage: "Signup page",
      firstModel: "First model",
    },
    none: {
      landingPage: "No landing page recorded",
      signupPage: "No signup page recorded",
      firstModel: "No model recorded",
    },
    signups: "Signups",
    signupsHint: "Accounts created in the period",
    paidSignups: "Paid signups",
    paidSignupsHint: "Signups of the period that have paid by now",
    firstPurchases: "First purchases",
    firstPurchasesHint: "First payment in the period, any signup date",
    payRate: "Paid rate",
    coverage: "Attributed",
    coverageHint: "Signups with a recorded page",
    coverageModelHint:
      "Signups with a recorded first model. Recorded since 2026-12-05.",
    tableTitle: "Top {{count}} by {{dimension}}",
    tableSubtitle:
      "Ranked by signups. Paid rate = paid signups / signups of the same row.",
    empty: "No signups or first purchases in this period.",
  },
};
