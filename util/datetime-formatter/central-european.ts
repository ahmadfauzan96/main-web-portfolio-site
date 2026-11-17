import { formatDateTime } from ".";

/**
 * Formats a date and time in Albanian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSQ = (date: string, time: string, tz: string): string =>
  formatDateTime("sq", date, time, tz);
/**
 * Formats a date and time in Slovenian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSL = (date: string, time: string, tz: string): string =>
  formatDateTime("sl", date, time, tz);
/**
 * Formats a date and time in Croatian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHR = (date: string, time: string, tz: string): string =>
  formatDateTime("hr", date, time, tz);
/**
 * Formats a date and time in Bosnian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBS = (date: string, time: string, tz: string): string =>
  formatDateTime("bs", date, time, tz);
/**
 * Formats a date and time in Bosnian (Cyrillic) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBSC = (date: string, time: string, tz: string): string =>
  formatDateTime("bs-Cyrl", date, time, tz);
/**
 * Formats a date and time in Bosnian (Latin) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBSL = (date: string, time: string, tz: string): string =>
  formatDateTime("bs-Latn", date, time, tz);
/**
 * Formats a date and time in Serbian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSR = (date: string, time: string, tz: string): string =>
  formatDateTime("sr", date, time, tz);
/**
 * Formats a date and time in Serbian (Cyrillic) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSRC = (date: string, time: string, tz: string): string =>
  formatDateTime("sr-Cyrl", date, time, tz);
/**
 * Formats a date and time in Serbian (Latin) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSRL = (date: string, time: string, tz: string): string =>
  formatDateTime("sr-Latn", date, time, tz);
/**
 * Formats a date and time in Montenegrin locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCNR = (date: string, time: string, tz: string): string =>
  formatDateTime("cnr", date, time, tz);
/**
 * Formats a date and time in Montenegrin (Cyrillic) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCNRC = (date: string, time: string, tz: string): string =>
  formatDateTime("cnr-Cyrl", date, time, tz);
/**
 * Formats a date and time in Montenegrin (Latin) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCNRL = (date: string, time: string, tz: string): string =>
  formatDateTime("cnr-Latn", date, time, tz);
/**
 * Formats a date and time in Macedonian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMK = (date: string, time: string, tz: string): string =>
  formatDateTime("mk", date, time, tz);
/**
 * Formats a date and time in Romanian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeRO = (date: string, time: string, tz: string): string =>
  formatDateTime("ro", date, time, tz);
/**
 * Formats a date and time in Hungarian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHU = (date: string, time: string, tz: string): string =>
  formatDateTime("hu", date, time, tz);
/**
 * Formats a date and time in Czech locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCS = (date: string, time: string, tz: string): string =>
  formatDateTime("cs", date, time, tz);
/**
 * Formats a date and time in Slovak locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSK = (date: string, time: string, tz: string): string =>
  formatDateTime("sk", date, time, tz);
/**
 * Formats a date and time in Polish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePL = (date: string, time: string, tz: string): string =>
  formatDateTime("pl", date, time, tz);
