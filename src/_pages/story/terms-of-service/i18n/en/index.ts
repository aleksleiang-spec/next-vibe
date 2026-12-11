export const translations = {
  meta: {
    title: "Terms of Service: {{appName}}",
    category: "Legal",
    description:
      "Terms of Service for {{appName}}: subscriptions, non-expiring credit packs, 14-day EU withdrawal right, acceptable use, and German legal notice.",
    imageAlt: "Terms of Service",
    keywords:
      "terms of service, terms and conditions, user agreement, {{appName}} terms",
    ogTitle: "Terms of Service: {{appName}}",
    ogDescription:
      "Terms of Service for {{appName}}: subscriptions, non-expiring credit packs, 14-day EU withdrawal right, acceptable use, and German legal notice.",
    twitterTitle: "Terms of Service: {{appName}}",
    twitterDescription:
      "Terms of Service for {{appName}}: subscriptions, non-expiring credit packs, 14-day EU withdrawal right, acceptable use, and German legal notice.",
  },
  printAriaLabel: "Print terms of service",
  onThisPage: "On this page",
  printButton: "Print",
  title: "Terms of Service",
  lastUpdated: "Last updated: 8 December 2026",
  bindingVersionNotice:
    "Translation provided for convenience. The German version of this document is the legally binding one.",
  introduction:
    "These Terms of Service govern the {{appName}} AI chat platform, provided by {{operator}} in Germany.",
  sections: {
    agreement: {
      title: "Agreement to Terms",
      content:
        "You accept these Terms of Service when you register. If you use {{appName}} without an account, we link to the Terms of Service right by the chat box. By sending a message, you agree to them.",
    },
    description: {
      title: "Service Description",
      content:
        "{{appName}} provides access to uncensored AI chat models from various providers. We offer free and paid tiers with different features and usage limits. AI models can give wrong or incomplete answers. Check important information yourself before you rely on it.",
    },
    age: {
      title: "Minimum Age and Minors",
      content:
        "You must be at least 13 years old to use {{appName}}. Uncensored models, including abliterated models, and content meant for adults are only for adults (18 and older). Before you use an uncensored model for the first time, you confirm once that you are at least 18. If you are younger, you must not give this confirmation or request content meant for adults.",
      minors:
        "If you are under 18, you may only take out paid contracts (subscriptions and credit packs) with the consent of your parents or another legal guardian (Sections 106 ff. of the German Civil Code, BGB). If you are under 16, consent you give to the processing of your data, for example for the newsletter, is only valid if a parent or other holder of parental responsibility gives or approves it (Article 8 GDPR). Details are in the privacy policy.",
    },
    subscriptions: {
      title: "Subscriptions and Billing",
      plans: {
        title: "Subscription Plans",
        content:
          "We offer subscriptions in several tiers and credit packs. Credit packs never expire, even after the subscription ends.",
      },
      billing: {
        title: "Billing",
        content:
          "Subscriptions are billed monthly or yearly; yearly plans get their monthly credits every month. Credit packs are one-time top-ups for active subscribers and never expire. New card payments run through Whop, cryptocurrency through NOWPayments. Subscriptions started earlier through Stripe keep being billed by Stripe until they end or are switched to Whop.",
      },
      cancellation: {
        title: "Cancellation",
        content:
          "You can cancel your subscription at any time. Cancellations take effect at the end of the current billing period. Credit packs are non-refundable unless the statutory right of withdrawal applies (see the section Right of Withdrawal for Consumers). Statutory rights in case of defects remain in effect. For business customers, the provisions under Liability and Defects for Business Customers also apply.",
      },
    },
    withdrawal: {
      title: "Right of Withdrawal for Consumers",
      intro:
        "If you are a consumer (Section 13 of the German Civil Code, BGB), you have a statutory right of withdrawal for contracts for credit packs and subscriptions that you conclude with us via {{appName}}, as set out in the following withdrawal notice.",
      notice: {
        title: "Withdrawal Notice",
        right:
          "You have the right to withdraw from this contract within fourteen days without giving any reason. The withdrawal period is fourteen days from the day the contract is concluded.",
        exercise:
          "To exercise your right of withdrawal, you must inform us ({{operator}}, {{address}}, email: {{email}}) of your decision to withdraw from this contract by an unequivocal statement (for example a letter sent by post or an email). You may use the model withdrawal form below, but it is not obligatory. A plain email is sufficient.",
        deadline:
          "To meet the withdrawal deadline, it is sufficient for you to send your communication concerning your exercise of the right of withdrawal before the withdrawal period has expired.",
      },
      effects: {
        title: "Effects of Withdrawal",
        refund:
          "If you withdraw from this contract, we shall reimburse all payments received from you without undue delay and at the latest within fourteen days from the day on which we receive your notice of withdrawal from this contract. We will make this reimbursement using the same means of payment that you used for the original transaction, unless expressly agreed otherwise with you; in no case will you be charged any fees for this reimbursement.",
        compensation:
          "If you requested that the services begin during the withdrawal period, you shall pay us a reasonable amount corresponding to the proportion of the services already provided up to the time you inform us of the exercise of the right of withdrawal with respect to this contract, compared with the full scope of the services provided for in the contract.",
        end: "End of withdrawal notice",
      },
      expiry: {
        title: "Notes on Early Expiry of the Right of Withdrawal",
        digitalContent:
          "For a contract for the supply of digital content not on a tangible medium, the right of withdrawal expires under Section 356(5) BGB if we have begun performance of the contract after you have expressly consented to us beginning performance before the end of the withdrawal period, you have confirmed your knowledge that your consent causes you to lose your right of withdrawal once performance begins, and we have provided you with a confirmation of the contract.",
        services:
          "For a contract for services, the right of withdrawal expires under Section 356(4) BGB if we have fully performed the service and only began performance after you gave your express consent and at the same time confirmed your knowledge that your right of withdrawal expires once we have fully performed the contract.",
        credits:
          "Where your right of withdrawal has not expired under these provisions, the following applies to credits: we refund in full the price attributable to unused credits from the withdrawn contract, and these credits are removed from your account upon withdrawal. For credits already used, we charge a proportionate amount, to the extent permitted by law, based on the ratio of used credits to the credits acquired under the contract. Withdrawing from a subscription also ends the subscription.",
      },
      form: {
        title: "Model Withdrawal Form",
        intro:
          "(If you want to withdraw from the contract, please complete this form and send it back.)",
        recipient: "To {{operator}}, {{address}}, email: {{email}}",
        statement:
          "I/We (*) hereby withdraw from the contract concluded by me/us (*) for the supply of the following digital content (*)/the provision of the following service (*):",
        orderedOn: "Ordered on (*)/received on (*)",
        name: "Name of consumer(s)",
        address: "Address of consumer(s)",
        signature:
          "Signature of consumer(s) (only if this form is sent on paper)",
        date: "Date",
        footnote: "(*) Delete as appropriate.",
        accountHint:
          "To help us match your purchase quickly, please state the email address of your account. This is not a requirement for a valid withdrawal.",
      },
    },
    userAccounts: {
      title: "User Accounts",
      creation: {
        title: "Account Creation",
        content:
          "You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials.",
      },
      responsibilities: {
        title: "User Responsibilities",
        content:
          "You are responsible for activity under your account where you are at fault, for example because you shared your login details or did not keep them safe. You must not share your account with others or use the service for illegal purposes.",
      },
    },
    userContent: {
      title: "User Content",
      ownership: {
        title: "Content Ownership",
        content:
          "You retain all rights to your conversations and data. We do not claim ownership of your content. Your private folders are only accessible to you.",
      },
      guidelines: {
        title: "Content Guidelines",
        intro:
          "While we provide uncensored AI access, you must not use the service to:",
        items: {
          item1: "Engage in illegal activities",
          item2: "Harass, threaten, or harm others",
          item3: "Violate intellectual property rights",
          item4: "Attempt to hack or compromise the platform",
        },
      },
    },
    illegalUse: {
      title: "Illegal Use and Real People",
      stance:
        "We add no content filters or refusal layers of our own. You decide what you ask, read and create, within the age rules in the section Minimum Age and Minors. Content that is offensive, provocative or controversial but legal is allowed. You are responsible for what you generate and for what you do with it, in particular when you publish it.",
      intro:
        "Some uses are illegal no matter how a model behaves. They are forbidden on {{appName}}:",
      items: {
        csam: "Sexual depictions of minors in any form, including drawn, fictional or AI-generated ones.",
        intimate:
          "Intimate or sexual images, video or audio of a real, identifiable person without that person's consent, including deepfakes.",
        deepfakes:
          "Deepfakes or voice clones of real people that are passed off as genuine to deceive, defame, harass or blackmail.",
        impersonation:
          "Impersonating real people, companies or authorities to commit fraud, phishing or other deception.",
        otherLaw:
          "Any other use that breaks the law that applies to you or to us, for example incitement to violence.",
      },
      labelling:
        "If you publish realistic AI-generated or AI-altered images, video or audio of real people, places or events, label them as AI-generated where the law requires it (for example under Article 50 of the EU AI Act).",
      enforcement:
        "If we become aware of such use, we may remove the content and close the account without notice. Where the law requires it, in particular for child sexual abuse material, we report it to the authorities.",
    },
    aiOutput: {
      title: "AI-Generated Output",
      ownership:
        "We claim no ownership of the text, images, video, audio or other output you generate on {{appName}}. Whatever rights exist in that output belong to you.",
      licenses:
        "Output is produced by third-party models. Each model's own license and its provider's terms apply in addition to these terms. Some models permit only non-commercial use or limit certain uses. We mark these models in the app.",
      copyright:
        "AI output may not be protected by copyright and may resemble existing works or output generated for other users. You are responsible for checking the license of the model you use before you use its output, in particular for commercial purposes.",
    },
    providerPolicies: {
      title: "Model Provider Policies",
      compliance:
        "When you use third-party models, in the chat or through the API, you must also follow the usage policies of the company that provides the model (for example Anthropic, OpenAI or Google).",
      training:
        "You must not use outputs to develop or train models that compete with those providers.",
    },
    intellectualProperty: {
      title: "Intellectual Property",
      content:
        "The {{appName}} platform, including its design, features, and code, is protected by intellectual property laws. You may not copy, modify, or distribute our platform without permission.",
    },
    limitation: {
      title: "Limitation of Liability",
      content:
        "We are liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act (Produkthaftungsgesetz), for defects we fraudulently concealed, and where we have given a guarantee. For slight negligence we are liable only if we breach an essential contractual obligation. These are obligations whose fulfilment makes proper performance of the contract possible in the first place and on whose fulfilment you may regularly rely. In that case our liability is limited to the damage that was foreseeable when the contract was concluded and is typical for this kind of contract. Apart from that, we are not liable for slight negligence. These rules also apply to our legal representatives and to the people we use to perform the contract. Statutory rights in case of defects remain in effect. For business customers, the next paragraph also applies.",
      businessTitle: "Liability and defects for business customers",
      businessLiability:
        "The liability rules above also apply to business customers within the meaning of Section 14 of the German Civil Code (BGB). In cases of slight negligence, we are liable only for breaches of essential contractual duties and only for losses typical of the contract and foreseeable at the time it was concluded. The cases of unlimited liability set out above remain in full effect.",
      businessWarranty:
        "Business customers’ claims for defects become time-barred one year after the statutory limitation period begins. This shorter period does not apply to defects we fraudulently concealed, any guarantee we gave, or claims for damages in the cases of unlimited liability set out above. Any longer mandatory statutory periods.",
    },
    indemnification: {
      title: "Indemnification",
      content:
        "If a third party makes a claim against us because you culpably breached these terms or applicable law, for example through content you published, you indemnify us against that claim. This includes the reasonable costs of our legal defence.",
    },
    termination: {
      title: "Termination",
      content:
        "If you breach these terms, we may suspend your account temporarily or terminate the contract for good cause without notice. For less serious breaches we send you a warning first. You can delete your account at any time in the settings. Your statutory rights remain unaffected.",
    },
    changes: {
      title: "Changes to Terms",
      content:
        "We may change these Terms of Service for the future. Changes apply to contracts you have already concluded with us only if you agree to them. Until then, the previous terms continue to apply to those contracts.",
    },
    governingLaw: {
      title: "Governing Law",
      content:
        "These Terms of Service are governed by the laws of the Federal Republic of Germany. If you are a consumer, this choice of law does not take away the protection of mandatory provisions of the law of the country where you habitually reside. If you are a merchant (Kaufmann within the meaning of the German Commercial Code, HGB), a legal entity under public law or a special fund under public law, the place of jurisdiction for all disputes arising from these terms is the operator's seat in Simbach am Inn, Germany. In all other cases, the statutory place of jurisdiction applies.",
    },
  },
  post: {
    title: "Terms Of Service",
    description: "Terms Of Service endpoint",
    form: {
      title: "Terms Of Service Configuration",
      description: "Configure terms of service parameters",
    },
    response: {
      title: "Response",
      description: "Terms Of Service response data",
    },
    errors: {
      unauthorized: {
        title: "Unauthorized",
        description: "Authentication required",
      },
      validation: {
        title: "Validation Error",
        description: "Invalid request parameters",
      },
      server: {
        title: "Server Error",
        description: "Internal server error occurred",
      },
      unknown: {
        title: "Unknown Error",
        description: "An unknown error occurred",
      },
      network: {
        title: "Network Error",
        description: "Network error occurred",
      },
      forbidden: {
        title: "Forbidden",
        description: "Access forbidden",
      },
      notFound: {
        title: "Not Found",
        description: "Resource not found",
      },
      conflict: {
        title: "Conflict",
        description: "Data conflict occurred",
      },
    },
    success: {
      title: "Success",
      description: "Operation completed successfully",
    },
  },
};
