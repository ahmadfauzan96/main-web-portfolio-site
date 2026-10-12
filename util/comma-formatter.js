/**
 * Adds a comma for any Latin-based, Greek-based, or Cyrillic-based language after an element in an array of strings, except for the last element.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addCommaLGC = (array, element) => (array.at(-1) !== element ? ", " : "");
/**
 * Adds a comma for any Arabic-based language after an element in an array of strings, except for the last element.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addCommaARA = (array, element) => (array.at(-1) !== element ? "، " : "");
/**
 * Adds a Japanese comma after an element in an array of strings, except for the last element.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addCommaJPN = (array, element) => (array.at(-1) !== element ? "、" : "");
/**
 * Adds a Chinese comma after an element in an array of strings, except for the last element.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addCommaZHO = (array, element) => (array.at(-1) !== element ? "，" : "");
/**
 * Adds a Javanese comma after an element in an array of strings, except for the last element not ended by ꧀.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addCommaJAV = (array, element) =>
  element.endsWith("꧀") ? "꧈" : array.at(-1) === element ? "꧉" : " ";
/**
 * Adds a Tibetan danda after an element in an array of strings, except for the last element.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addDandaBOD = (array, element) => (array.at(-1) !== element ? "།" : "");

/**
 * Adds a comma for given language after an element in an array of strings, except for the last element.
 * @param {string} lang - The language code.
 * @param {string[]} array - The array of strings.
 * @param {string} element - The current element.
 */
export const addComma = (lang, array, element) =>
  lang.startsWith("ja")
    ? addCommaJPN(array, element)
    : lang.startsWith("zh") || lang.startsWith("yue") || lang.startsWith("nan")
      ? addCommaZHO(array, element)
      : lang.startsWith("ar") ||
          lang.startsWith("fa") ||
          lang.startsWith("ur") ||
          ((lang.startsWith("sd") || lang.startsWith("ks") || lang.startsWith("skr")) &&
            !lang.includes("Deva")) ||
          lang.startsWith("ps") ||
          lang.startsWith("ug") ||
          lang.startsWith("bcc") ||
          lang.startsWith("bqi") ||
          lang.startsWith("ckb") ||
          lang.startsWith("glk") ||
          lang.startsWith("mzn") ||
          lang.startsWith("pnb") ||
          lang.startsWith("prs") ||
          lang.includes("arab") ||
          lang.includes("Arab")
        ? addCommaARA(array, element)
        : lang.includes("Java")
          ? addCommaJAV(array, element)
          : lang.startsWith("bo") ||
              lang.startsWith("dz") ||
              lang.startsWith("sip") ||
              lang.startsWith("lbi") ||
              lang.startsWith("zau") ||
              lang.startsWith("scp") ||
              lang.startsWith("tsj") ||
              lang.startsWith("kkf") ||
              (lang.startsWith("bft") && lang.includes("Tibt")) ||
              (lang.startsWith("bft") && !lang.includes("Arab")) ||
              (lang.startsWith("jul") && lang.includes("Tibt")) ||
              (lang.startsWith("jul") && !lang.includes("Deva")) ||
              (lang.startsWith("xsr") && lang.includes("Tibt")) ||
              (lang.startsWith("xsr") && !lang.includes("Deva"))
            ? addDandaBOD(array, element)
            : addCommaLGC(array, element);
