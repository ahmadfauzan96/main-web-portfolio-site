import { getLocale, getTranslations } from "next-intl/server";
import styles from "./header.module.css";

export default async function Header() {
  const h = await getTranslations("header");
  const locale = await getLocale();

  const cssHeaderClass =
    locale === "ja"
      ? styles["header-ja"]
      : locale === "ko"
        ? styles["header-ko"]
        : locale === "zh-hans" || locale === "zh-Hans"
          ? styles["header-zhs"]
          : locale === "zh-hant" || locale === "zh-Hant"
            ? styles["header-zht"]
            : locale === "yue"
              ? styles["header-yue"]
              : locale === "ii"
                ? styles["header-ii"]
                : locale === "th"
                  ? styles["header-th"]
                  : locale === "lo"
                    ? styles["header-lo"]
                    : locale === "km"
                      ? styles["header-km"]
                      : locale === "my" || locale === "my-qaag" || locale === "my-Qaag"
                        ? styles["header-my"]
                        : locale === "bn" || locale === "as"
                          ? styles["header-bn"]
                          : locale.includes("Guru") || locale === "pa"
                            ? styles["header-pa"]
                            : locale === "gu"
                              ? styles["header-gu"]
                              : locale === "or"
                                ? styles["header-or"]
                                : locale === "ta"
                                  ? styles["header-ta"]
                                  : locale === "te"
                                    ? styles["header-te"]
                                    : locale === "kn"
                                      ? styles["header-kn"]
                                      : locale === "ml"
                                        ? styles["header-ml"]
                                        : locale === "mni"
                                          ? styles["header-mni"]
                                          : locale === "sat"
                                            ? styles["header-sat"]
                                            : locale === "si"
                                              ? styles["header-si"]
                                              : locale === "dv"
                                                ? styles["header-dv"]
                                                : locale === "bo" || locale === "dz"
                                                  ? styles["header-bo"]
                                                  : locale.includes("arab") ||
                                                      locale.includes("Arab") ||
                                                      locale === "ar" ||
                                                      locale === "fa" ||
                                                      locale === "prs" ||
                                                      locale === "ur" ||
                                                      locale === "sd" ||
                                                      locale === "ks" ||
                                                      locale === "skr" ||
                                                      locale === "ps" ||
                                                      locale === "ug" ||
                                                      locale === "bcc" ||
                                                      locale === "bqi" ||
                                                      locale === "ckb" ||
                                                      locale === "glk" ||
                                                      locale === "mzn" ||
                                                      locale === "pnb"
                                                    ? styles["header-ar"]
                                                    : locale.includes("hebr") ||
                                                        locale.includes("Hebr") ||
                                                        locale === "he" ||
                                                        locale === "yi"
                                                      ? styles["header-he"]
                                                      : locale === "hy"
                                                        ? styles["header-hy"]
                                                        : locale === "ka"
                                                          ? styles["header-ka"]
                                                          : locale === "am" ||
                                                              locale === "ti" ||
                                                              locale === "gez"
                                                            ? styles["header-am"]
                                                            : "";
  const headerStyles = styles.header + (cssHeaderClass ? " " + cssHeaderClass : "");

  switch (locale) {
    case "ko":
      return (
        <header className={headerStyles}>
          <h1>
            안녕하세요! 저는<strong>Ahmad Fauzan Bagaskoro</strong>입니다.
          </h1>
          <h2>저는 웹 개발자입니다.</h2>
        </header>
      );

    case "zh-hans" || "zh-Hans":
      return (
        <header className={headerStyles}>
          <h1>
            你好！我是<strong>Ahmad Fauzan Bagaskoro</strong>。
          </h1>
          <h2>我是网络开发人员。</h2>
        </header>
      );

    case "zh-hant" || "zh-Hant":
      return (
        <header className={headerStyles}>
          <h1>
            你好！我是<strong>Ahmad Fauzan Bagaskoro</strong>。
          </h1>
          <h2>我是網路開發者。</h2>
        </header>
      );

    case "yue":
      return (
        <header className={headerStyles}>
          <h1>
            你好！我是<strong>Ahmad Fauzan Bagaskoro</strong>。
          </h1>
          <h2>我是網路開發者。</h2>
        </header>
      );

    case "th":
      return (
        <header className={headerStyles}>
          <h1>
            สวัสดีครับ! ผมชื่อ<strong>Ahmad Fauzan Bagaskoro</strong>.
          </h1>
          <h2>ผมเป็นนักพัฒนาเว็บ.</h2>
        </header>
      );

    default:
      return (
        <header className={headerStyles}>
          <h1 dangerouslySetInnerHTML={{ __html: h.raw("greetings") }} />
          <h2 dangerouslySetInnerHTML={{ __html: h.raw("whoAmI") }} />
        </header>
      );
  }
}
