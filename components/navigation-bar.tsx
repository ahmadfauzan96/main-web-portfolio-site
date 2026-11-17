"use client";
import type { JSX } from "react";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import ThemeSwitcher from "./theme-switcher";
import LocaleSwitcher from "./locale-switcher";
import styles from "./navigation-bar.module.css";

export default function NavigationBar(): JSX.Element {
  const pathname: string = usePathname();
  const n = useTranslations("common.navbar");
  /**
   * Determine different CSS classes based on the current path.
   * @param path The path to determine the CSS class.
   * @return The CSS classes for each path.
   */
  const cssClasses = (path: string): string =>
    styles.link + (pathname === path ? " " + styles.active : "");

  return (
    <nav className={styles.nav}>
      <ThemeSwitcher />
      <ul>
        <li className={cssClasses("/")}>
          <Link href="/">
            <p>{n("home")}</p>
          </Link>
        </li>
        <li className={cssClasses("/portfolio")}>
          <Link href="/portfolio">
            <p>{n("portfolio")}</p>
          </Link>
        </li>
      </ul>
      <LocaleSwitcher />
    </nav>
  );
}
