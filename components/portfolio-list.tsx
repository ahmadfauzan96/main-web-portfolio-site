import type { JSX } from "react";
import { fromZonedTime } from "date-fns-tz";
import type { PortfolioObject } from "@/types";
import { PORTFOLIOS } from "@/data";
import Portfolio from "./portfolio";

interface PortfolioListProps {
  locale: string;
  number?: number;
}

export default function PortfolioList({ locale, number }: PortfolioListProps): JSX.Element[] {
  /**
   * Converts a date and time to milliseconds based on the specified time zone.
   * @param date Format: "yyyy-mm-dd", "yyyy/mm/dd", "yyyy-m-d", or "yyyy/m/d".
   * @param time Format: "hh:mm", "hh:m", "h:mm", or "h:m".
   * @param timeZone IANA time zone identifier.
   */
  const dateInMilliseconds = (date: string, time: string, timeZone: string): number =>
    fromZonedTime(`${date} ${time}`, timeZone).getTime();

  return PORTFOLIOS.sort(
    (
      {
        establishedDate: olderDate,
        establishedTime: olderTime,
        establishedTimeZone: olderTimeZone,
      }: PortfolioObject,
      {
        establishedDate: newerDate,
        establishedTime: newerTime,
        establishedTimeZone: newerTimeZone,
      }: PortfolioObject,
    ): number =>
      dateInMilliseconds(newerDate, newerTime, newerTimeZone) -
      dateInMilliseconds(olderDate, olderTime, olderTimeZone),
  )
    .slice(0, number)
    .map<JSX.Element>((portfolio: PortfolioObject) => (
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
