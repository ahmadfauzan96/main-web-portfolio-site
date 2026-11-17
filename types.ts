import type { CSSProperties } from "react";

export interface Language {
  title: string;
  value: string;
}

export interface Skills {
  [skills: string]: string[];
}

export interface PortfolioObject {
  /** The id of the portfolio. */
  id: string;
  /** The URL of the portfolio. */
  link: string;
  /** The URL of the source code for the portfolio. */
  sourceCode: string;
  /** The tools used in the portfolio. */
  tools: string[];
  /** The date when the portfolio was created. Format: yyyy-mm-dd || yyyy/mm/dd || yyyy-m-d || yyyy/m/d */
  establishedDate: string;
  /** The time when the portfolio was created. Format: hh:mm || h:mm */
  establishedTime: string;
  /** The time zone of the portfolio creation. */
  establishedTimeZone: string;
  /** The English title of the portfolio. */
  titleEN: string;
  /** The Esperanto title of the portfolio. */
  titleEO: string;
  /** The Indonesian title of the portfolio. */
  titleID: string;
  /** The Japanese title of the portfolio. */
  titleJA: string;
  /** The English description of the portfolio. */
  descriptionEN: string;
  /** The Esperanto description of the portfolio. */
  descriptionEO: string;
  /** The Indonesian description of the portfolio. */
  descriptionID: string;
  /** The Japanese description of the portfolio. */
  descriptionJA: string;
}

export interface ExcerptObject {
  lang: string;
  fonts: CSSProperties["fontFamily"];
  excerpt: string;
}
