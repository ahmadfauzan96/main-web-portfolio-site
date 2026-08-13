export const LANGUAGES = [
  { title: "English", value: "en" },
  { title: "Bahasa Indonesia", value: "id" },
  // { title: "Bahasa Melayu", value: "ms" },
  // { title: "Tagalog", value: "tl" },
  // { title: "Tiếng Việt", value: "vi" },
  // { title: "Português", value: "pt" },
  // { title: "Español", value: "es" },
  // { title: "Français", value: "fr" },
  // { title: "Nederlands", value: "nl" },
  // { title: "Deutsch", value: "de" },
  // { title: "Italiano", value: "it" },
  // { title: "Íslenska", value: "is" },
  // { title: "Kalaallisut", value: "kl" },
  // { title: "Dansk", value: "da" },
  // { title: "Norsk", value: "no" },
  // { title: "Sverige", value: "sv" },
  // { title: "Suomi", value: "fi" },
  { title: "Esperanto", value: "eo" },
  { title: "日本語", value: "ja" },
  // { title: "한국어", value: "ko" },
  // { title: "简体中文", value: "zh-Hans" },
  // { title: "繁體中文（台灣）", value: "zh-Hant" },
  // { title: "繁體中文（香港）", value: "yue" },
  // { title: "ꆈꌠ", value: "ii" },
  // { title: "ภาษาไทย", value: "th" },
  // { title: "ພາສາລາວ", value: "lo" },
  // { title: "ខ្មែរភាសា", value: "km" },
  // { title: "မြန်မာဘာသာ", value: "my" },
  // { title: "हिन्दी", value: "hi" },
  // { title: "मराठी", value: "mr" },
  // { title: "नेपाली", value: "ne" },
  // { title: "संस्कृतं", value: "sa" },
  // { title: "বাংলা", value: "bn" },
  // { title: "আসামীয়া", value: "as" },
  // { title: "ਪੰਜਾਬੀ", value: "pa" },
  // { title: "ગુજરાતી", value: "gu" },
  // { title: "ଓଡ଼ିଆ", value: "or" },
  // { title: "தமிழ்", value: "ta" },
  // { title: "తెలుగు", value: "te" },
  // { title: "ಕನ್ನಡ", value: "kn" },
  // { title: "മലയാളം", value: "ml" },
  // { title: "አምሃሪክ", value: "am" },
  // { title: "العربية", value: "ar" },
  // { title: "فارسی", value: "fa" },
  // { title: "اردو", value: "ur" },
  // { title: "پښتو", value: "ps" },
  // { title: "ئۇيغۇرچە", value: "ug" },
  // { title: "کوردی (سورانی)", value: "ug" },
  // { title: "עברית", value: "he" },
  // { title: "יידיש", value: "yi" },
];

export const SKILLS = {
  frontEndSkills: [
    "HTML 5",
    "CSS 3",
    "Bootstrap",
    "JavaScript ES6",
    "TypeScript",
    "React",
    "Next.js",
    "Vue.js",
    "Angular",
    "Flutter",
    "Tailwind",
  ],
  backEndSkills: [
    "JavaScript ES6",
    "Node.js",
    "Express.js",
    "EJS",
    "Dart",
    "REST API",
    "OAuth 2.0",
  ],
  databaseSkills: ["PostgreSQL", "MySQL 8.0", "MongoDB", "Mongoose"],
  otherSkills: ["LaTeX 2ε", "Unity", "C#"],
};

/**
 * @typedef {Object} Portfolio
 * @property {string} id
 * @property {string} link
 * @property {string} sourceCode
 * @property {string[]} tools
 * @property {string} establishedDate - format: yyyy-mm-dd || yyyy/mm/dd || yyyy-m-d || yyyy/m/d
 * @property {string} establishedTime - format: hh:mm || h:mm
 * @property {string} establishedTimeZone
 * @property {string} titleEN
 * @property {string} titleEO
 * @property {string} titleID
 * @property {string} titleJA
 * @property {string} descriptionEN
 * @property {string} descriptionEO
 * @property {string} descriptionID
 * @property {string} descriptionJA
 */
