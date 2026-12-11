export const translations = {
  get: {
    title: "Subscription overview",
    titleShort: "Subscription overview",
    description:
      "See how many subscriptions are active, in trial, or past due.",
    form: {
      title: "Statistics dashboard",
      description: "Aggregate business metrics",
    },
    timePeriodOptions: {
      title: "Time period",
      description: "Configure time range",
    },
    timePeriod: {
      label: "Period",
      description: "Grouping interval",
    },
    dateRangePreset: {
      label: "Date range",
      description: "Predefined date range",
    },
    response: {
      revenueStats: {
        title: "Revenue",
        description: "Revenue metrics",
        mrr: { label: "MRR" },
        arr: { label: "ARR" },
        totalRevenue: { label: "Total revenue" },
        avgOrderValue: { label: "Average order" },
      },
      subscriptionStats: {
        title: "Subscriptions",
        description: "Subscription counts",
        activeCount: { label: "Active" },
        trialingCount: { label: "Trialing" },
        pastDueCount: { label: "Past due" },
        canceledCount: { label: "Canceled" },
        churnRate: { label: "Churn rate" },
      },
      intervalStats: {
        title: "Billing intervals",
        description: "Monthly vs yearly split",
        monthlyCount: { label: "Monthly" },
        yearlyCount: { label: "Yearly" },
        yearlyRevenuePct: { label: "% Yearly Revenue" },
      },
      creditStats: {
        title: "Credits",
        description: "Credit pack metrics",
        totalPurchased: { label: "Purchased" },
        spentFromFree: { label: "From free allowance" },
        totalSpent: { label: "Spent" },
        packsSold: { label: "Packs sold" },
        avgPackSize: { label: "Average pack size" },
      },
      referralStats: {
        title: "Referrals",
        description: "Referral program metrics",
        totalReferrals: { label: "Referrals" },
        conversionRate: { label: "Conversion" },
        totalEarned: { label: "Earned by partners" },
        pendingPayouts: { label: "Pending payouts" },
      },
      growthMetrics: {
        title: "Growth",
        description: "Revenue and subscription trends",
        revenueChart: {
          label: "Revenue over time",
          description: "Revenue trend",
        },
        subscriptionChart: {
          label: "Subscription growth",
          description: "Active subscription trend",
        },
      },
      businessInsights: {
        title: "Insights",
        description: "Generated metrics",
        generatedAt: { label: "Generated at" },
      },
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Login required to view statistics",
      },
      validation: {
        title: "Validation error",
        description: "Invalid parameters",
      },
      forbidden: {
        title: "Forbidden",
        description: "Admin access required",
      },
      server: {
        title: "Subscriptions couldn’t load",
        description: "Try refreshing the subscription overview.",
        detail: "Could not build the statistics: {{error}}",
      },
      unknown: {
        title: "Unknown error",
        description: "Unexpected error occurred",
      },
      conflict: { title: "Conflict", description: "Data conflict" },
      network: {
        title: "Network error",
        description: "Unable to connect",
      },
      notFound: {
        title: "Not found",
        description: "Statistics unavailable",
      },
      unsavedChanges: {
        title: "Unsaved changes",
        description: "You have unsaved changes",
      },
    },
    success: { title: "Success", description: "Statistics generated" },
  },
  widget: {
    loading: "Loading subscription counts",
    paidPacks: "Paid packs: subscription + bought",
    canceledShare: "Canceled share, all time",
    spentSplit:
      "{{packs}} drawn from packs (as on Credit packs) · {{free}} from free allowances",
    creditsSold: "Credits sold",
    creditsSoldHint:
      "Subscription and bought packs. Grants and referral earnings excluded.",
    pastDueHint: "Payment failed, still counted as a subscriber",
    yearlyShare: "Yearly plans",
    yearlyShareHint:
      "Share of active, trialing and past due subscriptions billed yearly",
    showLegacy: "Show legacy revenue snapshot",
    hideLegacy: "Hide legacy revenue snapshot",
    approxUsd: "approx. USD",
    openLabel: "Open:",
    linkSubscriptions: "Subscription list",
    linkPurchases: "Credit packs",
    linkReferrals: "Referrals",
    apply: "Apply",
    sectionSubscriptions: "Subscriptions",
    sectionSubscriptionsHint: "Current status across all subscriptions",
    activePaid: "Active subscriptions",
    activePaidHint: "Excludes trials and past-due subscriptions.",
    churnHint:
      "Canceled out of active, trialing, past due and canceled. Not a monthly churn rate.",
    sectionCredits: "Credits",
    purchasedHint: "Credits in packs held by accounts",
    spentHint: "Credits consumed by usage",
    sectionReferrals: "Referrals",
    sectionLegacy: "Legacy revenue snapshot",
    sectionLegacyHint:
      "Superseded by the revenue report. Converted to approx. USD.",
    revenueReportTitle: "Payment revenue",
    revenueReportHint:
      "See actual payments by currency, date and type. Open any total to review the payments behind it.",
    openRevenueReport: "Open revenue report",
    refresh: "Refresh",
    filters: "Filters",
  },
  stats: {
    timePeriod: {
      day: "Day",
      week: "Week",
      month: "Month",
      quarter: "Quarter",
      year: "Year",
    },
    dateRange: {
      today: "Today",
      yesterday: "Yesterday",
      last7Days: "Last 7 Days",
      last30Days: "Last 30 Days",
      last90Days: "Last 90 Days",
      thisWeek: "This week",
      lastWeek: "Last week",
      thisMonth: "This month",
      lastMonth: "Last month",
      thisQuarter: "This quarter",
      lastQuarter: "Last quarter",
      thisYear: "This year",
      lastYear: "Last year",
      custom: "Custom",
    },
  },
};
