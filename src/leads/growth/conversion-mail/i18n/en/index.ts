export const translations = {
  category: "Ops notifications",
  template: {
    signup: {
      name: "New signup (ops)",
      description:
        "Ops mail for every new account: source, landing page, signup flow and risk signals.",
    },
    subscription: {
      name: "New subscription (ops)",
      description:
        "Ops mail for new, returning, switched and changed plans with attribution and revenue.",
    },
    pack: {
      name: "Credit pack purchase (ops)",
      description:
        "Ops mail for every credit pack sale with attribution and lifetime revenue.",
    },
  },
  title: {
    signup: "New signup",
    subscriptionNew: "New subscription",
    subscriptionReturning: "Returning subscriber",
    subscriptionRenewal: "Subscription renewed",
    subscriptionSwitch: "Plan moved to a new provider",
    subscriptionChange: "Plan changed",
    pack: "Credit pack sold",
  },
  subject: {
    signup: "New signup: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "New sub: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Returning sub: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Renewal: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Switch: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Plan change: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Pack: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Who",
    source: "Where they came from",
    value: "Value",
    risk: "Risk",
  },
  row: {
    user: "User",
    offer: "Bought",
    payment: "Payment",
    previous: "Before",
    firstSource: "First touch",
    landing: "Landing page",
    referrer: "Referrer",
    lastCampaign: "Last campaign touch",
    lastPage: "Last page before paying",
    signupPath: "Signup",
    localeCountry: "Locale / country",
    device: "Device",
    timeline: "Timeline",
    purchases: "Prior purchases",
    revenue: "Lifetime revenue",
    balance: "Credit balance",
    firstModel: "First model",
    topModel: "Most used model",
    abuse: "Signals",
    admin: "Admin",
  },
  value: {
    signupAt: "signup {{date}}",
    paymentVia: "{{amount}} via {{provider}}",
    none: "none",
    unknown: "unknown",
    noLanding: {
      api: "API or script signup, no browser visit",
      noVisit: "no browser visit logged",
      noLead: "no lead linked",
    },
    direct: "Direct",
    firstVisit: "first visit {{date}}",
    signup: "signup +{{duration}}",
    payment: "payment +{{duration}}",
    purchases: "{{count}} before this one",
    topModel: "{{model}} ({{credits}} credits)",
    openUser: "Open user",
    openBilling: "Billing",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "search",
    ai: "AI assistant",
    referral: "referral code",
    campaign: "campaign",
    website: "website",
    direct: "direct",
  },
  abuse: {
    disposable: "disposable email domain",
    sharedNetwork: "shares a network with {{count}} other accounts",
    hosting: "hosting / VPN network (ASN {{asn}})",
  },
  footer: "Internal ops mail. No IP addresses, email masked.",
};
