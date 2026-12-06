export const translations = {
  meta: {
    title: "Privacy Policy: {{appName}}",
    category: "Legal",
    description:
      "How {{appName}} protects your privacy, stores chats, handles incognito sessions and lists every AI and payment provider we work with.",
    imageAlt: "Privacy Policy",
    keywords:
      "privacy policy, data protection, user privacy, {{appName}} privacy",
    ogTitle: "Privacy Policy: {{appName}}",
    ogDescription:
      "How {{appName}} protects your privacy, stores chats, handles incognito sessions and lists every AI and payment provider we work with.",
    twitterTitle: "Privacy Policy: {{appName}}",
    twitterDescription:
      "How {{appName}} protects your privacy, stores chats, handles incognito sessions and lists every AI and payment provider we work with.",
  },
  printAriaLabel: "Print privacy policy",
  onThisPage: "On this page",
  printButton: "Print",
  title: "Privacy Policy",
  lastUpdated: "Last updated: 5 December 2026",
  bindingVersionNotice:
    "Translation provided for convenience. The German version of this document is the legally binding one.",
  introduction:
    "At {{appName}}, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our uncensored AI chat platform.",
  sections: {
    informationCollect: {
      title: "Information We Collect",
      description:
        "We collect information that you provide directly to us and information automatically collected when you use our service.",
    },
    personalData: {
      title: "Personal Data",
      description: "We may collect the following personal information:",
      items: {
        name: "Name and contact information",
        email: "Email address",
        phone: "Phone number (optional)",
        company: "Company name (optional)",
        billing: "Billing and payment information",
        payment: "Payment method and transaction details",
        idDocument:
          "Photo of an identity document and a selfie holding it (only if you choose the ID check for the API; deleted right after the decision)",
      },
    },
    socialMediaData: {
      title: "Social Media Data",
      description:
        "If you connect social media accounts, we may collect profile information and related data as permitted by those platforms.",
    },
    derivativeData: {
      title: "Derivative Data",
      description:
        "We may create anonymized, aggregated data from your usage to improve our services.",
    },
    useOfInformation: {
      title: "Use of Your Information",
      description:
        "We use the information we collect for various purposes, including:",
      items: {
        provide: "To provide and maintain our AI chat services",
        process: "To process your transactions and manage your account",
        send: "To send you updates, newsletters, and marketing communications",
        respond: "To respond to your inquiries and provide customer support",
        monitor:
          "To monitor and analyze usage patterns to improve our platform",
        personalize:
          "To personalize your experience and deliver relevant content",
        fraud:
          "To prevent payment fraud and chargebacks, including the API limit for new card payments and the voluntary ID check reviewed by our AI assistant",
      },
    },
    hosting: {
      title: "Where Your Data Is Stored",
      servers:
        "Your account, chats, memories, files and payment records are stored on virtual servers that we rent from Hostinger in data centres in Germany. The database (PostgreSQL), file storage (MinIO) and cache (Redis) run on these servers and are operated by us. We use no other cloud storage.",
      replica:
        "A daily backup is kept on hardware controlled by the operator in Germany.",
      email:
        "Our mail server runs on a virtual server in Switzerland. The European Commission recognises Switzerland as providing an adequate level of data protection.",
    },
    disclosure: {
      title: "Information Disclosure",
      description:
        "We may disclose your information when required by law or to protect our rights and safety.",
    },
    businessTransfers: {
      title: "Change of Operator",
      description:
        "If the service is handed over to a new operator, your data may be transferred to them.",
    },
    thirdParty: {
      title: "Third-Party Services",
      description:
        "Apart from the disclosures required by law or on a change of operator described above, we share personal data only with the providers listed below, to the extent needed for their services. Your account, chats and files are stored on our own servers in Germany.",
      aiNotice:
        "When you chat or generate media, the request goes to the provider of the model you picked. It contains what the model needs to answer: your message, earlier messages of the conversation, attachments, the instructions and memories the AI uses, and the display name you set in your profile. We do not send your email address or your account ID. Routers such as OpenRouter, NanoGPT and Venice pass the request on to the company that runs the model, for example OpenAI, Anthropic, Google, xAI, DeepSeek or Mistral. How long a provider keeps a request and what it may do with it is governed by that provider's terms. We do not train AI models on your chats (see the section on AI training).",
      transfers:
        "We rely on EU Commission adequacy decisions (Article 45 GDPR) for transfers to hosttech GmbH in Switzerland and Mojeek Limited in the United Kingdom. Stripe Payments Europe, Ltd. is based in Ireland. For onward transfers to the certified US entity Stripe, LLC, Stripe uses the adequacy decision under the EU-US Data Privacy Framework where the certification covers the data. Google LLC may receive requests from an AI gateway as the model operator. Google LLC is also certified under the framework.",
      transferClauses:
        "The public data processing terms of OpenRouter, Inc., Brave Search API (Brave Software, Inc.) and Yep (Ahrefs Pte. Ltd.) provide for the EU Commission’s standard contractual clauses for transfers to third countries where those terms apply (Article 46(2)(c) GDPR). Eden AI SAS is based in France. Its data processing agreement provides for these clauses as one safeguard for necessary onward transfers outside the EEA. Onward transfer safeguards depend on the recipient and the route. Email {{email}} for a copy of the applicable clauses or details of the safeguards used.",
      transferExceptions:
        "NanoGPT LLC says it does not offer standard contractual clauses. For Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. and NOWPayments (FD Transfers LLC), the public documents do not confirm a certification or appropriate safeguard that applies to our transfers. Whop, Inc. mentions standard contractual clauses as a possible safeguard. Its privacy policy does not confirm they apply to the payments concerned. Where there is no adequacy decision or appropriate safeguard, Article 49(1)(b) GDPR is a fallback only for an occasional transfer necessary to perform your contract with us or take pre-contractual steps at your request. It cannot cover routine transfers. Authorities in the US, India, and Saint Vincent and the Grenadines may access data under local law. Your rights and remedies may be limited there.",
      labels: {
        purpose: "Purpose",
        data: "Data shared",
        privacyPolicy: "Privacy policy",
        training: "Storage and training",
      },
      groups: {
        hosting: "Hosting and storage",
        email: "Email",
        payments: "Payments",
        ai: "AI models",
        web: "Web search and page fetching",
      },
      providers: {
        hostinger: {
          purpose:
            "Rents us the virtual servers that run the platform. We operate the database, file storage (MinIO) and cache (Redis) ourselves on these servers. No separate cloud storage service is involved.",
          data: "Everything stored on the platform: account details, chats, memories, uploaded and generated files, payment records.",
          location: "Servers in Germany, company in Lithuania (EU)",
        },
        hosttech: {
          purpose:
            "Rents us the virtual server on which we run our own mail server (mailcow). It sends sign-up codes, receipts and newsletters and receives the emails you send us.",
          data: "Email address, name, content of the emails. For the ID check for the API, also your document image and selfie until the decision.",
          location: "Switzerland (EU adequacy decision)",
        },
        whop: {
          purpose:
            "Card payments for subscriptions and credit packs, and the invoices for them. For the ID check for the API we retrieve the card holder name and card details Whop recorded for your payments.",
          data: "Name, email address, billing address, payment details, amounts, your account ID. We never see your full card number.",
          location: "USA",
        },
        stripe: {
          purpose:
            "Card payments for subscriptions concluded through Stripe. New checkouts currently run through Whop.",
          data: "Name, email address, billing address, payment details, amounts, your account ID. We never see your full card number.",
          location:
            "Stripe Payments Europe, Ltd., Ireland (EU); parent company in the USA",
        },
        paypal: {
          purpose: "Only if you paid with PayPal in the Stripe checkout.",
          data: "Name, email address, payment details, amounts.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxembourg (EU)",
        },
        nowpayments: {
          purpose: "Cryptocurrency payments.",
          data: "Your account ID in the order number, product and amount, wallet and transaction data. For recurring crypto payments also your email address.",
          location: "Saint Vincent and the Grenadines",
        },
        anthropic: {
          purpose:
            "Our AI assistant Thea runs on Claude models from Anthropic. Thea carries out the ID checks for the API and decides on them.",
          data: "For an ID check: document photo, selfie, account details and card payment details as described in the section ID check for the API.",
          location: "USA",
          training:
            "Anthropic states that it does not train AI models on data from its commercial API and deletes it after a limited retention period.",
        },
        openrouter: {
          purpose:
            "Routes most chat models (for example from OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral and Qwen) and some image and video models to the company that runs them.",
          data: "Content of the AI request as described above. The company that runs the model receives the same content.",
          location: "USA",
          training:
            "OpenRouter states that it does not train on requests. The company that runs the model may store requests and, for some models, use them for training under its own terms. We do not currently limit routing to providers that exclude storage or training.",
        },
        nanogpt: {
          purpose: "Chat, image and video models, text to speech.",
          data: "Content of the AI request, text you want read aloud.",
          location: "USA",
          training:
            "NanoGPT states that it does not train on requests and stores no prompt content by default. According to NanoGPT, a few specially marked models and routes are an exception.",
        },
        venice: {
          purpose: "Uncensored chat, image and video models.",
          data: "Content of the AI request.",
          location: "USA",
          training:
            "Venice states that it does not store the content of prompts or outputs. For some models it passes requests on to other providers, which may store them under their own terms.",
        },
        uncensoredAi: {
          purpose: "UncensoredLM chat model.",
          data: "Content of the AI request.",
          location: "USA",
          training:
            "uncensored.ai states that your data is not used to train AI models. It passes requests to its compute provider Parasail AI, which may keep data temporarily.",
        },
        openuncensored: {
          purpose: "Abliterated and uncensored chat models.",
          data: "Content of the AI request.",
          location: "USA",
          training:
            "OpenUncensored states that it does not log the text of prompts or replies, only request metadata such as time, model and token count. Its policy does not address training; the hosts it routes to apply their own terms.",
        },
        freedomgpt: {
          purpose: "FreedomGPT chat models.",
          data: "Content of the AI request.",
          location: "USA",
          training:
            "FreedomGPT's policy does not say whether API requests are stored or used for training. It states that it uses data to improve its service.",
        },
        gabAi: {
          purpose: "Gab AI chat models.",
          data: "Content of the AI request.",
          location: "USA",
          training:
            "Gab AI says it uses conversation data to improve its models. Its privacy policy gives no specific retention period for API requests.",
        },
        modelslab: {
          purpose: "Image, video and music models.",
          data: "Your prompt and any images you attach.",
          location: "India",
          training:
            "ModelsLab's policy does not address storing or training on requests.",
        },
        edenAi: {
          purpose:
            "Speech to text and text to speech. Passes audio or text on to the speech engine it uses.",
          data: "Voice recordings you transcribe, text you want read aloud.",
          location: "France (EU)",
          training:
            "Eden AI states that customer data is never used to train AI models and that request content is not stored by default. It is certified to ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Web search when the AI searches the internet.",
          data: "The search query the AI writes. No account data.",
          location: "USA",
          training:
            "Brave keeps search queries for at most 90 days. Its policy does not address training.",
        },
        mojeekSearch: {
          purpose: "Web search when the AI searches the internet.",
          data: "The search query the AI writes. No account data.",
          location: "UK",
          training:
            "Mojeek states that it does not use API queries for its own purposes and keeps them for at most 90 days to fix faults.",
        },
        yepSearch: {
          purpose: "Web search when the AI searches the internet.",
          data: "The search query the AI writes. No account data.",
          location: "Singapore",
          training:
            "We could not verify what Yep publishes about storing queries; its own terms apply.",
        },
        kagi: {
          purpose:
            "Web search and short web answers when the AI searches the internet.",
          data: "The search query the AI writes. No account data.",
          location: "USA",
          training:
            "Kagi states that it logs API queries only temporarily and without linking them to an account. Its policy does not address training.",
        },
        scrappey: {
          purpose: "Loads a web page when the AI reads a link.",
          data: "The address of the page. No account data.",
          location: "EU",
          training:
            "Scrappey processes the page address as a processor in the EU. Its policy does not address training.",
        },
      },
    },
    training: {
      title: "AI Training on Your Content",
      ours: "We do not train or fine-tune AI models on your chats, files, voice recordings or any other content, and we do not sell or license your content to anyone for training. Your content is used only to answer your requests.",
      providers:
        "Each request goes to the provider of the model you pick. What that provider may store or train on is set by its own terms. The list of service providers above states for each AI and search provider what it publishes about storing and training on requests, with a link to its policy.",
      optOut:
        "There is nothing to opt out of on our side, because we do not train. To keep a request away from a provider, pick a model from another provider: the model selector shows who runs each model. Do not enter data you would not share with the provider of the model you use.",
    },
    retention: {
      title: "Storage Periods and Deletion",
      description: "How long we keep what:",
      items: {
        account:
          "Account data, chats, memories and files: as long as your account exists. You can delete single chats, folders and memories at any time.",
        deletion:
          "Account deletion in Settings takes effect at once. Your profile, chats, memories, addresses, subscription, referral data and newsletter subscription are deleted. Files you uploaded or generated are deleted automatically within one hour. Personal details on linked visitor records and contact requests are removed. The credit ledger is kept without any link to you. Invoices and payment records are kept for 8 years without a link to your account, because tax law requires it.",
        backups:
          "Backups: deleted data is gone from all backups within 35 days.",
        guestMedia:
          "Media created without an account: deleted 4 months after creation if you never create an account.",
        leads:
          "Visitor records for people without an account (browser ID, language, visit measurement data and any details you sent through the contact form): these records have no automatic deletion period yet. Email us to request deletion.",
        logs: "Error logs, which can contain your account ID: 180 days. When you delete your account, your ID in them is replaced by a random pseudonym.",
        billing:
          "Invoices and payment records: kept by our payment providers and in our accounting for the period required by tax and commercial law. We keep them for 8 years, after account deletion without any link to your account.",
        idCheck:
          "ID check for the API: the email with your document images is deleted from the review mailbox right after the decision. The decision, its dates, your consent record and the file hash are kept as long as your account exists.",
      },
    },
    legal: {
      title: "Legal Basis for Processing",
      description:
        "We process your personal data on these legal bases under the GDPR:",
      items: {
        contract:
          "Contract (Article 6(1)(b) GDPR): your account, chats, files and memories, guest use including guest credits, sending your requests to the chosen model provider, payments, customer support and contract-related enquiries, and keeping your 18+ confirmation for uncensored models.",
        consent:
          "Consent (Article 6(1)(a) GDPR): the newsletter. You can withdraw your consent at any time with effect for the future.",
        legalObligation:
          "Legal obligation (Article 6(1)(c) GDPR): keeping invoices and payment records as tax and commercial law require, and disclosures to authorities where the law requires them.",
        legitimateInterests:
          "Legitimate interests (Article 6(1)(f) GDPR): platform security, prevention of abuse and fraud, error logs, service improvement using aggregate usage data, and referral accounting when you provide a referral code at signup.",
        idCheck:
          "Explicit consent (Article 6(1)(a), Article 9(2)(a) and Article 22(2)(c) GDPR): the ID check for the API, including the automated review by our AI assistant and the face comparison. Legitimate interests (Article 6(1)(f) GDPR): the API limit for new card payments and keeping the result, consent record and file hash of an ID check.",
      },
    },
    security: {
      title: "Security Measures",
      description:
        "We implement appropriate technical and organizational security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.",
      certificates:
        "Our measures include: administrator access to the servers only with SSH keys, database and file storage not reachable from the internet, HTTPS for every connection, and passwords stored only as Argon2id hashes. We hold no certification of our own, such as ISO 27001. Our hosting provider states that Hostinger Operations, UAB is certified to ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Your Data Protection Rights",
      description:
        "Under data protection laws, you have certain rights regarding your personal information:",
      items: {
        access: "Right of access to your personal data",
        correction:
          "Right to correct inaccurate data and complete incomplete data",
        deletion:
          "Right to deletion: delete your account from Settings and your personal data is erased",
        restriction: "Right to restriction of processing",
        portability:
          "Right to data portability: export your data as JSON from Settings, with download links for your uploaded and generated files",
        complaint:
          "Right to lodge a complaint with a supervisory authority. The authority responsible for us is the Bavarian State Office for Data Protection Supervision (BayLDA), Ansbach.",
      },
      objectionTitle: "Right to object",
      objection:
        "You may object at any time to processing based on legitimate interests for reasons arising from your particular situation (Article 21(1) GDPR). You may object to processing for direct marketing at any time without giving a reason (Article 21(2) GDPR).",
      request:
        "Use Settings to export your data or delete your account. For everything else, or if you prefer email, write to us. We answer within one month.",
    },
    business: {
      title: "Business Customers",
      description:
        "If you use {{appName}} for business and process personal data of other people with it, we conclude a data processing agreement under Article 28 GDPR with you. It states our hosting, subprocessors and security measures.",
      link: "Data processing agreement (template)",
    },
    cookies: {
      title: "Cookies and referral codes",
      description:
        "The guest cookie contains a randomly generated browser ID. We use it to link guest credits and your 18+ confirmation to your browser session and protect free access from abuse. We set the cookie for up to 10 years. Your browser may delete it sooner. Other essential cookies keep you signed in, remember your language or protect requests from forgery (Section 25(2)(2) of Germany’s TDDDG). For visit measurement, we use this browser ID to link arrivals to your browser’s visitor record. When you sign up, we use the referral code from your link or form to account for referral rewards.",
    },
    visitMeasurement: {
      title: "Visit measurement",
      details:
        "When you arrive on certain public pages while signed out, we record the time and the landing page path with the query removed. If present, we also keep the referring hostname (such as google.com), selected campaign tags (UTM parameters) and a referral code. We store these details on our servers in your browser’s visitor record so we can connect a later signup to that visit.",
      purpose:
        "Our legitimate interest is understanding which pages and partners bring us visitors and signups (Article 6(1)(f) GDPR). We use no additional cookies, fingerprinting, or third-party analytics services for this. We do not pass these details to the referring sites or partners. We delete these details along with the visitor record. See Retention and deletion to request deletion.",
      objection:
        "You can object to visit measurement for this browser at any time (Article 21 GDPR). We save your choice in the visitor record and stop recording new arrivals for that record. Your guest credits and access continue to work. If your browser deletes the guest cookie, we cannot recognise that record on a later visit.",
      action: "Do not measure my visits",
      saved: "Visit measurement is off for this browser.",
      error: "We couldn’t save your objection. Reload the page and try again.",
    },
    apiIdCheck: {
      title: "ID check for the API",
      details:
        "To prevent card fraud and chargebacks, credits paid by card on a new account can be used through the API (/v1) only up to a daily limit during the first 7 days after the first card payment. Chat is not affected, and credits paid with crypto or granted by us are not limited. After a refund or a chargeback the 7 days start again with your next card payment. If you do not want to wait, you can unlock the API early with an ID check on the API keys page. The ID check is voluntary.",
      review:
        "For the ID check you upload a photo of your passport, ID card or driving licence and a selfie in which you hold the document next to a one-time code that we show on screen and that you write down by hand. The selfie shows that you hold the document yourself right now and that the photo was taken for this check. You may black out the document number and everything else except your name and your photo. We send the images by email to our own review mailbox on our mail server in Switzerland, together with your email address, account name, account creation date and user ID, the code we showed you, whether the same document file was already sent from another account, and the details our payment provider Whop recorded for your card payments: date, amount, status, card holder name, card brand, last four digits, issuing and billing country, 3-D Secure result and dispute alerts.",
      aiReview:
        "The check is done by our AI assistant Thea, not by a person. Thea reads the name on the document and compares it with the card holder name of your card payments. It checks that the file shows a passport, ID card or driving licence that is readable and not expired, compares the face on the selfie with the photo on the document, checks the handwritten code and takes the payment details listed above into account. Thea then approves or rejects the check on its own. A rejection names one of these reasons: the name does not match, the photo is unreadable, the file is not an identity document, the document has expired, or the check could not be confirmed. An approval unlocks the full API at once; after a rejection the daily limit stays. This is a decision based solely on automated processing within the meaning of Article 22 GDPR. We use no outside identity verification service.",
      provider:
        "Thea runs on Claude models from our AI model provider Anthropic, PBC (USA). For the review, the email with your images and the details above is sent to Anthropic, directly or through OpenRouter, Inc. (USA). Anthropic processes this content only to carry out the review and, under its commercial terms, does not use it to train AI models. Anthropic's commercial terms include a data processing addendum with the EU Commission's standard contractual clauses (Article 46(2)(c) GDPR); for OpenRouter see the list of service providers. Authorities in the US may access data under local law. We do not store the images in our database or file storage.",
      purpose:
        "Legal basis for the upload, the transfer to our AI model provider and the review of your document and payment details is your explicit consent (Article 6(1)(a) GDPR). Comparing the face on the selfie with the photo on the document can be processing of biometric data (Article 9(1) GDPR); for this we ask for a separate explicit consent (Article 9(2)(a) GDPR). The automated decision is permitted because you explicitly consent to it (Article 22(2)(c) and (4) GDPR). You give both consents by ticking two separate boxes that are not ticked in advance, and we accept no upload without both. We store which version of the consent text you agreed to and when. If you do not consent, the only consequence is that you wait until the 7 days are over.",
      rights:
        "You have the right to obtain human intervention, to express your point of view and to contest the decision (Article 22(3) GDPR). If Thea rejects your check, we email you the reason. You can then request a review on the API keys page and tell us why the decision is wrong: a person, the operator of the service, reviews the decision personally and emails you the result. You can also ask for a human review by email. Your other rights are listed under Your Data Protection Rights.",
      withdrawal:
        "You can withdraw your consents at any time with effect for the future, by email or by deleting your account. If no decision has been made yet, we then delete the email with your images without a review. If the check has already unlocked your API, the unlock ends and the normal rules apply again: the API unlocks 7 days after your first card payment. The withdrawal does not affect the lawfulness of the processing before it.",
      retention:
        "Right after the decision, approved or rejected, we delete the email with your images from every folder of the review mailbox. Anthropic deletes the review request after the retention period set in its commercial terms. We keep only the decision, its reason if rejected, the document type, whether a selfie was attached, the dates of submission, decision and deletion, the version and time of your consents, and a SHA-256 hash of the document file. The hash cannot be turned back into the image; we use it only to detect the same document file on several accounts. We keep these details as long as your account exists and delete them with your account. Legal basis for keeping them, for the daily limit and for keeping proof of your consent (Article 7(1) GDPR) is our legitimate interest in preventing payment fraud and chargebacks (Article 6(1)(f) GDPR). You can object to this under Article 21 GDPR.",
    },
    guestMedia: {
      title: "Media Created Without an Account",
      description:
        "Images, audio and video generated without an account, including in incognito mode, are stored on our servers so they can be shown and downloaded. If you never create an account, these files are deleted automatically after 4 months.",
    },
    thirdPartySites: {
      title: "Third-Party Websites",
      description:
        "Our service may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.",
    },
    children: {
      title: "Children and Teenagers",
      description:
        "Our service is for people aged 13 and older. We do not knowingly collect data from children under 13. If we learn that we have, we delete that data.",
      consent:
        "Where we process data based on consent, for example for the newsletter, the consent of a person under 16 is only valid if a parent or other holder of parental responsibility gives or approves it (Article 8 GDPR).",
      adult:
        "Uncensored models are for adults only. Before the first use you confirm once that you are at least 18. We store that you confirmed it, when, and which version of the confirmation text you accepted, with your account or, if you have no account, with your browser session. You can withdraw the confirmation in the settings.",
    },
    changes: {
      title: "Changes to This Policy",
      description:
        "We may update this Privacy Policy from time to time. We will notify you of any significant changes.",
    },
    controller: {
      description:
        "The controller responsible for your data under the GDPR is {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "GDPR Compliance",
      description:
        "For users in the European Union, we respect your GDPR rights. Export your data any time from Settings. What happens when you delete your account and how long other data is kept is described in the section Storage Periods and Deletion. Anonymous aggregate statistics are kept. Contact us for anything Settings does not cover.",
    },
  },
  post: {
    title: "Privacy Policy",
    description: "Privacy Policy endpoint",
    form: {
      title: "Privacy Policy Configuration",
      description: "Configure privacy policy parameters",
    },
    response: {
      title: "Response",
      description: "Privacy Policy response data",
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
