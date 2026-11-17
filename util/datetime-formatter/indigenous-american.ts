import { formatDateTime } from ".";

/**
 * Formats a date and time in Inuktitut locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIU = (date: string, time: string, tz: string): string =>
  formatDateTime("iu", date, time, tz);
/**
 * Formats a date and time in Inupiaq locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIK = (date: string, time: string, tz: string): string =>
  formatDateTime("ik", date, time, tz);
/**
 * Formats a date and time in Anishinaabe locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeOJ = (date: string, time: string, tz: string): string =>
  formatDateTime("oj", date, time, tz);
/**
 * Formats a date and time in Cree locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCR = (date: string, time: string, tz: string): string =>
  formatDateTime("cr", date, time, tz);
/**
 * Formats a date and time in Navajo locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNV = (date: string, time: string, tz: string): string =>
  formatDateTime("nv", date, time, tz);
/**
 * Formats a date and time in Haitian Creole locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHT = (date: string, time: string, tz: string): string =>
  formatDateTime("ht", date, time, tz);
/**
 * Formats a date and time in Quechua locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeQU = (date: string, time: string, tz: string): string =>
  formatDateTime("qu", date, time, tz);
/**
 * Formats a date and time in Aymara locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAY = (date: string, time: string, tz: string): string =>
  formatDateTime("ay", date, time, tz);
/**
 * Formats a date and time in Guarani locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGN = (date: string, time: string, tz: string): string =>
  formatDateTime("gn", date, time, tz);
