/** Alias of the user-facing unlock page (status + ID check). */
export const API_UNLOCK_ALIAS = "api-unlock" as const;

/** Alias of the user's ID check upload. */
export const API_UNLOCK_SUBMIT_ALIAS = "api-unlock-submit" as const;

/** Alias of the user's appeal after a rejected ID check. */
export const API_UNLOCK_APPEAL_ALIAS = "api-unlock-appeal" as const;

/** Alias of the admin list of ID checks and appeals waiting for a decision. */
export const API_UNLOCK_REVIEW_ALIAS = "api-unlock-review" as const;

/** Alias of the admin decision (approve / reject an ID check or appeal). */
export const API_UNLOCK_DECIDE_ALIAS = "api-unlock-decide" as const;

/**
 * Mailbox that receives ID checks for manual review. Only Thea's mailbox:
 * the images must not spread to shared inboxes, and the review endpoint
 * deletes the mail from this mailbox after the decision.
 */
export const API_UNLOCK_REVIEW_RECIPIENT = "thea@unbottled.ai" as const;

/** Ops alerts (locked account hit its daily cap). */
export const API_UNLOCK_ALERT_RECIPIENTS = ["thea@unbottled.ai"] as const;

/** Largest accepted upload per file, decoded. Phone photos fit easily. */
export const API_UNLOCK_MAX_FILE_BYTES = 8 * 1024 * 1024;

/** The same limit as base64 text (what the file field sends). */
export const API_UNLOCK_MAX_FILE_BASE64_CHARS =
  Math.ceil(API_UNLOCK_MAX_FILE_BYTES / 3) * 4 + 64;

/** Pending checks per account: one open review at a time is enough. */
export const API_UNLOCK_MAX_PENDING = 1;

/** Days after a decided appeal before the account may appeal again. */
export const API_UNLOCK_APPEAL_COOLDOWN_DAYS = 7;

/** Appeal message length: a short reason, not an essay. */
export const API_UNLOCK_APPEAL_MESSAGE_MIN = 10;
export const API_UNLOCK_APPEAL_MESSAGE_MAX = 1000;

/**
 * One-time code the user writes by hand on a slip and holds up in the
 * selfie next to the ID document: proves the photo was taken for this
 * check, not lifted from elsewhere. Format "UB-4821".
 */
export const API_UNLOCK_CODE_PREFIX = "UB-" as const;

/** Hours a selfie code stays valid after it is shown. */
export const API_UNLOCK_CODE_TTL_HOURS = 24;

/** Format example shown next to the instruction. */
export const API_UNLOCK_CODE_EXAMPLE = "UB-4821" as const;
