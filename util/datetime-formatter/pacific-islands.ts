import { formatDateTime } from ".";

/**
 * Formats a date and time in Maori locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMI = (date: string, time: string, tz: string): string =>
  formatDateTime("mi", date, time, tz);
/**
 * Formats a date and time in Tongan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTO = (date: string, time: string, tz: string): string =>
  formatDateTime("to", date, time, tz);
/**
 * Formats a date and time in Samoan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSM = (date: string, time: string, tz: string): string =>
  formatDateTime("sm", date, time, tz);
/**
 * Formats a date and time in Tahitian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeTY = (date: string, time: string, tz: string): string =>
  formatDateTime("ty", date, time, tz);
/**
 * Formats a date and time in Nauru locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNA = (date: string, time: string, tz: string): string =>
  formatDateTime("na", date, time, tz);
/**
 * Formats a date and time in Fiji locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFJ = (date: string, time: string, tz: string): string =>
  formatDateTime("fj", date, time, tz);
/**
 * Formats a date and time in Bislama locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBI = (date: string, time: string, tz: string): string =>
  formatDateTime("bi", date, time, tz);
/**
 * Formats a date and time in Chamorro locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCH = (date: string, time: string, tz: string): string =>
  formatDateTime("ch", date, time, tz);
/**
 * Formats a date and time in Marshallese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMH = (date: string, time: string, tz: string): string =>
  formatDateTime("mh", date, time, tz);
/**
 * Formats a date and time in Ndonga locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNG = (date: string, time: string, tz: string): string =>
  formatDateTime("ng", date, time, tz);
/**
 * Formats a date and time in Hiri Motu locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHO = (date: string, time: string, tz: string): string =>
  formatDateTime("ho", date, time, tz);
/**
 * Formats a date and time in Hawaiian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeHAW = (date: string, time: string, tz: string): string =>
  formatDateTime("haw", date, time, tz);
