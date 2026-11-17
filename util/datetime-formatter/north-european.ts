import { formatDateTime } from ".";

/**
 * Formats a date and time in Icelandic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIS = (date: string, time: string, tz: string): string =>
  formatDateTime("is", date, time, tz);
/**
 * Formats a date and time in Faroese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFO = (date: string, time: string, tz: string): string =>
  formatDateTime("fo", date, time, tz);
/**
 * Formats a date and time in Greenlandic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKL = (date: string, time: string, tz: string): string =>
  formatDateTime("kl", date, time, tz);
/**
 * Formats a date and time in Danish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDA = (date: string, time: string, tz: string): string =>
  formatDateTime("da", date, time, tz);
/**
 * Formats a date and time in Northern Sámi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSE = (date: string, time: string, tz: string): string =>
  formatDateTime("se", date, time, tz);
/**
 * Formats a date and time in Norwegian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNO = (date: string, time: string, tz: string): string =>
  formatDateTime("no", date, time, tz);
/**
 * Formats a date and time in Norwegian (Bokmål) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNB = (date: string, time: string, tz: string): string =>
  formatDateTime("nb", date, time, tz);
/**
 * Formats a date and time in Norwegian (Nynorsk) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNN = (date: string, time: string, tz: string): string =>
  formatDateTime("nn", date, time, tz);
/**
 * Formats a date and time in Swedish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSV = (date: string, time: string, tz: string): string =>
  formatDateTime("sv", date, time, tz);
/**
 * Formats a date and time in Finnish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFI = (date: string, time: string, tz: string): string =>
  formatDateTime("fi", date, time, tz);
