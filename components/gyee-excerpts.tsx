import { getTranslations } from "next-intl/server";
import type { JSX } from "react";
import type { ExcerptObject } from "@/types";
import { direction } from "@/util/text-direction-setter";
import { GYEE_EXCERPTS } from "@/data";
import { shuffle } from "@/util/shuffler";
import styles from "./gyee-excerpts.module.css";

export default async function GyeeExcerpts(): Promise<JSX.Element> {
  const e = await getTranslations("home.gyeeExcerpts");

  // * Ensure that the English excerpt is always first, and the rest of the locales are shuffled
  let excerpts: ExcerptObject[] = GYEE_EXCERPTS.filter(
    ({ lang }: ExcerptObject): boolean => lang !== "en",
  );
  const excerptEN: ExcerptObject = GYEE_EXCERPTS.filter(
    ({ lang }: ExcerptObject): boolean => lang === "en",
  )[0];
  excerpts = [excerptEN, ...shuffle(excerpts)];

  return (
    <div className={styles.container}>
      <p className={styles.title} dangerouslySetInnerHTML={{ __html: e.raw("introductory") }} />
      <ul className={styles.content}>
        {excerpts.map<JSX.Element>(({ lang, fonts, excerpt }: ExcerptObject) => (
          <li key={lang}>
            <div
              lang={lang}
              dir={direction(lang)}
              style={{ fontFamily: fonts }}
              suppressHydrationWarning={true}
            >
              {excerpt}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
