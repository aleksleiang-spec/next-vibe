/**
 * Signup reminder timing (pure, unit tested).
 *
 * Everyone who confirmed a signup on prod did so within 12 minutes of the
 * first email (2026-11-23; 628 of 634 within 5 minutes, 2026-11-28..12-04),
 * and the code expires after 30 minutes. A reminder 2 hours later converted 2
 * of 40 abandoned signups: by then people have left. The reminder now goes out
 * once the code has expired (40 to 70 minutes after the last email, the task
 * runs every 30 minutes), while people are more likely still at their device.
 * After a day a pending signup is left alone.
 */

export const HOUR_MS = 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
/** Keep one run available before the reminder window ends. */
export const REMINDER_RUN_INTERVAL_MS = 30 * MINUTE_MS;

/** Reminder goes out this long after the last confirmation email. */
export const REMINDER_DELAY_MINUTES = 40;

/** Pending signups last mailed longer ago than this are never reminded. */
export const REMINDER_MAX_AGE_HOURS = 24;

/** Last-send range [sentAfter, sentBefore) that is due for a reminder at `now`. */
export function reminderDueRange(now: Date): {
  sentAfter: Date;
  sentBefore: Date;
} {
  return {
    sentAfter: new Date(now.getTime() - REMINDER_MAX_AGE_HOURS * HOUR_MS),
    sentBefore: new Date(now.getTime() - REMINDER_DELAY_MINUTES * MINUTE_MS),
  };
}

/** Dedupe key of the one reminder a pending signup can get. */
export function reminderDedupeKey(pendingId: string): string {
  return `reminder:${pendingId}`;
}
