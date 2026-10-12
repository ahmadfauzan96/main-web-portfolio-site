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

/** @typedef {import('next-intl').Formats} Formats */
/** @typedef {(key: string, values?: Record<string, string | number | Date> | undefined, formats?: Formats | undefined) => string} Translator */
/**
 * Determine the label for the locale selector based on the provided locale and translator.
 * @param {string} locale The locale code.
 * @param {Translator} translator The translator function that returns a translated string based on locale provided.
 * @return {Translator|string} The label for the locale selector based on the provided locale and translator.
 */
export const localeSelectorLabel = (locale, translator) =>
  translator && (translator !== null || translator !== "")
    ? translator
    : ({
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
      }[locale] ?? "Site Language");
