import { formatDateTime } from ".";

/**
 * Formats a date and time in Latvian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLV = (date: string, time: string, tz: string): string =>
  formatDateTime("lv", date, time, tz);
/**
 * Formats a date and time in Lithuanian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLT = (date: string, time: string, tz: string): string =>
  formatDateTime("lt", date, time, tz);
/**
 * Formats a date and time in Estonian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeET = (date: string, time: string, tz: string): string =>
  formatDateTime("et", date, time, tz);
