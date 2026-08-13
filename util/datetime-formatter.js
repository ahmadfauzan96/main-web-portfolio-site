import { fromZonedTime } from "date-fns-tz";
// const fromZonedTime = (dateTime, tz) => Temporal.PlainDateTime.from(dateTime).toZonedDateTime(tz);

/**
 * Creates configuration options for date and time formatting based on the specified parameters.
 * @param {boolean} hour12 Whether the time is using 12-hour or 24-hour style.
 * @param {string} timeZone IANA time zone identifier.
 */
const configOptions = (hour12, timeZone) => ({
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
  hour: "numeric",
  minute: "2-digit",
  // dateStyle: "full",
  // timeStyle: "full",
  timeZone,
  hour12,
});

/**
 * Determines whether a given locale uses 12-hour time format.
 * @param {string} locale The locale code.
 */
const is12Hour = locale => {
  const { hourCycle, hour12 } = new Intl.DateTimeFormat(locale, {
    timeStyle: "full",
  }).resolvedOptions();
  return hour12 ?? (hourCycle === "h12" || hourCycle === "h11");
};

/**
 * Formats a given date and time according to the specified locale and time zone.
 * @param {string} locale The locale code.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} timeZone IANA time zone identifier.
 */
export const formatDateTime = (locale, date, time, timeZone) =>
  new Intl.DateTimeFormat(locale, configOptions(is12Hour(locale), timeZone)).format(
    fromZonedTime(`${date} ${time}`, timeZone),
  );

// * the non-IANA time zone name is obtained by formatting the date with the "full" or "long" timeStyle
// * and extracting the timeZoneName part from the formatted string
/**
 * Gets the non-IANA time zone name for a given date and time.
 * @param {string} locale The locale code.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} timeZone IANA time zone identifier.
 * @param {boolean} timeStyleIsFull Whether the time style is "long" or "full".
 */
export const nonIANATimeZone = (locale, date, time, timeZone, timeStyleIsFull) =>
  Intl.DateTimeFormat(locale, { timeStyle: timeStyleIsFull ? "full" : "long", timeZone })
    .formatToParts(fromZonedTime(`${date} ${time}`, timeZone))
    .find(({ type }) => type === "timeZoneName")?.value ??
  // * fallback to IANA time zone name if the non-IANA name is not available
  new Intl.DateTimeFormat(locale, { timeZone }).resolvedOptions().timeZone;