/** @typedef {Portfolio[]} */
export const PORTFOLIOS = [
  {
    id: "realtime-calendar",
    link: "https://react-realtime-calendar.web.app/",
    sourceCode: "https://github.com/ahmadfauzan96/multilingual-realtime-calendar",
    tools: ["JavaScript", "React"],
    establishedDate: "2024-08-14",
    establishedTime: "04:30",
    establishedTimeZone: "Asia/Jakarta",
    titleEN: "Multilingual Real-Time Calendar",
    titleEO: "Multlingve Realtempa Kalendaro",
    titleID: "Kalender Waktu-Nyata Multibahasa",
    titleJA: "多言語・リアルタイムなカレンダー",
    descriptionEN:
      "A web application where user can choose their own language(s) to display a realtime calendar.",
    descriptionEO:
      "La retaplikaĵo kie uzantoj povas elekti ilian lingvo(j)n por montri la realtempan kalendaron.",
    descriptionID:
      "Sebuah aplikasi web di mana pengguna dapat memilih bahasanya sendiri untuk menampilkan kalender secara waktu-nyata.",
    descriptionJA:
      "ユーザーは自言語を選択してリアルタイムなカレンダーを表示するためのウェブアプリです。",
  },
  {
    id: "kanji-lookup",
    link: "https://kanji-lookup.netlify.app/",
    sourceCode: "https://github.com/ahmadfauzan96/kanji-lookup",
    tools: ["React", "Next.js 14", "Bootstrap 5", "MUI", "REST API"],
    establishedDate: "2024-10-23",
    establishedTime: "22:30",
    establishedTimeZone: "Asia/Jakarta",
    titleEN: "Kanji Lookup",
    titleEO: "Kanĝijn Serĉi",
    titleID: "Cari Kanji",
    titleJA: "漢字検索",
    descriptionEN:
      "A web application where user can enter Japanese kanji to get its information or words containing it, or a kanji reading to get kanjis with such reading.",
    descriptionEO:
      "La retaplikaĵo kie uzantoj povas enirigi japanan kanĝijn por trovi ĝian informojn aŭ vortojn kiu enhavas ĝin, aŭ la legadon de kanĝijn por trovi kanĝijn kun tian sin.",
    descriptionID:
      "Sebuah aplikasi web di mana pengguna dapat memasukkan kanji bahasa Jepang untuk menampilkan informasi mengenai atau kata-kata yang mengandung kanji tersebut, atau memasukkan suatu cara baca kanji untuk mendapatkan kanji dengan cara baca tersebut.",
    descriptionJA:
      "ユーザーは日本語の漢字を入力してその漢字の情報又はその漢字を含む単語を入手するため、又は訓読み・音読みを入力してその読み方で漢字一覧を入手するためのウェブアプリです。",
  },
  {
    id: "landing-page",
    link: "https://revou-fundamental-course.github.io/02-jun-25-ahmadfauzan96/",
    sourceCode: "https://github.com/revou-fundamental-course/02-jun-25-ahmadfauzan96",
    tools: ["HTML", "CSS", "JavaScript"],
    establishedDate: "2025-06-12",
    establishedTime: "23:30",
    establishedTimeZone: "Asia/Jakarta",
    titleEN: "My Portfolio Website",
    titleEO: "Mia Pordfolia Retejo",
    titleID: "Situs Portofolio Saya",
    titleJA: "私のポートフォリオウェブサイト",
    descriptionEN: "A simple landing page built only by HTML, CSS, and JavaScript.",
    descriptionEO: "La simpla surteriĝa paĝo konstruita nur per HTML, CSS, kaj ĜavaSkripto.",
    descriptionID:
      "Sebuah laman arahan sederhana yang dibuat hanya menggunakan HTML, CSS, dan JavaScript.",
    descriptionJA: "HTML・CSS・JavaScriptだけで作成されたシンプルなレンディング・ページです。",
  },
];

