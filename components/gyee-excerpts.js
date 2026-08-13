import { getTranslations } from "next-intl/server";
import { direction } from "@/util/text-direction-setter";
import { GYEE_EXCERPTS } from "@/data";
import styles from "./gyee-excerpts.module.css";

export default async function GyeeExcerpts() {
  const e = await getTranslations("gyeeExcerpts");

  /**
   * Return a shuffled copy of any given array.
   * @param {T[]} array Any array that needs to be shuffled.
   * @template T
   */
  function shuffle(array) {
    const shuffledArray = [...array];
    // * Fisher-Yates / Durstenfeld Shuffle Algorithm
    // TODO : Iterate from the last element down to the second or first element
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      // TODO : Pick a random index from 0 to i
      const j = Math.floor(Math.random() * (i + 1));

      // TODO : Swap elements shuffledArray[i] and shuffledArray[j]
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
  }

  // * Ensure that the English excerpt is always first, and the rest of the locales are shuffled
  let excerpts = GYEE_EXCERPTS.filter(({ lang }) => lang !== "en");
  const excerptEN = GYEE_EXCERPTS.filter(({ lang }) => lang === "en")[0];
  excerpts = [excerptEN, ...shuffle(excerpts)];

  return (
    <div className={styles.container}>
      <p className={styles.title} dangerouslySetInnerHTML={{ __html: e.raw("introductory") }} />
      <ul className={styles.content}>
        {excerpts.map(({ lang, fonts, excerpt }) => (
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
