/**
 * Determine the font family for non-Latin, non-Greek, and non-Cyrillic scripts based on the provided language code.
 * @param {string} lang The language code.
 * @return {string|undefined} The font family for the specified language, or undefined if not applicable.
 */
export const nonLGCFont = lang =>
  lang === "ja"
    ? "Noto Sans JP"
    : lang === "ko"
      ? "Noto Sans KR"
      : lang === "zh-hans" || lang === "zh-Hans"
        ? "Noto Sans SC"
        : lang === "zh-hant" || lang === "zh-Hant"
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
                    : lang === "my" || lang === "my-qaag" || lang === "my-Qaag"
                      ? "Noto Sans Myanmar"
                      : lang === "bn" ||
                          lang === "as" ||
                          (lang === "mni" && !lang.includes("mtei") && !lang.includes("Mtei"))
                        ? "Noto Sans Bengali"
                        : lang.includes("Guru") || lang === "pa"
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
                                      : lang === "mni" &&
                                          (lang.includes("mtei") || lang.includes("Mtei"))
                                        ? "Noto Sans Meetei Mayek"
                                        : lang === "sat"
                                          ? "Noto Sans Ol Chiki"
                                          : lang === "si"
                                            ? "Noto Sans Sinhala"
                                            : lang === "dv"
                                              ? "Noto Sans Thaana"
                                              : lang === "bo" || lang === "dz"
                                                ? "Noto Serif Tibetan"
                                                : lang.includes("arab") ||
                                                    lang.includes("Arab") ||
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
                                                  : lang.includes("hebr") ||
                                                      lang.includes("Hebr") ||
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

/**
 * Determines the appropriate CSS class for the header based on the locale.
 * @param {string} locale The language code.
 * @param {{readonly [key: string]: string}} styles The styles object compiled by CSS Module.
 * @return {string|undefined} The CSS class for the header based on the locale, or undefined if not applicable.
 */
export const cssHeaderClass = (locale, styles) =>
  locale === "ja"
    ? styles["header-ja"]
    : locale === "ko"
      ? styles["header-ko"]
      : locale === "zh-Hans"
        ? styles["header-zhs"]
        : locale === "zh-Hant"
          ? styles["header-zht"]
          : locale === "yue"
            ? styles["header-yue"]
            : locale === "ii"
              ? styles["header-ii"]
              : locale === "th"
                ? styles["header-th"]
                : locale === "lo"
                  ? styles["header-lo"]
                  : locale === "km"
                    ? styles["header-km"]
                    : locale === "my" || locale === "my-Qaag"
                      ? styles["header-my"]
                      : locale === "bn" || locale === "as"
                        ? styles["header-bn"]
                        : locale.includes("Guru") || locale === "pa"
                          ? styles["header-pa"]
                          : locale === "gu"
                            ? styles["header-gu"]
                            : locale === "or"
                              ? styles["header-or"]
                              : locale === "ta"
                                ? styles["header-ta"]
                                : locale === "te"
                                  ? styles["header-te"]
                                  : locale === "kn"
                                    ? styles["header-kn"]
                                    : locale === "ml"
                                      ? styles["header-ml"]
                                      : locale === "mni"
                                        ? styles["header-mni"]
                                        : locale === "sat"
                                          ? styles["header-sat"]
                                          : locale === "si"
                                            ? styles["header-si"]
                                            : locale === "dv"
                                              ? styles["header-dv"]
                                              : locale === "bo" || locale === "dz"
                                                ? styles["header-bo"]
                                                : locale.includes("Arab") ||
                                                    locale === "ar" ||
                                                    locale === "fa" ||
                                                    locale === "prs" ||
                                                    locale === "ur" ||
                                                    locale === "sd" ||
                                                    locale === "ks" ||
                                                    locale === "skr" ||
                                                    locale === "ps" ||
                                                    locale === "ug" ||
                                                    locale === "bcc" ||
                                                    locale === "bqi" ||
                                                    locale === "ckb" ||
                                                    locale === "glk" ||
                                                    locale === "mzn" ||
                                                    locale === "pnb"
                                                  ? styles["header-ar"]
                                                  : locale.includes("Hebr") ||
                                                      locale === "he" ||
                                                      locale === "yi"
                                                    ? styles["header-he"]
                                                    : locale === "hy"
                                                      ? styles["header-hy"]
                                                      : locale === "ka"
                                                        ? styles["header-ka"]
                                                        : locale === "am" ||
                                                            locale === "ti" ||
                                                            locale === "gez"
                                                          ? styles["header-am"]
                                                          : undefined;

/** @typedef {Record<string, string | number | Date>} translatorValues */
/** @typedef {import('next-intl').Formats} Formats */
/**
 * Determine the label for the locale selector based on the provided locale and translator.
 * @param {string} locale The locale code.
 * @param {(key: string, values?: translatorValues | undefined, formats?: Formats | undefined) => string} translator The translator function that returns a translated string based on locale provided.
 */