// * South East Asian
/**
 * Formats a date and time in Indonesian locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeID = (date, time, tz) => formatDateTime("id", date, time, tz);
export const formatDateTimeJV = (date, time, tz) => formatDateTime("jv", date, time, tz);
export const formatDateTimeSU = (date, time, tz) => formatDateTime("su", date, time, tz);
export const formatDateTimeMS = (date, time, tz) => formatDateTime("ms", date, time, tz);
export const formatDateTimeTL = (date, time, tz) => formatDateTime("tl", date, time, tz);
export const formatDateTimeFIL = (date, time, tz) => formatDateTime("fil", date, time, tz);
export const formatDateTimeVI = (date, time, tz) => formatDateTime("vi", date, time, tz);
export const formatDateTimeTH = (date, time, tz) => formatDateTime("th", date, time, tz);
export const formatDateTimeLO = (date, time, tz) => formatDateTime("lo", date, time, tz);
export const formatDateTimeKM = (date, time, tz) => formatDateTime("km", date, time, tz);
export const formatDateTimeMYU = (date, time, tz) => formatDateTime("my", date, time, tz);
export const formatDateTimeMYZ = (date, time, tz) => formatDateTime("my-Qaag", date, time, tz);
export const formatDateTimeTET = (date, time, tz) => formatDateTime("tet", date, time, tz);

// * East Asian
/**
 * Formats a date and time in Japanese locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeJA = (date, time, tz) =>
  formatDateTime("ja-u-ca-japanese", date, time, tz);
export const formatDateTimeKO = (date, time, tz) => formatDateTime("ko", date, time, tz);
export const formatDateTimeMN = (date, time, tz) => formatDateTime("mn", date, time, tz);
export const formatDateTimeMNC = (date, time, tz) => formatDateTime("mn-Cyrl", date, time, tz);
export const formatDateTimeMNG = (date, time, tz) => formatDateTime("mn-Mong", date, time, tz);
export const formatDateTimeZH = (date, time, tz) => formatDateTime("zh", date, time, tz);
export const formatDateTimeZHS = (date, time, tz) => formatDateTime("zh-Hans", date, time, tz);
export const formatDateTimeZHT = (date, time, tz) => formatDateTime("zh-Hant", date, time, tz);
export const formatDateTimeYUE = (date, time, tz) => formatDateTime("yue", date, time, tz);
export const formatDateTimeNAN = (date, time, tz) => formatDateTime("nan", date, time, tz);
export const formatDateTimeII = (date, time, tz) => formatDateTime("ii", date, time, tz);
export const formatDateTimeZA = (date, time, tz) => formatDateTime("za", date, time, tz);

// * Tibetan and Dzongkha
/**
 * Formats a date and time in Tibetan locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeBO = (date, time, tz) => formatDateTime("bo", date, time, tz);
/**
 * Formats a date and time in Dzongkha locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeDZ = (date, time, tz) => formatDateTime("dz", date, time, tz);

// * South Asian
export const formatDateTimePI = (date, time, tz) => formatDateTime("pi", date, time, tz);
export const formatDateTimeHI = (date, time, tz) => formatDateTime("hi", date, time, tz);
export const formatDateTimeMR = (date, time, tz) => formatDateTime("mr", date, time, tz);
export const formatDateTimeNE = (date, time, tz) => formatDateTime("ne", date, time, tz);
export const formatDateTimeSA = (date, time, tz) => formatDateTime("sa", date, time, tz);
export const formatDateTimeBH = (date, time, tz) => formatDateTime("bh", date, time, tz);
export const formatDateTimeBN = (date, time, tz) => formatDateTime("bn", date, time, tz);
export const formatDateTimeAS = (date, time, tz) => formatDateTime("as", date, time, tz);
export const formatDateTimeMNI = (date, time, tz) => formatDateTime("mni", date, time, tz);
export const formatDateTimePA = (date, time, tz) => formatDateTime("pa", date, time, tz);
export const formatDateTimeGU = (date, time, tz) => formatDateTime("gu", date, time, tz);
export const formatDateTimeOR = (date, time, tz) => formatDateTime("or", date, time, tz);
export const formatDateTimeTA = (date, time, tz) => formatDateTime("ta", date, time, tz);
export const formatDateTimeTE = (date, time, tz) => formatDateTime("te", date, time, tz);
export const formatDateTimeKN = (date, time, tz) => formatDateTime("kn", date, time, tz);
export const formatDateTimeML = (date, time, tz) => formatDateTime("ml", date, time, tz);
export const formatDateTimeSAT = (date, time, tz) => formatDateTime("sat", date, time, tz);
export const formatDateTimeSI = (date, time, tz) => formatDateTime("si", date, time, tz);

// * Central Asian
export const formatDateTimeTR = (date, time, tz) => formatDateTime("tr", date, time, tz);
export const formatDateTimeKU = (date, time, tz) => formatDateTime("ku", date, time, tz);
export const formatDateTimeHY = (date, time, tz) => formatDateTime("hy", date, time, tz);
export const formatDateTimeAZ = (date, time, tz) => formatDateTime("az", date, time, tz);
export const formatDateTimeKA = (date, time, tz) => formatDateTime("ka", date, time, tz);
export const formatDateTimeAV = (date, time, tz) => formatDateTime("av", date, time, tz);
export const formatDateTimeCV = (date, time, tz) => formatDateTime("cv", date, time, tz);
export const formatDateTimeCE = (date, time, tz) => formatDateTime("ce", date, time, tz);
export const formatDateTimeOS = (date, time, tz) => formatDateTime("os", date, time, tz);
export const formatDateTimeTT = (date, time, tz) => formatDateTime("tt", date, time, tz);
export const formatDateTimeKK = (date, time, tz) => formatDateTime("kk", date, time, tz);
export const formatDateTimeKY = (date, time, tz) => formatDateTime("ky", date, time, tz);
export const formatDateTimeTG = (date, time, tz) => formatDateTime("tg", date, time, tz);
export const formatDateTimeTK = (date, time, tz) => formatDateTime("tk", date, time, tz);
export const formatDateTimeUZ = (date, time, tz) => formatDateTime("uz", date, time, tz);
export const formatDateTimeBA = (date, time, tz) => formatDateTime("ba", date, time, tz);

// * African
export const formatDateTimeKR = (date, time, tz) => formatDateTime("kr", date, time, tz);
export const formatDateTimeAF = (date, time, tz) => formatDateTime("af", date, time, tz);
export const formatDateTimeAA = (date, time, tz) => formatDateTime("aa", date, time, tz);
export const formatDateTimeAM = (date, time, tz) => formatDateTime("am", date, time, tz);
export const formatDateTimeTI = (date, time, tz) => formatDateTime("ti", date, time, tz);
export const formatDateTimeOM = (date, time, tz) => formatDateTime("om", date, time, tz);
export const formatDateTimeAK = (date, time, tz) => formatDateTime("ak", date, time, tz);
export const formatDateTimeBM = (date, time, tz) => formatDateTime("bm", date, time, tz);
export const formatDateTimeNY = (date, time, tz) => formatDateTime("ny", date, time, tz);
export const formatDateTimeST = (date, time, tz) => formatDateTime("st", date, time, tz);
export const formatDateTimeTN = (date, time, tz) => formatDateTime("tn", date, time, tz);
export const formatDateTimeSW = (date, time, tz) => formatDateTime("sw", date, time, tz);
export const formatDateTimeSS = (date, time, tz) => formatDateTime("ss", date, time, tz);
export const formatDateTimeSO = (date, time, tz) => formatDateTime("so", date, time, tz);
export const formatDateTimeHZ = (date, time, tz) => formatDateTime("hz", date, time, tz);
export const formatDateTimeEE = (date, time, tz) => formatDateTime("ee", date, time, tz);
export const formatDateTimeFF = (date, time, tz) => formatDateTime("ff", date, time, tz);
export const formatDateTimeKG = (date, time, tz) => formatDateTime("kg", date, time, tz);
export const formatDateTimeLN = (date, time, tz) => formatDateTime("ln", date, time, tz);
export const formatDateTimeLU = (date, time, tz) => formatDateTime("lu", date, time, tz);
export const formatDateTimeRW = (date, time, tz) => formatDateTime("rw", date, time, tz);
export const formatDateTimeRN = (date, time, tz) => formatDateTime("rn", date, time, tz);
export const formatDateTimeWO = (date, time, tz) => formatDateTime("wo", date, time, tz);
export const formatDateTimeHA = (date, time, tz) => formatDateTime("ha", date, time, tz);
export const formatDateTimeIG = (date, time, tz) => formatDateTime("ig", date, time, tz);
export const formatDateTimeYO = (date, time, tz) => formatDateTime("yo", date, time, tz);
export const formatDateTimeXH = (date, time, tz) => formatDateTime("xh", date, time, tz);
export const formatDateTimeZU = (date, time, tz) => formatDateTime("zu", date, time, tz);
export const formatDateTimeKJ = (date, time, tz) => formatDateTime("kj", date, time, tz);
export const formatDateTimeLG = (date, time, tz) => formatDateTime("lg", date, time, tz);
export const formatDateTimeKI = (date, time, tz) => formatDateTime("ki", date, time, tz);
export const formatDateTimeMG = (date, time, tz) => formatDateTime("mg", date, time, tz);
export const formatDateTimeND = (date, time, tz) => formatDateTime("nd", date, time, tz);
export const formatDateTimeNR = (date, time, tz) => formatDateTime("nr", date, time, tz);
export const formatDateTimeSN = (date, time, tz) => formatDateTime("sn", date, time, tz);
export const formatDateTimeTS = (date, time, tz) => formatDateTime("ts", date, time, tz);
export const formatDateTimeTW = (date, time, tz) => formatDateTime("tw", date, time, tz);
export const formatDateTimeVE = (date, time, tz) => formatDateTime("ve", date, time, tz);

// * Indigenous American
export const formatDateTimeIU = (date, time, tz) => formatDateTime("iu", date, time, tz);
export const formatDateTimeIK = (date, time, tz) => formatDateTime("ik", date, time, tz);
export const formatDateTimeOJ = (date, time, tz) => formatDateTime("oj", date, time, tz);
export const formatDateTimeCR = (date, time, tz) => formatDateTime("cr", date, time, tz);
export const formatDateTimeNV = (date, time, tz) => formatDateTime("nv", date, time, tz);
export const formatDateTimeHT = (date, time, tz) => formatDateTime("ht", date, time, tz);
export const formatDateTimeQU = (date, time, tz) => formatDateTime("qu", date, time, tz);
export const formatDateTimeAY = (date, time, tz) => formatDateTime("ay", date, time, tz);
export const formatDateTimeGN = (date, time, tz) => formatDateTime("gn", date, time, tz);

// * Pacific Islands
export const formatDateTimeMI = (date, time, tz) => formatDateTime("mi", date, time, tz);
export const formatDateTimeTO = (date, time, tz) => formatDateTime("to", date, time, tz);
export const formatDateTimeSM = (date, time, tz) => formatDateTime("sm", date, time, tz);
export const formatDateTimeTY = (date, time, tz) => formatDateTime("ty", date, time, tz);
export const formatDateTimeNA = (date, time, tz) => formatDateTime("na", date, time, tz);
export const formatDateTimeFJ = (date, time, tz) => formatDateTime("fj", date, time, tz);
export const formatDateTimeBI = (date, time, tz) => formatDateTime("bi", date, time, tz);
export const formatDateTimeCH = (date, time, tz) => formatDateTime("ch", date, time, tz);
export const formatDateTimeMH = (date, time, tz) => formatDateTime("mh", date, time, tz);
export const formatDateTimeNG = (date, time, tz) => formatDateTime("ng", date, time, tz);
export const formatDateTimeHO = (date, time, tz) => formatDateTime("ho", date, time, tz);
export const formatDateTimeHAW = (date, time, tz) => formatDateTime("haw", date, time, tz);

// * Western European
/**
 * Formats a date and time in English locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeEN = (date, time, tz) => formatDateTime("en", date, time, tz);
export const formatDateTimeGV = (date, time, tz) => formatDateTime("gv", date, time, tz);
export const formatDateTimeGD = (date, time, tz) => formatDateTime("gd", date, time, tz);
export const formatDateTimeCY = (date, time, tz) => formatDateTime("cy", date, time, tz);
export const formatDateTimeKW = (date, time, tz) => formatDateTime("kw", date, time, tz);
export const formatDateTimeGA = (date, time, tz) => formatDateTime("ga", date, time, tz);
export const formatDateTimeLA = (date, time, tz) => formatDateTime("la", date, time, tz);
export const formatDateTimePT = (date, time, tz) => formatDateTime("pt", date, time, tz);
export const formatDateTimePTBR = (date, time, tz) => formatDateTime("pt-BR", date, time, tz);
export const formatDateTimeES = (date, time, tz) => formatDateTime("es", date, time, tz);
export const formatDateTimeESMX = (date, time, tz) => formatDateTime("es-MX", date, time, tz);
export const formatDateTimeESLA = (date, time, tz) => formatDateTime("es-419", date, time, tz);
export const formatDateTimeEU = (date, time, tz) => formatDateTime("eu", date, time, tz);
export const formatDateTimeCA = (date, time, tz) => formatDateTime("ca", date, time, tz);
export const formatDateTimeGL = (date, time, tz) => formatDateTime("gl", date, time, tz);
export const formatDateTimeAN = (date, time, tz) => formatDateTime("an", date, time, tz);
export const formatDateTimeFR = (date, time, tz) => formatDateTime("fr", date, time, tz);
export const formatDateTimeFRBE = (date, time, tz) => formatDateTime("fr-BE", date, time, tz);
export const formatDateTimeFRCH = (date, time, tz) => formatDateTime("fr-CH", date, time, tz);
export const formatDateTimeFRCA = (date, time, tz) => formatDateTime("fr-CA", date, time, tz);
export const formatDateTimeBR = (date, time, tz) => formatDateTime("br", date, time, tz);
export const formatDateTimeCO = (date, time, tz) => formatDateTime("co", date, time, tz);
export const formatDateTimeOC = (date, time, tz) => formatDateTime("oc", date, time, tz);
export const formatDateTimeWA = (date, time, tz) => formatDateTime("wa", date, time, tz);
export const formatDateTimeNL = (date, time, tz) => formatDateTime("nl", date, time, tz);
export const formatDateTimeFY = (date, time, tz) => formatDateTime("fy", date, time, tz);
export const formatDateTimeLB = (date, time, tz) => formatDateTime("lb", date, time, tz);
export const formatDateTimeDE = (date, time, tz) => formatDateTime("de", date, time, tz);
export const formatDateTimeDEAT = (date, time, tz) => formatDateTime("de-AT", date, time, tz);
export const formatDateTimeDECH = (date, time, tz) => formatDateTime("de-CH", date, time, tz);
export const formatDateTimeRM = (date, time, tz) => formatDateTime("rm", date, time, tz);
export const formatDateTimeIT = (date, time, tz) => formatDateTime("it", date, time, tz);
export const formatDateTimeSC = (date, time, tz) => formatDateTime("sc", date, time, tz);
export const formatDateTimeMT = (date, time, tz) => formatDateTime("mt", date, time, tz);

// * Central European
export const formatDateTimeSQ = (date, time, tz) => formatDateTime("sq", date, time, tz);
export const formatDateTimeSL = (date, time, tz) => formatDateTime("sl", date, time, tz);
export const formatDateTimeHR = (date, time, tz) => formatDateTime("hr", date, time, tz);
export const formatDateTimeBS = (date, time, tz) => formatDateTime("bs", date, time, tz);
export const formatDateTimeBSC = (date, time, tz) => formatDateTime("bs-Cyrl", date, time, tz);
export const formatDateTimeBSL = (date, time, tz) => formatDateTime("bs-Latn", date, time, tz);
export const formatDateTimeSR = (date, time, tz) => formatDateTime("sr", date, time, tz);
export const formatDateTimeSRC = (date, time, tz) => formatDateTime("sr-Cyrl", date, time, tz);
export const formatDateTimeSRL = (date, time, tz) => formatDateTime("sr-Latn", date, time, tz);
export const formatDateTimeMK = (date, time, tz) => formatDateTime("mk", date, time, tz);
export const formatDateTimeRO = (date, time, tz) => formatDateTime("ro", date, time, tz);
export const formatDateTimeHU = (date, time, tz) => formatDateTime("hu", date, time, tz);
export const formatDateTimeCS = (date, time, tz) => formatDateTime("cs", date, time, tz);
export const formatDateTimeSK = (date, time, tz) => formatDateTime("sk", date, time, tz);
export const formatDateTimePL = (date, time, tz) => formatDateTime("pl", date, time, tz);

// * Baltics
export const formatDateTimeLV = (date, time, tz) => formatDateTime("lv", date, time, tz);
export const formatDateTimeLT = (date, time, tz) => formatDateTime("lt", date, time, tz);
export const formatDateTimeET = (date, time, tz) => formatDateTime("et", date, time, tz);

// * Eastern European
export const formatDateTimeEL = (date, time, tz) => formatDateTime("el", date, time, tz);
export const formatDateTimeRU = (date, time, tz) => formatDateTime("ru", date, time, tz);
export const formatDateTimeKV = (date, time, tz) => formatDateTime("kv", date, time, tz);
export const formatDateTimeBG = (date, time, tz) => formatDateTime("bg", date, time, tz);
export const formatDateTimeUK = (date, time, tz) => formatDateTime("uk", date, time, tz);
export const formatDateTimeBE = (date, time, tz) => formatDateTime("be", date, time, tz);

// * North European
export const formatDateTimeIS = (date, time, tz) => formatDateTime("is", date, time, tz);
export const formatDateTimeFO = (date, time, tz) => formatDateTime("fo", date, time, tz);
export const formatDateTimeKL = (date, time, tz) => formatDateTime("kl", date, time, tz);
export const formatDateTimeDA = (date, time, tz) => formatDateTime("da", date, time, tz);
export const formatDateTimeSE = (date, time, tz) => formatDateTime("se", date, time, tz);
export const formatDateTimeNO = (date, time, tz) => formatDateTime("no", date, time, tz);
export const formatDateTimeNB = (date, time, tz) => formatDateTime("nb", date, time, tz);
export const formatDateTimeNN = (date, time, tz) => formatDateTime("nn", date, time, tz);
export const formatDateTimeSV = (date, time, tz) => formatDateTime("sv", date, time, tz);
export const formatDateTimeFI = (date, time, tz) => formatDateTime("fi", date, time, tz);

// * Auxillary Languages
/**
 * Formats a date and time in Esperanto locale.
 * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param {string} tz IANA time zone identifier.
 * @return {string} The formatted date and time.
 */
