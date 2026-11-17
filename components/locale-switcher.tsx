"use client";
import type { JSX } from "react";
import { type Locale, useLocale, useTranslations } from "next-intl";
// import { usePathname, useRouter } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/routing";
import { localeSelectorLabel, nonLGCFont } from "@/util/localization";
import { direction } from "@/util/text-direction-setter";
import { LANGUAGES } from "@/data";
import type { Language } from "@/types";
import styles from "./locale-switcher.module.css";

export default function LocaleSwitcher(): JSX.Element {
  const locale: Locale = useLocale();
  const n = useTranslations("common.navbar");
  const pathname: string = usePathname();
  const { push } = useRouter();

  /**
   * Determine the font family based on the provided language code.
   * @param lang The language code.
   * @return The font family for the specified language.
   */
  const localeSelectorFont = (lang: string): string =>
    `"Noto Sans", ${nonLGCFont(lang) ? nonLGCFont(lang) + ", " : ""}sans-serif`;

  function changeLocale(locale: Locale): void {
    // * the usePathname() and useRouter() hook from from "next/navigation"
    // const pathnameArray = pathname.split("/");
    // const pathnameArrayWithoutLocale = pathnameArray.slice(2, pathnameArray.length);
    // const pathnameWithoutLocale = pathnameArrayWithoutLocale.join("/");
    // push("/" + locale + "/" + pathnameWithoutLocale);
    // * the usePathname() and useRouter() hook from "@/i18n/routing"
    push(pathname, { locale });
  }

  return (
    <div className={styles.switcher} suppressHydrationWarning={true}>
      <label htmlFor="sitelang">{localeSelectorLabel(locale, n("localeSelector"))}</label>
      <select
        name="sitelang"
        id="sitelang"
        defaultValue={locale}
        onChange={e => changeLocale(e.target.value)}
        lang={locale}
        dir={direction(locale)}
        style={{ fontFamily: localeSelectorFont(locale) }}
        suppressHydrationWarning={true}
      >
        {LANGUAGES.map<JSX.Element>(({ title, value }: Language) => (
          <option
            key={value}
            value={value}
            lang={value}
            dir={direction(value)}
            style={{ fontFamily: localeSelectorFont(value) }}
            suppressHydrationWarning={true}
          >
            {title}
          </option>
        ))}
      </select>
    </div>
  );
}
