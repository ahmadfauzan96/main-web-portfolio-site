export const runtime = "edge";

import { getLocale, getTranslations } from "next-intl/server";
import NavigationBar from "@/components/navigation-bar";
import PortfolioList from "@/components/portfolio-list";
import Footer from "@/components/footer";
import styles from "./page.module.css";

export async function generateMetadata() {
  const m = await getTranslations("metadata");
  return {
    title: m("title"),
    description: m("description"),
    authors: [{ name: "Ahmad Fauzan Bagaskoro", url: "https://github.com/ahmadfauzan96" }],
  };
}

export default async function PortfolioPage() {
  const p = await getTranslations("portfolio");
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

  return (
    <div>
      <NavigationBar />
      <header className={headerStyles}>
        <h1>{p("title")}</h1>
        {Object.keys(p.raw("explanations")).map(key => (
          <p key={key} dangerouslySetInnerHTML={{ __html: p.raw("explanations." + key) }} />
        ))}
      </header>
      <main className={styles.main}>
        <section className={styles.content}>
          <PortfolioList locale={locale} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
