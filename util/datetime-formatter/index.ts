import { fromZonedTime } from "date-fns-tz";

/**
 * Creates configuration options for date and time formatting based on the specified parameters.
 * @param hour12 Whether the time is using 12-hour or 24-hour style.
 * @param timeZone IANA time zone identifier.
 * @return Configuration options for date and time formatting.
 */
const configOptions = (hour12: boolean, timeZone: string): Intl.DateTimeFormatOptions => ({
  // year: "numeric",
  // month: "long",
  // day: "numeric",
  // weekday: "long",
  // hour: "numeric",
  // minute: "2-digit",
  dateStyle: "full",
  timeStyle: "full",
  timeZone,
  hour12,
});

/** Determines whether a given locale uses 12-hour time format. */
const is12Hour = (locale: string): boolean => {
  const { hourCycle, hour12 } = new Intl.DateTimeFormat(locale, {
    timeStyle: "full",
  }).resolvedOptions();
  return hour12 ?? (hourCycle === "h12" || hourCycle === "h11");
};

/**
 * Formats a given date and time according to the specified locale and time zone.
 * @param locale The locale code.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param timeZone IANA time zone identifier.
 * @return The formatted date and time.
 */
export const formatDateTime = (
  locale: string,
  date: string,
  time: string,
  timeZone: string,
): string =>
  new Intl.DateTimeFormat(locale, configOptions(is12Hour(locale), timeZone)).format(
    fromZonedTime(`${date} ${time}`, timeZone),
  );

// * the non-IANA time zone name is obtained by formatting the date with the "full" or "long" timeStyle
// * and extracting the timeZoneName part from the formatted string
/**
 * Gets the non-IANA time zone name for a given date and time.
 * @param locale The locale code.
 * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
 * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
 * @param timeZone IANA time zone identifier.
 * @param timeStyleIsFull Whether the time style is "long" or "full".
 * @return The non-IANA time zone name, or the IANA time zone name if the non-IANA name is not available.
 */
export const nonIANATimeZone = (
  locale: string,
  date: string,
  time: string,
  timeZone: string,
  timeStyleIsFull: boolean,
): string =>
  new Intl.DateTimeFormat(locale, { timeStyle: timeStyleIsFull ? "full" : "long", timeZone })
    .formatToParts(fromZonedTime(`${date} ${time}`, timeZone))
    .find(({ type }) => type === "timeZoneName")?.value ??
  // * fallback to IANA time zone name if the non-IANA name is not available
  new Intl.DateTimeFormat(locale, { timeZone }).resolvedOptions().timeZone;

// * South East Asian
export {
  formatDateTimeFIL,
  formatDateTimeID,
  formatDateTimeJV,
  formatDateTimeKM,
  formatDateTimeLO,
  formatDateTimeMS,
  formatDateTimeMY,
  formatDateTimeMYZG,
  formatDateTimeSU,
  formatDateTimeTET,
  formatDateTimeTH,
  formatDateTimeTL,
  formatDateTimeVI,
} from "./south-east-asian";

// * East Asian
export {
  formatDateTimeII,
  formatDateTimeJA,
  formatDateTimeKO,
  formatDateTimeMN,
  formatDateTimeMNC,
  formatDateTimeMNG,
  formatDateTimeNAN,
  formatDateTimeYUE,
  formatDateTimeZA,
  formatDateTimeZH,
  formatDateTimeZHS,
  formatDateTimeZHT,
} from "./east-asian";

// * South Asian
export {
  formatDateTimeAS,
  formatDateTimeBH,
  formatDateTimeBN,
  formatDateTimeBO,
  formatDateTimeDZ,
  formatDateTimeGU,
  formatDateTimeHI,
  formatDateTimeKN,
  formatDateTimeML,
  formatDateTimeMNI,
  formatDateTimeMR,
  formatDateTimeNE,
  formatDateTimeOR,
  formatDateTimePA,
  formatDateTimePI,
  formatDateTimeSA,
  formatDateTimeSAT,
  formatDateTimeSI,
  formatDateTimeTA,
  formatDateTimeTE,
} from "./south-asian";

// * Central Asian
export {
  formatDateTimeAV,
  formatDateTimeAZ,
  formatDateTimeBA,
  formatDateTimeCE,
  formatDateTimeCV,
  formatDateTimeHY,
  formatDateTimeKA,
  formatDateTimeKK,
  formatDateTimeKU,
  formatDateTimeKY,
  formatDateTimeOS,
  formatDateTimeTG,
  formatDateTimeTK,
  formatDateTimeTR,
  formatDateTimeTT,
  formatDateTimeUZ,
} from "./central-asian";

// * Western African
export {
  formatDateTimeAK,
  formatDateTimeBM,
  formatDateTimeEE,
  formatDateTimeFF,
  formatDateTimeHA,
  formatDateTimeIG,
  formatDateTimeKR,
  formatDateTimeTW,
  formatDateTimeWO,
  formatDateTimeYO,
} from "./west-african";

// * Central African
export {
  formatDateTimeKG,
  formatDateTimeLN,
  formatDateTimeLU,
  formatDateTimeRN,
  formatDateTimeRW,
  formatDateTimeSW,
} from "./central-african";

// * Eastern African
export {
  formatDateTimeAA,
  formatDateTimeAM,
  formatDateTimeKI,
  formatDateTimeLG,
  formatDateTimeOM,
  formatDateTimeSO,
  formatDateTimeTI,
} from "./east-african";

// * Southern African
export {
  formatDateTimeAF,
  formatDateTimeHZ,
  formatDateTimeKJ,
  formatDateTimeMG,
  formatDateTimeND,
  formatDateTimeNR,
  formatDateTimeNY,
  formatDateTimeSN,
  formatDateTimeSS,
  formatDateTimeST,
  formatDateTimeTN,
  formatDateTimeTS,
  formatDateTimeVE,
  formatDateTimeXH,
  formatDateTimeZU,
} from "./south-african";

