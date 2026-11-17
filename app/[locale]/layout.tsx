import { hasLocale, type Locale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { routing } from "@/i18n/routing";
import { direction } from "@/util/text-direction-setter";

// * Make FontAwesome works in NextJS
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

import ThemeProvider from "@/components/theme-provider";
import "./globals.css";

interface Params {
  locale: Locale;
}

export const generateStaticParams = async (): Promise<Params[]> =>
  routing.locales.map<Params>(locale => ({ locale }));

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">): Promise<JSX.Element> {
  // TODO: Ensure that the incoming `locale` is valid
  const { locale } = await params;
  // if (!routing.locales.some((appLocale): boolean => locale === appLocale)) notFound();
  if (!hasLocale(routing.locales, locale)) notFound();

  // * Enable static rendering
  setRequestLocale(locale);

  // TODO: Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} dir={direction(locale)} suppressHydrationWarning={true}>
      <head>
        <link rel="shortcut icon" href="/images/favicon.ico" type="image/x-icon" />
      </head>
      <body>
        <ThemeProvider
          // attribute="class" // ! important
          // attribute="data-theme" // ! important
          attribute={["class", "data-theme"]} // ! important
          defaultTheme="system"
          enableSystem={true}
          enableColorScheme={true}
          disableTransitionOnChange={false}
          // scriptProps={
          //   typeof window === "undefined" ? { type: "application/json; charset=utf-8" } : undefined
          // }
        >
          <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
