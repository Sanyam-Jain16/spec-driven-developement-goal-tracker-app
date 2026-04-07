import { differenceInCalendarDays, startOfDay, parseISO } from "date-fns";

const URGENT_THRESHOLD_DAYS = 3;

/**
 * Calculate days remaining until an ISO date string (yyyy-MM-dd).
 * Returns max(0, ...) so overdue goals read as 0.
 */
export function calcDaysLeft(endDate: string): number {
  const today = startOfDay(new Date());
  const end = startOfDay(parseISO(endDate));
  const diff = differenceInCalendarDays(end, today);
  return Math.max(0, diff);
}

/** Returns true when daysLeft is within the 3-day urgent threshold (inclusive). */
export function isUrgent(daysLeft: number): boolean {
  return daysLeft <= URGENT_THRESHOLD_DAYS;
}

/** Human-readable label: "0 days left", "1 day left", "5 days left" */
export function formatDaysLeft(daysLeft: number): string {
  if (daysLeft === 1) return "1 day left";
  return `${daysLeft} days left`;
}

/**
 * Returns true when the given ISO date string (yyyy-MM-dd) is today or in the future.
 * Used to validate the end-date field in the add-goal form.
 */
export function isDateTodayOrFuture(endDate: string): boolean {
  const today = startOfDay(new Date());
  const end = startOfDay(parseISO(endDate));
  return differenceInCalendarDays(end, today) >= 0;
}
