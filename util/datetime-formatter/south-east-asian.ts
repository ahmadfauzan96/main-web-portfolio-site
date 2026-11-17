import { formatDateTime } from ".";

/**
 * Formats a date and time in Indonesian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeID = (date: string, time: string, tz: string): string =>
  formatDateTime("id", date, time, tz);
/**
 * Formats a date and time in Javanese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeJV = (date: string, time: string, tz: string): string =>
  formatDateTime("jv", date, time, tz);
/**
 * Formats a date and time in Sundanese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSU = (date: string, time: string, tz: string): string =>
  formatDateTime("su", date, time, tz);
/**
 * Formats a date and time in Malay locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMS = (date: string, time: string, tz: string): string =>
  formatDateTime("ms", date, time, tz);
/**
 * Formats a date and time in Tagalog locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTL = (date: string, time: string, tz: string): string =>
  formatDateTime("tl", date, time, tz);
/**
 * Formats a date and time in Filipino locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFIL = (date: string, time: string, tz: string): string =>
  formatDateTime("fil", date, time, tz);
/**
 * Formats a date and time in Vietnamese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeVI = (date: string, time: string, tz: string): string =>
  formatDateTime("vi", date, time, tz);
/**
 * Formats a date and time in Thai locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTH = (date: string, time: string, tz: string): string =>
  formatDateTime("th-u-ca-buddhist", date, time, tz);
/**
 * Formats a date and time in Lao locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLO = (date: string, time: string, tz: string): string =>
  formatDateTime("lo-u-ca-buddhist", date, time, tz);
/**
 * Formats a date and time in Khmer locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKM = (date: string, time: string, tz: string): string =>
  formatDateTime("km", date, time, tz);
/**
 * Formats a date and time in Burmese (Unicode) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMY = (date: string, time: string, tz: string): string =>
  formatDateTime("my", date, time, tz);
/**
 * Formats a date and time in Burmese (Zawgyi) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMYZG = (date: string, time: string, tz: string): string =>
  formatDateTime("my-Qaag", date, time, tz);
/**
 * Formats a date and time in Tetun locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTET = (date: string, time: string, tz: string): string =>
  formatDateTime("tet", date, time, tz);
