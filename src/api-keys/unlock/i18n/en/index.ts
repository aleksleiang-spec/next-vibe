export const translations = {
  tag: "API access",
  enums: {
    unlockSource: {
      noCardPayment: "No card payment",
      waitingPeriod: "Waiting period over",
      verified: "ID checked",
      admin: "Admin account",
      locked: "Limited",
    },
    verificationStatus: {
      pending: "Waiting for review",
      approved: "Approved",
      rejected: "Rejected",
    },
    verificationKind: {
      idCheck: "ID check",
      appeal: "Review request",
    },
    unlockHold: {
      rejectedCheck: "ID check rejected",
      awaitingCardPayment: "Waiting for a new card payment after a refund",
    },
    documentType: {
      passport: "Passport",
      idCard: "ID card",
      drivingLicence: "Driving licence",
    },
    rejectReason: {
      nameMismatch: "the name does not match the name on the card payment",
      unreadable: "the photo is too blurry or cut off to read",
      notAnId: "the file is not a passport, ID card or driving licence",
      expired: "the document has expired",
      other: "we could not confirm it from this photo",
    },
    decision: {
      approve: "Approve",
      reject: "Reject",
    },
  },
  errors: {
    validation: {
      title: "Check your input",
      description: "Some fields are missing or invalid.",
    },
    unauthorized: {
      title: "Sign in first",
      description: "Sign in to see or unlock your API access.",
    },
    server: {
      title: "Something broke on our side",
      description: "We could not finish this. Try again in a minute.",
    },
    unknown: {
      title: "Unexpected error",
      description: "Something went wrong. Try again.",
    },
    network: {
      title: "No connection",
      description: "Check your connection and try again.",
    },
    forbidden: {
      title: "Not allowed",
      description: "Your account cannot do this.",
    },
    notFound: {
      title: "Not found",
      description: "We could not find this account or ID check.",
    },
    conflict: {
      title: "Not possible right now",
      description:
        "This conflicts with the current state. Reload and try again.",
    },
    unsaved: {
      title: "Unsaved changes",
      description: "Send or discard your changes first.",
    },
  },
  status: {
    title: "API unlock",
    titleShort: "API unlock",
    description:
      "Why your API use is limited, when it unlocks, and how to unlock it right away with an ID check.",
    response: {
      status: "Unlock status",
    },
    success: {
      title: "Status loaded",
      description: "Your API unlock status is up to date.",
    },
    widget: {
      lockedTitle: "Your API use is limited for now",
      why: "Stolen cards get used to drain AI credits through the API, and every chargeback costs us a fee on top. So credits paid by card unlock the full API {{days}} days after your first card payment, or right away once we have checked your ID.",
      meanwhile:
        "Your credits work in the chat as usual. The API can bill up to {{cap}} credits a day, enough to test your integration.",
      usedToday: "API credits used today: {{spent}} of {{cap}}",
      resets: "The daily allowance resets at midnight UTC.",
      trusted:
        "Plus {{credits}} credits from crypto payments or gifts that the API can use in full.",
      unlocksAt: "Unlocks on its own in {{remaining}}, on {{date}}.",
      remainingDays: "{{count}} days",
      remainingHours: "{{count}} hours",
      whyNoId:
        "Stolen cards get used to drain AI credits through the API, and every chargeback costs us a fee on top. So credits paid by card unlock the full API {{days}} days after your first card payment.",
      afterRefund:
        "A payment on this account was refunded or disputed. The full API unlocks {{days}} days after your next card payment. Crypto payments work on the API right away.",
      rejectedHold:
        "Because your ID check was rejected, this account does not unlock on its own. You can ask us to review that decision.",
      appealPending:
        "Review request sent on {{date}}. A person on our team reads it, usually within one working day. We email you the result.",
      appealRejected: "We reviewed your request and could not unlock the API.",
      appealRejectedReason:
        "We reviewed your request and could not unlock the API: {{reason}}.",
      appealHint:
        "Think we got it wrong? Tell us why in a few sentences. A person on our team reads every request.",
      appealCta: "Request a review",
      appealLater: "You can request another review from {{date}}.",
      idCheckSoon: "ID verification coming soon.",
      code: "Your code for the selfie:",
      codeHow:
        "Write this code by hand on a slip of paper. Then take a selfie holding your ID document and the slip, with your face, the document and the code all readable. Example: a slip that says {{example}}, held next to your passport.",
      codeExpires: "Valid until {{date}}. After that you get a new code.",
      pending:
        "ID check sent on {{date}}. Our AI assistant Thea reviews it, usually within one working day. We email you the result.",
      rejected: "Your ID check was rejected: {{reason}}.",
      verifyCta: "Unlock now with an ID check",
      unlockedTitle: "Full API access",
      source: {
        noCardPayment:
          "No card payment on this account, so there is nothing to unlock.",
        waitingPeriod:
          "Unlocked: your first card payment is more than {{days}} days old.",
        verified: "Unlocked by your approved ID check.",
        appeal: "Unlocked after we reviewed your request.",
        admin: "Admin account: never limited.",
      },
      loading: "Loading your API status...",
    },
  },
  submit: {
    title: "Unlock the API with an ID check",
    titleShort: "ID check",
    description:
      "Send a photo of your passport, ID card or driving licence. We compare the name with the name on your card payment and unlock the API.",
    intro:
      "Send a photo of your passport, ID card or driving licence. We compare the name with the name on your card payment. If they match, the full API unlocks right away.",
    privacy: {
      title: "What happens with your photo",
      aiReview:
        "Our AI assistant Thea checks it, not a person. Thea compares the name with your card payment and your face with the document photo, checks the handwritten code and decides automatically.",
      provider:
        "For this the images go to our AI provider Anthropic (USA). No outside ID verification service.",
      human:
        "Rejected? Request a review on this page and a person looks at the decision.",
      noStorage:
        "The photo is never saved in our app or database. It exists only in our review mailbox until we decide.",
      deletion:
        "We delete them the moment Thea decides, approved or not. We keep the decision, its date, your consent and a fingerprint (hash) of the file.",
      redact:
        "You may black out the document number. We only need your name and your photo to be readable.",
      linkPrefix: "All details:",
      link: "Privacy policy, ID check for the API",
    },
    fields: {
      documentType: {
        label: "Document",
        description: "Which document is in the photo.",
      },
      document: {
        label: "Photo of the document",
        description:
          "JPG, PNG, WebP, HEIC or PDF, up to 8 MB. The side with your name and photo.",
        validation: {
          required: "Add a photo of your document.",
          tooLarge: "The file is larger than 8 MB.",
        },
      },
      selfie: {
        label: "Selfie with your document and the code",
        description:
          "You, holding the document next to a paper slip with your one-time code from the API keys page, written by hand. JPG, PNG, WebP or HEIC, up to 8 MB.",
        validation: {
          required: "Add the selfie with your document and the code.",
        },
      },
      consent: {
        label:
          "I agree that the AI assistant Thea checks my document photo and my card payment details and decides automatically whether my API access is unlocked. For this the images are processed by the AI provider Anthropic (USA). I can ask for a review by a person.",
        description:
          "Required (Art. 6(1)(a) and Art. 22(2)(c) GDPR). Deleted right after the decision. You can withdraw your consent at any time.",
        validation: {
          required: "Tick the box so Thea may check your document.",
        },
      },
      biometricConsent: {
        label:
          "I agree that Thea compares my face on the selfie with the photo on my document. This can count as biometric data.",
        description:
          "Required, separate consent (Art. 9(2)(a) GDPR). The selfie is deleted right after the decision.",
        validation: {
          required:
            "Tick the box so Thea may compare your selfie with the document.",
        },
      },
    },
    response: {
      verificationId: "ID check",
      status: "Status",
    },
    backButton: "Back",
    submitButton: {
      label: "Send for review",
      loading: "Sending...",
    },
    success: {
      title: "ID check sent",
      description:
        "Our AI assistant reviews it, usually within one working day. We email you the result.",
    },
    done: "Got it. Our AI assistant checks it, usually within one working day, and we email you the result. Your photos are deleted as soon as it decides.",
    errors: {
      alreadyUnlocked:
        "Your API access is already unlocked. No ID check needed.",
      alreadyPending:
        "You already sent an ID check. Wait for the result before you send another.",
      badDocument:
        "We could not read this file. Send a JPG, PNG, WebP, HEIC or PDF up to 8 MB.",
      badSelfie:
        "We could not read the selfie. Send a JPG, PNG, WebP or HEIC up to 8 MB.",
      mailFailed:
        "We could not pass your ID check on for review. Nothing was kept. Try again in a few minutes.",
      disabled:
        "ID verification is coming soon. Until then the API unlocks after the waiting period.",
      useAppeal:
        "Your ID check was rejected. Request a review instead of sending a new ID check.",
      selfieRequired:
        "Add the selfie with your document and the handwritten code. We need both photos.",
      codeExpired:
        "Your code has expired. Reload the page for a new code and take the selfie again.",
    },
  },
  appeal: {
    title: "Request a review of your ID check",
    titleShort: "Request a review",
    description:
      "ID check rejected? Tell us why we should look again. A person on our team reads it and emails you the result.",
    intro:
      "Tell us why we should look again, for example if the card belongs to someone in your household. A person on our team reads it, usually within one working day.",
    privacy: {
      decision:
        "A person, the operator of the service, reads your request and decides. Thea may prepare the comparison; for that the images go to our AI provider Anthropic (USA).",
      deletion:
        "We delete the photos the moment the decision is made. We keep the decision, its date, your consent and a fingerprint (hash) of the file.",
    },
    fields: {
      message: {
        label: "Your message",
        description: "10 to 1,000 characters. What should we know?",
        placeholder: "The card belongs to my partner, we share this account.",
        validation: {
          tooShort: "Write at least 10 characters.",
          tooLong: "Keep it under 1,000 characters.",
        },
      },
      documentType: {
        label: "Document (optional)",
        description: "Which document is in the new photo.",
      },
      document: {
        label: "New photo of a document (optional)",
        description:
          "JPG, PNG, WebP, HEIC or PDF, up to 8 MB. Only if a new photo helps.",
      },
      consent: {
        label:
          "I agree that unbottled.ai checks this document and my card payment details for my review request. A person makes the decision; the AI assistant Thea may prepare the comparison, so the images are also processed by the AI provider Anthropic (USA).",
        description: "Required only if you add a photo.",
      },
    },
    response: {
      verificationId: "Review request",
      status: "Status",
    },
    backButton: "Back",
    submitButton: {
      label: "Send request",
      loading: "Sending...",
    },
    success: {
      title: "Review request sent",
      description:
        "A person on our team reads it, usually within one working day. We email you the result.",
    },
    done: "Got it. A person on our team reads your request, usually within one working day, and emails you the result.",
    errors: {
      notRejected: "A review is only possible after a rejected ID check.",
      alreadyPending:
        "You already have a request waiting. Wait for the result before you send another.",
      cooldown: "You can request another review from {{date}}.",
      documentDisabled:
        "Photo uploads are not available yet. Send your message without a photo.",
      documentTypeRequired: "Pick which document is in the photo.",
      mailFailed:
        "We could not pass your request on. Nothing was kept. Try again in a few minutes.",
    },
  },
  review: {
    list: {
      title: "ID checks to review",
      titleShort: "ID checks",
      description:
        "ID checks from card buyers who want the full API before the waiting period ends. The images are in the review mail.",
      response: {
        pending: "Waiting for a decision",
      },
      success: {
        title: "List loaded",
        description: "These ID checks wait for a decision.",
      },
      widget: {
        empty: "No ID checks waiting.",
        submitted: "Sent {{date}}",
        selfie: "selfie attached",
        sameDocument: "{{count}} other account(s) sent this exact file",
        approve: "Approve",
        reject: "Reject",
        noDocument: "no document",
        message: "Message: {{message}}",
        code: "code {{code}}",
      },
    },
    decide: {
      title: "Decide an ID check",
      titleShort: "Decide",
      description:
        "Approve or reject an ID check. Deleting the review mail with the images happens right after.",
      fields: {
        verificationId: {
          label: "ID check",
          description: "The id from the review mail subject.",
        },
        decision: {
          label: "Decision",
          description: "Approve unlocks the API at once.",
        },
        rejectReason: {
          label: "Reason (for a rejection)",
          description:
            "Required for an ID check, optional for a review request. Shown to the user in the result email.",
        },
      },
      response: {
        status: "Status",
        decidedAt: "Decided at",
        documentDeleted: "Review mail deleted",
      },
      backButton: "Back",
      submitButton: {
        label: "Save decision",
        loading: "Saving...",
      },
      success: {
        title: "Decision saved",
        description: "The user gets an email with the result.",
      },
      widget: {
        deleted: "The review mail with the images is deleted.",
        notDeleted:
          "The review mail could not be deleted. Delete it from the mailbox by hand now.",
      },
      errors: {
        reasonRequired: "Pick a reason for the rejection.",
        notPending: "This ID check does not exist or was already decided.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Your API access is unlocked",
      greeting: "Hi {{name}},",
      body: "we checked your ID. Your API access is unlocked: no daily limit anymore, your credits work on the API in full.",
    },
    rejected: {
      subject: "Your ID check did not go through",
      greeting: "Hi {{name}},",
      body: "we could not approve your ID check: {{reason}}.",
      next: "You can ask us to review this decision on your API keys page. Your credits keep working in the chat, and the API keeps its daily allowance.",
    },
    appealApproved: {
      subject: "Your API access is unlocked",
      greeting: "Hi {{name}},",
      body: "we reviewed your request. Your API access is unlocked: no daily limit anymore, your credits work on the API in full.",
    },
    appealRejected: {
      subject: "Your review request did not go through",
      greeting: "Hi {{name}},",
      body: "we reviewed your request and could not unlock your API access.",
      reason: "Reason: {{reason}}.",
      next: "You can send another request from {{date}} on your API keys page. Your credits keep working in the chat, and the API keeps its daily allowance.",
    },
    deleted: "We deleted your document photo after this decision.",
    link: "Your API keys: {{url}}",
  },
};
