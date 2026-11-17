import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";

/** Determine the font family for non-Latin, non-Greek, and non-Cyrillic scripts based on the provided locale. */
export const nonLGCFont = (locale: string): string | undefined => {
  const { language: lang, script = "" } = new Intl.Locale(locale);

  return lang === "ja"
    ? "Noto Sans JP"
    : lang === "ko"
      ? "Noto Sans KR"
      : lang === "zh" || script === "Hans"
        ? "Noto Sans SC"
        : lang === "zh" && script === "Hant"
          ? "Noto Sans TC"
          : lang === "yue"
            ? "Noto Sans HK"
            : lang === "ii"
              ? "Noto Sans Yi"
              : lang === "th"
                ? "Noto Sans Thai"
                : lang === "lo"
                  ? "Noto Sans Lao"
                  : lang === "km"
                    ? "Noto Sans Khmer"
                    : lang === "my" || script === "Qaag"
                      ? "Noto Sans Myanmar"
                      : lang === "bn" || lang === "as" || (lang === "mni" && script !== "Mtei")
                        ? "Noto Sans Bengali"
                        : script === "Guru" || lang === "pa"
                          ? "Noto Sans Gurmukhi"
                          : lang === "gu"
                            ? "Noto Sans Gujarati"
                            : lang === "or"
                              ? "Noto Sans Oriya"
                              : lang === "ta"
                                ? "Noto Sans Tamil"
                                : lang === "te"
                                  ? "Noto Sans Telugu"
                                  : lang === "kn"
                                    ? "Noto Sans Kannada"
                                    : lang === "ml"
                                      ? "Noto Sans Malayalam"
                                      : lang === "mni" && script === "Mtei"
                                        ? "Noto Sans Meetei Mayek"
                                        : lang === "sat"
                                          ? "Noto Sans Ol Chiki"
                                          : lang === "si"
                                            ? "Noto Sans Sinhala"
                                            : lang === "dv"
                                              ? "Noto Sans Thaana"
                                              : lang === "bo" || lang === "dz"
                                                ? "Noto Serif Tibetan"
                                                : script === "Arab" ||
                                                    lang === "ar" ||
                                                    lang === "fa" ||
                                                    lang === "prs" ||
                                                    lang === "ur" ||
                                                    lang === "sd" ||
                                                    lang === "ks" ||
                                                    lang === "skr" ||
                                                    lang === "ps" ||
                                                    lang === "ug" ||
                                                    lang === "bcc" ||
                                                    lang === "bqi" ||
                                                    lang === "ckb" ||
                                                    lang === "glk" ||
                                                    lang === "mzn" ||
                                                    lang === "pnb"
                                                  ? "Noto Sans Arabic"
                                                  : script === "Hebr" ||
                                                      lang === "he" ||
                                                      lang === "yi"
                                                    ? "Noto Sans Hebrew"
                                                    : lang === "hy"
                                                      ? "Noto Sans Armenian"
                                                      : lang === "ka"
                                                        ? "Noto Sans Georgian"
                                                        : lang === "am" ||
                                                            lang === "ti" ||
                                                            lang === "gez"
                                                          ? "Noto Sans Ethiopic"
                                                          : undefined;
};

/**
 * Determines the appropriate CSS class for the header based on the locale.
 * @param locale The language code.
 * @param styles The styles object compiled by CSS Module.
 * @return The CSS class for the header based on the locale, or undefined if not applicable.
 */
