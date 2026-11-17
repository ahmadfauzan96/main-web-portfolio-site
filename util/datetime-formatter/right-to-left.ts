import { formatDateTime } from ".";

/**
 * Formats a date and time in Arabic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAR = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-u-nu-arab", date, time, tz);
/**
 * Formats a date and time in Arabic (United Arab Emirates) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARAE = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-AE", date, time, tz);
/**
 * Formats a date and time in Arabic (Oman) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAROM = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-OM", date, time, tz);
/**
 * Formats a date and time in Arabic (Qatar) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARQA = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-QA", date, time, tz);
/**
 * Formats a date and time in Arabic (Bahrain) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARBH = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-BH", date, time, tz);
/**
 * Formats a date and time in Arabic (Kuwait) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARKW = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-KW", date, time, tz);
/**
 * Formats a date and time in Arabic (Saudi Arabia) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARSA = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-SA", date, time, tz);
/**
 * Formats a date and time in Arabic (Yemen) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARYE = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-YE", date, time, tz);
/**
 * Formats a date and time in Arabic (Palestine) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARPS = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-PS", date, time, tz);
/**
 * Formats a date and time in Arabic (Lebanon) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARLB = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-LB", date, time, tz);
/**
 * Formats a date and time in Arabic (Syria) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARSY = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-SY", date, time, tz);
/**
 * Formats a date and time in Arabic (Jordan) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARJO = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-JO", date, time, tz);
/**
 * Formats a date and time in Arabic (Iraq) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARIQ = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-IQ", date, time, tz);
/**
 * Formats a date and time in Arabic (Egypt) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAREG = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-EG", date, time, tz);
/**
 * Formats a date and time in Arabic (Libya) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARLY = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-LY", date, time, tz);
/**
 * Formats a date and time in Arabic (Tunisia) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARTN = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-TN", date, time, tz);
/**
 * Formats a date and time in Arabic (Algeria) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARDZ = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-DZ", date, time, tz);
/**
 * Formats a date and time in Arabic (Morocco) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARMA = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-MA", date, time, tz);
/**
 * Formats a date and time in Arabic (Western Sahara) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAREH = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-EH", date, time, tz);
/**
 * Formats a date and time in Arabic (Mauritania) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARMR = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-MR", date, time, tz);
/**
 * Formats a date and time in Arabic (Chad) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARTD = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-TD", date, time, tz);
/**
 * Formats a date and time in Arabic (Sudan) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARSD = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-SD", date, time, tz);
/**
 * Formats a date and time in Arabic (South Sudan) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARSS = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-SS", date, time, tz);
/**
 * Formats a date and time in Arabic (Djibouti) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARDJ = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-DJ", date, time, tz);
/**
 * Formats a date and time in Arabic (Eritrea) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARER = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-ER", date, time, tz);
/**
 * Formats a date and time in Arabic (Somalia) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARSO = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-SO", date, time, tz);
/**
 * Formats a date and time in Arabic (Comoros) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeARKM = (date: string, time: string, tz: string): string =>
  formatDateTime("ar-KM", date, time, tz);
/**
 * Formats a date and time in Persian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFA = (date: string, time: string, tz: string): string =>
  formatDateTime("fa", date, time, tz);
/**
 * Formats a date and time in Persian (Afghanistan) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePRS = (date: string, time: string, tz: string): string =>
  formatDateTime("prs", date, time, tz);
/**
 * Formats a date and time in Avestan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAE = (date: string, time: string, tz: string): string =>
  formatDateTime("ae", date, time, tz);
/**
 * Formats a date and time in Urdu locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeUR = (date: string, time: string, tz: string): string =>
  formatDateTime("ur-u-nu-arabext", date, time, tz);
/**
 * Formats a date and time in Sindhi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSD = (date: string, time: string, tz: string): string =>
  formatDateTime("sd", date, time, tz);
/**
 * Formats a date and time in Kashmir locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKS = (date: string, time: string, tz: string): string =>
  formatDateTime("ks", date, time, tz);
/**
 * Formats a date and time in Pashto locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePS = (date: string, time: string, tz: string): string =>
  formatDateTime("ps", date, time, tz);
/**
 * Formats a date and time in Uyghur locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeUG = (date: string, time: string, tz: string): string =>
  formatDateTime("ug", date, time, tz);
/**
 * Formats a date and time in Mazanderani locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMZN = (date: string, time: string, tz: string): string =>
  formatDateTime("mzn", date, time, tz);
/**
 * Formats a date and time in Central Kurdish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCKB = (date: string, time: string, tz: string): string =>
  formatDateTime("ckb", date, time, tz);
/**
 * Formats a date and time in Divehi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDV = (date: string, time: string, tz: string): string =>
  formatDateTime("dv", date, time, tz);
/**
 * Formats a date and time in Hebrew locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHE = (date: string, time: string, tz: string): string =>
  formatDateTime("he", date, time, tz);
/**
 * Formats a date and time in Yiddish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeYI = (date: string, time: string, tz: string): string =>
  formatDateTime("yi", date, time, tz);