export const localeSelectorLabel = (locale, translator) => {
  if (translator !== "") {
    return translator;
  } else {
    switch (locale) {
      case "ms":
        return "Bahasa Tapak";
      case "jv" || "su":
        return "Basa Situs";
      case "tl":
        return "Wika ng Site";
      case "tet":
        return "Lian Site";
      case "vi":
        return "Ngôn ngữ trang web";
      case "th":
        return "ภาษาของไซต์";
      case "lo":
        return "ພາສາເວັບໄຊ";
      case "km":
        return "ភាសាគេហទំព័រ";
      case "my":
        return "ဆိုက်ဘာသာစကား";
      case "my-Qaag":
        return "ဆိုက္ဘာသာစကား";
      case "shn":
        return "ၽႃႇသႃႇဝႅပ်ႉသၢႆႉ";
      case "pt":
        return "Idioma do site";
      case "es":
        return "Idioma del sitio";
      case "eu":
        return "Gunearen hizkuntza";
      case "gl":
        return "Idioma do sitio";
      case "ca":
        return "Idioma del lloc";
      case "fr":
        return "Langue du site";
      case "br":
        return "Yezh al lec'hienn";
      case "co":
        return "Lingua di u situ";
      case "oc":
        return "Lenga del sit";
      case "nl":
        return "Sitetaal";
      case "af":
        return "Taal van die webwerf";
      case "fy":
        return "Taal fan 'e side";
      case "lb":
        return "Sprooch vum Site";
      case "de":
        return "Website-Sprache";
      case "it":
        return "Lingua del sito";
      case "mt":
        return "Lingwa tas-Sit";
      case "ga":
        return "Teanga an tSuímh";
      case "gd":
        return "Cànan na Làraich";
      case "cy":
        return "Iaith y Wefan";
      case "mi":
        return "Reo Pae";
      case "haw":
        return "ʻŌlelo Pūnaewele";
      case "to":
        return "Lea 'o e Saiti";
      case "sm":
        return "Gagana o le Upega Tafaʻilagi";
      case "ty":
        return "Reo o te tahua itenati";
      case "is":
        return "Tungumál vefsvæðis";
      case "fo":
        return "Síðumál";
      case "kl":
        return "Site Oqaatsit";
      case "da":
        return "Webstedssprog";
      case "no" || "nb" || "nn":
        return "Språk på nettstedet";
      case "se":
        return "Siiddu giella";
      case "sv":
        return "Webbplatsens språk";
      case "fi":
        return "Sivuston kieli";
      case "et":
        return "Saidi keel";
      case "ltg":
        return "Saīta volūda";
      case "lv":
        return "Vietnes valoda";
      case "lt":
        return "Svetainės kalba";
      case "pl":
        return "Język witryny";
      case "cs":
        return "Jazyk webu";
      case "sk":
        return "Jazyk stránky";
      case "hu":
        return "Webhely nyelve";
      case "sl":
        return "Jezik spletnega mesta";
      case "hr":
        return "Jezik web-mjesta";
      case "sr" || "sr-Cyrl":
        return "Језик веб-сајта";
      case "sr-Latn":
        return "Jezik veb-sajta";
      case "bs":
        return "Jezik sajta";
      case "sq":
        return "Gjuha e faqes";
      case "ro":
        return "Limba site-ului";
      case "el":
        return "Γλώσσα ιστότοπου";
      case "ru":
        return "Язык сайта";
      case "bg":
        return "Език на сайта";
      case "be":
        return "Мова сайта";
      case "uk":
        return "Мова сайту";
      case "mk":
        return "Јазик на страницата";
      case "tr":
        return "Site Dili";
      case "az":
        return "Sayt Dili";
      case "tk":
        return "Saýt dili";
      case "uz":
        return "Sayt tili";
      case "ky":
        return "Сайттын тили";
      case "tg":
        return "Забони сайт";
      case "kk":
        return "Сайт тілі";
      case "mn":
        return "Сайтын хэл";
      case "ko":
        return "사이트 언어";
      case "zh" || "zh-Hans":
        return "网站语言";
      case "zh-Hant" || "yue":
        return "網站語言";
      case "hi" || "mr" || "ne" || "sa":
        return "साइट भाषा";
      case "bn":
        return "সাইটের ভাষা";
      case "as":
        return "চাইট ভাষা";
      case "pa" || "pa-Guru":
        return "ਸਾਈਟ ਭਾਸ਼ਾ";
      case "pa-Arab" || "pnb":
        return "سائٹ دی بولی";
      case "gu":
        return "સાઇટ ભાષા";
      case "or":
        return "ସାଇଟ୍ ଭାଷା";
      case "ta":
        return "தள மொழி";
      case "te":
        return "సైట్ భాష";
      case "kn":
        return "ಸೈಟ್ ಭಾಷೆ";
      case "ml":
        return "സൈറ്റ് ഭാഷ";
      case "mni-Mtei":
        return "ꯁꯥꯏꯠ ꯂꯦꯉ꯭ꯒꯨꯌꯦꯖ꯫";
      case "mni":
        return "সাইট ভাষা";
      case "sat":
        return "ᱥᱟᱭᱤᱴ ᱯᱟᱹᱨᱥᱤ";
      case "si":
        return "අඩවි භාෂාව";
      case "dv":
        return "ސައިޓް ލޭންގުއޭޖް";
      case "bo":
        return "དྲ་ཚིགས་ཀྱི་སྐད་ཡིག";
      case "dz":
        return "ས་ཁོངས་ཀྱི་སྐད་ཡིག།";
      case "ar":
        return "لغة الموقع";
      case "fa" || "prs":
        return "زبان سایت";
      case "ur":
        return "سائٹ کی زبان";
      case "sd":
        return "سائيٽ جي ٻولي";
      case "ps":
        return "د سایټ ژبه";
      case "ug":
        return "بېكەت تىلى";
      case "ckb":
        return "زمانی سایت";
      case "he":
        return "שפת האתר";
      case "yi":
        return "פּלאַץ שפּראַך";
      case "hy":
        return "Կայքի լեզու";
      case "ka":
        return "საიტის ენა";
      case "am":
        return "የጣቢያ ቋንቋ";
      case "ti":
        return "ቋንቋ ሳይት።";

      default:
        return "Site Language";
    }
  }
};
