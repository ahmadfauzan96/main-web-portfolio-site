import {
  getRequestConfig,
  type RequestConfig,
  type GetRequestConfigParams,
} from "next-intl/server";
import { hasLocale, type AbstractIntlMessages } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(
  async ({ requestLocale }: GetRequestConfigParams): Promise<RequestConfig> => {
    // ? This typically corresponds to the `[locale]` segment
    let locale: string | undefined = await requestLocale;

    // * Ensure that a valid locale is used
    // if (!locale || !routing.locales.some((appLocale): boolean => locale === appLocale))
    //   locale = routing.defaultLocale;
    if (!hasLocale(routing.locales, locale)) locale = routing.defaultLocale;

    // * Configure translated JSON files separately
    const abstractIntlMessages = async (namespace: string): Promise<AbstractIntlMessages> =>
      (await import(`@/messages/${locale}/${namespace}.json`)).default as AbstractIntlMessages;
    const messages: AbstractIntlMessages = {
      common: await abstractIntlMessages("common"),
      home: await abstractIntlMessages("home"),
      portfolio: await abstractIntlMessages("portfolio"),
    };

    return { locale, messages };
  },
);
