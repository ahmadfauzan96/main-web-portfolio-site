import { formatDateTime } from ".";

/**
 * Formats a date and time in Fulah locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFF = (date: string, time: string, tz: string): string =>
  formatDateTime("ff", date, time, tz);
/**
 * Formats a date and time in Ewe locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeEE = (date: string, time: string, tz: string): string =>
  formatDateTime("ee", date, time, tz);
/**
 * Formats a date and time in Wolof locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeWO = (date: string, time: string, tz: string): string =>
  formatDateTime("wo", date, time, tz);
/**
 * Formats a date and time in Hausa locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHA = (date: string, time: string, tz: string): string =>
  formatDateTime("ha", date, time, tz);
/**
 * Formats a date and time in Igbo locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIG = (date: string, time: string, tz: string): string =>
  formatDateTime("ig", date, time, tz);
/**
 * Formats a date and time in Yoruba locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeYO = (date: string, time: string, tz: string): string =>
  formatDateTime("yo", date, time, tz);
/**
 * Formats a date and time in Akan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAK = (date: string, time: string, tz: string): string =>
  formatDateTime("ak", date, time, tz);
/**
 * Formats a date and time in Twi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTW = (date: string, time: string, tz: string): string =>
  formatDateTime("tw", date, time, tz);
/**
 * Formats a date and time in Kanuri locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKR = (date: string, time: string, tz: string): string =>
  formatDateTime("kr", date, time, tz);
/**
 * Formats a date and time in Bambara locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBM = (date: string, time: string, tz: string): string =>
  formatDateTime("bm", date, time, tz);
