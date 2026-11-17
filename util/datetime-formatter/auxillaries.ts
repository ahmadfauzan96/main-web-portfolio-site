import { formatDateTime } from ".";

/**
 * Formats a date and time in Esperanto locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeEO = (date: string, time: string, tz: string): string =>
  formatDateTime("eo", date, time, tz);
/**
 * Formats a date and time in Ido locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIO = (date: string, time: string, tz: string): string =>
  formatDateTime("io", date, time, tz);
/**
 * Formats a date and time in Interlingua locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIA = (date: string, time: string, tz: string): string =>
  formatDateTime("ia", date, time, tz);
/**
 * Formats a date and time in Interlingue locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIE = (date: string, time: string, tz: string): string =>
  formatDateTime("ie", date, time, tz);
/**
 * Formats a date and time in Volapük locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeVO = (date: string, time: string, tz: string): string =>
  formatDateTime("vo", date, time, tz);
