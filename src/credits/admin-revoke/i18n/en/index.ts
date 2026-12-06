export const translations = {
  tags: {
    credits: "credits",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Refunded fraud purchase",
      chargeback: "Chargeback",
      duplicateGrant: "Duplicate grant",
      correction: "Correction",
    },
  },
  post: {
    title: "Revoke Credits",
    titleShort: "Revoke credits",
    description:
      "Take credits back from an account: everything left in one pack, or an amount drained from its packs newest first. The balance never drops below 0. Every revocation writes a ledger row and an audit entry.",
    fields: {
      userId: {
        label: "Account ID",
        description: "The account to take credits from",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "Pack ID",
        description:
          "Revoke everything left in this pack. Leave empty to revoke an amount instead.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Amount",
        description:
          "Credits to take back, newest packs first. Leave empty when you give a pack ID.",
        placeholder: "500",
      },
      reason: {
        label: "Reason",
        description: "Stored on the ledger row and in the audit log",
      },
      note: {
        label: "Note",
        description:
          "Optional context for the audit, such as a refund or ticket ID",
        placeholder: "Whop refund r_123",
      },
    },
    response: {
      revokedCredits: "Revoked",
      requestedCredits: "Requested",
      unrecoveredCredits: "Already spent",
      balanceAfter: "Balance after",
      packs: "Packs drained",
      packId: "Pack",
      revoked: "Revoked",
      remaining: "Left in pack",
      message: "Result",
    },
    widget: {
      hint: "Give a pack ID to empty that pack, or an amount to drain packs newest first. Referral earnings are only touched when you name their pack.",
      submit: "Revoke credits",
      back: "Back",
      done: "Revoked {{revoked}} of {{requested}} credits. Balance now {{balance}}.",
      partial:
        "{{unrecovered}} credits were already spent and could not be taken back.",
      nothing: "Nothing to revoke: the packs are already empty.",
    },
  },
  errors: {
    validation: {
      title: "Invalid input",
      description: "Check the account ID, pack ID and amount",
    },
    unauthorized: {
      title: "Not signed in",
      description: "Sign in as an admin to revoke credits",
    },
    forbidden: {
      title: "Admins only",
      description: "Only admins can revoke credits",
    },
    notFound: {
      title: "Not found",
      description: "The account or pack does not exist",
    },
    conflict: {
      title: "Conflict",
      description: "The balance changed in the meantime. Try again.",
    },
    server: {
      title: "Server error",
      description: "Could not revoke the credits",
    },
    network: {
      title: "Network error",
      description: "The request did not reach the server",
    },
    unknown: {
      title: "Unknown error",
      description: "Something unexpected failed",
    },
    unsavedChanges: {
      title: "Unsaved changes",
      description: "Save or discard your changes first",
    },
    chooseOne: "Give either a pack ID or an amount, not both",
    userNotFound: "Account {{userId}} does not exist",
    packNotFound: "Pack {{packId}} does not belong to this account",
    noActor: "The revocation has no signed-in admin behind it",
  },
  success: {
    title: "Credits revoked",
    description: "Ledger and balance are updated",
  },
};
