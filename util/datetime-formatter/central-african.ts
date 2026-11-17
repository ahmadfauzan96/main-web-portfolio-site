import { formatDateTime } from ".";

/**
 * Formats a date and time in Swahili locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSW = (date: string, time: string, tz: string): string =>
  formatDateTime("sw", date, time, tz);
/**
 * Formats a date and time in Kongo locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKG = (date: string, time: string, tz: string): string =>
  formatDateTime("kg", date, time, tz);
/**
 * Formats a date and time in Kinyarwanda locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeRW = (date: string, time: string, tz: string): string =>
  formatDateTime("rw", date, time, tz);
/**
 * Formats a date and time in Kirundi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeRN = (date: string, time: string, tz: string): string =>
  formatDateTime("rn", date, time, tz);
/**
 * Formats a date and time in Lingala locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLN = (date: string, time: string, tz: string): string =>
  formatDateTime("ln", date, time, tz);
/**
 * Formats a date and time in Luba-Katanga locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLU = (date: string, time: string, tz: string): string =>
  formatDateTime("lu", date, time, tz);
