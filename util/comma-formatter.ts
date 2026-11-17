/** Adds a comma for any Latin-based, Greek-based, or Cyrillic-based language after an element in an array of strings, except for the last element. */
export const addCommaLGC = (array: string[], currentElement: string) =>
  array.at(-1) !== currentElement ? ", " : "";
/** Adds a comma for any Arabic-based language after an element in an array of strings, except for the last element. */
export const addCommaARA = (array: string[], currentElement: string) =>
  array.at(-1) !== currentElement ? "، " : "";
/** Adds a Japanese comma after an element in an array of strings, except for the last element. */
export const addCommaJPN = (array: string[], currentElement: string) =>
  array.at(-1) !== currentElement ? "、" : "";
/** Adds a Chinese comma after an element in an array of strings, except for the last element. */
export const addCommaZHO = (array: string[], currentElement: string) =>
  array.at(-1) !== currentElement ? "，" : "";
/** Adds a Javanese comma after an element in an array of strings, except for the last element not ended by a pangkon ( ꧀). */
export const addCommaJAV = (array: string[], currentElement: string) =>
  currentElement.endsWith("꧀") ? "꧈" : array.at(-1) === currentElement ? "꧉" : " ";
/** Adds a Tibetan danda after an element in an array of strings, except for the last element. */
export const addDandaBOD = (array: string[], currentElement: string) =>
  array.at(-1) !== currentElement ? "།" : "";

/** Adds a comma for given locale after an element in an array of strings, except for the last element. */
export const addComma = (locale: string, array: string[], currentElement: string) => {
  const { language: lang, script = "" } = new Intl.Locale(locale);

  return lang === "ja"
    ? addCommaJPN(array, currentElement)
    : lang === "zh" || lang === "yue"
      ? addCommaZHO(array, currentElement)
      : lang === "ar" ||
          lang === "fa" ||
          lang === "ur" ||
          ((lang === "sd" || lang === "ks" || lang === "skr") && script !== "Deva") ||
          lang === "ps" ||
          lang === "ug" ||
          lang === "dv" ||
          lang === "bcc" ||
          lang === "bqi" ||
          lang === "ckb" ||
          lang === "glk" ||
          lang === "mzn" ||
          lang === "pnb" ||
          lang === "prs" ||
          script === "Arab"
        ? addCommaARA(array, currentElement)
        : script === "Java"
          ? addCommaJAV(array, currentElement)
          : lang === "bo" ||
              lang === "dz" ||
              lang === "sip" ||
              lang === "lbi" ||
              lang === "zau" ||
              lang === "scp" ||
              lang === "tsj" ||
              lang === "kkf" ||
              (lang === "bft" && script === "Tibt") ||
              (lang === "bft" && script !== "Arab") ||
              (lang === "jul" && script === "Tibt") ||
              (lang === "jul" && script !== "Deva") ||
              (lang === "xsr" && script === "Tibt") ||
              (lang === "xsr" && script !== "Deva")
            ? addDandaBOD(array, currentElement)
            : addCommaLGC(array, currentElement);
};