export const cssHeaderClass = (
  locale: string,
  styles: { readonly [key: string]: string },
): string | undefined => {
  const { language: lang, script = "" } = new Intl.Locale(locale);

  return lang === "ja"
    ? styles["header-ja"]
    : lang === "ko"
      ? styles["header-ko"]
      : script === "Hans"
        ? styles["header-zhs"]
        : script === "Hant"
          ? styles["header-zht"]
          : lang === "yue"
            ? styles["header-yue"]
            : lang === "ii"
              ? styles["header-ii"]
              : lang === "th"
                ? styles["header-th"]
                : lang === "lo"
                  ? styles["header-lo"]
                  : lang === "km"
                    ? styles["header-km"]
                    : lang === "my" || script === "Qaag"
                      ? styles["header-my"]
                      : lang === "bn" || lang === "as"
                        ? styles["header-bn"]
                        : script === "Guru" || lang === "pa"
                          ? styles["header-pa"]
                          : lang === "gu"
                            ? styles["header-gu"]
                            : lang === "or"
                              ? styles["header-or"]
                              : lang === "ta"
                                ? styles["header-ta"]
                                : lang === "te"
                                  ? styles["header-te"]
                                  : lang === "kn"
                                    ? styles["header-kn"]
                                    : lang === "ml"
                                      ? styles["header-ml"]
                                      : lang === "mni"
                                        ? styles["header-mni"]
                                        : lang === "sat"
                                          ? styles["header-sat"]
                                          : lang === "si"
                                            ? styles["header-si"]
                                            : lang === "dv"
                                              ? styles["header-dv"]
                                              : lang === "bo" || lang === "dz"
                                                ? styles["header-bo"]
                                                : script === "Arab" ||
                                                    lang === "ar" ||
                                                    lang === "fa" ||
                                                    lang === "prs" ||
                                                    lang === "ur" ||
                                                    lang === "sd" ||
                                                    lang === "ks" ||
                                                    lang === "skr" ||
                                                    lang === "ps" ||
                                                    lang === "ug" ||
                                                    lang === "bcc" ||
                                                    lang === "bqi" ||
                                                    lang === "ckb" ||
                                                    lang === "glk" ||
                                                    lang === "mzn" ||
                                                    lang === "pnb"
                                                  ? styles["header-ar"]
                                                  : script === "Hebr" ||
                                                      lang === "he" ||
                                                      lang === "yi"
                                                    ? styles["header-he"]
                                                    : lang === "hy"
                                                      ? styles["header-hy"]
                                                      : lang === "ka"
                                                        ? styles["header-ka"]
                                                        : lang === "am" ||
                                                            lang === "ti" ||
                                                            lang === "gez"
                                                          ? styles["header-am"]
                                                          : undefined;
};

// * Ensure that a valid locale is used
const localeIsValid = (locale: string): boolean =>
  // routing.locales.some((appLocale): boolean => locale === appLocale);
  hasLocale(routing.locales, locale);

/**
 * Determine the label for the locale selector based on the provided locale and translated string.
 * @param locale The locale code.
 * @param translatedLabel The translated string based on locale provided.
 * @return The label for the locale selector based on the provided locale.
 */
