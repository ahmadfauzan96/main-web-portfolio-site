import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // ? This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // * Ensure that a valid locale is used
  // if (!locale || !routing.locales.includes(locale)) {
  //   locale = routing.defaultLocale;
  // }
  if (!hasLocale(routing.locales, locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});
