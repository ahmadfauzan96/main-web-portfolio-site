import type { JSX } from "react";
import CallToAction from "./call-to-action";
import styles from "./footer.module.css";

export default function Footer(): JSX.Element {
  /**
   * @param createdYear - The year the copyright was created.
   * @return The copyright year range, or the copyright year if the project is newly made.
   */
  const copyrightYear = (createdYear: number): string => {
    const currentYear = new Date().getFullYear();
    return currentYear > createdYear
      ? createdYear + "-" + currentYear
      : currentYear === createdYear
        ? currentYear.toString()
        : "Not created yet.";
  };

  return (
    <footer className={styles.footer}>
      <p>Ahmad Fauzan Bagaskoro © {copyrightYear(2025)}</p>
      <CallToAction />
    </footer>
  );
}
