import { formatDateTime } from ".";

/**
 * Formats a date and time in Japanese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeJA = (date: string, time: string, tz: string): string =>
  formatDateTime("ja-u-ca-japanese", date, time, tz);
/**
 * Formats a date and time in Korean locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKO = (date: string, time: string, tz: string): string =>
  formatDateTime("ko", date, time, tz);
/**
 * Formats a date and time in Mongolian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMN = (date: string, time: string, tz: string): string =>
  formatDateTime("mn", date, time, tz);
/**
 * Formats a date and time in Mongolian (Cyrillic) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMNC = (date: string, time: string, tz: string): string =>
  formatDateTime("mn-Cyrl", date, time, tz);
/**
 * Formats a date and time in Mongolian (Mongolian) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMNG = (date: string, time: string, tz: string): string =>
  formatDateTime("mn-Mong", date, time, tz);
/**
 * Formats a date and time in Chinese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeZH = (date: string, time: string, tz: string): string =>
  formatDateTime("zh", date, time, tz);
/**
 * Formats a date and time in Simplified Chinese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeZHS = (date: string, time: string, tz: string): string =>
  formatDateTime("zh-Hans", date, time, tz);
/**
 * Formats a date and time in Traditional Chinese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeZHT = (date: string, time: string, tz: string): string =>
  formatDateTime("zh-Hant", date, time, tz);
/**
 * Formats a date and time in Cantonese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeYUE = (date: string, time: string, tz: string): string =>
  formatDateTime("yue", date, time, tz);
/**
 * Formats a date and time in Fujianese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNAN = (date: string, time: string, tz: string): string =>
  formatDateTime("nan", date, time, tz);
/**
 * Formats a date and time in Yi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeII = (date: string, time: string, tz: string): string =>
  formatDateTime("ii", date, time, tz);
/**
 * Formats a date and time in Zhuang locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeZA = (date: string, time: string, tz: string): string =>
  formatDateTime("za", date, time, tz);
