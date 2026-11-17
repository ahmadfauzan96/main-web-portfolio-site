import { formatDateTime } from ".";

/**
 * Formats a date and time in Greek locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeEL = (date: string, time: string, tz: string): string =>
  formatDateTime("el", date, time, tz);
/**
 * Formats a date and time in Russian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeRU = (date: string, time: string, tz: string): string =>
  formatDateTime("ru", date, time, tz);
/**
 * Formats a date and time in Komi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKV = (date: string, time: string, tz: string): string =>
  formatDateTime("kv", date, time, tz);
/**
 * Formats a date and time in Bulgarian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBG = (date: string, time: string, tz: string): string =>
  formatDateTime("bg", date, time, tz);
/**
 * Formats a date and time in Ukrainian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeUK = (date: string, time: string, tz: string): string =>
  formatDateTime("uk", date, time, tz);
/**
 * Formats a date and time in Belarusian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBE = (date: string, time: string, tz: string): string =>
  formatDateTime("be", date, time, tz);