export const localeSelectorLabel = (locale: string, translatedLabel: string): string =>
  localeIsValid(locale)
    ? translatedLabel
    : ((
        {
          ms: "Bahasa Tapak",
          jv: "Basa Situs",
          su: "Basa Situs",
          tl: "Wika ng Site",
          fil: "Wika ng Site",
          tet: "Lian Site",
          vi: "Ngôn ngữ trang web",
          th: "ภาษาของเว็บไซต์",
          lo: "ພາສາເວັບໄຊຕ໌",
          km: "ភាសាគេហទំព័រ",
          my: "ဆိုက်ဘာသာစကား",
          "my-Qaag": "ဆိုက္ဘာသာစကား",
          shn: "ၽႃႇသႃႇဝႅပ်ႉသၢႆႉ",
          pt: "Idioma do site",
          es: "Idioma del sitio",
          eu: "Gunearen hizkuntza",
          gl: "Idioma do sitio",
          ca: "Idioma del lloc",
          fr: "Langue du site",
          br: "Yezh al lec'hienn",
          co: "Lingua di u situ",
          oc: "Lenga del sit",
          nl: "Sitetaal",
          af: "Taal van die webwerf",
          fy: "Taal fan 'e side",
          lb: "Sprooch vum Site",
          de: "Website-Sprache",
          it: "Lingua del sito",
          mt: "Lingwa tas-Sit",
          ga: "Teanga an tSuímh",
          gd: "Cànan na Làraich",
          cy: "Iaith y Wefan",
          mi: "Reo Pae",
          haw: "ʻŌlelo Pūnaewele",
          to: "Lea 'o e Saiti",
          sm: "Gagana o le Upega Tafaʻilagi",
          ty: "Reo o te tahua itenati",
          is: "Tungumál vefsvæðis",
          fo: "Síðumál",
          kl: "Site Oqaatsit",
          da: "Webstedssprog",
          no: "Språk på nettstedet",
          nb: "Språk på nettstedet",
          nn: "Språk på nettstedet",
          se: "Siiddu giella",
          sv: "Webbplatsens språk",
          fi: "Sivuston kieli",
          et: "Saidi keel",
          ltg: "Saīta volūda",
          lv: "Vietnes valoda",
          lt: "Svetainės kalba",
          pl: "Język witryny",
          cs: "Jazyk webu",
          sk: "Jazyk stránky",
          hu: "Webhely nyelve",
          sl: "Jezik spletnega mesta",
          hr: "Jezik web-mjesta",
          bs: "Jezik sajta",
          "sr-Latn": "Jezik veb-sajta",
          "sr-Cyrl": "Језик веб-сајта",
          sr: "Језик веб-сајта",
          mk: "Јазик на страницата",
          sq: "Gjuha e faqes",
          ro: "Limba site-ului",
          el: "Γλώσσα ιστότοπου",
          ru: "Язык сайта",
          bg: "Език на сайта",
          be: "Мова сайта",
          uk: "Мова сайту",
          tr: "Site Dili",
          az: "Sayt Dili",
          tk: "Saýt dili",
          uz: "Sayt tili",
          ky: "Сайттын тили",
          tg: "Забони сайт",
          kk: "Сайт тілі",
          mn: "Сайтын хэл",
          ko: "사이트 언어",
          zh: "网站语言",
          "zh-Hans": "网站语言",
          "zh-Hant": "網站語言",
          yue: "網站語言",
          ii: "ꆈꌠ꒿ ꀒꎑ",
          hi: "साइट भाषा",
          mr: "साइट भाषा",
          ne: "साइट भाषा",
          sa: "साइट भाषा",
          bn: "সাইটের ভাষা",
          as: "চাইট ভাষা",
          mni: "সাইট ভাষা",
          "mni-Mtei": "ꯁꯥꯏꯠ ꯂꯦꯉ꯭ꯒꯨꯌꯦꯖ꯫",
          pa: "ਸਾਈਟ ਭਾਸ਼ਾ",
          "pa-Guru": "ਸਾਈਟ ਭਾਸ਼ਾ",
          "pa-Arab": "سائٹ دی بولی",
          pnb: "سائٹ دی بولی",
          gu: "સાઇટ ભાષા",
          or: "ସାଇଟ୍ ଭାଷା",
          ta: "தள மொழி",
          te: "సైట్ భాష",
          kn: "ಸೈಟ್ ಭಾಷೆ",
          ml: "സൈറ്റ് ഭാഷ",
          sat: "ᱥᱟᱭᱤᱴ ᱯᱟᱹᱨᱥᱤ",
          si: "අඩවි භාෂාව",
          dv: "ސައިޓް ލޭންގުއޭޖް",
          bo: "དྲ་ཚིགས་ཀྱི་སྐད་ཡིག",
          dz: "ས་ཁོངས་ཀྱི་སྐད་ཡིག།",
          ar: "لغة الموقع",
          fa: "زبان سایت",
          prs: "زبان سایت",
          ur: "سائٹ کی زبان",
          sd: "سائيٽ جي ٻولي",
          ks: "سائٹ زبان",
          ps: "د سایټ ژبه",
          ug: "بېكەت تىلى",
          ckb: "زمانی سایت",
          he: "שפת האתר",
          yi: "פּלאַץ שפּראַך",
          hy: "Կայքի լեզու",
          ka: "საიტის ენა",
          am: "የጣቢያ ቋንቋ",
          ti: "ቋንቋ ሳይት።",
        } satisfies Record<string, string>
      )[locale] ?? "Site Language");
