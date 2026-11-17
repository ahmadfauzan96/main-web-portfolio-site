import { formatDateTime } from ".";

/**
 * Formats a date and time in Nyanja locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNY = (date: string, time: string, tz: string): string =>
  formatDateTime("ny", date, time, tz);
/**
 * Formats a date and time in Herero locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHZ = (date: string, time: string, tz: string): string =>
  formatDateTime("hz", date, time, tz);
/**
 * Formats a date and time in Kwanyama locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKJ = (date: string, time: string, tz: string): string =>
  formatDateTime("kj", date, time, tz);
/**
 * Formats a date and time in Xhosa locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeXH = (date: string, time: string, tz: string): string =>
  formatDateTime("xh", date, time, tz);
/**
 * Formats a date and time in Zulu locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeZU = (date: string, time: string, tz: string): string =>
  formatDateTime("zu", date, time, tz);
/**
 * Formats a date and time in Northern Sotho locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeST = (date: string, time: string, tz: string): string =>
  formatDateTime("st", date, time, tz);
/**
 * Formats a date and time in Tswana locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTN = (date: string, time: string, tz: string): string =>
  formatDateTime("tn", date, time, tz);
/**
 * Formats a date and time in Siswati locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSS = (date: string, time: string, tz: string): string =>
  formatDateTime("ss", date, time, tz);
/**
 * Formats a date and time in Northern Ndebele locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeND = (date: string, time: string, tz: string): string =>
  formatDateTime("nd", date, time, tz);
/**
 * Formats a date and time in Southern Ndebele locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNR = (date: string, time: string, tz: string): string =>
  formatDateTime("nr", date, time, tz);
/**
 * Formats a date and time in Shona locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSN = (date: string, time: string, tz: string): string =>
  formatDateTime("sn", date, time, tz);
/**
 * Formats a date and time in Tsonga locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTS = (date: string, time: string, tz: string): string =>
  formatDateTime("ts", date, time, tz);
/**
 * Formats a date and time in Venda locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeVE = (date: string, time: string, tz: string): string =>
  formatDateTime("ve", date, time, tz);
/**
 * Formats a date and time in Afrikaans locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAF = (date: string, time: string, tz: string): string =>
  formatDateTime("af", date, time, tz);
/**
 * Formats a date and time in Malagasy locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMG = (date: string, time: string, tz: string): string =>
  formatDateTime("mg", date, time, tz);
