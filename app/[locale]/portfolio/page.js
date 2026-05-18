// export const runtime = "edge";

import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import NavigationBar from "@/components/navigation-bar";
import PortfolioHeader from "@/components/portfolio-header";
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
  const locale = await getLocale();

  // * Enable static rendering
  setRequestLocale(locale);

  return (
    <div className={styles.page}>
      <NavigationBar />
      <PortfolioHeader />
      <main className={styles.main}>
        <section className={styles.content}>
          <PortfolioList locale={locale} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
