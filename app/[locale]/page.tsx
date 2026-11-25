// export const runtime = "edge";

import { getTranslations, setRequestLocale } from "next-intl/server";
import type { JSX, ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { addComma } from "@/util/comma-formatter";
import { SKILLS } from "@/data";
import type { Skills } from "@/types";
import NavigationBar from "@/components/navigation-bar";
import Header from "@/components/header";
import CallToAction from "@/components/call-to-action";
import PortfolioList from "@/components/portfolio-list";
import GyeeExcerpts from "@/components/gyee-excerpts";
import Footer from "@/components/footer";
import styles from "./page.module.css";

export async function generateMetadata() {
  const m = await getTranslations("common.metadata");
  return {
    title: m("title"),
    description: m("description"),
    authors: [{ name: "Ahmad Fauzan Bagaskoro", url: "https://github.com/ahmadfauzan96" }],
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">): Promise<JSX.Element> {
  const { locale } = await params;

  // * Enable static rendering
  setRequestLocale(locale);

  const a = await getTranslations("home.aboutMe");
  const s = await getTranslations("home.skillsAndKnowledge");
  const c = await getTranslations("home.contactMe");
  const p = await getTranslations("portfolio.portfolio");

  const aboutMeParagraphs: string[] = [];

  // ? Multiple approaches to dynamically loop home.aboutMe.content through all the paragraphs
  // * a.raw("content") -> array: string[]
  // for (const paragraph of a.raw("content")) aboutMeParagraphs.push(paragraph);

  // a.raw("content").forEach((paragraph: string) => aboutMeParagraphs.push(paragraph));

  // for (let key = 0; key < a.raw("content").length; key++)
  //   aboutMeParagraphs.push(a.raw("content." + key));

  // let key = 0;
  // while (key < a.raw("content").length) {
  //   aboutMeParagraphs.push(a.raw("content." + key));
  //   key++;
  // }

  // * a.raw("content") -> object: { key: number; paragraph: string; }
  // for (const key in a.raw("content")) // ES3
  //   if (Object.prototype.hasOwnProperty.call(a.raw("content"), key))
  //     aboutMeParagraphs.push(a.raw("content." + key));

  // for (const key in a.raw("content")) {
  //   if (!Object.prototype.hasOwnProperty.call(a.raw("content"), key)) continue; // ES3
  //   aboutMeParagraphs.push(a.raw("content." + key));
  // }

  // for (const key in a.raw("content")) // ES2022
  //   if (Object.hasOwn(a.raw("content"), key)) aboutMeParagraphs.push(a.raw("content." + key));

  // for (const key in a.raw("content")) {
  //   if (!Object.hasOwn(a.raw("content"), key)) continue; // ES2022
  //   aboutMeParagraphs.push(a.raw("content." + key));
  // }

  // * Object.entries<string>(a.raw("content")) -> array: [string, string][]
  // for (const [, paragraph] of Object.entries<string>(a.raw("content")))
  //   aboutMeParagraphs.push(paragraph);

  // Object.entries<string>(a.raw("content")).forEach(([, paragraph]: [string, string]) =>
  //   aboutMeParagraphs.push(paragraph),
  // );

  // for (let key = 0; key < Object.entries<string>(a.raw("content")).length; key++)
  //   aboutMeParagraphs.push(Object.entries<string>(a.raw("content"))[key][1]);

  // let key = 0;
  // while (key < Object.entries<string>(a.raw("content")).length) {
  //   aboutMeParagraphs.push(Object.entries<string>(a.raw("content"))[key][1]);
  //   key++;
  // }

  // * Object.keys(a.raw("content")) -> array: string[]
  // for (const key of Object.keys(a.raw("content"))) aboutMeParagraphs.push(a.raw("content." + key));

  // Object.keys(a.raw("content")).forEach((key: string) =>
  //   aboutMeParagraphs.push(a.raw("content." + key)),
  // );

  // for (let key = 0; key < Object.keys(a.raw("content")).length; key++)
  //   aboutMeParagraphs.push(a.raw("content." + key));

  // let key = 0;
  // while (key < Object.keys(a.raw("content")).length) {
  //   aboutMeParagraphs.push(a.raw("content." + key));
  //   key++;
  // }

  // * Object.values<string>(a.raw("content")) -> array: string[] (cleanest approach)
  for (const paragraph of Object.values<string>(a.raw("content")))
    aboutMeParagraphs.push(paragraph);

  // Object.values<string>(a.raw("content")).forEach((paragraph: string) =>
  //   aboutMeParagraphs.push(paragraph),
  // );

  // for (let key = 0; key < Object.values<string>(a.raw("content")).length; key++)
  //   aboutMeParagraphs.push(Object.values<string>(a.raw("content"))[key]);

  // let key = 0;
  // while (key < Object.values<string>(a.raw("content")).length) {
  //   aboutMeParagraphs.push(Object.values<string>(a.raw("content"))[key]);
  //   key++;
  // }

  return (
    <div className={styles.page}>
      <NavigationBar />
      <Header />
      <main className={styles.main}>
        <div className={styles.content}>
          <section className={styles.introduction}>
            <h1>{a("title")}</h1>
            {aboutMeParagraphs.map<JSX.Element>((paragraph: string, key: number) => (
              <p key={key} dangerouslySetInnerHTML={{ __html: paragraph }} />
            ))}
            <h1>{s("title")}</h1>
            <ul>
              {Object.entries<Skills[string]>(SKILLS).map<JSX.Element>(
                ([title, skills]: [string, Skills[string]]) => (
                  <li key={title}>
                    {s.rich(title + ".title", {
                      p: chunks => <p>{chunks}</p>,
                      span: chunks => <span>{chunks}</span>,
                      strong: chunks => <strong>{chunks}</strong>,
                      b: chunks => <strong>{chunks}</strong>,
                      em: chunks => <em>{chunks}</em>,
                      i: chunks => <em>{chunks}</em>,
                      u: chunks => <u>{chunks}</u>,
                      cite: chunks => <cite>{chunks}</cite>,
                      a: chunks => <a>{chunks}</a>,
                    } satisfies Record<string, (chunks: ReactNode) => JSX.Element>)}
                    {skills.map<JSX.Element>((skill: string) => (
                      <span key={skill}>{skill + addComma(locale, skills, skill)}</span>
                    ))}
                  </li>
                ),
              )}
            </ul>
            <h1>{c("text")}</h1>
            <CallToAction />
          </section>
          <section className={styles.portfolio}>
            <Link href="/portfolio">
              <h1>{p("title")}</h1>
            </Link>
            <PortfolioList locale={locale} number={2} />
          </section>
        </div>
        <GyeeExcerpts />
      </main>
      <Footer />
    </div>
  );
}
