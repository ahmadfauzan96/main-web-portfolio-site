import type { JSX } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { cssHeaderClass } from "@/util/localization";
import styles from "./header.module.css";

export default async function PortfolioHeader(): Promise<JSX.Element> {
  const p = await getTranslations("portfolio.portfolio");
  const locale: string = await getLocale();

  const headerClass: string | undefined = cssHeaderClass(locale, styles);
  const headerStyles: string = styles.header + (headerClass ? " " + headerClass : "");

  return (
    <header className={headerStyles}>
      <h1>{p("title")}</h1>
      {Object.keys(p.raw("explanations")).map<JSX.Element>((key: string) => (
        <p key={key} dangerouslySetInnerHTML={{ __html: p.raw("explanations." + key) }} />
      ))}
    </header>
  );
}
