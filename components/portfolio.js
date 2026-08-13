import { getTranslations } from "next-intl/server";
import { formatDateTime, formatDateTimeJA, nonIANATimeZone } from "@/util/datetime-formatter";
import { direction } from "@/util/text-direction-setter";
import ExternalLinkIcon from "@/icons/external-link-icon";
import ClockIcon from "@/icons/clock-icon";
import styles from "./portfolio.module.css";

/**
 * @typedef {Object} PortfolioProps
 * @property {string} link - The URL of the portfolio.
 * @property {string} sourceCode - The URL of the source code for the portfolio.
 * @property {string[]} tools - The tools used in the portfolio.
 * @property {string} date - The date when the portfolio was created.
 * @property {string} time - The time when the portfolio was created.
 * @property {string} timeZone - The time zone of the portfolio creation.
 * @property {string} locale - The locale for formatting.
 * @property {string} title - The title of the portfolio.
 * @property {string} description - The description of the portfolio.
 */
/**
 * @param {PortfolioProps} props
 */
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
}) {
  const s = await getTranslations("sourceCode");
  const dateTimeFull =
    (locale === "ja"
      ? formatDateTimeJA(date, time, timeZone)
      : formatDateTime(locale, date, time, timeZone)) +
    " " +
    nonIANATimeZone(locale, date, time, timeZone, true);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        <a href={link} target="_blank">
          {title} <ExternalLinkIcon dir={direction(locale)} />
        </a>
      </h3>
      <p className={styles.datetime} dir={direction(locale)}>
        <time dateTime={dateTimeFull}>{dateTimeFull}</time>
      </p>
      <p className={styles.datetime} dir={direction(locale)}>
        <ClockIcon /> {timeZone} ({nonIANATimeZone(locale, date, time, timeZone, false)})
      </p>
      <p className={styles.description} dangerouslySetInnerHTML={{ __html: description }} />
      <p className={styles.tools}>
        {tools.map(tool => (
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