export const formatDateTimeEO = (date, time, tz) => formatDateTime("eo", date, time, tz);
export const formatDateTimeIO = (date, time, tz) => formatDateTime("io", date, time, tz);
export const formatDateTimeIA = (date, time, tz) => formatDateTime("ia", date, time, tz);
export const formatDateTimeIE = (date, time, tz) => formatDateTime("ie", date, time, tz);
export const formatDateTimeVO = (date, time, tz) => formatDateTime("vo", date, time, tz);

// * Right-to-left Languages
export const formatDateTimeAR = (date, time, tz) => formatDateTime("ar-u-nu-arab", date, time, tz);
export const formatDateTimeFA = (date, time, tz) => formatDateTime("fa", date, time, tz);
export const formatDateTimePRS = (date, time, tz) => formatDateTime("prs", date, time, tz);
export const formatDateTimeAE = (date, time, tz) => formatDateTime("ae", date, time, tz);
export const formatDateTimeUR = (date, time, tz) =>
  formatDateTime("ur-u-nu-arabext", date, time, tz);
export const formatDateTimeSD = (date, time, tz) => formatDateTime("sd", date, time, tz);
export const formatDateTimeKS = (date, time, tz) => formatDateTime("ks", date, time, tz);
export const formatDateTimePS = (date, time, tz) => formatDateTime("ps", date, time, tz);
export const formatDateTimeUG = (date, time, tz) => formatDateTime("ug", date, time, tz);
export const formatDateTimeMZN = (date, time, tz) => formatDateTime("mzn", date, time, tz);
export const formatDateTimeCKB = (date, time, tz) => formatDateTime("ckb", date, time, tz);
export const formatDateTimeDV = (date, time, tz) => formatDateTime("dv", date, time, tz);
export const formatDateTimeHE = (date, time, tz) => formatDateTime("he", date, time, tz);
export const formatDateTimeYI = (date, time, tz) => formatDateTime("yi", date, time, tz);
