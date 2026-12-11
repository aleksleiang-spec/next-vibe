export const translations = {
  guardianConsent:
    "If you’re under 18, you need a parent or legal guardian’s consent for purchases and subscriptions.",
  // Main checkout titles and descriptions
  title: "Create subscription checkout",
  titleShort: "Checkout",
  description: "Create a Stripe checkout session for subscription",
  category: "Subscription",

  // Tags
  tags: {
    subscription: "subscription",
    checkout: "checkout",
    stripe: "stripe",
  },

  // Form configuration
  form: {
    title: "Checkout configuration",
    description: "Configure checkout session parameters",
    fields: {
      planId: {
        label: "Subscription plan",
        description: "Select the subscription plan",
        placeholder: "Choose a plan",
      },
      billingInterval: {
        label: "Billing interval",
        description: "Select billing frequency",
        placeholder: "Choose billing interval",
      },
      provider: {
        label: "Payment provider",
        description: "Choose how you want to pay",
        placeholder: "Select payment provider",
      },
      metadata: {
        label: "Metadata",
        description: "Additional metadata for the checkout session",
        placeholder: "Enter metadata as JSON",
      },
    },
  },

  // Response fields
  response: {
    success: "Checkout session created successfully",
    sessionId: "Stripe session ID",
    checkoutUrl: "Checkout URL",
    message: "Status message",
  },

  // Error types
  errors: {
    validation: {
      title: "Validation error",
      description: "Invalid request parameters",
    },
    network: {
      title: "Network error",
      description: "Network connection error",
    },
    unauthorized: {
      title: "Unauthorized",
      description: "Authentication required",
    },
    forbidden: {
      title: "Forbidden",
      description: "Access forbidden",
    },
    notFound: {
      title: "Not found",
      description: "Resource not found",
    },
    serverError: {
      title: "Server error",
      description: "Internal server error occurred",
    },
    unknown: {
      title: "Unknown error",
      description: "An unknown error occurred",
    },
    unsavedChanges: {
      title: "Unsaved changes",
      description: "You have unsaved changes",
    },
    conflict: {
      title: "Conflict",
      description: "Data conflict occurred",
    },
  },

  // Success types
  success: {
    title: "Success",
    description: "Checkout session created successfully",
  },

  // POST endpoint specific translations
  post: {
    title: "Create checkout session",
    description: "Create a new subscription checkout session",
    form: {
      title: "Checkout session configuration",
      description: "Configure the checkout session parameters",
    },
    response: {
      title: "Checkout response",
      description: "Checkout session response data",
    },
    errors: {
      alreadySubscribed: {
        detail: "You already have an active subscription (user {{userId}})",
        title: "Already subscribed",
        description: "You already have an active subscription",
      },
      validation: {
        title: "Validation error",
        description: "Invalid checkout parameters",
        reason: {
          yearlyNotAvailable:
            "Yearly billing is only available for the {{plan}} plan. Pick monthly.",
        },
      },
      network: {
        title: "Network error",
        description: "Network connection error",
      },
      unauthorized: {
        title: "Unauthorized",
        description: "Authentication required",
      },
      forbidden: {
        title: "Forbidden",
        description: "Access forbidden",
      },
      notFound: {
        detail: "No account found for user {{userId}}",
        title: "Not found",
        description: "Checkout session not found",
      },
      server: {
        detail: "Checkout could not be started: {{error}}",
        title: "Server error",
        description: "Internal server error occurred",
      },
      unknown: {
        title: "Unknown error",
        description: "An unknown error occurred",
      },
      unsavedChanges: {
        title: "Unsaved changes",
        description: "You have unsaved changes",
      },
      conflict: {
        title: "Conflict",
        description: "Data conflict occurred",
      },
    },
    success: {
      title: "Success",
      description: "Checkout session created successfully",
    },
  },

  // General error message
  error: "An error occurred during checkout",
  errorDetail: "Checkout failed: {{error}}",

  // Subscription plan labels
  plans: {
    starter: {
      title: "Starter",
    },
    plus: {
      title: "Plus",
    },
    pro: {
      title: "Pro",
    },
    ultra: {
      title: "Ultra",
    },
  },

  enums: {
    paymentProvider: {
      stripe: "Stripe",
      nowpayments: "NowPayments",
      whop: "Whop",
    },
  },

  // Billing interval labels
  billing: {
    monthly: "Monthly",
    yearly: "Yearly",
  },
  availability: {
    whopCardLabel: "Card",
    whopCardDescription: "Visa, Mastercard and more. Secure checkout by Whop.",
    cardPaused: "Card payments are paused for now. Crypto works right away.",
    cardPausedError:
      "Card payments are paused for now. Pick crypto to finish checkout.",
    nowpaymentsCardLabel: "Card or crypto (NOWPayments)",
    nowpaymentsCardDescription:
      "Visa, Mastercard, Apple Pay, Google Pay, or Bitcoin, Ethereum and more",
    cryptoAmountBelowMinimum:
      "This amount is below the crypto minimum. Add a pack or pick a bigger plan.",
    providerFailedError:
      "Card checkout is not responding right now. Try again in a minute or pay with crypto.",
  },
  retry: {
    failedTitle: "Your payment didn't go through",
    pendingTitle: "Your checkout isn't finished",
    nothingCharged: "Nothing was charged.",
    pendingBody: "Pick up where you left off, or pay another way.",
    reason: {
      funds: "Your bank says the card has insufficient funds.",
      bankDeclined: "Your bank declined the payment.",
      notAllowed:
        "Your card blocks this kind of purchase. Online or international payments are often switched off in the bank app.",
      security:
        "Your bank stopped it as a security check. Approve it in your bank app or use another card.",
      cardDetails:
        "The card details did not go through. Check the number, expiry date and CVC.",
      other: "The payment was declined.",
    },
    retryCard: "Try again by card",
    retryCardHint: "Another card works on the same page.",
    payCrypto: "Pay with crypto",
    payCryptoHint:
      "Bitcoin, USDT, Ethereum and 100+ coins. No bank in between.",
    localMethods:
      "Card keeps failing? Where Whop supports it, the same page offers local methods for packs, like M-Pesa, UPI, PIX or GCash.",
    planMethods: "Plans renew every period, so they need a card or crypto.",
    seePlans: "See plans",
    seePacks: "Buy credits",
    dismiss: "Not now",
    opening: "Opening checkout",
  },
};