// * Indigenous American
export {
  formatDateTimeAY,
  formatDateTimeCR,
  formatDateTimeGN,
  formatDateTimeHT,
  formatDateTimeIK,
  formatDateTimeIU,
  formatDateTimeNV,
  formatDateTimeOJ,
  formatDateTimeQU,
} from "./indigenous-american";

// * Pacific Islands
export {
  formatDateTimeBI,
  formatDateTimeCH,
  formatDateTimeFJ,
  formatDateTimeHAW,
  formatDateTimeHO,
  formatDateTimeMH,
  formatDateTimeMI,
  formatDateTimeNA,
  formatDateTimeNG,
  formatDateTimeSM,
  formatDateTimeTO,
  formatDateTimeTY,
} from "./pacific-islands";

// * Western European
export {
  formatDateTimeAN,
  formatDateTimeBR,
  formatDateTimeCA,
  formatDateTimeCO,
  formatDateTimeCY,
  formatDateTimeDE,
  formatDateTimeDEAT,
  formatDateTimeDEBE,
  formatDateTimeDECH,
  formatDateTimeEN,
  formatDateTimeENGB,
  formatDateTimeENUS,
  formatDateTimeES,
  formatDateTimeESAR,
  formatDateTimeESBO,
  formatDateTimeESCL,
  formatDateTimeESCO,
  formatDateTimeESCR,
  formatDateTimeESCU,
  formatDateTimeESDO,
  formatDateTimeESEC,
  formatDateTimeESGQ,
  formatDateTimeESGT,
  formatDateTimeESHN,
  formatDateTimeESLA,
  formatDateTimeESMX,
  formatDateTimeESNI,
  formatDateTimeESPA,
  formatDateTimeESPE,
  formatDateTimeESPR,
  formatDateTimeESPY,
  formatDateTimeESSV,
  formatDateTimeESUS,
  formatDateTimeESUY,
  formatDateTimeESVE,
  formatDateTimeEU,
  formatDateTimeFR,
  formatDateTimeFRBE,
  formatDateTimeFRCA,
  formatDateTimeFRCH,
  formatDateTimeFY,
  formatDateTimeGA,
  formatDateTimeGD,
  formatDateTimeGL,
  formatDateTimeGSW,
  formatDateTimeGV,
  formatDateTimeIT,
  formatDateTimeITCH,
  formatDateTimeKW,
  formatDateTimeLA,
  formatDateTimeLB,
  formatDateTimeMT,
  formatDateTimeNL,
  formatDateTimeNLBE,
  formatDateTimeOC,
  formatDateTimePT,
  formatDateTimePTBR,
  formatDateTimeRM,
  formatDateTimeSC,
  formatDateTimeWA,
} from "./west-european";

// * Central European
export {
  formatDateTimeBS,
  formatDateTimeBSC,
  formatDateTimeBSL,
  formatDateTimeCNR,
  formatDateTimeCNRC,
  formatDateTimeCNRL,
  formatDateTimeCS,
  formatDateTimeHR,
  formatDateTimeHU,
  formatDateTimeMK,
  formatDateTimePL,
  formatDateTimeRO,
  formatDateTimeSK,
  formatDateTimeSL,
  formatDateTimeSQ,
  formatDateTimeSR,
  formatDateTimeSRC,
  formatDateTimeSRL,
} from "./central-european";

// * Baltics
export { formatDateTimeET, formatDateTimeLT, formatDateTimeLV } from "./baltics";

// * Eastern European
export {
  formatDateTimeBE,
  formatDateTimeBG,
  formatDateTimeEL,
  formatDateTimeKV,
  formatDateTimeRU,
  formatDateTimeUK,
} from "./east-european";

// * Northern European
export {
  formatDateTimeDA,
  formatDateTimeFI,
  formatDateTimeFO,
  formatDateTimeIS,
  formatDateTimeKL,
  formatDateTimeNB,
  formatDateTimeNN,
  formatDateTimeNO,
  formatDateTimeSE,
  formatDateTimeSV,
} from "./north-european";

// * Auxillary Languages
export {
  formatDateTimeEO,
  formatDateTimeIA,
  formatDateTimeIE,
  formatDateTimeIO,
  formatDateTimeVO,
} from "./auxillaries";

// * Right-to-left Languages
export {
  formatDateTimeAE,
  formatDateTimeAR,
  formatDateTimeARAE,
  formatDateTimeARBH,
  formatDateTimeARDJ,
  formatDateTimeARDZ,
  formatDateTimeAREG,
  formatDateTimeAREH,
  formatDateTimeARER,
  formatDateTimeARIQ,
  formatDateTimeARJO,
  formatDateTimeARKM,
  formatDateTimeARKW,
  formatDateTimeARLB,
  formatDateTimeARLY,
  formatDateTimeARMA,
  formatDateTimeARMR,
  formatDateTimeAROM,
  formatDateTimeARPS,
  formatDateTimeARQA,
  formatDateTimeARSD,
  formatDateTimeARSA,
  formatDateTimeARSO,
  formatDateTimeARSS,
  formatDateTimeARSY,
  formatDateTimeARTD,
  formatDateTimeARTN,
  formatDateTimeARYE,
  formatDateTimeCKB,
  formatDateTimeDV,
  formatDateTimeFA,
  formatDateTimeHE,
  formatDateTimeKS,
  formatDateTimeMZN,
  formatDateTimePRS,
  formatDateTimePS,
  formatDateTimeSD,
  formatDateTimeUG,
  formatDateTimeUR,
  formatDateTimeYI,
} from "./right-to-left";
