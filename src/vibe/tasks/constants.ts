/**
 * Task System Constants
 * Central location for common cron schedules and task configuration
 */

/**
 * Common Cron Schedule Patterns
 * These constants help avoid literal string lint errors and provide consistency
 */
export const CRON_SCHEDULES = {
  // Frequent intervals
  EVERY_MINUTE: "* * * * *",
  EVERY_3_MINUTES: "*/3 * * * *",
  EVERY_5_MINUTES: "*/5 * * * *",
  EVERY_15_MINUTES: "*/15 * * * *",
  EVERY_30_MINUTES: "*/30 * * * *",

  // Hourly intervals
  EVERY_HOUR: "0 * * * *",
  EVERY_2_HOURS: "0 */2 * * *",
  EVERY_3_HOURS: "0 */3 * * *",
  EVERY_4_HOURS: "0 */4 * * *",
  EVERY_6_HOURS: "0 */6 * * *",
  EVERY_12_HOURS: "0 */12 * * *",

  // Daily intervals
  DAILY_MIDNIGHT: "0 0 * * *",
  DAILY_6AM: "0 6 * * *",
  DAILY_NOON: "0 12 * * *",
  DAILY_6PM: "0 18 * * *",

  // Weekly intervals
  WEEKLY_SUNDAY_MIDNIGHT: "0 0 * * 0",
  WEEKLY_MONDAY_6AM: "0 6 * * 1",

  // Monthly intervals
  MONTHLY_FIRST_DAY: "0 0 1 * *",
} as const;

/**
 * Staggered Cron Schedule Builders
 * Keeps system tasks off minute 0 (where shared hypervisor CPU steal and host
 * timers spike) and spreads same-cadence jobs across distinct pulse ticks.
 */
export const CRON_SCHEDULE_HELPERS = {
  /** Every hour at a fixed minute (1..59), e.g. hourlyAt(11) -> "11 * * * *". */
  hourlyAt(minute: number): string {
    return `${minute} * * * *`;
  },
  /** Every N hours at a fixed minute, e.g. everyHoursAt(6, 20) -> every 6h at :20. */
  everyHoursAt(hours: number, minute: number): string {
    return `${minute} */${hours} * * *`;
  },
  /** Once daily at hour:minute UTC, e.g. dailyAt(6, 22) -> "22 6 * * *". */
  dailyAt(hour: number, minute: number): string {
    return `${minute} ${hour} * * *`;
  },
  /** Once weekly on dayOfWeek (0=Sun..6=Sat) at hour:minute UTC. */
  weeklyAt(dayOfWeek: number, hour: number, minute: number): string {
    return `${minute} ${hour} * * ${dayOfWeek}`;
  },
  /**
   * Every `interval` minutes starting at `offset` (1 <= offset < interval).
   * Intervals >= 15 use explicit minute lists ("7,22,37,52 * * * *") for clean
   * rendering in formatCronSchedule; shorter intervals use `offset/interval`.
   */
  everyMinutesFrom(interval: number, offset: number): string {
    if (interval >= 15) {
      const minutes: number[] = [];
      for (let m = offset; m < 60; m += interval) {
        minutes.push(m);
      }
      return `${minutes.join(",")} * * * *`;
    }
    return `${offset}/${interval} * * * *`;
  },
} as const;

/**
 * Default Task Timeouts (in milliseconds)
 */
export const TASK_TIMEOUTS = {
  SHORT: 60000, // 1 minute
  MEDIUM: 300000, // 5 minutes
  LONG: 600000, // 10 minutes
  EXTENDED: 1800000, // 30 minutes
  MAXIMUM: 3600000, // 1 hour
} as const;

/**
 * History Logging Intervals (in milliseconds)
 * Controls how often successful execution records are written to the history table.
 * Errors are always logged regardless of interval.
 */
export const HISTORY_INTERVALS = {
  EVERY_RUN: undefined, // Log every execution (default)
  EVERY_5_MINUTES: 300000,
  EVERY_15_MINUTES: 900000,
  EVERY_30_MINUTES: 1800000,
  EVERY_HOUR: 3600000,
} as const;
