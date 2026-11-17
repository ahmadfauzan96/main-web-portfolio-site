import type { JSX } from "react";
import { getTranslations } from "next-intl/server";
import { formatDateTime, formatDateTimeJA, nonIANATimeZone } from "@/util/datetime-formatter";
import { direction } from "@/util/text-direction-setter";
import ExternalLinkIcon from "@/icons/external-link-icon";
import ClockIcon from "@/icons/clock-icon";
import styles from "./portfolio.module.css";

interface PortfolioProps {
  /** The URL of the portfolio. */
  link: string;
  /** The URL of the source code for the portfolio. */
  sourceCode: string;
  /** The tools used in the portfolio. */
  tools: string[];
  /** The date when the portfolio was created. */
  date: string;
  /** The time when the portfolio was created. */
  time: string;
  /** The time zone of the portfolio creation. */
  timeZone: string;
  /** The locale for formatting. */
  locale: string;
  /** The title of the portfolio. */
  title: string;
  /** The description of the portfolio. */
  description: string;
}

export default async function Portfolio({
  link,
  sourceCode,
  tools,
  date,
  time,
  timeZone,
  locale,
  title,
  description,
}: PortfolioProps): Promise<JSX.Element> {
  const s = await getTranslations("portfolio.sourceCode");
  const dateTimeFull: string =
    locale === "ja"
      ? formatDateTimeJA(date, time, timeZone)
      : formatDateTime(locale, date, time, timeZone);

  return (
    <div className={styles.container} dir={direction(locale)}>
      <h3 className={styles.title}>
        <a href={link} target="_blank">
          {title} <ExternalLinkIcon dir={direction(locale)} />
        </a>
      </h3>
      <p className={styles.datetime}>
        <time dateTime={dateTimeFull}>{dateTimeFull}</time>
      </p>
      <p className={styles.datetime}>
        <ClockIcon /> {timeZone} ({nonIANATimeZone(locale, date, time, timeZone, false)} |{" "}
        {nonIANATimeZone(locale, date, time, timeZone, true)})
      </p>
      <p className={styles.description} dangerouslySetInnerHTML={{ __html: description }} />
      <p className={styles.tools} dir="ltr">
        {tools.map<JSX.Element>((tool: string) => (
          <span key={tool} className={styles.tool}>
            {tool}
          </span>
        ))}
      </p>
      {sourceCode && sourceCode !== "" && (
        <p className={styles["source-code"]}>
          <a href={sourceCode} target="_blank">
            {s("link")} <ExternalLinkIcon dir={direction(locale)} />
          </a>
        </p>
      )}
    </div>
  );
}
