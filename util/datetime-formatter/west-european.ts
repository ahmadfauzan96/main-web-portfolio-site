import { formatDateTime } from ".";

/**
 * Formats a date and time in English locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeEN = (date: string, time: string, tz: string): string =>
  formatDateTime("en", date, time, tz);
/**
 * Formats a date and time in English (United States) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeENUS = (date: string, time: string, tz: string): string =>
  formatDateTime("en-US", date, time, tz);
/**
 * Formats a date and time in English (Great Britain) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeENGB = (date: string, time: string, tz: string): string =>
  formatDateTime("en-GB", date, time, tz);
/**
 * Formats a date and time in Manx Gaelic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGV = (date: string, time: string, tz: string): string =>
  formatDateTime("gv", date, time, tz);
/**
 * Formats a date and time in Scottish Gaelic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGD = (date: string, time: string, tz: string): string =>
  formatDateTime("gd", date, time, tz);
/**
 * Formats a date and time in Welsh locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCY = (date: string, time: string, tz: string): string =>
  formatDateTime("cy", date, time, tz);
/**
 * Formats a date and time in Kornish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeKW = (date: string, time: string, tz: string): string =>
  formatDateTime("kw", date, time, tz);
/**
 * Formats a date and time in Irish Gaelic locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGA = (date: string, time: string, tz: string): string =>
  formatDateTime("ga", date, time, tz);
/**
 * Formats a date and time in Latin locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLA = (date: string, time: string, tz: string): string =>
  formatDateTime("la", date, time, tz);
/**
 * Formats a date and time in Portuguese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePT = (date: string, time: string, tz: string): string =>
  formatDateTime("pt", date, time, tz);
/**
 * Formats a date and time in Portuguese (Brasil) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimePTBR = (date: string, time: string, tz: string): string =>
  formatDateTime("pt-BR", date, time, tz);
/**
 * Formats a date and time in Spanish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeES = (date: string, time: string, tz: string): string =>
  formatDateTime("es", date, time, tz);
/**
 * Formats a date and time in Spanish (United States) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESUS = (date: string, time: string, tz: string): string =>
  formatDateTime("es-US", date, time, tz);
/**
 * Formats a date and time in Spanish (Mexico) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESMX = (date: string, time: string, tz: string): string =>
  formatDateTime("es-MX", date, time, tz);
/**
 * Formats a date and time in Spanish (Puerto Rico) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESPR = (date: string, time: string, tz: string): string =>
  formatDateTime("es-PR", date, time, tz);
/**
 * Formats a date and time in Spanish (Cuba) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESCU = (date: string, time: string, tz: string): string =>
  formatDateTime("es-CU", date, time, tz);
/**
 * Formats a date and time in Spanish (Panama) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESPA = (date: string, time: string, tz: string): string =>
  formatDateTime("es-PA", date, time, tz);
/**
 * Formats a date and time in Spanish (Nicaragua) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESNI = (date: string, time: string, tz: string): string =>
  formatDateTime("es-NI", date, time, tz);
/**
 * Formats a date and time in Spanish (Honduras) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESHN = (date: string, time: string, tz: string): string =>
  formatDateTime("es-HN", date, time, tz);
/**
 * Formats a date and time in Spanish (Costa Rica) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESCR = (date: string, time: string, tz: string): string =>
  formatDateTime("es-CR", date, time, tz);
/**
 * Formats a date and time in Spanish (El Salvador) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESSV = (date: string, time: string, tz: string): string =>
  formatDateTime("es-SV", date, time, tz);
/**
 * Formats a date and time in Spanish (Dominica) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESDO = (date: string, time: string, tz: string): string =>
  formatDateTime("es-DO", date, time, tz);
/**
 * Formats a date and time in Spanish (Guatemala) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESGT = (date: string, time: string, tz: string): string =>
  formatDateTime("es-GT", date, time, tz);
/**
 * Formats a date and time in Spanish (Argentina) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESAR = (date: string, time: string, tz: string): string =>
  formatDateTime("es-AR", date, time, tz);
/**
 * Formats a date and time in Spanish (Ecuador) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESEC = (date: string, time: string, tz: string): string =>
  formatDateTime("es-EC", date, time, tz);
/**
 * Formats a date and time in Spanish (Peru) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESPE = (date: string, time: string, tz: string): string =>
  formatDateTime("es-PE", date, time, tz);
/**
 * Formats a date and time in Spanish (Venezuela) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESVE = (date: string, time: string, tz: string): string =>
  formatDateTime("es-VE", date, time, tz);
/**
 * Formats a date and time in Spanish (Bolivia) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESBO = (date: string, time: string, tz: string): string =>
  formatDateTime("es-BO", date, time, tz);
/**
 * Formats a date and time in Spanish (Chile) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESCL = (date: string, time: string, tz: string): string =>
  formatDateTime("es-CL", date, time, tz);
/**
 * Formats a date and time in Spanish (Colombia) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESCO = (date: string, time: string, tz: string): string =>
  formatDateTime("es-CO", date, time, tz);
/**
 * Formats a date and time in Spanish (Paraguay) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESPY = (date: string, time: string, tz: string): string =>
  formatDateTime("es-PY", date, time, tz);
/**
 * Formats a date and time in Spanish (Uruguay) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESUY = (date: string, time: string, tz: string): string =>
  formatDateTime("es-UY", date, time, tz);
/**
 * Formats a date and time in Spanish (Latin America) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESLA = (date: string, time: string, tz: string): string =>
  formatDateTime("es-419", date, time, tz);
/**
 * Formats a date and time in Spanish (Equatorial Guinea) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeESGQ = (date: string, time: string, tz: string): string =>
  formatDateTime("es-GQ", date, time, tz);
/**
 * Formats a date and time in Basque locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeEU = (date: string, time: string, tz: string): string =>
  formatDateTime("eu", date, time, tz);
/**
 * Formats a date and time in Catalan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCA = (date: string, time: string, tz: string): string =>
  formatDateTime("ca", date, time, tz);
/**
 * Formats a date and time in Galician locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGL = (date: string, time: string, tz: string): string =>
  formatDateTime("gl", date, time, tz);
/**
 * Formats a date and time in Aragonese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeAN = (date: string, time: string, tz: string): string =>
  formatDateTime("an", date, time, tz);
/**
 * Formats a date and time in French locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFR = (date: string, time: string, tz: string): string =>
  formatDateTime("fr", date, time, tz);
/**
 * Formats a date and time in French (Belgium) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFRBE = (date: string, time: string, tz: string): string =>
  formatDateTime("fr-BE", date, time, tz);
/**
 * Formats a date and time in French (Switzerland) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFRCH = (date: string, time: string, tz: string): string =>
  formatDateTime("fr-CH", date, time, tz);
/**
 * Formats a date and time in French (Canada) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFRCA = (date: string, time: string, tz: string): string =>
  formatDateTime("fr-CA", date, time, tz);
/**
 * Formats a date and time in Breton locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeBR = (date: string, time: string, tz: string): string =>
  formatDateTime("br", date, time, tz);
/**
 * Formats a date and time in Corsican locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeCO = (date: string, time: string, tz: string): string =>
  formatDateTime("co", date, time, tz);
/**
 * Formats a date and time in Occitan locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeOC = (date: string, time: string, tz: string): string =>
  formatDateTime("oc", date, time, tz);
/**
 * Formats a date and time in Walloon locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeWA = (date: string, time: string, tz: string): string =>
  formatDateTime("wa", date, time, tz);
/**
 * Formats a date and time in Dutch locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNL = (date: string, time: string, tz: string): string =>
  formatDateTime("nl", date, time, tz);
/**
 * Formats a date and time in Dutch (Belgium) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeNLBE = (date: string, time: string, tz: string): string =>
  formatDateTime("nl-BE", date, time, tz);
/**
 * Formats a date and time in Western Frisian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeFY = (date: string, time: string, tz: string): string =>
  formatDateTime("fy", date, time, tz);
/**
 * Formats a date and time in Luxembourgish locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeLB = (date: string, time: string, tz: string): string =>
  formatDateTime("lb", date, time, tz);
/**
 * Formats a date and time in German locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDE = (date: string, time: string, tz: string): string =>
  formatDateTime("de", date, time, tz);
/**
 * Formats a date and time in German (Austria) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDEAT = (date: string, time: string, tz: string): string =>
  formatDateTime("de-AT", date, time, tz);
/**
 * Formats a date and time in German (Switzerland) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDECH = (date: string, time: string, tz: string): string =>
  formatDateTime("de-CH", date, time, tz);
/**
 * Formats a date and time in German (Belgium) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeDEBE = (date: string, time: string, tz: string): string =>
  formatDateTime("de-BE", date, time, tz);
/**
 * Formats a date and time in Swiss German locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeGSW = (date: string, time: string, tz: string): string =>
  formatDateTime("gsw", date, time, tz);
/**
 * Formats a date and time in Romansh locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeRM = (date: string, time: string, tz: string): string =>
  formatDateTime("rm", date, time, tz);
/**
 * Formats a date and time in Italian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeIT = (date: string, time: string, tz: string): string =>
  formatDateTime("it", date, time, tz);
/**
 * Formats a date and time in Italian (Switzerland) locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeITCH = (date: string, time: string, tz: string): string =>
  formatDateTime("it-CH", date, time, tz);
/**
 * Formats a date and time in Sardinian locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeSC = (date: string, time: string, tz: string): string =>
  formatDateTime("sc", date, time, tz);
/**
 * Formats a date and time in Maltese locale.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param tz IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTimeMT = (date: string, time: string, tz: string): string =>
  formatDateTime("mt", date, time, tz);
