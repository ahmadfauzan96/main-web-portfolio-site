import { formatDateTime } from ".";

/**
 * Formats a date and time in Pali locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePI = (date: string, time: string, tz: string): string =>
  formatDateTime("pi", date, time, tz);
/**
 * Formats a date and time in Hindi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHI = (date: string, time: string, tz: string): string =>
  formatDateTime("hi", date, time, tz);
/**
 * Formats a date and time in Marathi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMR = (date: string, time: string, tz: string): string =>
  formatDateTime("mr", date, time, tz);
/**
 * Formats a date and time in Nepali locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNE = (date: string, time: string, tz: string): string =>
  formatDateTime("ne", date, time, tz);
/**
 * Formats a date and time in Sanskrit locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSA = (date: string, time: string, tz: string): string =>
  formatDateTime("sa", date, time, tz);
/**
 * Formats a date and time in Bihari locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBH = (date: string, time: string, tz: string): string =>
  formatDateTime("bh", date, time, tz);
/**
 * Formats a date and time in Bengali locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBN = (date: string, time: string, tz: string): string =>
  formatDateTime("bn", date, time, tz);
/**
 * Formats a date and time in Assamese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAS = (date: string, time: string, tz: string): string =>
  formatDateTime("as", date, time, tz);
/**
 * Formats a date and time in Manipuri locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMNI = (date: string, time: string, tz: string): string =>
  formatDateTime("mni", date, time, tz);
/**
 * Formats a date and time in Punjabi locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePA = (date: string, time: string, tz: string): string =>
  formatDateTime("pa", date, time, tz);
/**
 * Formats a date and time in Gujarati locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGU = (date: string, time: string, tz: string): string =>
  formatDateTime("gu", date, time, tz);
/**
 * Formats a date and time in Odia locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeOR = (date: string, time: string, tz: string): string =>
  formatDateTime("or", date, time, tz);
/**
 * Formats a date and time in Tamil locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTA = (date: string, time: string, tz: string): string =>
  formatDateTime("ta", date, time, tz);
/**
 * Formats a date and time in Telugu locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTE = (date: string, time: string, tz: string): string =>
  formatDateTime("te", date, time, tz);
/**
 * Formats a date and time in Kannada locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKN = (date: string, time: string, tz: string): string =>
  formatDateTime("kn", date, time, tz);
/**
 * Formats a date and time in Malayalam locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeML = (date: string, time: string, tz: string): string =>
  formatDateTime("ml", date, time, tz);
/**
 * Formats a date and time in Santali locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSAT = (date: string, time: string, tz: string): string =>
  formatDateTime("sat", date, time, tz);
/**
 * Formats a date and time in Sinhala locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSI = (date: string, time: string, tz: string): string =>
  formatDateTime("si", date, time, tz);
/**
 * Formats a date and time in Tibetan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBO = (date: string, time: string, tz: string): string =>
  formatDateTime("bo", date, time, tz);
/**
 * Formats a date and time in Dzongkha locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDZ = (date: string, time: string, tz: string): string =>
  formatDateTime("dz", date, time, tz);
