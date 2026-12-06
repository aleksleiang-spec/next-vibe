/**
 * Contact API translations (English)
 */

export const translations = {
  title: "Talk to a Human",
  titleShort: "Contact Us",
  description:
    "Something isn't working, or you just want to talk to a real person. Tell our support team what happened.",
  category: "System",
  summary: "Process contact form submissions with lead tracking",
  tags: {
    contactForm: "Contact Form",
    contactUs: "Contact Us",
    contactSubmission: "Contact Submission",
    helpSupport: "Help & Support",
  },

  form: {
    label: "Contact Us",
    description: "Send a message to our support team.",
    fields: {
      name: {
        label: "Your Name",
        description:
          "Full name of the person submitting the contact form. Minimum 2 characters.",
        placeholder: "John Doe",
      },
      email: {
        label: "Email address (optional)",
        description:
          "Add an email address if you'd like a reply. Without one, we can't reply.",
        placeholder: "john.doe@example.com",
      },
      company: {
        label: "Company",
        description:
          "Optional company or organization name associated with the inquiry.",
        placeholder: "Acme Corp",
      },
      subject: {
        label: "Subject",
        description:
          "Category of the inquiry - used to route the message to the correct team.",
        placeholder: "General inquiry about services",
      },
      message: {
        label: "Message",
        description:
          "Full text of the inquiry. Minimum 10 characters. Be specific about your needs.",
        placeholder: "What do you need? A few sentences are enough.",
      },
      priority: {
        label: "Priority",
        description:
          "Urgency level for the inquiry. High or Urgent requests receive faster responses.",
        placeholder: "Select priority level",
      },
      leadId: {
        label: "Lead ID",
        description: "Internal lead tracking ID (auto-filled)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Thread",
        description: "Chat thread to attach to this request (optional)",
      },
      threadRootFolderId: {
        label: "Thread folder",
        description: "Root folder of the attached thread",
      },
      threadExport: {
        label: "Thread export",
        description:
          "Export of an incognito thread, uploaded by the browser that holds it",
      },
      shareThread: {
        label: "Share this thread with support",
        description: "Attach the full chat so we can see exactly what you saw.",
      },
    },
    submitButton: {
      label: "Send Message",
      loadingText: "Sending...",
    },
  },

  subject: {
    helpSupport: "Help & Support",
    generalInquiry: "General Inquiry",
    technicalSupport: "Technical Support",
    accountQuestion: "Account Question",
    billingQuestion: "Billing Question",
    salesInquiry: "Sales Inquiry",
    featureRequest: "Feature Request",
    bugReport: "Bug Report",
    feedback: "Feedback",
    complaint: "Complaint",
    partnership: "Partnership",
    other: "Other",
  },

  priority: {
    low: "Low",
    medium: "Medium",
    high: "High",
    urgent: "Urgent",
  },

  status: {
    new: "New",
    inProgress: "In Progress",
    resolved: "Resolved",
    closed: "Closed",
  },

  response: {
    label: "Contact Submission Response",
    description: "Status updates for your contact submission",
    success: "Your message reached our support team.",
    messageId: "Message ID for tracking",
    status: "Current status of the contact",
  },

  examples: {
    requests: {
      general: {
        title: "General Contact Inquiry",
        description: "Example of a general contact form submission",
      },
    },
    responses: {
      success: {
        title: "Successful Submission",
        description: "Example of successful contact form response",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Contact submission failed",
      description:
        "Unable to process your contact form at this time. Please try again later.",
    },
    repositoryCreateFailed: "Failed to create contact request: {{error}}",
    repositoryCreateFailedForEmail:
      "Failed to create contact request for {{email}}",
    repositoryCreateFailedWithDetails:
      "Failed to create contact request: {{error}}. {{details}}",
    repositoryCreateDetails:
      "Unable to process your contact form at this time. Please try again later.",
    noContactReturned: "No contact record was returned after creation",
    validation: {
      messageEmpty: "Enter a message before sending.",
      title: "Validation Error",
      description: "Please check your input and try again",
      nameMinLength: "Name must be at least 2 characters long",
      emailInvalid: "Please enter a valid email address",
      emailRequired: "Please provide an email address so we can reply to you",
      subjectRequired: "Subject is required",
      messageMinLength: "Message must be at least 10 characters long",
      priorityInvalid: "Please select a valid priority level",
      statusInvalid: "Invalid status value",
    },
    network: {
      title: "Network Error",
      description: "A network error occurred while processing your request",
    },
    unauthorized: {
      title: "Unauthorized",
      description: "You are not authorized to perform this action",
    },
    forbidden: {
      title: "Forbidden",
      description: "This action is forbidden",
    },
    notFound: {
      title: "Not Found",
      description: "The requested resource was not found",
    },
    serverError: {
      title: "Server Error",
      description: "An internal server error occurred",
    },
    unknown: {
      title: "Unknown Error",
      description: "An unknown error occurred",
    },
    unsavedChanges: {
      title: "Unsaved Changes",
      description: "You have unsaved changes",
    },
    conflict: {
      title: "Conflict",
      description: "A conflict occurred while processing your request",
    },
    email_generation_failed: "Failed to generate email",
  },

  sms: {
    admin: {
      notification: "New contact inquiry: {name} ({email}) - {subject}",
      phone: {
        missing: "No admin phone number configured for contact notifications",
      },
      send: {
        start: "Sending admin notification SMS for contact submission",
        error: "Error sending admin notification SMS for contact",
      },
    },
    confirmation: {
      message:
        "{name}, thank you for your message! We'll get back to you soon.",
      phone: {
        missing: "No user phone number available for contact confirmation SMS",
      },
      send: {
        start: "Sending confirmation SMS to contact form submitter",
        error: "Error sending confirmation SMS for contact",
      },
    },
  },

  repository: {
    create: {
      start: "Starting contact form submission",
      success: "Contact form submitted successfully",
      error: "Error creating contact form submission",
    },
    lead: {
      conversion: {
        start: "Starting lead conversion for contact",
        error: "Error during lead conversion for contact",
      },
      provided: "Lead ID provided for contact submission",
    },
    seed: {
      create: {
        start: "Starting contact seed creation",
        error: "Error creating contact seed",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed: "Admin notification SMS failed for contact submission",
      },
      confirmation: {
        failed: "Confirmation SMS failed for contact submission",
      },
    },
  },

  seeds: {
    dev: {
      start: "Starting contact seeds for development environment",
      submission: {
        created: "Contact submission created in development seeds",
        failed: "Failed to create contact submission in development seeds",
        error: "Error creating contact submission in development seeds",
      },
      complete: "Contact development seeds completed",
      error: "Error seeding contact development data",
    },
    test: {
      start: "Starting contact seeds for test environment",
      submission: {
        created: "Contact submission created in test seeds",
        failed: "Failed to create contact submission in test seeds",
      },
      error: "Error seeding contact test data",
    },
    prod: {
      start: "Starting contact seeds for production environment",
      ready: "Contact production environment ready",
      error: "Error seeding contact production data",
    },
  },

  threadAttachment: {
    privacy:
      "Only Thea, our support assistant, reads the shared thread, and only to find the bug. It is deleted when your case is closed, at the latest after 30 days.",
    errors: {
      invalidUpload: "The attached thread could not be read.",
      tooLarge: "The thread is too large to attach.",
      saveFailed: "The thread could not be attached.",
      notFound:
        "No thread is attached to this request, or it was already deleted.",
      corrupt: "The attached thread is damaged and cannot be opened.",
      readFailed: "The attached thread could not be loaded.",
      cleanupFailed: "Deleting expired support threads failed.",
    },
    get: {
      title: "Support thread",
      titleShort: "Support thread",
      description:
        "Open the chat thread a user attached to a contact request: summary, JSON export and readable transcript.",
      contactId: {
        label: "Contact request ID",
        description: "ID of the contact request (shown in the support mail)",
      },
      response: {
        attachmentId: "Attachment ID",
        threadId: "Thread ID",
        rootFolderId: "Folder",
        title: "Title",
        messageCount: "Messages",
        createdAt: "Attached",
        expiresAt: "Deleted on",
        json: "JSON export",
        jsonFilename: "JSON file name",
        markdown: "Transcript",
        markdownFilename: "Markdown file name",
      },
      success: {
        title: "Thread loaded",
        description: "The attached thread is ready to read",
      },
    },
    cleanup: {
      title: "Delete expired support threads",
      titleShort: "Support thread cleanup",
      description:
        "Deletes threads attached to contact requests after 30 days or once the request is resolved or closed.",
      dryRun: {
        label: "Dry run",
        description: "Only count what would be deleted",
      },
      deleted: "Deleted",
      due: "Due for deletion",
      success: {
        title: "Cleanup done",
        description: "Expired support threads are deleted",
      },
      taskName: "Support thread cleanup",
      taskDescription:
        "Deletes threads attached to support requests after the case or after 30 days",
    },
    widget: {
      summary: "{{count}} messages · deleted on {{expires}}",
      downloadJson: "Download JSON",
      downloadMarkdown: "Download Markdown",
      open: "Open thread",
    },
  },

  noEmail: {
    warning: {
      title: "No reply address",
      description:
        "Without an email, we can read your message but can't get back to you. Send anyway if that's fine.",
      addEmail: "Add email",
      sendAnyway: "Send anyway",
    },
  },

  success: {
    title: "Message sent",
    description: "Your message reached our support team.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Always confirm with the user before submitting a contact form on their behalf.",
    humanHelp:
      "If the user seems frustrated, upset, or stuck - proactively offer to connect them with a human on our support team via the contact form.",
    emailFallback:
      "If the user is logged in, their email is already on file - they don't need to provide it again.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Hello",
      thankYou: "Thank you for contacting us!",
      message: "Message",
      additionalInfo: "We've received your inquiry and will respond soon.",
      subject: "Contact Form Submission",
    },
    company: {
      contactDetails: "Contact Details",
      name: "Name",
      email: "Email",
      company: "Company",
      contactSubject: "Subject",
      viewDetails: "View in Admin",
    },
    // User confirmation email
    user_confirmation: {
      title: "We've Received Your Message!",
      subject: "Thank You for Contacting {{appName}}",
      previewText: "We've received your message and will get back to you soon.",
      greeting: "Hi {{name}},",
      thankYou: "Thank you for reaching out to {{appName}}!",
      confirmation:
        "Your message reached us. A human reads every one, and we reply as soon as we can.",
      yourMessage: "Your Message",
      subject_label: "Subject",
      message_label: "Message",
      whatHappensNext: "What Happens Next?",
      step1: "A human reads your message",
      step2: "We reply as soon as we can",
      step3: "We'll work together to address your needs",
      needUrgentHelp: "Need Urgent Help?",
      urgentHelpInfo:
        "Many questions already have an answer in our help center.",
      helpCenterButton: "Visit Help Center",
      signoff:
        "Thank you for choosing {{appName}},\nThe {{appName}} Support Team",
      footer: "This is an automated confirmation from {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Review the message before replying. For NSFW topics, content complaints, or moderation requests, prepare a draft for Max.",
      title: "New Contact Form Submission",
      subject: "New Contact: {{name}} - {{subject}}",
      previewText: "New contact inquiry from {{name}} ({{email}})",
      message: "A new contact form submission has been received.",
      contactDetails: "Contact Details",
      name: "Name",
      email: "Email",
      noEmail: "No email given",
      userId: "User ID",
      guest: "Guest",
      locale: "Locale",
      page: "Page",
      pageUnavailable: "Page unavailable",
      company: "Company",
      subject_label: "Subject",
      priority: "Priority",
      message_label: "Message",
      submittedAt: "Submitted At",
      leadInfo: "Lead Information",
      leadId: "Lead ID",
      status: "Status",
      actionRequired: "Action Required",
      actionInfo: "Review this inquiry and reply as soon as you can.",
      viewInAdmin: "View in Admin Panel",
      replyToContact: "Reply to Contact",
      footer: "This is an automated notification from {{appName}}",
      thread: {
        title: "Attached thread",
        summary: '"{{title}}" with {{count}} messages',
        threadId: "Thread ID",
        attachmentId: "Attachment ID",
        open: "Open it with:",
        retention:
          "Deleted automatically on {{date}} or when this case is closed.",
        failed:
          "The user shared a thread, but it could not be attached: {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Internal server error occurred",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Contact confirmation",
        description: "Sent to the person who submitted the contact form.",
        category: "contact",
      },
      preview: {
        name: {
          label: "Sender Name",
          description: "Full name of the person submitting the contact form",
        },
        email: {
          label: "Sender Email",
          description: "Email address of the person submitting the form",
        },
        company: {
          label: "Company Name",
          description: "Optional company name of the sender",
        },
        subject: {
          label: "Message Subject",
          description: "Subject line of the contact message",
        },
        priority: {
          label: "Priority Level",
          description: "Urgency level of the inquiry",
        },
        message: {
          label: "Message Body",
          description: "The main message content from the contact form",
        },
        isForCompany: {
          label: "Company Email Flag",
          description:
            "Whether this email is addressed to the company (admin) or the sender (confirmation)",
        },
        userId: {
          label: "User ID",
          description: "Optional user ID for tracking",
        },
        leadId: {
          label: "Lead ID",
          description: "Optional lead ID for CRM tracking",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Admin Contact Notification",
        description:
          "Internal notification email sent to admins when a new contact form is submitted",
        category: "admin",
      },
      preview: {
        name: {
          label: "Sender Name",
        },
        email: {
          label: "Sender Email",
        },
        subject: {
          label: "Message Subject",
        },
        priority: {
          label: "Priority Level",
        },
        message: {
          label: "Message Body",
        },
        company: {
          label: "Company Name",
        },
        userId: {
          label: "User ID",
        },
        leadId: {
          label: "Lead ID",
        },
      },
    },
  },
};
