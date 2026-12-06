/** Admin alias support uses to open a thread attached to a contact request. */
export const SUPPORT_THREAD_ALIAS = "support-thread" as const;
export const SUPPORT_THREAD_CLEANUP_ALIAS = "support-thread-cleanup" as const;
export const SUPPORT_THREAD_CLEANUP_TASK_ID = "support-thread-cleanup" as const;

/** Attached threads are deleted after this many days, or when the case is closed. */
export const CONTACT_THREAD_ATTACHMENT_RETENTION_DAYS = 30;
