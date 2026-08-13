import { fromZonedTime } from "date-fns-tz";
import { PORTFOLIOS } from "@/data";
import Portfolio from "./portfolio";

/**
 * @param {{locale: string, number: number}} props
 */
export default function PortfolioList({ locale, number }) {
  /**
   * Converts a date and time to milliseconds based on the specified time zone.
   * @param {string} date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
   * @param {string} time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
   * @param {string} timeZone IANA time zone identifier.
   */
  const dateInMilliseconds = (date, time, timeZone) =>
    fromZonedTime(`${date} ${time}`, timeZone).getTime();

  return PORTFOLIOS.sort(
    (
      {
        establishedDate: olderDate,
        establishedTime: olderTime,
        establishedTimeZone: olderTimeZone,
      },
      {
        establishedDate: newerDate,
        establishedTime: newerTime,
        establishedTimeZone: newerTimeZone,
      },
    ) =>
      dateInMilliseconds(newerDate, newerTime, newerTimeZone) -
      dateInMilliseconds(olderDate, olderTime, olderTimeZone),
  )
    .slice(0, number)
    .map(portfolio => (
      <Portfolio
        key={portfolio.id}
        date={portfolio.establishedDate}
        time={portfolio.establishedTime}
        timeZone={portfolio.establishedTimeZone}
        locale={locale}
        title={
          locale === "id"
            ? portfolio.titleID
            : locale === "eo"
              ? portfolio.titleEO
              : locale === "ja"
                ? portfolio.titleJA
                : portfolio.titleEN
        }
        description={
          locale === "id"
            ? portfolio.descriptionID
            : locale === "eo"
              ? portfolio.descriptionEO
              : locale === "ja"
                ? portfolio.descriptionJA
                : portfolio.descriptionEN
        }
        {...portfolio}
      />
    ));
}
