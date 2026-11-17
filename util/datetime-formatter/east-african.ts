import { formatDateTime } from ".";

/**
 * Formats a date and time in Amharic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAM = (date: string, time: string, tz: string): string =>
  formatDateTime("am", date, time, tz);
/**
 * Formats a date and time in Tigrinya locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTI = (date: string, time: string, tz: string): string =>
  formatDateTime("ti", date, time, tz);
/**
 * Formats a date and time in Afar locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAA = (date: string, time: string, tz: string): string =>
  formatDateTime("aa", date, time, tz);
/**
 * Formats a date and time in Oromo locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeOM = (date: string, time: string, tz: string): string =>
  formatDateTime("om", date, time, tz);
/**
 * Formats a date and time in Somali locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSO = (date: string, time: string, tz: string): string =>
  formatDateTime("so", date, time, tz);
/**
 * Formats a date and time in Luganda locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLG = (date: string, time: string, tz: string): string =>
  formatDateTime("lg", date, time, tz);
/**
 * Formats a date and time in Kikuyu locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKI = (date: string, time: string, tz: string): string =>
  formatDateTime("ki", date, time, tz);
