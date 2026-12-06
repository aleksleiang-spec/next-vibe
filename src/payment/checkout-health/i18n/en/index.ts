export const translations = {
  post: {
    title: "Checkout Health",
    titleShort: "Checkout Health",
    description:
      "Alerts hi@ and thea@ when checkouts open but nobody pays: 5 or more in 12 hours with none paid, or no paid checkout for 24 hours. At most one mail per 12 hours.",
    tag: "Payments",
    container: {
      title: "Checkout Health",
      description: "Checkouts started vs. paid, renewals left out",
    },
    fields: {
      dryRun: {
        label: "Dry run",
        description: "Report what would be sent, mail nothing",
      },
    },
    response: {
      checkoutsStarted: "Checkouts started (12 h)",
      checkoutsPaid: "Checkouts paid (12 h)",
      hoursSinceLastPaid: "Hours since last paid checkout",
      alertDelivery: "Alert",
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Sign in as an admin to run this",
      },
      forbidden: {
        title: "Forbidden",
        description: "Only admins can run the checkout health check",
      },
      server: {
        title: "Server error",
        description: "The checkout health check could not read payments",
      },
      unknown: {
        title: "Unknown error",
        description: "Something went wrong",
      },
      validation: {
        title: "Invalid input",
        description: "Check the dry run value",
      },
    },
    success: {
      title: "Checkout health checked",
      description: "Checkouts and payments compared",
    },
  },
  task: {
    name: "Checkout Health",
    description: "Every 30 minutes: alert when checkouts stop getting paid",
  },
};
