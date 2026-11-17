// ! Pages Router with next-i18next
// import { createProxy } from "next-i18next/proxy";
// import { i18nConfig } from "./i18n.config";

// export const proxy = createProxy(i18nConfig);
// export const config = {
//   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// };

// Language Segment Folder Structure : app/[lng]/
// Translated JSON Files : public/locales/${locale}/common.json
// Main Configuration File : i18n.config.ts
// Application at Server Components: const { t } = await getT("common");
// Application at Client Components: const { t } = useT("common");

// * App Router with next-intl
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export const proxy = createMiddleware(routing);
export const config = {
  // * Match only internationalized pathnames
  // * Match all pathnames except for
  // * - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // * - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ["/", "/(en|id|eo|ja)/:path*", "/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};

// Language Segment Folder Structure : app/[locale]/
// Translated JSON files : messages/${locale}.json, messages/${locale}/common.json
// Main Configuration Files : i18n/request.ts, i18n/routing.ts
// Application at Server Components: const t = await getTranslations("HomePage");
// Application at Client Components: const t = useTranslations("HomePage");