/**
 * @typedef {Object} ExcerptObject
 * @property {string} lang
 * @property {string[]} fonts
 * @property {string} excerpt
 */
/** @typedef {ExcerptObject[]} */
export const GYEE_EXCERPTS = [
  {
    lang: "en",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hope you can live the life you want, and enjoy it.",
  },
  {
    lang: "gv",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ta mee ansoor dy vod oo beaghey y vea ta dty aigney, as dy vod oo y ghra.",
  },
  {
    lang: "ga",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Tá súil agam gur féidir leat an saol atá uait a chaitheamh, agus taitneamh a bhaint as.",
    excerpt:
      "Tá súil agam gur féidir leat an saol atá uait a chaitheamh, agus taitneamh a bhaint as.",
  },
  {
    lang: "gd",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Tha mi an dòchas gun urrainn dhut a’ bheatha a tha thu ag iarraidh a chaitheamh, agus tlachd fhaighinn innte.",
  },
  {
    lang: "cy",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Gobeithio y gallwch chi fyw'r bywyd rydych chi ei eisiau, a'i fwynhau.",
  },
  {
    lang: "fr",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "J'espère que vous pouvez vivre la vie que vous voulez, et l'apprécier.",
  },
  {
    lang: "br",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Speredek eo e c'hellit bevañ ar vuhez a fell deoc'h, ha plijout deoc'h.",
  },
  {
    lang: "co",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Spergu chì pudete campà a vita chì vulete, è gode di ella.",
  },
  {
    lang: "oc",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espèri que poiretz viure la vida que volètz, e la gaudir.",
  },
  {
    lang: "es",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero que puedas vivir la vida que quieres, y disfrutarla.",
  },
  {
    lang: "eu",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero dut nahi duzun bizitza bizi ahal izatea, eta gozatzea.",
  },
  {
    lang: "ca",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero que puguis viure la vida que vols i gaudir-ne.",
  },
  {
    lang: "gl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero que poidas vivir a vida que desexas e que a disfrutes.",
  },
  {
    lang: "ay",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Munat jakañ munañamawa, ukat kusistʼañamawa.",
  },
  {
    lang: "qu",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Suyakuy munasqayki kawsayta kawsanaykipaq, hinaspa kusikuyta.",
  },
  {
    lang: "gn",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Oha’arõ ikatuha peiko pe tekove peipotáva, ha pevy’a hese.",
  },
  {
    lang: "pt-PT",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero que possa viver a vida que deseja e aproveitá-la.",
  },
  {
    lang: "pt-BR",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espero que você possa viver a vida que deseja e aproveitá-la.",
  },
  {
    lang: "nl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ik hoop dat je het leven kunt leiden dat je wilt, en ervan kunt genieten.",
  },
  {
    lang: "fy",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hoopje dat jo it libben libje kinne dat jo wolle, en derfan genietsje kinne.",
  },
  {
    lang: "af",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hoop jy kan die lewe leef wat jy wil hê, en dit geniet.",
  },
  {
    lang: "lb",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hoffentlech kanns du dat Liewen liewen, dat du wëlls, a genéisst et.",
  },
  {
    lang: "it",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Spero che tu possa vivere la vita che desideri e godertela.",
  },
  {
    lang: "sc",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Spero chi tu podis vivere sa vida chi tu bolis, e godiri de issu.",
  },
  {
    lang: "de",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ich hoffe, du kannst das Leben leben, das du dir wünschst, und es genießen.",
  },
  {
    lang: "is",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Vonandi getur þú lifað því lífi sem þú vilt og notið þess.",
  },
  {
    lang: "fo",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Vónandi kanst tú liva tað lívið tú ynskir, og njótir tað.",
  },
  {
    lang: "kl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Neriuppunga inuuneq piumasat inuusinnaassagit, aammalu nuannaarutigisinnaallugu.",
  },
  {
    lang: "da",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Håber du kan leve det liv du ønsker, og nyde det.",
  },
  {
    lang: "no",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Håper du kan leve det livet du ønsker, og nyte det.",
  },
  {
    lang: "sv",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Håper du kan leve det livet du önskar, och njuta av det.",
  },
  {
    lang: "fi",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Toivottavasti saat elää haluamaasi elämää ja nauttia siitä.",
  },
  {
    lang: "et",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Loodan, et saad elada elu, mida soovid, ja nautida seda.",
  },
  {
    lang: "lv",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ceru, ka varēsi dzīvot tādu dzīvi, kādu vēlies, un izbaudīt to.",
  },
  {
    lang: "lt",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Tikiuosi, kad galėsi gyventi tokį gyvenimą, kokio nori, ir juo mėgautis.",
  },
  {
    lang: "pl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Mam nadzieję, że będziesz mógł żyć tak, jak chcesz, i cieszyć się nim.",
  },
  {
    lang: "cs",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Doufám, že si užijete život, jaký si přejete, a že si ho budete moci užívat.",
  },
  {
    lang: "sk",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Dúfam, že budeš môcť žiť život, aký chceš, a užívať si ho.",
  },
  {
    lang: "hu",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Remélem, hogy olyan életet élhetsz, amilyet szeretnél, és élvezheted is.",
  },
  {
    lang: "al",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Shpresoj që të mund të jetosh jetën që dëshiron, dhe ta shijosh atë.",
  },
  {
    lang: "ro",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Sper să poți trăi viața pe care ți-o dorești și să te bucuri de ea.",
  },
  {
    lang: "mt",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Nittama li tista' tgħix il-ħajja li tixtieq, u tgawdiha.",
  },
  {
    lang: "sl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Upam, da lahko živiš življenje, ki si ga želiš, in ga uživaš.",
  },
  {
    lang: "hr",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Nadam se da možeš živjeti život kakav želiš i uživati ​​u njemu.",
  },
  {
    lang: "bs",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Nadam se da možeš živjeti život kakav želiš i uživati ​​u njemu.",
  },
  {
    lang: "sr-Latn",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Nadam se da možeš živeti život kakav želiš i uživati u njemu.",
  },
  {
    lang: "sr-Cyrl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Надам се да можеш живети живот какав желиш и уживати у њему.",
  },
  {
    lang: "mk",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Се надевам дека ќе можеш да го живееш животот што го сакаш и да уживаш во него.",
  },
  {
    lang: "ru",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Надеюсь, вы сможете прожить жизнь так, как хотите, и наслаждаться ею.",
  },
  {
    lang: "kv",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Надейтча, мый верманныд овны асланыд кӧсйӧм олӧмӧн, да нимкодясьны сыӧн.",
  },
  {
    lang: "bg",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Дано можеш да живееш живота, който искаш, и да му се наслаждаваш.",
  },
  {
    lang: "be",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Спадзяюся, што вы зможаце жыць так, як хочаце, і атрымліваць ад гэтага задавальненне.",
  },
  {
    lang: "uk",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Сподіваюся, що ти зможеш жити так, як хочеш, і насолоджуватися цим.",
  },
  {
    lang: "el",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ελπίζω να μπορέσεις να ζήσεις τη ζωή που θέλεις και να την απολαύσεις.",
  },
  {
    lang: "hy",
    fonts: ["Noto Sans", "Noto Sans Armenian"],

    excerpt: "Հուսով եմ՝ կկարողանաս ապրել այնպես, ինչպես ուզում ես, և վայելել այն։",
  },
  {
    lang: "ka",
    fonts: ["Noto Sans", "Noto Sans Georgian"],
    excerpt: "იმედია, შეძლებ ისე იცხოვრო, როგორც გინდა და დატკბე ამით.",
  },
  {
    lang: "tr",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Umarım istediğiniz hayatı yaşar ve bundan keyif alırsınız.",
  },
  {
    lang: "az",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ümid edirəm ki, istədiyiniz həyatı yaşaya və bundan zövq ala bilərsiniz.",
  },
  {
    lang: "ku",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hêvî dikim ku hûn dikarin jiyana ku hûn dixwazin bijîn, û jê kêfê bikin.",
  },
  {
    lang: "tk",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Isleýän durmuşyňyzy ýaşap, ondan lezzet alyp biljekdigiňize umyt edýärin.",
  },
  {
    lang: "uz",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Umid qilamanki, siz xohlagan hayotda yashay olasiz va undan zavqlanasiz.",
  },
  {
    lang: "ky",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Каалаган жашооңузду жашай аласыз жана андан ырахат аласыз деп үмүттөнөм.",
  },
  {
    lang: "tg",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Умедворам, ки шумо метавонед зиндагии дилхоҳатонро дошта бошед ва аз он лаззат баред.",
  },
  {
    lang: "kk",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Қалаған өміріңізді сүріп, ләззат ала аласыз деп үміттенемін.",
  },
  {
    lang: "mn",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Хүссэн амьдралаараа амьдарч, таашаал авч чадна гэж найдаж байна.",
  },
  {
    lang: "eo",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ni esperas, ke vi povas vivi la vivon kiun vi volas, kaj ĝui ĝin.",
  },
  {
    lang: "id",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Semoga Anda dapat menjalani kehidupan yang Anda inginkan, dan menikmatinya.",
  },
  {
    lang: "vi",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Hi vọng bạn có thể sống cuộc sống mà bạn mong muốn và tận hưởng nó.",
  },
  {
    lang: "ms",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Semoga Anda dapat menjalani kehidupan yang Anda inginkan, dan menikmatinya.",
  },
  {
    lang: "tl",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Sana ay mamuhay ka ayon sa gusto mo, at sana ay masiyahan ka rito.",
  },
  {
    lang: "tet",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Espera katak ita-boot bele moris tuir ita-boot nia hakarak, no goza ida-ne'e.",
  },
  {
    lang: "mi",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Ko te tumanako ka taea e koe te ora i te oranga e hiahia ana koe, ā, ka koa koe ki taua oranga.",
  },
  {
    lang: "to",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Faka'amu te ke lava 'o mo'ui 'aki 'a e mo'ui 'oku ke loto ki ai, pea ke fiefia ai.",
  },
  {
    lang: "sm",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt: "Ou te faʻamoemoe e mafai ona e ola i le olaga e te manaʻo ai, ma ia e fiafia i ai.",
  },
  {
    lang: "ty",
    fonts: ["Noto Sans", "Noto Sans Display"],
    excerpt:
      "Te ti'aturi nei au e, e nehenehe ta outou e ora i te oraraa ta outou e hinaaro e e fana'o i te reira.",
  },
  {
    lang: "zh-Hans",
    fonts: ["Noto Sans", "Noto Sans SC"],
    excerpt: "希望你能过上你想要的生活，并享受它。",
  },
  {
    lang: "zh-Hant",
    fonts: ["Noto Sans", "Noto Sans TC"],
    excerpt: "希望你能過自己想要的生活，並且享受它。",
  },
  {
    lang: "yue",
    fonts: ["Noto Sans", "Noto Sans HK"],
    excerpt: "希望你可以過你想要嘅生活，同埋享受佢。",
  },
  {
    lang: "ja",
    fonts: ["Noto Sans", "Noto Sans JP"],
    excerpt: "あなたが望む人生を生きて、それを楽しむことができることを願っています。",
  },
  {
    lang: "ko",
    fonts: ["Noto Sans", "Noto Sans KR"],
    excerpt: "당신이 원하는 삶을 살 수 있고, 그것을 즐길 수 있기를 바랍니다.",
  },
  {
    lang: "am",
    fonts: ["Noto Sans", "Noto Sans Ethiopic"],
    excerpt: "የምትፈልገውን ህይወት መኖር እንደምትችል ተስፋ አደርጋለሁ፣ እናም በዚህ ህይወት መደሰት ትችላለህ።",
  },
  {
    lang: "ti",
    fonts: ["Noto Sans", "Noto Sans Ethiopic"],
    excerpt: "ተስፋ ንገብር ከምቲ ዝደለኻዮ ህይወት ክትነብር፡ ከተስተማቕሮ ድማ።",
  },
  {
    lang: "th",
    fonts: ["Noto Sans", "Noto Sans Thai Looped"],
    excerpt: "หวังว่าคุณจะใช้ชีวิตตามที่คุณต้องการและเพลิดเพลินไปกับมัน.",
  },
  {
    lang: "lo",
    fonts: ["Noto Sans", "Noto Sans Lao Looped"],
    excerpt: "ຫວັງວ່າເຈົ້າຈະສາມາດໃຊ້ຊີວິດທີ່ເຈົ້າຕ້ອງການ, ແລະ ມ່ວນຊື່ນກັບມັນ.",
  },
  {
    lang: "km",
    fonts: ["Noto Sans", "Noto Sans Khmer"],
    excerpt: "សង្ឃឹមថាអ្នកអាចរស់នៅក្នុងជីវិតដែលអ្នកចង់បាន ហើយរីករាយជាមួយវា។",
  },
  {
    lang: "my",
    fonts: ["Noto Sans", "Noto Sans Myanmar"],
    excerpt:
      "မင်းလိုချင်တဲ့ဘဝကို နေထိုင်နိုင်ပြီး ပျော်ရွှင်စွာနေထိုင်နိုင်မယ်လို့ မျှော်လင့်ပါတယ်။",
  },
  {
    lang: "shn",
    fonts: ["Noto Sans", "Noto Sans Myanmar"],
    excerpt: "မုင်ႈမွင်းဝႃႈ တေလႆႈယူႇၸွမ်းၸၢတ်ႈပၢၼ် ဢၼ်ၸဝ်ႈၵဝ်ႇၶႂ်ႈလႆႈၼၼ်ႉသေ တေလႆႈမူၼ်ႈသိူဝ်းၸွမ်း။",
  },
  {
    lang: "hi",
    fonts: ["Noto Sans", "Noto Sans Devanagari"],
    excerpt: "आशा है कि आप अपनी इच्छानुसार जीवन जी सकेंगे और उसका आनंद ले सकेंगे।",
  },
  {
    lang: "mr",
    fonts: ["Noto Sans", "Noto Sans Devanagari"],
    excerpt: "आशा आहे की तुम्ही तुम्हाला हवे ते जीवन जगू शकाल आणि त्याचा आनंद घ्याल.",
  },
  {
    lang: "ne",
    fonts: ["Noto Sans", "Noto Sans Devanagari"],
    excerpt: "आशा छ कि तपाईले चाहानु भएको जीवन जिउन सक्नुहुन्छ, र यसको आनन्द लिनुहोस्।",
  },
  {
    lang: "sa",
    fonts: ["Noto Sans", "Noto Sans Devanagari"],
    excerpt:
      "आशास्ति यत् भवन्तः इच्छन्ति जीवनं जीवितुं शक्नुवन्ति, तस्य आनन्दं च लब्धुं शक्नुवन्ति।",
  },
  {
    lang: "bn",
    fonts: ["Noto Sans", "Noto Sans Bengali"],
    excerpt: "আশা করি আপনি আপনার পছন্দের জীবন যাপন করতে পারবেন এবং তা উপভোগ করতে পারবেন।",
  },
  {
    lang: "as",
    fonts: ["Noto Sans", "Noto Sans Bengali"],
    excerpt: "আশাকৰোঁ আপুনি বিচৰা জীৱনটো জীয়াই থাকিব পাৰিব, আৰু উপভোগ কৰিব পাৰিব।",
  },
  {
    lang: "pa",
    fonts: ["Noto Sans", "Noto Sans Gurmukhi"],
    excerpt: "ਉਮੀਦ ਹੈ ਕਿ ਤੁਸੀਂ ਆਪਣੀ ਮਰਜ਼ੀ ਦੀ ਜ਼ਿੰਦਗੀ ਜੀ ਸਕਦੇ ਹੋ, ਅਤੇ ਇਸਦਾ ਆਨੰਦ ਮਾਣ ਸਕਦੇ ਹੋ।",
  },
  {
    lang: "gu",
    fonts: ["Noto Sans", "Noto Sans Gujarati"],
    excerpt: "આશા છે કે તમે તમારી ઈચ્છા મુજબ જીવન જીવી શકશો, અને તેનો આનંદ માણી શકશો.",
  },
  {
    lang: "or",
    fonts: ["Noto Sans", "Noto Sans Oriya"],
    excerpt: "ଆଶା କରୁଛି ତୁମେ ନିଜ ଇଚ୍ଛା ଅନୁସାରେ ଜୀବନଯାପନ କରିପାରିବ, ଏବଂ ଏହାକୁ ଉପଭୋଗ କରିପାରିବ।",
  },
  {
    lang: "ta",
    fonts: ["Noto Sans", "Noto Sans Tamil"],
    excerpt:
      "நீங்கள் விரும்பும் வாழ்க்கையை நீங்கள் வாழ முடியும், அதை அனுபவிக்க முடியும் என்று நம்புகிறேன்.",
  },
  {
    lang: "te",
    fonts: ["Noto Sans", "Noto Sans Telugu"],
    excerpt: "మీరు కోరుకున్న జీవితాన్ని గడుపుతూ, దాన్ని ఆస్వాదించగలరని ఆశిస్తున్నాను.",
  },
  {
    lang: "kn",
    fonts: ["Noto Sans", "Noto Sans Kannada"],
    excerpt: "ನೀವು ಬಯಸಿದ ಜೀವನವನ್ನು ನಡೆಸಬಹುದು ಮತ್ತು ಅದನ್ನು ಆನಂದಿಸಬಹುದು ಎಂದು ಭಾವಿಸುತ್ತೇನೆ.",
  },
  {
    lang: "ml",
    fonts: ["Noto Sans", "Noto Sans Malayalam"],
    excerpt: "നിങ്ങൾ ആഗ്രഹിക്കുന്ന ജീവിതം നയിക്കാൻ കഴിയുമെന്ന് പ്രതീക്ഷിക്കുന്നു, അത് ആസ്വദിക്കൂ.",
  },
  {
    lang: "mni-Mtei",
    fonts: ["Noto Sans", "Noto Sans Meetei Mayek", "Noto Sans Bengali"],
    excerpt: "ꯑꯗꯣꯝꯅꯥ ꯄꯥꯝꯂꯤꯕꯥ ꯄꯨꯟꯁꯤ ꯑꯗꯨ ꯍꯤꯡꯕꯥ ꯉꯃꯒꯅꯤ, ꯑꯃꯁꯨꯡ ꯅꯨꯡꯉꯥꯏꯅꯥ ꯍꯤꯡꯕꯥ ꯉꯃꯒꯅꯤ ꯍꯥꯌꯅꯥ ꯑꯥꯁꯥ ꯇꯧꯔꯤ꯫",
  },
  {
    lang: "sat",
    fonts: ["Noto Sans", "Noto Sans Ol Chiki"],
    excerpt: "ᱟᱥᱟᱭᱟᱹᱧ ᱟᱢ ᱡᱟᱦᱟᱸ ᱞᱮᱠᱟᱢ ᱠᱷᱚᱡᱚᱜ ᱠᱟᱱᱟ ᱚᱱᱠᱟᱢ ᱡᱤᱭᱚᱱ ᱠᱷᱟᱱᱰᱟᱣ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ, ᱟᱨ ᱨᱟᱹᱥᱠᱟᱹᱭ ᱢᱮ᱾",
  },
  {
    lang: "si",
    fonts: ["Noto Sans", "Noto Sans Sinhala"],
    excerpt: "ඔබට අවශ්‍ය ජීවිතය ගත කළ හැකි යැයි බලාපොරොත්තු වන අතර එය භුක්ති විඳින්න.",
  },
  {
    lang: "bo",
    fonts: ["Noto Sans", "Noto Serif Tibetan"],
    excerpt: "ཁྱེད་རང་འདོད་པའི་མི་ཚེ་ཞིག་བསྐྱལ་ཐུབ་པའི་རེ་བ་ཡོད།",
  },
  {
    lang: "dz",
    fonts: ["Noto Sans", "Noto Serif Tibetan"],
    excerpt: "ཁྱོད་ཀྱིས་འདོད་པའི་མི་ཚེ་འདི་བསྐྱལ་ཐུབ་པའི་རེ་བ་ཡོད།",
  },
  {
    lang: "dv",
    fonts: ["Noto Sans", "Noto Sans Thaana"],
    excerpt:
      "އުންމީދު ކުރަން ބޭނުންވާ ދިރިއުޅުމެއް އުޅެވޭނެ ކަމަށް، އަދި އެކަން އުފާކޮށްލެވޭނެ ކަމަށް.",
  },
  {
    lang: "ar",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "أتمنى أن تتمكن من عيش الحياة التي تريدها، والتمتع بها.",
  },
  {
    lang: "fa",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "امیدوارم بتوانید آنطور که می خواهید زندگی کنید و از آن لذت ببرید.",
  },
  {
    lang: "prs",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "امیدوارم که شما بتوانید زندگی را که میخواهید زندگی کنید و از آن لذت ببرید.",
  },
  {
    lang: "ur",
    fonts: ["Noto Sans", "Noto Nastaliq Urdu", "Noto Sans Arabic"],
    excerpt: "امید ہے کہ آپ اپنی مرضی کی زندگی گزار سکتے ہیں، اور اس سے لطف اندوز ہو سکتے ہیں۔",
  },
  {
    lang: "sd",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "اميد ته توهان پنهنجي مرضي جي زندگي گذاري سگهو ٿا، ۽ ان مان لطف اندوز ٿي سگهو ٿا.",
    excerpt: "اميد ته توهان پنهنجي مرضي جي زندگي گذاري سگهو ٿا، ۽ ان مان لطف اندوز ٿي سگهو ٿا.",
  },
  {
    lang: "ps",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "هیله ده چې تاسو هغه ژوند وکړئ چې غواړئ یې، او خوند ترې واخلئ.",
  },
  {
    lang: "ug",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt:
      "ئۆزىڭىز ئارزۇ قىلغان ھاياتنى ئۆتكۈزۈشىڭىزنى ، ئۇنىڭدىن ھۇزۇرلىنىشىڭىزنى ئۈمىد قىلىمەن.",
  },
  {
    lang: "ckb",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "بەهیوای ئەوەی بتوانیت ئەو ژیانە بژیت کە دەتەوێت، و چێژ لێی وەربگریت.",
  },
  {
    lang: "pa-Arab",
    fonts: ["Noto Sans", "Noto Nastaliq Urdu", "Noto Sans Arabic"],
    excerpt:
      "امید اے کہ تسی اوہ زندگی گزار سکو گے جہڑی تسی چاہندے او، تے اس توں لطف اندوز ہو سکو گے۔",
  },
  {
    lang: "ms-Arab",
    fonts: ["Noto Sans", "Noto Sans Arabic"],
    excerpt: "سموڬ اندا داڤت منجالني كهيدوڤن يڠ اندا ماهوكن، دان منعمتيڽ.",
  },
  {
    lang: "he",
    fonts: ["Noto Sans", "Noto Sans Hebrew"],
    excerpt: "מקווה שתוכל לחיות את החיים שאתה רוצה, וליהנות מהם.",
  },
  {
    lang: "yi",
    fonts: ["Noto Sans", "Noto Sans Hebrew"],
    excerpt: "האָפענונג איר קענען לעבן די לעבן איר ווילן, און הנאה עס.",
  },
];
