import type { JSX } from "react";
import type { Locale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { cssHeaderClass } from "@/util/localization";
import styles from "./header.module.css";

export default async function Header(): Promise<JSX.Element> {
  const h = await getTranslations("home.header");
  const locale: Locale = await getLocale();

  const headerClass: string | undefined = cssHeaderClass(locale, styles);
  const headerStyles: string = styles.header + (headerClass ? " " + headerClass : "");

  return (
    <header className={headerStyles}>
      {(
        {
          ko: (
            <>
              <h1>
                안녕하세요! 저는<strong>Ahmad Fauzan Bagaskoro</strong>입니다.
              </h1>
              <h2>저는 웹 개발자입니다.</h2>
            </>
          ),
          "zh-Hans": (
            <>
              <h1>
                你好！我是<strong>Ahmad Fauzan Bagaskoro</strong>。
              </h1>
              <h2>我是网络开发人员。</h2>
            </>
          ),
          "zh-Hant": (
            <>
              <h1>
                你好！我是<strong>Ahmad Fauzan Bagaskoro</strong>。
              </h1>
              <h2>我是網路開發者。</h2>
            </>
          ),
          yue: (
            <>
              <h1>
                你好！我係<strong>Ahmad Fauzan Bagaskoro</strong>。
              </h1>
              <h2>我係網路開發者。</h2>
            </>
          ),
          th: (
            <>
              <h1>
                สวัสดีครับ! ผมชื่อ<strong>Ahmad Fauzan Bagaskoro</strong>.
              </h1>
              <h2>ผมเป็นนักพัฒนาเว็บ.</h2>
            </>
          ),
        } satisfies Record<Locale, JSX.Element>
      )[locale] ?? (
        <>
          <h1 dangerouslySetInnerHTML={{ __html: h.raw("greetings") }} />
          <h2 dangerouslySetInnerHTML={{ __html: h.raw("whoAmI") }} />
        </>
      )}
    </header>
  );
}
