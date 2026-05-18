import { getLocale, getTranslations } from "next-intl/server";
import { cssHeaderClass } from "@/util/localization";
import styles from "./header.module.css";

export default async function PortfolioHeader() {
  const p = await getTranslations("portfolio");
  const locale = await getLocale();

  const headerStyles =
    styles.header + (cssHeaderClass(locale, styles) ? " " + cssHeaderClass(locale, styles) : "");

  return (
    <header className={headerStyles}>
      <h1>{p("title")}</h1>
      {Object.keys(p.raw("explanations")).map(key => (
        <p key={key} dangerouslySetInnerHTML={{ __html: p.raw("explanations." + key) }} />
      ))}
    </header>
  );
}
