import type { NextConfig } from "next";

// ! Pages Router with next-i18next
// import nextI18NextConfig from "./next-i18next.config";

// const nextConfig: NextConfig = {
//   i18n: nextI18NextConfig.i18n,
// };
// export default nextConfig;

// * App Router with next-intl
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();
const nextConfig: NextConfig = {
  // redirects: async () => [
  //   {
  //     source: "/",
  //     destination: "/en",
  //     permanent: true,
  //   },
  // ],
};

export default withNextIntl(nextConfig);
